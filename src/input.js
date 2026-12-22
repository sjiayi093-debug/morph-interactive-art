import {inputSource} from './metrics.js'
import {follow,advanceHand} from './motion.js'
import {Gestures} from './gestures.js'

// Mouse/touch owns the scene from down to up. Camera tracking resumes
// from a fresh pose so movement made during a drag is never replayed.
export function controls(canvas,{pullOnly=false,expressive=false,handRotation=true}={}) {
  const pose={x:0,y:0,roll:0,scale:1}
  const shown={...pose}
  let mode=0,locked=false
  function rebase(next) {
    if(next===mode) return
    if(mode===1) pose.roll=shown.roll
    if(mode===2) pose.scale=shown.scale
    mode=next
  }
  function advance(dt,preview=false,now=null) {
    if(gestures.hands.length) {
      for(const h of gestures.hands) advanceHand(h,dt,preview,now)
      display()
    }
    shown.x=pose.x
    shown.y=pose.y
    shown.roll=mode===1?follow(shown.roll,pose.roll,dt,.034):pose.roll
    shown.scale=mode===2?follow(shown.scale,pose.scale,dt,.024):pose.scale
  }
  const events=new EventTarget()
  const active=new Map()
  const dots=[document.querySelector('#tip1'),document.querySelector('#tip2')]
  const lastDots=dots.map(()=>({}))
  function emit(name,data) {
    if(locked)return
    if(name==='handSample')inputSource('hand')
    else if(data.source)inputSource(data.source)
    events.dispatchEvent(new CustomEvent(name,{detail:data}))
  }
  const gestures=new Gestures(emit,{expressive,handRotation})
  events.addEventListener('rotationChange',({detail:d})=>{
    if(pullOnly) return
    pose.x+=d.dx
    pose.y+=d.dy
    // Image angles increase clockwise, Three.js positive Z turns counterclockwise.
    pose.roll-=d.roll
  })
  events.addEventListener('zoomChange',({detail:d})=>{
    if(pullOnly) return
    pose.scale=Math.max(.52,Math.min(1.48,pose.scale*d.scale))
  })
  events.addEventListener('trackingLost',()=>rebase(0))
  function display() {
    if(pullOnly) return // The world owns its single surface feedback point.
    for(let i=0;i<dots.length;i++) {
      const dot=dots[i],h=gestures.hands[i],last=lastDots[i]
      if(dot.hidden!==!h) dot.hidden=!h
      if(!h) continue
      const p=h.screen[8]
      const x=(1-p.x)*innerWidth,y=p.y*innerHeight
      if(last.x!==x || last.y!==y) {
        dot.style.transform='translate3d('+x+'px,'+y+'px,0)'
        last.x=x
        last.y=y
      }
      if(last.pinched!==h.pinched) {
        dot.classList.toggle('pinched',h.pinched)
        last.pinched=h.pinched
      }
    }
  }
  function resetHands(reason) {
    rebase(0)
    gestures.reset(reason)
    display()
  }
  function point(e) { return {x:e.clientX/innerWidth,y:e.clientY/innerHeight} }
  function pointerData(e) {return {source:e.pointerType,id:'p'+e.pointerId,point:point(e)}}
  function span() {
    const [a,b]=active.values()
    return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)
  }
  let orbit=false,twoPetals=false
  if(expressive)canvas.onwheel=e=>{
    e.preventDefault()
    if(!active.size)emit('zoomChange',{source:'wheel',scale:Math.exp(-Math.max(-90,Math.min(90,e.deltaY))*.0024)})
  }
  canvas.onpointerdown=e=>{
    if(locked||e.button!==0 || active.size>=(pullOnly&&!expressive?1:2)) return
    if(!active.size) resetHands('pointer')
    else if(!twoPetals)emit('pinchEnd',{...pointerData(active.values().next().value),interrupted:true})
    canvas.setPointerCapture(e.pointerId)
    active.set(e.pointerId,e)
    orbit=expressive&&(e.shiftKey||(active.size>1&&!twoPetals))
    if((active.size===1||twoPetals)&&!orbit) emit('pinchStart',pointerData(e))
  }
  canvas.onpointermove=e=>{
    const last=active.get(e.pointerId)
    if(!last) {
      if(pullOnly && !active.size && e.pointerType!=='touch' && !gestures.hands.length)
        emit('pointerMove',pointerData(e))
      return
    }
    const before=active.size===2?span():0
    active.set(e.pointerId,e)
    const data=pointerData(e)
    emit('pointerMove',data)
    if(active.size===2&&!twoPetals) {
      if(before>10 && span()>10) emit('zoomChange',{...data,scale:span()/before})
      return
    }
    if(orbit){emit('rotationChange',{...data,dy:(e.clientX-last.clientX)*.008});return}
    emit('pinchMove',data)
    if(!pullOnly) emit('rotationChange',{...data,dx:(e.clientY-last.clientY)*.009,dy:(e.clientX-last.clientX)*.009,roll:0})
  }
  if(pullOnly) canvas.onpointerleave=()=>{
    if(!active.size && !gestures.hands.length) emit('inputReset',{reason:'leave'})
  }
  function end(e) {
    if(!active.delete(e.pointerId)) return
    if(twoPetals){emit('pinchEnd',pointerData(e));return}
    if(active.size&&expressive)return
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
  if(!pullOnly) for(const [selector,dy] of [['#left',-.4],['#right',.4]]) {
    document.querySelector(selector).onclick=()=>{
      if(!active.size) emit('rotationChange',{source:'button',dx:0,dy,roll:0})
    }
  }
  document.querySelector('#reset').onclick=()=>{
    cancel('reset')
    Object.assign(pose,{x:0,y:0,roll:0,scale:1})
  }
  return {pose,shown,advance,events,resetHands,
    lock(on){locked=on},
    setHandRotation(on){gestures.setHandRotation(on)},
    setEasyZoom(on){gestures.easyZoom=!!on},
    setGrace(ms){gestures.config.grace=ms},
    dualTouch(enabled){if(!active.size)twoPetals=enabled},
    get touching(){return !!active.size},
    get hands() { return gestures.hands },
    expire(now) { gestures.expire(now);rebase(0);display() },
    frame(result,time,w,h,captureTime=time) {
      if(locked||active.size) return []
      const hands=gestures.frame(result,time,w,h,captureTime)
      if(expressive)emit('handSample',{hands:gestures.hands,time})
      if(pullOnly && hands.length!==gestures.hands.length) {
        // Break the lock on the first missing detection. The underlying tracker
        // still keeps its grace period, so a closed pinch cannot relatch.
        if(expressive)emit('handInterrupted',{ids:gestures.hands.filter(h=>h.missing).map(h=>h.id)})
        else emit('inputReset',{reason:'interrupted'})
      }
      rebase(hands.length===gestures.hands.length?hands.length:0)
      if(!gestures.hands.length) display()
      return hands
    }
  }
}
