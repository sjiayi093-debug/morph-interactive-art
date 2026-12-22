import {attachMetrics,observe,inputSource} from './metrics.js'

const DEFAULT_ID='84ba0db5-d088-404a-bb1f-cd3bc5b51231'
const SCRIPT_SRC='https://cloud.umami.is/script.js'
const OPT_OUT_KEY='umami.disabled'
const COOLDOWN_MS=4000
const MAX_EVENTS=120

const WORLDS=['couture','gaia','lumina']
const ACTIONS=new Set((
  'rotate zoom petal_pull dual_pull stamen ribbon close bloom burst scatter supernova '+
  'tilt aurora pulse link gravity day_night rebirth core clear_links '+
  'swim pluck string_pull current feed gather resonance breath depth tide switch_world'
).split(' '))
const AUTH_RESULTS=new Set(['granted','denied','cancel','busy','missing','model','unsupported'])
const FAIL_REASONS=new Set([
  'no_hand_10s','lost_mid_action','pinch_miss',
  'circle_abort','wave_abort','hold_short','no_gesture_session'
])
const PINCH_HITS=new Set(['petal_pull','dual_pull','ribbon','pulse','link','swim','string_pull'])

const get=id=>typeof document!=='undefined'?document.getElementById(id):null
function isOptedOut(){try{return localStorage.getItem(OPT_OUT_KEY)==='1'}catch{return false}}
function setOptOut(off){
  try{
    if(off)localStorage.setItem(OPT_OUT_KEY,'1')
    else localStorage.removeItem(OPT_OUT_KEY)
  }catch{}
}

export function analytics(input=null,hub=null,options={}){
  const id=(options.websiteId??import.meta.env?.VITE_UMAMI_WEBSITE_ID??DEFAULT_ID)?.trim()
  const btn=get('privacy'),box=get('privacyDetails')
  if(btn&&box){
    btn.onclick=()=>{
      box.hidden=!box.hidden
      btn.setAttribute('aria-expanded',String(!box.hidden))
      if(!box.hidden)box.scrollIntoView?.({block:'nearest'})
    }
  }
  const validId=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id||'')
  const isPerf=typeof location!=='undefined'&&new URLSearchParams(location.search).has('perf')
  if(!validId||isPerf||(typeof window!=='undefined'&&window.top!==window.self&&!options.track))return null

  const nowFn=options.now||(()=>performance.now())
  let enabled=!isOptedOut(),failed=false,sentCount=0,scriptEl=null
  let currentWorld=0,cameraLive=false,handSeen=false,handActiveMs=0,lastSampleAt=0,sessionGestures=0
  let noHandTimer=null,lastHitAt=-1e9,lastBreathAt=-1e9,lastWaveAt=-1e9
  const cooldowns=new Map()
  const queue=[]
  const pinches=new Map()
  let fistStart=null,fistDual=false,waveTrack=null

  const worldName=()=>WORLDS[hub?.index??currentWorld]||'couture'

  function updateUI(){
    const onEl=get('statsOn'),offEl=get('statsOff'),disEl=get('statsDisabled')
    const opts=get('statsOptions'),yes=get('statsYes'),no=get('statsNo')
    if(opts)opts.hidden=false
    if(disEl)disEl.hidden=!failed
    if(onEl)onEl.hidden=!enabled||failed
    if(offEl)offEl.hidden=enabled||failed
    if(yes)yes.setAttribute('aria-pressed',String(enabled))
    if(no)no.setAttribute('aria-pressed',String(!enabled))
  }

  function flush(){
    if(!enabled||failed)return
    const fn=options.track||(typeof window!=='undefined'&&typeof window.umami?.track==='function'?window.umami.track.bind(window.umami):null)
    if(!fn)return
    while(queue.length){
      const [name,data]=queue.shift()
      try{fn(name,data)}catch{}
    }
  }

  function ensureScript(){
    if(options.track||scriptEl||!enabled||typeof document==='undefined')return
    try{
      const existing=document.querySelector(`script[data-website-id="${id}"]`)
      if(existing){scriptEl=existing;flush();return}
      const s=document.createElement('script')
      s.defer=true
      s.src=SCRIPT_SRC
      s.dataset.websiteId=id
      s.dataset.excludeSearch='true'
      s.onload=()=>{failed=false;updateUI();flush()}
      s.onerror=()=>{failed=true;updateUI()}
      scriptEl=s
      document.head.append(s)
    }catch{
      failed=true
      updateUI()
    }
  }

  // Strict allowlist emitter: strips everything except pre-approved enum strings.
  function emitEvent(name,payload,throttleKey=null,cooldown=COOLDOWN_MS){
    if(!enabled||sentCount>=MAX_EVENTS)return false
    const now=nowFn()
    if(throttleKey){
      const prev=cooldowns.get(throttleKey)
      if(prev!==undefined&&now-prev<cooldown)return false
      cooldowns.set(throttleKey,now)
    }
    const clean={}
    for(const [k,v] of Object.entries(payload)){
      if(['world','gesture','reason','result','method'].includes(k)&&typeof v==='string'&&v.length<=32){
        clean[k]=v
      }
    }
    sentCount++
    if(queue.length<32)queue.push([name,clean])
    flush()
    return true
  }

  function recordFail(reason){
    if(!FAIL_REASONS.has(reason))return false
    const w=worldName()
    return emitEvent('gesture_fail',{world:w,reason},`fail:${w}:${reason}`)
  }

  function clearNoHandTimer(){
    if(noHandTimer!=null){clearTimeout(noHandTimer);noHandTimer=null}
  }

  function finishCameraSession(){
    clearNoHandTimer()
    if(cameraLive&&handSeen&&handActiveMs>=15000&&sessionGestures===0){
      recordFail('no_gesture_session')
    }
    cameraLive=false;handSeen=false;handActiveMs=0;lastSampleAt=0;sessionGestures=0
    pinches.clear();fistStart=null;waveTrack=null
  }

  function onAction(action,continuous,method){
    if(!ACTIONS.has(action))return
    const now=nowFn(),w=worldName()
    if(PINCH_HITS.has(action)){
      lastHitAt=now
      for(const p of pinches.values()){
        p.matched=true
        if(p.timer){clearTimeout(p.timer);p.timer=null}
      }
    }
    if(action==='breath')lastBreathAt=now
    if(action==='scatter'||action==='supernova'){lastWaveAt=now;waveTrack=null}
    if(action==='day_night'||action==='rebirth'||action==='depth')fistStart=null
    if(method==='gesture'){
      sessionGestures++
      emitEvent('gesture_trigger',{world:w,gesture:action},continuous?`trig:${w}:${action}`:`trig:${w}:${action}`,continuous?COOLDOWN_MS:900)
    }
  }

  function onFailSignal(reason,method){
    if(method==='gesture')recordFail(reason)
  }

  attachMetrics(onAction,onFailSignal)

  observe((kind,detail,method)=>{
    if(kind==='depart'){
      onAction('switch_world',false,method)
      fistStart=null;waveTrack=null
    }else if(kind==='arrive'){
      if(typeof detail==='number')currentWorld=detail
      const w=WORLDS[currentWorld]||'couture'
      emitEvent('world_enter',{world:w},`enter:${w}`,1500)
    }else if(kind==='camera_auth'){
      const result=String(detail||'')
      if(!AUTH_RESULTS.has(result))return
      emitEvent('camera_auth',{result,world:worldName()},`auth:${result}`,1000)
      if(result==='granted'){
        cameraLive=true;handSeen=false;handActiveMs=0;lastSampleAt=0;sessionGestures=0
        clearNoHandTimer()
        noHandTimer=setTimeout(()=>{
          noHandTimer=null
          if(cameraLive&&!handSeen&&(typeof document==='undefined'||!document.hidden)){
            recordFail('no_hand_10s')
          }
        },options.noHandMs??10000)
      }
    }else if(kind==='camera_close'){
      finishCameraSession()
    }
  })

  // Read-only failure detectors on input.events (coordinates are inspected transiently in memory and never stored/sent).
  if(input?.events){
    const ev=input.events
    ev.addEventListener('pinchStart',({detail:d})=>{
      if(d?.source!=='hand'||!d.point)return
      pinches.set(d.id,{x0:d.point.x,y0:d.point.y,travel:0,at:nowFn(),matched:nowFn()-lastHitAt<120,timer:null})
    })
    ev.addEventListener('pinchMove',({detail:d})=>{
      if(d?.source!=='hand'||!d.point)return
      const p=pinches.get(d.id)
      if(!p)return
      p.travel=Math.max(p.travel,Math.hypot(d.point.x-p.x0,d.point.y-p.y0))
      if(nowFn()-lastHitAt<120)p.matched=true
    })
    ev.addEventListener('pinchEnd',({detail:d})=>{
      if(d?.source!=='hand')return
      const p=pinches.get(d.id)
      pinches.delete(d.id)
      if(!p)return
      if(d.interrupted){
        if(p.matched||hub?.world?.ribbonActive||p.travel>.025)recordFail('lost_mid_action')
        return
      }
      if(p.matched||nowFn()-lastHitAt<120)return
      const w=worldName()
      // Dragged an empty pinch, or tapped nothing in Lumina; wait briefly in Couture/Gaia in case a second pinch completes a ribbon/link.
      const waitMs=(w==='couture'||w==='gaia')&&p.travel<.04?(options.pairWaitMs??1450):0
      if(waitMs>0){
        if(p.travel<.035)return // single stationary empty tap may just be start of a two-tap link
      }
      if(p.travel>=.035||w==='lumina'){
        const checkAt=nowFn()
        setTimeout(()=>{
          if(lastHitAt<checkAt)recordFail('pinch_miss')
        },options.missDelayMs??180)
      }
    })
    ev.addEventListener('trackingLost',()=>{
      const active=hub&&(hub.circling||hub.ribbonActive||hub.intent==='ZOOM'||hub.intent==='BLOOM')
      if(active)recordFail('lost_mid_action')
    })
    ev.addEventListener('handSample',({detail:d})=>{
      const hands=(d?.hands||[]).filter(h=>h&&!h.missing)
      const now=nowFn()
      if(hands.length){
        if(!handSeen){handSeen=true;clearNoHandTimer()}
        if(lastSampleAt>0)handActiveMs+=Math.min(250,Math.max(0,now-lastSampleAt))
        lastSampleAt=now
      }else{
        lastSampleAt=0
      }
      const w=worldName()
      // 1) Short fist hold detector in Gaia (800ms night / 1200ms dual rebirth) and Lumina (800ms depth).
      if(w==='gaia'||w==='lumina'){
        const isFist=h=>!!(h.form?.curled&&h.form.amount<.30&&!h.pinched)
        const dualFist=w==='gaia'&&hands.length===2&&hands.every(isFist)
        const singleFist=hands.length===1&&isFist(hands[0])
        if(dualFist||singleFist){
          if(fistStart===null||fistDual!==dualFist){fistStart=now;fistDual=dualFist}
        }else if(fistStart!==null){
          const held=now-fistStart
          const needed=fistDual?1150:760
          fistStart=null
          if(held>=260&&held<needed&&now-lastBreathAt>350){
            recordFail('hold_short')
          }
        }
      }else fistStart=null

      // 2) Under-speed open-palm wave attempt in Liquid Couture.
      if(w==='couture'&&hands.length===1&&!hub?.busy&&!hub?.circling){
        const h=hands[0]
        const openPalm=(h.form?.spread||h.form?.amount>.58)&&(h.gap??1)>=.48&&!h.pinched
        if(openPalm&&h.center){
          if(!waveTrack||waveTrack.id!==h.id||now-waveTrack.last>240){
            waveTrack={id:h.id,x0:h.center.x,y0:h.center.y,maxDx:0,t0:now,last:now}
          }else{
            const dx=Math.abs(h.center.x-waveTrack.x0),dy=Math.abs(h.center.y-waveTrack.y0)
            if(dy<.26&&dx>=waveTrack.maxDx){
              waveTrack.maxDx=dx
              waveTrack.peakAt=now
            }
            waveTrack.last=now
          }
        }else if(waveTrack){
          const tr=waveTrack;waveTrack=null
          const dur=Math.max(1,(tr.peakAt||tr.last)-tr.t0)
          const avgSpeed=tr.maxDx*1000/dur
          if(now-lastWaveAt>500&&tr.maxDx>=.105&&avgSpeed<.47&&avgSpeed>=.14){
            recordFail('wave_abort')
          }
        }
      }else if(waveTrack&&now-waveTrack.last>260){
        const tr=waveTrack;waveTrack=null
        const dur=Math.max(1,(tr.peakAt||tr.last)-tr.t0)
        const avgSpeed=tr.maxDx*1000/dur
        if(now-lastWaveAt>500&&tr.maxDx>=.105&&avgSpeed<.47&&avgSpeed>=.14){
          recordFail('wave_abort')
        }
      }
    })
  }

  function setEnabled(on){
    enabled=!!on
    setOptOut(!enabled)
    if(!enabled){queue.length=0}
    else ensureScript()
    updateUI()
  }

  const yes=get('statsYes'),no=get('statsNo')
  if(yes)yes.onclick=()=>setEnabled(true)
  if(no)no.onclick=()=>setEnabled(false)

  if(typeof window!=='undefined'){
    window.addEventListener('pointerdown',e=>inputSource(e.pointerType),true)
    window.addEventListener('click',e=>{
      if(e.detail===0)inputSource('keys')
      else if(e.pointerType)inputSource(e.pointerType)
    },true)
    window.addEventListener('keydown',()=>inputSource('keys'),true)
    window.addEventListener('pagehide',()=>finishCameraSession())
    window.addEventListener('storage',e=>{
      if(e.key===OPT_OUT_KEY||e.key===null){enabled=!isOptedOut();updateUI()}
    })
  }
  updateUI()
  ensureScript()
  return {setEnabled,finishCameraSession,get enabled(){return enabled},get sentCount(){return sentCount}}
}
