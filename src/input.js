export function controls(canvas){
  const pose={x:0,y:0}
  let last
  canvas.onpointerdown=e=>{
    canvas.setPointerCapture(e.pointerId)
    last=e
  }
  canvas.onpointermove=e=>{
    if(last?.pointerId!==e.pointerId)return
    pose.y+=(e.clientX-last.clientX)*.009
    pose.x+=(e.clientY-last.clientY)*.009
    last=e
  }
  canvas.onlostpointercapture=canvas.onpointercancel=()=>{last=null}
  document.querySelector('#left').onclick=()=>pose.y-=.4
  document.querySelector('#right').onclick=()=>pose.y+=.4
  document.querySelector('#reset').onclick=()=>{pose.x=pose.y=0}
  return pose
}
