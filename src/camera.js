import {lifecycle} from './metrics.js'
import {skeleton} from './overlay.js'

const messages={
  off:['Enable Camera','开启摄像头'],
  ask:['Video only. Hand tracking runs on your device and no video is uploaded. Camera access does not enable analytics. See Analytics & privacy.','仅使用摄像头画面，手势在你的设备上识别，画面不会上传。开启摄像头不会自动同意统计。可在菜单「统计与隐私」中管理。'],
  allow:['Continue','继续开启'],cancel:['Cancel','取消'],
  waiting:['Allow video in your browser','请在浏览器中允许视频权限'],
  loading:['Loading hand model…','正在加载手部模型…'],
  stop:['Turn camera off','彻底关闭摄像头'],fold:['Hide preview · tracking stays on','隐藏预览，继续识别'],
  show:['Show camera preview','展开摄像头预览'],live:['LIVE','实时'],
  tracking:['Hand detected','已识别手部'],seeking:['Show your hand','请将手放入画面'],
  denied:['Camera access denied. Allow video in site settings or drag a petal.','摄像头权限被拒绝。可在网站设置中允许视频，或拖动花瓣。'],
  busy:['Camera busy or unavailable. Close other camera apps or drag a petal.','摄像头被占用或无法读取。请关闭其他相机应用，或拖动花瓣。'],
  missing:['No camera found. Connect a camera or drag a petal.','未找到摄像头。请连接设备，或拖动花瓣。'],
  model:['Hand model unavailable. Retry or drag a petal.','手部模型加载或运行失败。请重试，或拖动花瓣。'],
  unsupported:['Camera unavailable in this browser. Use localhost in Chrome or drag a petal.','当前浏览器无法使用摄像头。请在 Chrome 中打开本机地址，或拖动花瓣。']
}
const $=id=>document.getElementById(id)
const stopTracks=stream=>stream?.getTracks().forEach(track=>{track.onended=null;track.stop()})
export function setupCamera(input) {
  const box=$('camera'),video=$('feed'),overlay=skeleton($('bones'))
  let session=null,state='off',error='',informed=false
  const touch=matchMedia('(pointer:coarse)')
  touch.addEventListener('change',()=>view())
  const live=()=>state==='open'||state==='hidden'
  const tr=key=>messages[key][document.documentElement.lang==='en'?0:1]
  function label(id,key) {
    $(id).title=tr(key)
    $(id).setAttribute('aria-label',tr(key))
  }
  function view() {
    box.dataset.state=state
    $('enable').hidden=state!=='off'
    $('notice').hidden=state!=='ask'
    $('preview').hidden=!session?.stream
    $('stop').hidden=!session
    $('fold').hidden=state!=='open'
    $('show').hidden=state!=='hidden'
    $('live').hidden=state!=='open'
    $('pending').hidden=!['waiting','loading'].includes(state)
    $('enableText').textContent=tr('off')
    $('disclosure').textContent=tr('ask')
    $('allow').textContent=tr('allow')
    $('cancel').textContent=tr('cancel')
    $('liveText').textContent=tr('live')
    $('pending').textContent=$('pending').hidden?'':tr(state)
    $('cameraError').textContent=error?tr(error):''
    $('cameraError').hidden=!error
    label('enable','off')
    label('stop','stop')
    label('fold','fold')
    label('show','show')
    updateStatus()
  }
  function updateStatus() {
    const status=tr(box.dataset.tracked==='true'?'tracking':'seeking')
    $('live').title=status
    $('show').title=tr('show')+' · '+status
  }
  function tracked(found) {
    if(box.dataset.tracked===String(found)) return
    box.dataset.tracked=String(found)
    updateStatus()
  }
  function pause(s) {
    s.epoch++
    if(s.frameId!=null) video.cancelVideoFrameCallback?.(s.frameId)
    if(s.raf!=null) cancelAnimationFrame(s.raf)
    s.frameId=s.raf=null
    s.pending?.bitmap.close()
    s.pending=null
    clearTimeout(s.expiry)
    overlay.clear()
    input.resetHands('suspended')
    tracked(false)
  }
  function close(reason='') {
    const s=session
    session=null
    state='off'
    error=reason
    if(s) {
      pause(s)
      clearTimeout(s.watch)
      stopTracks(s.stream)
      video.pause()
      video.srcObject=null
      if(s.worker) {
        const worker=s.worker
        worker.onerror=null
        if(!s.ready) worker.terminate()
        else {
          const deadline=setTimeout(()=>worker.terminate(),350)
          worker.onmessage=e=>{
            if(e.data.type==='closed') {
              clearTimeout(deadline)
              worker.terminate()
            }
          }
          worker.postMessage({type:'close'})
        }
      }
    }
    view()
  }
  function schedule(s) {
    if(s!==session || !s.ready || document.hidden || s.frameId!=null || s.raf!=null) return
    if(video.requestVideoFrameCallback) {
      s.frameId=video.requestVideoFrameCallback((now,meta)=>capture(s,now,meta.mediaTime))
    } else {
      s.raf=requestAnimationFrame(now=>capture(s,now,video.currentTime))
    }
  }
  function send(s,frame) {
    s.busy=true
    s.w=frame.bitmap.width
    s.h=frame.bitmap.height
    if(import.meta.env.DEV && window.__morphPerf) {
      window.__morphPerf.sent(frame.mediaTime)
      frame.measure=true
    }
    s.worker.postMessage(frame,[frame.bitmap])
    // First few inferences compile shaders/graphs and can take longer on mobile.
    s.watch=setTimeout(()=>retry(s),(s.count||0)<3?12000:6000)
  }
  async function capture(s,now,mediaTime) {
    s.frameId=s.raf=null
    if(s!==session || document.hidden) return
    if(import.meta.env.DEV) window.__morphPerf?.video.push(mediaTime)
    const minInterval=(touch.matches?.042:.03)+(s.lag>70?.016:0)
    if(video.readyState<2 || s.mediaTime===mediaTime || (mediaTime>s.mediaTime && mediaTime-s.mediaTime<minInterval)) return schedule(s)
    s.mediaTime=mediaTime
    const epoch=s.epoch
    try {
      const vw=video.videoWidth,vh=video.videoHeight
      const maxW=touch.matches?320:384
      let bitmap
      if(vw>maxW&&vh>0){
        const resizeHeight=Math.max(1,Math.round(vh*(maxW/vw)))
        try{bitmap=await createImageBitmap(video,{resizeWidth:maxW,resizeHeight,resizeQuality:'low'})}
        catch{bitmap=await createImageBitmap(video)}
      }else bitmap=await createImageBitmap(video)
      if(s!==session || s.epoch!==epoch || document.hidden) {
        bitmap.close()
        return schedule(s)
      }
      const frame={type:'frame',bitmap,time:now,mediaTime,epoch}
      // One inference and at most one newer sample. Never build a backlog.
      if(s.busy) {
        s.pending?.bitmap.close()
        s.pending=frame
      } else send(s,frame)
      schedule(s)
    } catch {
      if(s===session) close('busy')
    }
  }
  function receive(s,data) {
    if(session!==s) return
    clearTimeout(s.watch)
    if(data.type==='error') return retry(s)
    if(data.type==='ready') {
      s.ready=true
      if(!s.reported){s.reported=true;lifecycle('camera')}
      if(state!=='hidden') state='open'
      view()
    } else {
      s.busy=false
      const {w,h}=s
      const now=performance.now()
      // Track how slow the model currently is. A slow model (a busy GPU or CPU) must
      // delay the hand a little, not throw every result away and lose tracking.
      const lag=now-data.time,gap=s.lastResult?now-s.lastResult:0
      s.lastResult=now
      s.lag=s.count?s.lag*.85+lag*.15:lag
      if(gap>0&&gap<1500)s.gap=s.gap?s.gap*.85+gap*.15:gap
      s.count=(s.count||0)+1
      const stale=Math.min(250,Math.max(150,s.lag*1.6+20))
      input.setGrace?.(Math.min(250,Math.max(150,(s.gap||0)*2.4)))
      const current=data.epoch===s.epoch && !document.hidden && lag<stale
      if(import.meta.env.DEV && window.__morphPerf && data.inferMs!=null) {
        window.__morphPerf.backend=s.delegate
        window.__morphPerf.result(data,current)
      }
      if(s.pending) {
        const frame=s.pending
        s.pending=null
        // If we've missed two camera periods, wait for a fresh image.
        if(now-frame.time>70 || frame.epoch!==s.epoch) frame.bitmap.close()
        else send(s,frame)
      }
      if(current) {
        const hands=input.frame(data,now,w,h)
        tracked(hands.length>0)
        s.paintWidth=w
        s.paintHeight=h
        clearTimeout(s.expiry)
        if(input.hands.length) s.expiry=setTimeout(()=>{
          if(s!==session) return
          input.expire(performance.now())
          tracked(false)
          overlay.clear()
        },Math.min(265,Math.max(165,(s.gap||0)*2.4+15)))
      }
    }
    schedule(s)
  }
  function startWorker(s,delegate) {
    clearTimeout(s.watch)
    s.delegate=delegate
    const worker=new Worker(new URL('./hand.worker.js',import.meta.url),{type:'module'})
    s.worker=worker
    worker.onerror=()=>{if(worker===s.worker) retry(s)}
    worker.onmessage=e=>{if(worker===s.worker) receive(s,e.data)}
    s.watch=setTimeout(()=>retry(s),45000)
    worker.postMessage({type:'init',delegate,model:new URL((import.meta.env.BASE_URL||'/')+'hand/hand_landmarker.task',location.href).href})
  }
  function retry(s) {
    if(s!==session) return
    if(s.delegate!=='GPU') return close('model')
    // Reinitialize in a new JS realm so a failed GPU context cannot be reused.
    const folded=state==='hidden'
    pause(s)
    s.worker.terminate()
    s.busy=s.ready=false
    if(!folded) state='loading'
    view()
    try { startWorker(s,'CPU') } catch { close('model') }
  }
  async function open() {
    if(session) return
    lifecycle('attempt')
    if(!navigator.mediaDevices?.getUserMedia) return close('unsupported')
    const s={epoch:0}
    session=s
    state='waiting'
    error=''
    view()
    try {
      const stream=await navigator.mediaDevices.getUserMedia({
        audio:false,video:{facingMode:'user',width:{ideal:640},height:{ideal:480},frameRate:{ideal:30,max:30}}
      })
      if(s!==session) return stopTracks(stream)
      s.stream=stream
      const track=stream.getVideoTracks()[0]
      if(!track || track.readyState==='ended') return close('missing')
      track.onended=()=>{if(s===session) close('busy')}
      state='loading'
      video.muted=true
      video.playsInline=true
      video.srcObject=stream
      view()
      s.watch=setTimeout(()=>{if(session===s) close('model')},30000)
      await video.play()
      if(s!==session) return
      if(!('createImageBitmap' in window)) return close('unsupported')
      startWorker(s,'OffscreenCanvas' in window?'GPU':'CPU')
    } catch(e) {
      if(s!==session) return
      const reason={NotAllowedError:'denied',SecurityError:'denied',NotFoundError:'missing',
        OverconstrainedError:'missing',NotReadableError:'busy',AbortError:'busy'}[e.name]
      close(reason || (s.stream?'model':'busy'))
    }
  }
  $('enable').onclick=()=>{
    if(informed) return open()
    state='ask'
    error=''
    view()
    $('allow').focus()
  }
  $('allow').onclick=()=>{informed=true;open()}
  $('cancel').onclick=$('stop').onclick=()=>{close();$('enable').focus()}
  $('fold').onclick=()=>{state='hidden';overlay.clear();view();$('show').focus()}
  $('show').onclick=()=>{state='open';view();$('fold').focus()}
  document.addEventListener('visibilitychange',()=>{
    if(!session) return
    if(document.hidden) {
      if(session.busy) clearTimeout(session.watch)
      pause(session)
    } else {
      const s=session
      if(s.busy) s.watch=setTimeout(()=>retry(s),4000)
      schedule(s)
    }
  })
  window.addEventListener('pagehide',()=>close())
  if(import.meta.hot) import.meta.hot.dispose(()=>close())
  view()
  function previewing() { return state==='open' && !document.hidden }
  function draw() {
    if(!previewing() || !session.paintWidth) return
    if(import.meta.env.DEV && window.__morphPerf && input.hands.some(h=>!h.missing)) window.__morphPerf.skeleton++
    overlay.draw(input.hands,session.paintWidth,session.paintHeight)
  }
  // Smoothed capture-to-result delay in ms; 0 until the model has produced enough results.
  function lag() { return live() && session?.ready && session.count>6 ? session.lag : 0 }
  return {view,previewing,draw,lag}
}
