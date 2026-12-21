// App-side boundary. Only fixed action names and source categories cross it.
let sink=null,source='unknown'
export function attachMetrics(fn){sink=fn;source='unknown'}
export function method(value=source){
  switch(value){
    case 'hand': return 'gesture'
    case 'touch': return 'touch'
    case 'mouse': case 'wheel': case 'pen': return 'mouse'
    case 'keys': return 'keyboard'
    default: return 'unknown'
  }
}
export function inputSource(value){if(sink)source=value}
export function play(action,continuous=false,origin=source){
  if(!sink)return
  try{sink(action,continuous,method(origin))}catch{/* Optional analytics must never block input. */}
}
let observer=null
export function observe(fn){observer=fn}
export function lifecycle(kind,index){
  try{observer?.(kind,index,method())}catch{/* Keep the world and camera independent. */}
}
export function currentSource(){return source}
