import {HandLandmarker} from '@mediapipe/tasks-vision'
import loader from '@mediapipe/tasks-vision/vision_wasm_module_internal.js?url'
import binary from '@mediapipe/tasks-vision/vision_wasm_module_internal.wasm?url'

// Only this dedicated worker is restricted. Reject cross-origin telemetry
// before it reaches the network, even if serving without the Vite headers.
const localFetch=self.fetch.bind(self)
self.fetch=async (resource,options)=>{
  const url=new URL(resource instanceof Request?resource.url:resource,self.location.href)
  const method=options?.method || (resource instanceof Request?resource.method:'GET')
  if(url.origin!==self.location.origin || method!=='GET') {
    console.info('MORPH blocked non-local or non-GET inference request',url.origin)
    throw new TypeError('Only local model assets are allowed')
  }
  return localFetch(resource,{...options,redirect:'error'})
}
// Emscripten writes TFLite diagnostics (including INFO) to stderr.
self.Module={printErr(line){
  if(String(line).startsWith('INFO:')) console.info(line)
  else console.error(line)
}}

let detector
const absolute=path=>new URL(path,self.location.origin).href
self.onmessage=async ({data})=>{
  try {
    if(data.type==='init') {
      detector=await HandLandmarker.createFromOptions({
        wasmLoaderPath:absolute(loader), wasmBinaryPath:absolute(binary)
      },{
        baseOptions:{modelAssetPath:data.model||absolute('/hand/hand_landmarker.task'),delegate:data.delegate},
        runningMode:'VIDEO',numHands:2,
        minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.5
      })
      self.postMessage({type:'ready'})
    } else if(data.type==='close') {
      detector?.close()
      self.postMessage({type:'closed'})
      self.close()
    } else {
      const timing=import.meta.env.DEV && data.measure
      const begin=timing?performance.now():0
      const {landmarks,worldLandmarks,handedness}=detector.detectForVideo(data.bitmap,data.time)
      self.postMessage({type:'result',landmarks,worldLandmarks,handedness,time:data.time,epoch:data.epoch,
        ...(timing?{inferMs:performance.now()-begin}:{})})
    }
  } catch(error) {
    self.postMessage({type:'error',message:String(error)})
  } finally {
    data.bitmap?.close()
  }
}
