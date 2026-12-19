import test from 'node:test'
import assert from 'node:assert/strict'
import {controls} from '../src/input.js'

// DOM and pointer events below are synthetic. No camera or video is involved.
test('synthetic: hand, mouse and two-touch gestures share one pose and never fight',()=>{
  const nodes=new Map()
  globalThis.window=new EventTarget()
  globalThis.document={querySelector(key){
    if(!nodes.has(key)) nodes.set(key,{style:{},classList:{toggle(){}}})
    return nodes.get(key)
  }}
  globalThis.innerWidth=1000
  globalThis.innerHeight=800
  const canvas={setPointerCapture(){},hasPointerCapture(){return false}}
  const {pose,shown,advance,events,frame}=controls(canvas)
  const seen=[]
  for(const type of ['pinchStart','pinchMove','pinchEnd','pointerMove','trackingLost',
    'trackingRestored','rotationChange','zoomChange','inputReset']){
    events.addEventListener(type,e=>seen.push([type,e.detail.source]))
  }
  function turn(t,x){
    const p=Array.from({length:21},()=>({x:.45,y:.4,z:0}))
    p[0]={x,y:.6,z:0}
    p[5].x=.5;p[17].x=.4
    return frame({landmarks:[p]},t,640,480)
  }
  function point(id,x,y,type='mouse'){
    return {pointerId:id,pointerType:type,button:0,clientX:x,clientY:y}
  }
  turn(0,.45);turn(35,.48)
  assert.ok(pose.roll<0)
  advance(1000/60)
  assert.ok(shown.roll<0 && shown.roll>pose.roll)
  // Pointer takeover cancels the unapplied remainder at the last displayed pose.
  const roll=shown.roll
  canvas.onpointerdown(point(1,400,300))
  assert.equal(turn(70,.52).length,0)
  assert.equal(pose.roll,roll)
  advance(1000/60)
  assert.equal(shown.roll,roll)
  canvas.onpointermove(point(1,500,340))
  assert.ok(Math.abs(pose.y-.9)<1e-6)
  canvas.onpointerup(point(1,500,340))
  turn(105,.35)
  assert.equal(pose.roll,roll)
  canvas.onpointerdown(point(2,400,300,'touch'))
  canvas.onpointerdown(point(3,600,300,'touch'))
  const old=pose.y
  canvas.onpointermove(point(3,650,300,'touch'))
  assert.equal(pose.y,old)
  assert.equal(pose.scale,1.25)
  canvas.onpointercancel(point(3,650,300,'touch'))
  canvas.onpointerup(point(2,400,300,'touch'))
  assert.equal(new Set(seen.map(e=>e[0])).size,9)
  assert.equal(seen.filter(e=>e[0]==='pinchStart').length,seen.filter(e=>e[0]==='pinchEnd').length)
  nodes.get('#reset').onclick()
  assert.deepEqual(pose,{x:0,y:0,roll:0,scale:1})
})
