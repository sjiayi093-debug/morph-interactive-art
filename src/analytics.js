import {attachMetrics,observe,inputSource} from './metrics.js'

const host='morph-art.morph-interactive-art.workers.dev'
const worlds=['couture','gaia','lumina']
const actions=new Set((
  'rotate zoom petal_pull dual_pull stamen ribbon close bloom burst scatter supernova '+
  'tilt aurora pulse link gravity day_night rebirth core clear_links '+
  'swim pluck string_pull current feed gather resonance breath depth tide switch_world'
).split(' '))
const pref='morph-ga4-v1'
const get=id=>document.getElementById(id)
function choice(){try{return localStorage.getItem(pref)}catch{return null}}

export function analytics(){
  const id=import.meta.env.VITE_GA4_MEASUREMENT_ID?.trim()
  const enabled=import.meta.env.PROD&&import.meta.env.MODE==='production'&&
    /^G-[A-Z0-9]{10}$/.test(id||'')&&location.origin==='https://'+host&&
    !new URLSearchParams(location.search).has('inspect')&&!new URLSearchParams(location.search).has('perf')
  const btn=get('privacy'),box=get('privacyDetails')
  btn.onclick=()=>{
    box.hidden=!box.hidden
    btn.setAttribute('aria-expanded',String(!box.hidden))
    if(!box.hidden)box.scrollIntoView({block:'nearest'})
  }
  if(!enabled||window.top!==window.self)return
  const yes=get('statsYes'),no=get('statsNo')
  get('statsDisabled').hidden=true
  get('statsOptions').hidden=false
  let frame,loading,timer,tag,accepted=false,failed=false
  let current=0,entered=false,first=false,complete=false,page=false,away=false
  let last=0,buffer=0,visited=0,attempt=false,opened=false,converted=false
  const recent=new Map()
  // Dispatch outside render and input callbacks. Never retain data on disk.
  const pending=[]
  let delivery
  const visible=()=>!document.hidden&&!away
  function status(){
    get('statsDisabled').hidden=!failed
    get('statsOn').hidden=!accepted||failed
    get('statsOff').hidden=accepted||failed
    yes.setAttribute('aria-pressed',String(accepted))
    no.setAttribute('aria-pressed',String(!accepted&&choice()==='no'))
  }
  function stop(){
    attachMetrics(null)
    clearInterval(timer);clearTimeout(loading);clearTimeout(delivery)
    pending.length=0
    delivery=undefined
    tag=null
    if(frame){
      try{frame.contentWindow['ga-disable-'+id]=true}catch{}
      frame.remove()
      frame=null
    }
    last=buffer=visited=0
    entered=page=first=complete=false
    attempt=opened=converted=false
    recent.clear()
  }
  function fail(){stop();failed=true;status()}
  function deliver(){
    clearTimeout(delivery)
    delivery=undefined
    if(!tag||!accepted)return
    try{
      for(const [name,params] of pending)tag('event',name,{send_to:id,...params})
      pending.length=0
    }catch{fail()}
  }
  function send(name,params={}){
    if(!tag||!accepted||pending.length>=64)return
    pending.push([name,params])
    delivery??=setTimeout(deliver,0)
  }
  function worldEvent(name,params){
    send(name,{world_name:worlds[current],...params})
  }
  function tick(flush=false){
    if(!tag)return
    const now=performance.now()
    if(last&&entered)buffer+=Math.min(15000,now-last)
    last=0
    if((flush||buffer>=10000)&&buffer>=1){
      worldEvent('world_time',{active_ms:Math.floor(buffer)})
      buffer=0
    }
    if(!visible()){deliver();return}
    if(!tag)return
    if(!page){
      page=true
      send('page_view')
      send('experience_start')
    }
    if(current<0)return
    if(!entered){
      entered=true
      worldEvent('world_enter')
      visited|=1<<current
      if(visited===7&&!complete){complete=true;send('experience_complete')}
    }
    last=now
  }
  function handle(action,continuous,method){
    if(!entered||!visible()||!actions.has(action))return
    if(continuous){
      const key=action+method,now=performance.now(),prev=recent.get(key)
      recent.set(key,now)
      if(prev!==undefined&&now-prev<650)return
    }
    worldEvent('world_action',{action_name:action,input_method:method})
    if(method==='gesture'&&opened&&!converted){
      converted=true
      worldEvent('camera_converted')
    }
    if(method==='gesture'&&!first){
      first=true
      worldEvent('first_gesture',{action_name:action})
    }
  }
  observe((kind,index,method)=>{
    if(kind==='depart'){
      handle('switch_world',false,method)
      tick(true)
      current=-1;entered=false;last=buffer=0;recent.clear()
    }else if(kind==='arrive'){
      current=index;tick()
    }else if(kind==='attempt'){
      attempt=!!tag&&entered&&visible()
      if(attempt)worldEvent('camera_request')
    }else if(kind==='camera'&&tag&&visible()){
      const params={world_name:worlds[current]||'transition',paired:attempt?'yes':'no'}
      send('camera_open',params)
      if(!opened)send('camera_first_open',params)
      attempt=false
      opened=true
    }
  })
  function start(){
    if(frame||failed||!accepted||!visible())return
    try{
      // A dedicated empty document keeps automatic page/form events and
      // tag globals off the artwork. No app state is passed to the tag.
      const f=document.createElement('iframe')
      frame=f
      f.hidden=true
      f.title='Analytics'
      f.referrerPolicy='no-referrer'
      f.allow="camera 'none'; microphone 'none'"
      f.onload=()=>{
        if(frame!==f||!accepted)return
        try{
          const win=f.contentWindow,doc=f.contentDocument
          if(!doc.getElementById('morph-metrics'))return fail()
          const script=doc.createElement('script')
          win.dataLayer=[]
          function gtag(){win.dataLayer.push(arguments)}
          win.gtag=gtag
          gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',
            ad_user_data:'denied',ad_personalization:'denied'})
          gtag('js',new Date())
          gtag('config',id,{send_page_view:false,page_location:location.origin+'/',
            page_referrer:'',page_title:'MORPH',allow_google_signals:false,
            allow_ad_personalization_signals:false,cookie_prefix:'morph',cookie_domain:'none',
            cookie_path:'/',cookie_expires:2592000,cookie_update:false})
          script.async=true
          script.referrerPolicy='no-referrer'
          script.src='https://www.googletagmanager.com/gtag/js?id='+id
          script.onerror=()=>{if(frame===f)fail()}
          script.onload=()=>{
            if(frame!==f||!accepted)return
            clearTimeout(loading)
            tag=gtag
            attachMetrics(handle)
            tick()
            if(tag)timer=setInterval(()=>tick(),10000)
          }
          doc.head.append(script)
        }catch{fail()}
      }
      loading=setTimeout(()=>{if(frame===f&&!tag)fail()},12000)
      f.src=import.meta.env.BASE_URL+'metrics/'
      document.body.append(f)
    }catch{fail()}
  }
  function set(value,save){
    if(save)try{localStorage.setItem(pref,value)}catch{}
    accepted=value==='yes'
    failed=false
    if(!accepted){
      stop()
      try{
        for(const item of document.cookie.split(';')){
          const name=item.split('=')[0].trim()
          if(/^morph_+ga(?:_|$)/.test(name))document.cookie=name+'=; Max-Age=0; Path=/; Secure; SameSite=Lax'
        }
      }catch{}
    }else start()
    status()
  }
  yes.onclick=()=>set('yes',true)
  no.onclick=()=>set('no',true)
  window.addEventListener('storage',e=>{
    if(e.key===pref||e.key===null)set(choice(),false)
  })
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)start();tick(true)})
  window.addEventListener('pagehide',()=>{away=true;tick(true)})
  window.addEventListener('pageshow',e=>{
    away=false
    if(e.persisted)set(choice(),false)
    tick()
  })
  window.addEventListener('pointerdown',e=>inputSource(e.pointerType),true)
  window.addEventListener('click',e=>{
    if(e.detail===0)inputSource('keys')
    else if(e.pointerType)inputSource(e.pointerType)
  },true)
  window.addEventListener('keydown',()=>inputSource('keys'),true)
  const saved=choice()
  if(saved==='yes')set(saved,false)
  else status()
}
