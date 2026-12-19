import test from 'node:test'
import assert from 'node:assert/strict'
import {OrthographicCamera} from 'three'
import {couture} from '../src/couture.js'
import {bindPull} from '../src/bindPull.js'

const TAU=Math.PI*2
const wait=ms=>new Promise(r=>setTimeout(r,ms))
const pace=()=>wait(9)

function rig(){
  const camera=new OrthographicCamera(0,1672,0,-941,1,4000)
  camera.position.z=1800
  globalThis.innerWidth=1280;globalThis.innerHeight=720
  const log=[]
  const sound={space(){},cue(k){log.push(k)},pluck(){},burst(){},tier(){},strike(){},release(){},tension(){}}
  const marker=()=>({hidden:true,style:{},classList:{toggle(){},contains(){return false},remove(){}}})
  const world=couture(camera,sound,marker(),marker())
  const events=new EventTarget()
  const pull=bindPull(events,world,sound)
  const send=(type,point,id='h1',source='hand',extra={})=>events.dispatchEvent(new CustomEvent(type,{detail:{id,source,point,...extra}}))
  const pointMove=(id,point,source='hand')=>send('pointerMove',point,id,source,source==='hand'?{hand:{aiming:true}}:{})
  let t=0
  const advance=(n=1,dt=1/60)=>{for(let i=0;i<n;i++){t+=dt;world.update(t,dt)}}
  world.update(0,1/60)
  return {world,events,pull,send,pointMove,advance,log}
}
const circle=()=>{
  const cx=.94,cy=.13,rx=.028,ry=.028*1280/720,steps=48
  const pt=a=>({x:cx+rx*Math.cos(a),y:cy+ry*Math.sin(a)})
  return {pt,steps}
}

test('S3.7 synthetic: a complete closed index-finger circle triggers one full turn to the front; no live spin',async()=>{
  const {world,pointMove,advance}=rig()
  const {pt,steps}=circle()
  const run=async(dir=1,midCheck=null)=>{
    pointMove('h1',pt(0))
    for(let i=1;i<=steps;i++){
      pointMove('h1',pt(dir*i/steps*TAU))
      advance(1,1/30)
      if(i===24&&midCheck)midCheck()
      await pace()
    }
  }
  // While drawing, the flower must stay completely still.
  let midAngle=null,midCircling=null
  await run(1,()=>{midAngle=world.pose.angle;midCircling=world.circling})
  assert.ok(Math.abs(midAngle)<1e-9,'flower does not rotate while the circle is being drawn')
  assert.equal(midCircling,true,'progress is tracked while drawing')
  assert.equal(world.circling,true,'the completed loop starts the automatic turn')
  assert.equal(world.circleDir,1,'turn direction is clockwise')
  assert.deepEqual(world.locks,[null,null],'pointing never grabs petals')
  // Immediately drawing another loop without a pause is ignored (re-arm)
  // while the automatic turn settles to the exact front.
  await run(1)
  advance(120)
  assert.ok(Math.abs(world.pose.angle-TAU)<1e-6,`no second turn before re-arm and exact front 2π, got ${world.pose.angle}`)
  assert.equal(world.circleSettling,false)
  assert.equal(world.circling,false)
  assert.equal(world.circleDir,0,'direction highlight ends with the turn')
  // Pause ~250 ms with a stationary finger, then a new closed loop is accepted.
  pointMove('h1',pt(0));advance(2)
  await wait(280)
  pointMove('h1',pt(0));advance(1)
  await run(1)
  advance(120)
  assert.ok(Math.abs(world.pose.angle-2*TAU)<1e-6,`second full loop turns another 2π, got ${world.pose.angle}`)
  // Re-arm via leaving the pointing gesture, then draw counter-clockwise.
  world.setIntent('READY');world.setIntent('AIMING');advance(2)
  await run(-1)
  assert.equal(world.circleDir,-1,'counter-clockwise turn reports negative direction')
  world.setIntent('READY') // stop pointing while the automatic turn finishes
  advance(120)
  assert.ok(Math.abs(world.pose.angle-TAU)<1e-6,`counter-clockwise full loop settles to the front, got ${world.pose.angle}`)
})

test('S3.7 synthetic: incomplete arcs never turn the flower; aiming, plucking, hand-pinch and ribbon keep priority; mouse circles need a full closed loop',async()=>{
  const {world,send,pointMove,advance}=rig()
  const {pt,steps}=circle()
  // Small arc below the visible progress threshold: no rotation.
  pointMove('h1',pt(0))
  for(let i=1;i<=4;i++){pointMove('h1',pt(i/4*.22));advance(1,1/30)}
  advance(20)
  assert.ok(Math.abs(world.pose.angle)<.001,'short arc does not rotate')
  world.setIntent('READY')
  // Straight line in empty space: no rotation.
  for(let i=1;i<=12;i++){pointMove('h1',{x:.86+i*.006,y:.06});advance(1,1/30)}
  world.setIntent('READY');advance(20);world.setIntent('AIMING')
  assert.ok(Math.abs(world.pose.angle)<.001,'straight pointing does not rotate')
  // A half loop that stops before closing never rotates the flower.
  pointMove('h1',pt(0))
  for(let i=1;i<=24;i++){pointMove('h1',pt(i/steps*TAU));advance(1,1/30);await pace()}
  assert.equal(world.circling,true,'progress ring/hint is active while drawing')
  assert.ok(Math.abs(world.pose.angle)<1e-9,'flower still does not move during a partial loop')
  world.setIntent('READY')
  advance(120)
  assert.ok(Math.abs(world.pose.angle)<.001,'partial loop stops without any rotation')
  // A single hand empty pinch + circular movement must NOT rotate (pure index only).
  send('pinchStart',pt(0),'h2','hand')
  for(let i=1;i<=30;i++){send('pinchMove',pt(i/30*TAU),'h2','hand');advance(1,1/30)}
  send('pinchEnd',pt(0),'h2','hand');advance(30)
  assert.ok(Math.abs(world.pose.angle)<.001,'hand pinch does not rotate the flower')
  // Hovering a petal keeps petal priority.
  world.setIntent('AIMING')
  world.hover({x:.18,y:.62},'probe');advance(3)
  assert.ok(world.hovered,'petal is hovered')
  for(let i=1;i<=24;i++){
    const a=i/24*TAU
    pointMove('h3',{x:.18+.02*Math.cos(a),y:.62+.02*Math.sin(a)});advance(1,1/30)
  }
  world.setIntent('READY');advance(20)
  assert.ok(Math.abs(world.pose.angle)<.001,'circle over a hovered petal does not rotate')
  world.hover(null,'probe')
  // Two empty pinches still start the ribbon; moving them in circles does not rotate.
  send('pinchStart',{x:.05,y:.05},'a','hand')
  send('pinchStart',{x:.95,y:.05},'b','hand')
  assert.equal(world.ribbonActive,true)
  for(let i=1;i<=30;i++){
    const a=i/30*TAU
    send('pinchMove',{x:.06+.03*Math.cos(a),y:.05+.03*Math.sin(a)},'a','hand')
    send('pinchMove',{x:.96+.02*Math.cos(a),y:.05+.03*Math.sin(a)},'b','hand')
    advance(1,1/30)
  }
  assert.ok(Math.abs(world.pose.angle)<.001,'ribbon suppresses circle rotation')
  send('pinchEnd',{x:.06,y:.05},'a','hand');send('pinchEnd',{x:.96,y:.05},'b','hand');advance(60)
  assert.equal(world.ribbonActive,false)
  // Mouse fallback: a partial drag arc does nothing; a full closed drag circle turns once to front.
  send('pinchStart',pt(0),'p1','mouse')
  for(let i=1;i<=18;i++){send('pinchMove',pt(i/steps*TAU),'p1','mouse');advance(1,1/30);await pace()}
  send('pinchEnd',pt(18/steps*TAU),'p1','mouse');advance(40)
  assert.ok(Math.abs(world.pose.angle)<.001,'partial mouse arc does not rotate')
  send('pinchStart',pt(0),'p1','mouse')
  for(let i=1;i<=48;i++){send('pinchMove',pt(i/48*TAU),'p1','mouse');advance(1,1/30);await pace()}
  assert.equal(world.circleSettling,true,'full mouse circle starts the automatic turn')
  // Continuing to drag after the completed loop does not start another turn.
  for(let i=1;i<=24;i++){send('pinchMove',pt(i/48*TAU),'p1','mouse');advance(1,1/30)}
  send('pinchEnd',pt(0),'p1','mouse');advance(150)
  const front1=world.pose.angle
  assert.ok(Math.abs(front1-TAU)<1e-5,`mouse full circle settles to front 2π, got ${front1}`)
  // New press counts as a new round.
  send('pinchStart',pt(0),'p1','mouse')
  for(let i=1;i<=48;i++){send('pinchMove',pt(i/48*TAU),'p1','mouse');advance(1,1/30);await pace()}
  send('pinchEnd',pt(0),'p1','mouse');advance(150)
  assert.ok(Math.abs(world.pose.angle-2*TAU)<1e-5,`new mouse press turns another full loop to front, got ${world.pose.angle}`)
  // Mid-circle reset clears tracking/progress and leaves the flower at the opening angle.
  world.setIntent('AIMING');advance(2)
  pointMove('h1',pt(0))
  for(let i=1;i<=14;i++){pointMove('h1',pt(i/steps*TAU));advance(1,1/30)}
  assert.equal(world.circling,true)
  world.reset()
  assert.equal(world.circling,false)
  advance(120)
  assert.ok(Math.abs(world.pose.angle)<.002,'reset restores opening angle')
})
