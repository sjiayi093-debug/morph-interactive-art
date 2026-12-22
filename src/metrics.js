// App-side boundary. Only fixed action/reason names and source categories cross it.
// No coordinates, landmarks, video frames or personal identifiers ever pass through.
let sink=null,failSink=null,source='unknown'
export function attachMetrics(fn,onFail=null){sink=fn;failSink=onFail;source='unknown'}
export function method(value=source){
  switch(value){
    case 'hand': return 'gesture'
    case 'touch': return 'touch'
    case 'mouse': case 'wheel': case 'pen': return 'mouse'
    case 'keys': return 'keyboard'
    default: return 'unknown'
  }
}
export function inputSource(value){if(sink||failSink)source=value}
export function play(action,continuous=false,origin=source){
  if(!sink)return
  try{sink(action,continuous,method(origin))}catch{/* Optional analytics must never block input. */}
}
export function fail(reason,origin='hand'){
  if(!failSink)return
  try{failSink(reason,method(origin))}catch{/* Optional analytics must never block input. */}
}
let observer=null
export function observe(fn){observer=fn}
export function lifecycle(kind,detail){
  try{observer?.(kind,detail,method())}catch{/* Keep the world and camera independent. */}
}
export function currentSource(){return source}
