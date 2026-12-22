import {lifecycle} from './metrics.js'
import {skeleton} from './overlay.js'
import wasmLoader from '@mediapipe/tasks-vision/vision_wasm_internal.js?url'
import wasmBinary from '@mediapipe/tasks-vision/vision_wasm_internal.wasm?url'

const messages={
  off:['Enable Camera','开启摄像头'],
  ask:['Hand tracking runs locally on your device. No video or landmarks are uploaded; anonymous stats only.','手势在本地识别，画面不上传，仅做匿名统计。'],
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
  const showPerf=new URLSearchParams(location.search).has('perf')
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
    if($('perfReadout')) $('perfReadout').hidden=!showPerf||state!=='open'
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
    s.dirty=false
    clearTimeout(s.expiry)
    overlay.clear()
    input.resetHands('suspended')
    tracked(false)
  }
  function close(reason='') {
    const s=session
    const wasLive=!!s?.reported
    const wasTrying=!!s&&!s.reported
    session=null
    state='off'
    error=reason
    if(wasTrying&&reason) lifecycle('camera_auth',reason)
    else if(wasLive) lifecycle('camera_close',reason||'user')
    if(s) {
      pause(s)
      clearTimeout(s.watch)
      stopTracks(s.stream)
      video.pause()
      video.srcObject=null
      if(s.detector) {
        try { s.detector.close() } catch {}
        s.detector=null
      }
    }
    view()
  }
  function schedule(s) {
    if(s!==session || !s.ready || document.hidden || s.frameId!=null || s.raf!=null) return
    if(video.requestVideoFrameCallback) {
      s.frameId=video.requestVideoFrameCallback((now,meta)=>processFrame(s,meta.mediaTime))
    } else {
      s.raf=requestAnimationFrame(()=>processFrame(s,video.currentTime))
    }
  }
  function processFrame(s,mediaTime) {
    s.frameId=s.raf=null
    if(s!==session || !s.ready || !s.detector || document.hidden) return
    if(import.meta.env.DEV) window.__morphPerf?.video.push(mediaTime)
    const minInterval=(touch.matches?.028:.014)+(s.inferMs>32?.014:0)
    if(video.readyState<2 || !video.videoWidth || s.mediaTime===mediaTime ||
      (mediaTime>s.mediaTime && mediaTime-s.mediaTime<minInterval)) {
      return schedule(s)
    }
    s.mediaTime=mediaTime
    const captureTime=performance.now()
    const ts=Math.max(captureTime,(s.lastTs||0)+1)
    s.lastTs=ts
    try {
      const {landmarks,worldLandmarks,handedness}=s.detector.detectForVideo(video,ts)
      const now=performance.now()
      const inferMs=Math.max(0,now-captureTime)
      const gap=s.lastResult?now-s.lastResult:0
      s.lastResult=now
      s.inferMs=s.count?s.inferMs*.8+inferMs*.2:inferMs
      s.lag=s.inferMs
      if(gap>0&&gap<1500)s.gap=s.gap?s.gap*.8+gap*.2:gap
      s.count=(s.count||0)+1
      if(s.count%4===0 && $('perfReadout')) {
        const fps=s.gap?Math.round(1000/s.gap):0
        const inf=Math.round(s.inferMs)
        const text=`${s.delegate}直连 ${fps}Hz · 推理${inf}ms`
        $('perfReadout').textContent=text
        window.__morphStats={delegate:s.delegate,direct:true,inferHz:fps,inferMs:inf,e2eMs:inf,w:video.videoWidth,h:video.videoHeight}
      }
      input.setGrace?.(Math.min(250,Math.max(150,(s.gap||0)*2.4)))
      const w=video.videoWidth,h=video.videoHeight
      const data={landmarks,worldLandmarks,handedness,time:captureTime,captureTime,epoch:s.epoch,inferMs}
      if(import.meta.env.DEV && window.__morphPerf) {
        window.__morphPerf.backend=s.delegate
        window.__morphPerf.result(data,true)
      }
      const hands=input.frame(data,now,w,h,captureTime)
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
    } catch {
      return retry(s)
    }
    schedule(s)
  }
  async function startDetector(s,delegate) {
    clearTimeout(s.watch)
    s.delegate=delegate
    s.watch=setTimeout(()=>{if(s===session && !s.ready) retry(s)},45000)
    try {
      const {HandLandmarker}=await import('@mediapipe/tasks-vision')
      if(s!==session) return
      const abs=p=>new URL(p,location.href).href
      const model=abs((import.meta.env.BASE_URL||'/')+'hand/hand_landmarker.task')
      const detector=await HandLandmarker.createFromOptions({
        wasmLoaderPath:abs(wasmLoader),
        wasmBinaryPath:abs(wasmBinary)
      },{
        baseOptions:{modelAssetPath:model,delegate},
        runningMode:'VIDEO',numHands:2,
        minHandDetectionConfidence:.45,minHandPresenceConfidence:.45,minTrackingConfidence:.45
      })
      if(s!==session) { try { detector.close() } catch {} return }
      clearTimeout(s.watch)
      s.detector=detector
      s.ready=true
      if(!s.reported){s.reported=true;lifecycle('camera');lifecycle('camera_auth','granted')}
      if(state!=='hidden') state='open'
      view()
      schedule(s)
    } catch {
      if(s===session) retry(s)
    }
  }
  function retry(s) {
    if(s!==session) return
    if(s.delegate!=='GPU') return close('model')
    const folded=state==='hidden'
    pause(s)
    if(s.detector) { try { s.detector.close() } catch {} s.detector=null }
    s.ready=false
    if(!folded) state='loading'
    view()
    startDetector(s,'CPU')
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
      startDetector(s,'GPU')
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
  $('cancel').onclick=()=>{if(state==='ask')lifecycle('camera_auth','cancel');close();$('enable').focus()}
  $('stop').onclick=()=>{close();$('enable').focus()}
  $('fold').onclick=()=>{state='hidden';overlay.clear();view();$('show').focus()}
  $('show').onclick=()=>{state='open';view();$('fold').focus()}
  document.addEventListener('visibilitychange',()=>{
    if(!session) return
    if(document.hidden) pause(session)
    else schedule(session)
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
