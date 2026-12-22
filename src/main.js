import {analytics} from './analytics.js'
import {lifecycle,play} from './metrics.js'
import {passage} from './passage.js'
import {WorldSwipe} from './worldSwipe.js'
import {guide} from './help.js'
import * as T from 'three'
import {couture} from './couture.js'
import {gaia} from './gaia.js'
import {lumina} from './lumina.js'
import {bindPull} from './bindPull.js'
import {metalSound} from './metalSound.js'
import {controls} from './input.js'
import {renderGuide,renderMouse,renderKeys} from './gestureGuide.js'
import {setupCamera} from './camera.js'
const LANG_KEY='morph-lang'
const store={
  get(k){try{return localStorage.getItem(k)}catch{return null}},
  set(k,v){try{localStorage.setItem(k,v)}catch{}}
}
const savedLang=store.get(LANG_KEY)
const defaultLang=import.meta.env.VITE_DEFAULT_LANG==='zh'?'zh':'en'
if((savedLang||defaultLang)==='zh')document.documentElement.lang='zh-CN'
const audio=metalSound(),sound=document.querySelector('.sound')
// Sound starts on. Browsers only allow audio after a gesture, so the first click, touch or key
// resumes it, unless the visitor has switched it off themselves.
let userMuted=false,autoStart=null
const soundOn=()=>audio.enabled||!userMuted
function audioLabel(){
  const zh=document.documentElement.lang!=='en'
  const on=soundOn()
  const text=on?(zh?'声音开':'Sound on'):(zh?'声音关':'Sound off')
  sound.querySelector('span').textContent=text
  sound.setAttribute('aria-pressed',String(on))
  sound.setAttribute('aria-label',text)
}
const gestureEvents=['touchend','click','pointerup','keydown']
function tryAutoSound(){
  if(userMuted)return
  if(audio.enabled){audio.unlock();return}
  if(autoStart)return
  autoStart=audio.toggle().catch(()=>false).then(()=>{
    autoStart=null
    audioLabel()
  })
}
for(const n of gestureEvents)window.addEventListener(n,tryAutoSound,true)
sound.onclick=async()=>{
  try{
    if(autoStart)await autoStart
    const turnOn=!audio.enabled
    await audio.toggle()
    userMuted=!turnOn
    audioLabel()
  }catch{ sound.title='Sound unavailable / 声音不可用' }
}
let updateCamera
const $=s=>document.querySelector(s)
const canvas=$('#scene'),panel=$('aside')
const worldMeta=[
  {en:'Liquid Couture',zh:'液态银花'},
  {en:'Gaia',zh:'水晶地球'},
  {en:'Lumina',zh:'流光水母'}
]
let activeIndex=0
function translate(zh){
  document.documentElement.lang=zh?'zh-CN':'en'
  const current=worldMeta[activeIndex]
  const title=$('#worldTitle')
  title.dataset.en=current.en;title.dataset.zh=current.zh
  document.querySelectorAll('[data-en]').forEach(el=>el.textContent=zh?el.dataset.zh:el.dataset.en)
  updateCamera?.()
  audioLabel()
  for(const b of document.querySelectorAll('#langList [data-lang]'))b.setAttribute('aria-current',String((b.dataset.lang==='zh')===zh))
  renderGuide($('#gestureList'),activeIndex,zh)
  renderMouse($('#mouseList'),activeIndex,zh)
  renderKeys($('#keyList'),activeIndex,zh)
}
function refreshWorldUI(){
  const zh=document.documentElement.lang!=='en'
  document.body.dataset.world=String(activeIndex)
  $('#left').disabled=activeIndex===0
  $('#right').disabled=activeIndex===worldMeta.length-1
  $('#stage').textContent=String(activeIndex+1).padStart(2,'0')+' / 03'
  const title=$('#worldTitle'),current=worldMeta[activeIndex]
  title.dataset.en=current.en;title.dataset.zh=current.zh
  document.querySelectorAll('#mouseHelp [data-world]').forEach(el=>{
    el.hidden=!el.dataset.world.split(',').includes(String(activeIndex))
  })
  translate(zh)
}
function langOpen(open){
  $('#language').setAttribute('aria-expanded',String(open))
  $('#langList').classList.toggle('open',open)
  $('#langList').inert=!open
}
$('#language').onclick=()=>langOpen($('#language').getAttribute('aria-expanded')!=='true')
for(const b of document.querySelectorAll('#langList [data-lang]'))b.onclick=()=>{
  const zh=b.dataset.lang==='zh'
  store.set(LANG_KEY,zh?'zh':'en')
  translate(zh)
}
function toggle(open){
  panel.hidden=!open
  $('#menu').setAttribute('aria-expanded',String(open))
}
$('#menu').onclick=()=>toggle(panel.hidden)
// Click outside the open menu closes it. In the capture phase, a press on the scene
// is swallowed so the closing click never starts a gesture or play action.
window.addEventListener('pointerdown',e=>{
  if(panel.hidden||panel.contains(e.target)||$('#menu').contains(e.target))return
  toggle(false)
  if(!e.target.closest?.('button,a,input,label'))e.stopPropagation()
},true)
window.onkeydown=e=>{if(e.key==='Escape')toggle(false)}
$('#full').hidden=!document.fullscreenEnabled
$('#full').onclick=async()=>{
  try{
    if(document.fullscreenElement)await document.exitFullscreen()
    else await document.documentElement.requestFullscreen()
  }catch{
    $('main').textContent='Fullscreen unavailable / 无法全屏'
    setTimeout(()=>{$('main').textContent=''},3000)
  }
}
const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'high-performance'})
if(!gl){
  $('main').textContent='WebGL 2 unavailable / 请检查浏览器图形加速'
}else{
  const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true})
  const camera=new T.OrthographicCamera(0,1672,0,-941,1,4000)
  camera.position.z=1800
  const worldList=[
    couture(camera,audio,$('#tip1'),$('#tip2')),
    gaia(camera,audio),
    lumina(camera,audio)
  ]
  const input=controls(canvas,{pullOnly:true,expressive:true,handRotation:false})
  let activePull=null
  const pull={
    get held(){return activePull?.held??false},
    get count(){return activePull?.count??0},
    get source(){return activePull?.source}
  }
  function attachWorld(index){
    if(activePull){activePull.dispose();activePull=null}
    if(index===0)activePull=bindPull(input.events,worldList[0],audio,import.meta.env.DEV?()=>window.__morphPerf:null,()=>input.hands)
  }
  attachWorld(0)
  const journey=passage(renderer,camera,worldList),swipe=new WorldSwipe()
  const hub={
    get travelling(){return !!journey.current},
    get world(){return worldList[activeIndex]},
    get id(){return ['couture','gaia','lumina'][activeIndex]},
    get index(){return activeIndex},
    get handRotation(){return !!this.world.handRotation},
    get hasPull(){return activeIndex===0},
    get hint(){return this.world.hint},
    get tips(){return this.world.tips},
    get baseHint(){return this.world.baseHint},
    get pluckWord(){return this.world.pluckWord},
    get intent(){return this.world.intent??'IDLE'},
    get busy(){return this.travelling||!!this.world.busy},
    get superbusy(){return this.world.superbusy??false},
    get ribbonActive(){return this.world.ribbonActive??false},
    get circling(){return this.world.circling??false},
    get circleDir(){return this.world.circleDir??0},
    get opening(){return this.world.opening??1},
    get charge(){return this.world.charge??0},
    get charged(){return this.world.charged??false},
    get plucks(){return this.world.plucks??0},
    get burstCount(){return this.world.burstCount??0},
    rotate(d){if(!this.world.rotate)return false;return this.world.rotate(d)},
    magnify(r,hand){if(!this.world.magnify)return false;return this.world.magnify(r,hand)},
    blossom(v){if(!this.world.blossom)return false;return this.world.blossom(v)},
    scatter(reduced,supernova){if(!this.world.scatter)return false;return this.world.scatter(reduced,supernova)},
    reset(){this.world.reset?.()},
    freeze(){this.world.freeze?.()},
    cancelFlight(){this.world.cancelFlight?.()},
    setIntent(mode){this.world.setIntent?.(mode)}
  }
  input.events.addEventListener('handSample',({detail:d})=>{
    if(hub.busy||pull.held||hub.circling||hub.ribbonActive||hub.intent==='BLOOM'||!panel.hidden){
      swipe.clear()
    }else{
      const dir=swipe.sample(d.hands,d.time)
      if(dir&&setWorld(activeIndex+dir))return
      if(swipe.candidate&&activeIndex===1){hub.world.freeze();return}
      if(swipe.candidate&&activeIndex===2){hub.world.sample([],d.time);return}
    }
    if(activeIndex!==0)hub.world.sample?.(d.hands,d.time)
  })
  input.events.addEventListener('inputReset',()=>swipe.clear())
  input.events.addEventListener('intentChange',e=>hub.setIntent(e.detail.mode))
  // Mouse, touch and pointing-hand paths for Gaia drag and Lumina string crossing.
  const lastPoint=new Map()
  let twoTouches=false
  function worldDown(d){
    if(activeIndex===1){if(d.source!=='hand'||input.hands.length===1)hub.world.press(d);return}
    if(d.source==='hand'){if(activeIndex===2)worldList[2].pinchDown?.(d);return}
    const w=worldList[activeIndex]
    twoTouches=false
    if(activeIndex===2&&!w.pinchDown(d))w.pointerMove(d.point,null,d.id,d.source)
    lastPoint.set(d.id,d.point)
  }
  function worldMove(d){
    if(activeIndex===1){hub.world.move(d);return}
    if(d.source==='hand'){if(activeIndex===2)worldList[2].pinchMove?.(d);return}
    const w=worldList[activeIndex]
    lastPoint.set(d.id,d.point)
    if(activeIndex===2)w.pinchMove(d)
  }
  input.events.addEventListener('pinchStart',e=>worldDown(e.detail))
  input.events.addEventListener('pinchMove',e=>worldMove(e.detail))
  input.events.addEventListener('pinchEnd',({detail:d})=>{
    if(activeIndex===1)hub.world.release(d)
    if(activeIndex===2){
      hub.world.pinchUp(d)
      if(d.source!=='hand'){
        twoTouches=!!d.interrupted
        hub.world.dropFocus()
      }
    }
    if(d.source!=='hand')lastPoint.delete(d.id)
  })
  input.events.addEventListener('pointerMove',e=>{
    const d=e.detail,w=worldList[activeIndex]
    if(activeIndex===1){if(d.source!=='hand'||input.hands.length===1)w.point(d);return}
    if(!w.pointerMove)return
    if(d.source==='hand'&&!d.hand?.aiming)return
    const prev=lastPoint.get(d.id)
    lastPoint.set(d.id,d.point)
    if(w.id==='lumina'){
      if(twoTouches||(d.source==='hand'&&input.hands.length!==1))return
      w.pointerMove(d.point,prev,d.id,d.source)
    }else if(prev)w.pointerMove(d.point,prev,d.id)
  })
  input.events.addEventListener('inputReset',()=>{lastPoint.clear();if(activeIndex===1)hub.world.cancel();if(activeIndex===2){twoTouches=false;worldList[2].pinchUp()}})
  for(const name of ['trackingLost','handInterrupted'])input.events.addEventListener(name,e=>{
    if(activeIndex===2)hub.world.pinchUp()
    if(activeIndex===1&&hub.world.intent!=='ZOOM')hub.world.cancel()
    const ids=e.detail?.ids
    if(ids)for(const id of ids)lastPoint.delete(id)
    else lastPoint.clear()
  })
  // Keep the legacy dev handle available for existing local diagnostics.
  if(import.meta.env.DEV && new URLSearchParams(location.search).has('inspect')){
    window.__couture={get world(){return worldList[activeIndex]},worlds:worldList,hub,pull,renderer,input,camera,audio,setWorld,get passage(){return journey.current}}
  }
  function setWorld(next){
    if(hub.busy||hub.world.tideActive||pull.held||input.touching||input.hands.some(h=>h.pinched))return false
    if(!journey.begin(activeIndex,next))return false
    lifecycle('depart')
    toggle(false)
    const route=journey.current
    document.body.classList.add('travelling')
    document.body.dataset.target=String(next)
    for(const node of inactive)node.inert=true
    if(activeIndex===2)audio.endDepth()
    activePull?.reset?.()
    input.resetHands('transition')
    input.lock(true)
    if(activeIndex===0)hub.world.unfold()
    if(activePull){activePull.dispose();activePull=null}
    worldList[next].reset()
    const play=()=>{if(journey.current===route)audio.journey(route.sea,route.reverse,route.elapsed)}
    if(autoStart)autoStart.then(play)
    else play()
    return true
  }
  const inactive=document.querySelectorAll('#camera,nav,aside,footer,#scene')
  function arrive(next){
    activeIndex=next
    lifecycle('arrive',next)
    input.lock(false)
    const w=hub.world
    input.setHandRotation(w.id==='gaia'?'trackball':!!w.handRotation)
    input.setEasyZoom(next!==0)
    attachWorld(activeIndex)
    for(const node of inactive)node.inert=false
    document.body.classList.remove('travelling')
    delete document.body.dataset.target
    refreshWorldUI()
    updateGuide(performance.now())
  }
  $('#rebirth').onclick=()=>{if(activeIndex===1)hub.world.rebirth()}
  $('#gaiaCore').onclick=()=>{if(activeIndex===1)hub.world.magnify((hub.world.pose.zoom>2.1?1:2.45)/hub.world.pose.zoom)}
  $('#gaiaNight').onclick=()=>{if(activeIndex===1)hub.world.toggleNight()}
  $('#clearLinks').onclick=()=>{
    if(activeIndex!==1||hub.busy)return
    if(hub.world.paths.count||hub.world.paths.pending)play('clear_links')
    hub.world.paths.clear()
  }
  window.addEventListener('keydown',e=>{
    if(journey.current||e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.target.matches('input,textarea'))return
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault()
      setWorld(activeIndex+(e.key==='ArrowRight'?1:-1))
      return
    }
    if(activeIndex!==2||!panel.hidden)return
    hub.world.playKey(e.key.toLowerCase())
  })
  $('#left').onclick=()=>setWorld(activeIndex-1)
  $('#right').onclick=()=>setWorld(activeIndex+1)
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){activePull?.reset?.();audio.silence()}
    else audio.resume()
  })
  window.addEventListener('pagehide',()=>{activePull?.reset?.();audio.silence()})
  window.addEventListener('pageshow',audio.resume)
  const shown=input.shown
  try{analytics(input,hub)}catch{/* Optional metrics must not block the artwork. */}
  const monitorView=setupCamera(input)
  updateCamera=monitorView.view
  if(import.meta.env.DEV) {
    const locale=new URLSearchParams(location.search).get('perf')
    if(locale) {
      input.events.addEventListener('trackingLost',()=>{
        if(window.__morphPerf) window.__morphPerf.lost++
      })
      import('./dev/performance.js').then(m=>m.installPanel(locale))
    }
  }
  // Adaptive resolution. While the camera is on, a heavy world can starve the hand
  // model (it shares the GPU). Step the render resolution down only while the model
  // is measurably slow, and back up once it has stayed healthy. No camera: full quality.
  const mobile=matchMedia('(pointer:coarse)').matches
  const full=Math.min(devicePixelRatio,mobile?1.35:1.5)
  const steps=[...new Set(mobile?[full,1,.85]:[full,Math.max(1,full-.25),1])].filter(v=>v<=full+1e-6)
  const adaptive={level:0,calm:0,hold:0,backoff:8000,lastUp:-1e9,cap:false,skip:false}
  function setLevel(next,now){
    // Heavy worlds step down quickly so a two-hand zoom is not left waiting.
    adaptive.hold=now+(activeIndex&&next>adaptive.level?900:2500)
    adaptive.level=next
    renderer.setPixelRatio(steps[next])
    renderer.setSize(innerWidth,innerHeight,false)
  }
  function adapt(now,dt){
    if(steps.length<2||now<adaptive.hold)return
    const lag=monitorView.lag()
    if(!lag){
      adaptive.cap=false
      if(adaptive.level)setLevel(0,now)
      adaptive.calm=0
    }else if(lag>(activeIndex?48:75)&&(adaptive.level<steps.length-1||(activeIndex!==0&&!adaptive.cap))){
      if(now-adaptive.lastUp<20000)adaptive.backoff=Math.min(64000,adaptive.backoff*2)
      // Resolution first. If Gaia or Lumina is still starving the hand model, render it at 30 FPS
      // (hand tracking itself runs at about 30 Hz) to free the GPU.
      if(adaptive.level<steps.length-1)setLevel(adaptive.level+1,now)
      else{adaptive.cap=true;adaptive.hold=now+2500}
      adaptive.calm=0
    }else if(lag<(activeIndex?36:60)){
      adaptive.calm+=dt
      if((adaptive.level||adaptive.cap)&&adaptive.calm>adaptive.backoff){
        adaptive.lastUp=now
        if(adaptive.cap){adaptive.cap=false;adaptive.hold=now+2500}
        else setLevel(adaptive.level-1,now)
        adaptive.calm=0
      }
    }else adaptive.calm=0
  }
  if(import.meta.env.DEV)window.__resolution=adaptive
  function resize(){
    const aspect=innerWidth/innerHeight
    const width=aspect<1?Math.max(890,1320*aspect):Math.min(1810,Math.max(1390,941*aspect))
    const cx=aspect<1?630+Math.max(0,aspect-.65)*365:Math.min(836,570+width*.159)
    const cy=aspect<1?478:470.5
    camera.left=cx-width/2
    camera.right=cx+width/2
    camera.top=-cy+width/(aspect*2)
    camera.bottom=-cy-width/(aspect*2)
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(steps[adaptive.level])
    renderer.setSize(innerWidth,innerHeight,false)
  }
  resize()
  window.addEventListener('resize',resize)
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  // Warm all shaders and buffers once (including hidden effects and the other
  // worlds) so first use never stalls a frame.
  if(!reduced.matches){
    for(const w of worldList){
      const hidden=[]
      w.scene.traverse(o=>{if(!o.visible){hidden.push(o);o.visible=true}})
      renderer.render(w.scene,camera)
      for(const o of hidden)o.visible=false
    }
  }
  renderer.render(worldList[0].scene,camera)
  const updateGuide=guide(input,hub,pull,reduced)
  refreshWorldUI()
  let t=0,previous=0
  renderer.setAnimationLoop(now=>{
    const dt=Math.min(64,Math.max(0,now-previous))
    previous=now
    if(!reduced.matches)t+=dt/1000
    adapt(now,dt)
    input.advance(dt,monitorView.previewing(),performance.now())
    monitorView.draw()
    if(journey.current){
      const next=journey.frame(t,dt/1000)
      if(next!==null)arrive(next)
      return
    }
    const active=worldList[activeIndex]
    active.update(t,dt/1000)
    updateGuide(now)
    adaptive.skip=adaptive.cap&&activeIndex!==0?!adaptive.skip:false
    if(!adaptive.skip)renderer.render(active.scene,camera)
    if(import.meta.env.DEV&&window.__morphPerf){
      const view=active.pose||{angle:0,zoom:1,bloom:1}
      shown.roll=view.angle??0
      shown.scale=view.zoom??1
      shown.y=active.distance??0
    }
    if(import.meta.env.DEV)window.__morphPerf?.draw(now,shown)
  })
}
