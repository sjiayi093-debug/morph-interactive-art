import {Gestures} from './gestures.js'

// Mouse/touch owns the scene from down to up. Camera tracking resumes
// from a fresh pose so movement made during a drag is never replayed.
export function controls(canvas) {
  const pose={x:0,y:0,roll:0,scale:1}
  const events=new EventTarget()
  const active=new Map()
  const dots=[document.querySelector('#tip1'),document.querySelector('#tip2')]
  const pins=new Set()
  function emit(name,data) {
    events.dispatchEvent(new CustomEvent(name,{detail:data}))
  }
  const gestures=new Gestures(emit)
  events.addEventListener('rotationChange',({detail:d})=>{
    pose.x+=d.dx
    pose.y+=d.dy
    // Image angles increase clockwise, Three.js positive Z turns counterclockwise.
    pose.roll-=d.roll
  })
  events.addEventListener('zoomChange',({detail:d})=>{
    pose.scale=Math.max(.52,Math.min(1.48,pose.scale*d.scale))
  })
  events.addEventListener('pinchStart',e=>pins.add(e.detail.id))
  events.addEventListener('pinchEnd',e=>pins.delete(e.detail.id))
  function display() {
    dots.forEach((dot,i)=>{
      const h=gestures.hands[i]
      dot.hidden=!h
      if(!h) return
      dot.style.transform='translate3d('+h.index.x*innerWidth+'px,'+h.index.y*innerHeight+'px,0)'
      dot.classList.toggle('pinched',pins.has(h.id))
    })
  }
  function resetHands(reason) {
    gestures.reset(reason)
    display()
  }
  function point(e) { return {x:e.clientX/innerWidth,y:e.clientY/innerHeight} }
  function pointerData(e) {return {source:e.pointerType,id:'p'+e.pointerId,point:point(e)}}
  function span() {
    const [a,b]=active.values()
    return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)
  }
  canvas.onpointerdown=e=>{
    if(e.button!==0 || active.size>=2) return
    if(!active.size) resetHands('pointer')
    else emit('pinchEnd',pointerData(active.values().next().value))
    canvas.setPointerCapture(e.pointerId)
    active.set(e.pointerId,e)
    if(active.size===1) emit('pinchStart',pointerData(e))
  }
  canvas.onpointermove=e=>{
    const last=active.get(e.pointerId)
    if(!last) return
    const before=active.size===2?span():0
    active.set(e.pointerId,e)
    const data=pointerData(e)
    emit('pointerMove',data)
    if(active.size===2) {
      if(before>10 && span()>10) emit('zoomChange',{...data,scale:span()/before})
      return
    }
    emit('pinchMove',data)
    emit('rotationChange',{...data,dx:(e.clientY-last.clientY)*.009,dy:(e.clientX-last.clientX)*.009,roll:0})
  }
  function end(e) {
    if(!active.delete(e.pointerId)) return
    if(active.size) emit('pinchStart',pointerData(active.values().next().value))
    else emit('pinchEnd',pointerData(e))
  }
  canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=end
  function cancel(reason) {
    for(const e of [...active.values()]) {
      if(canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId)
      end(e)
    }
    resetHands(reason)
  }
  window.addEventListener('blur',()=>cancel('blur'))
  for(const [selector,dy] of [['#left',-.4],['#right',.4]]) {
    document.querySelector(selector).onclick=()=>{
      if(!active.size) emit('rotationChange',{source:'button',dx:0,dy,roll:0})
    }
  }
  document.querySelector('#reset').onclick=()=>{
    cancel('reset')
    Object.assign(pose,{x:0,y:0,roll:0,scale:1})
  }
  return {pose,events,resetHands,
    expire(now) { gestures.expire(now);display() },
    frame(result,time,w,h) {
      if(active.size) return []
      const hands=gestures.frame(result,time,w,h)
      display()
      return hands
    }
  }
}
