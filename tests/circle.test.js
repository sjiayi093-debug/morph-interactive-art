import test from 'node:test'
import assert from 'node:assert/strict'
import {OrthographicCamera} from 'three'
import {couture} from '../src/couture.js'
import {bindPull} from '../src/bindPull.js'

const TAU=Math.PI*2
const wait=ms=>new Promise(r=>setTimeout(r,ms))
const pace=()=>wait(8)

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
const C1={x:.94,y:.13},C2={x:.06,y:.13},RX=.028,RY=.028*1280/720,STEPS=40
const pt=(c,a)=>({x:c.x+RX*Math.cos(a),y:c.y+RY*Math.sin(a)})
// Move both index hands together around their own blank circles.
const both=async(env,angle,dirTrack)=>{
  env.pointMove('h1',pt(C1,angle));env.pointMove('h2',pt(C2,angle))
  env.advance(1,1/30);await pace()
}
const settle=async(env)=>{
  await wait(230)
  env.advance(1,1/60) // update notices the circling stopped and starts the front settle
  env.advance(140)
}

test('S3.7 synthetic: single index finger never turns; two same-direction index circles turn live, then settle to the front and can turn again immediately',async()=>{
  const env=rig(),{world,pointMove,advance}=env
  // Single-hand full clockwise loop: no rotation, no circling state.
  pointMove('h1',pt(C1,0))
  for(let i=1;i<=STEPS;i++){pointMove('h1',pt(C1,i/STEPS*TAU));advance(1,1/30);await pace()}
  assert.ok(Math.abs(world.pose.angle)<1e-9,'single index finger never rotates the flower')
  assert.equal(world.circling,false,'single index finger shows no circle state')
  assert.equal(world.circleDir,0)
  world.setIntent('READY');world.setIntent('AIMING');advance(2)
  // Both hands clockwise: the flower turns live during the circles.
  env.pointMove('h1',pt(C1,0));env.pointMove('h2',pt(C2,0));advance(1,1/30)
  let midAngle=null,midCircling=null,midDir=null
  for(let i=1;i<=STEPS;i++){
    await both(env,i/STEPS*TAU)
    if(i===12){midAngle=world.pose.angle;midCircling=world.circling;midDir=world.circleDir}
  }
  assert.ok(midAngle>.15,`both hands turn the flower live before a full loop, got ${midAngle}`)
  assert.equal(midCircling,true)
  assert.equal(midDir,1,'clockwise pair reports positive direction')
  assert.ok(world.pose.angle>3,'flower turns throughout the paired circles')
  assert.deepEqual(world.locks,[null,null],'pointing never grabs petals')
  await settle(env)
  assert.ok(Math.abs(world.pose.angle-TAU)<1e-5,`stopping settles to exact front 2π, got ${world.pose.angle}`)
  assert.equal(world.circleSettling,false)
  assert.equal(world.circling,false)
  assert.equal(world.circleDir,0)
  // No re-arm pause: start another paired clockwise loop immediately.
  env.pointMove('h1',pt(C1,0));env.pointMove('h2',pt(C2,0));advance(1,1/30)
  for(let i=1;i<=STEPS;i++)await both(env,i/STEPS*TAU)
  await settle(env)
  assert.ok(Math.abs(world.pose.angle-2*TAU)<1e-5,`immediate next round turns another 2π to the front, got ${world.pose.angle}`)
})

test('S3.7 synthetic: opposite directions, one hand stopping, petal/circle protections, mouse fallback and reset behave safely',async()=>{
  const env=rig(),{world,send,pointMove,advance}=env
  // Opposite directions never rotate.
  env.pointMove('h1',pt(C1,0));env.pointMove('h2',pt(C2,0));advance(1,1/30)
  for(let i=1;i<=18;i++){env.pointMove('h1',pt(C1,i/STEPS*TAU));env.pointMove('h2',pt(C2,-i/STEPS*TAU));advance(1,1/30);await pace()}
  assert.ok(Math.abs(world.pose.angle)<.02,'opposite circle directions do not rotate')
  world.setIntent('READY');world.setIntent('AIMING');advance(2)
  // Both start clockwise, then one hand stops while the other keeps circling:
  // rotation stops shortly after and the flower settles back to the front.
  env.pointMove('h1',pt(C1,0));env.pointMove('h2',pt(C2,0));advance(1,1/30)
  for(let i=1;i<=12;i++)await both(env,i/STEPS*TAU)
  const turning=world.pose.angle
  assert.ok(turning>.2,'paired motion rotates')
  const frozen=pt(C2,12/STEPS*TAU)
  let stoppedAt=null
  for(let i=13;i<=130;i++){
    env.pointMove('h1',pt(C1,i/STEPS*TAU)) // only hand 1 keeps circling
    env.pointMove('h2',frozen)            // hand 2 holds still
    advance(1,1/30);await pace()
    if(stoppedAt===null&&!world.circling)stoppedAt=i
  }
  assert.ok(stoppedAt!==null,'one-hand stop ends live rotation and starts settling')
  await settle(env)
  assert.ok(Math.abs(world.pose.angle-Math.round(world.pose.angle/TAU)*TAU)<1e-5,'after one hand stops the flower settles to a front orientation')
  assert.ok(Math.abs(world.pose.angle-0)<1e-4||Math.abs(world.pose.angle-TAU)<1e-4,'front is 0 or 2π here')
  // Circling is allowed anywhere, including over a highlighted petal.
  world.setIntent('AIMING');advance(2)
  world.hover({x:.18,y:.62},'probe');advance(3)
  assert.ok(world.hovered,'petal is hovered')
  assert.equal(world.indexCircle('h1',pt(C1,.5)),'blank')
  assert.equal(world.indexCircle('h2',pt(C2,.5)),'blank')
  world.hover(null,'probe');world.setIntent('READY');advance(20)
  // Two empty hand pinches still draw the ribbon and never rotate.
  const a0=world.pose.angle
  send('pinchStart',{x:.05,y:.05},'a','hand')
  send('pinchStart',{x:.95,y:.05},'b','hand')
  assert.equal(world.ribbonActive,true)
  for(let i=1;i<=24;i++){
    const a=i/24*TAU
    send('pinchMove',{x:.06+.03*Math.cos(a),y:.05+.03*Math.sin(a)},'a','hand')
    send('pinchMove',{x:.96-.03*Math.cos(a),y:.05+.03*Math.sin(a)},'b','hand')
    advance(1,1/30)
  }
  assert.ok(Math.abs(world.pose.angle-a0)<.02,'ribbon never rotates the flower')
  send('pinchEnd',{x:.06,y:.05},'a','hand');send('pinchEnd',{x:.96,y:.05},'b','hand');advance(60)
  assert.equal(world.ribbonActive,false)
  // Mouse / touch fallback: live rotation while dragging a circle, settle to front on release,
  // and a fresh press immediately turns again (no pause gate).
  send('pinchStart',pt(C1,0),'p1','mouse')
  let liveMouse=0
  for(let i=1;i<=STEPS;i++){send('pinchMove',pt(C1,i/STEPS*TAU),'p1','mouse');advance(1,1/30);await pace();if(i===12)liveMouse=world.pose.angle}
  assert.ok(liveMouse>.15,'mouse drag circle rotates live')
  send('pinchEnd',pt(C1,0),'p1','mouse')
  await settle(env)
  const front1=world.pose.angle
  assert.ok(Math.abs(front1-Math.round(front1/TAU)*TAU)<1e-5,'mouse release settles to front')
  send('pinchStart',pt(C1,0),'p1','mouse')
  for(let i=1;i<=STEPS;i++){send('pinchMove',pt(C1,i/STEPS*TAU),'p1','mouse');advance(1,1/30);await pace()}
  send('pinchEnd',pt(C1,0),'p1','mouse')
  await settle(env)
  assert.ok(Math.abs(world.pose.angle-(front1+TAU))<1e-5||Math.abs(world.pose.angle-front1)<1e-5,'another mouse circle turns again immediately')
  // Mid-circle reset clears live rotation and restores opening angle.
  env.pointMove('h1',pt(C1,0));env.pointMove('h2',pt(C2,0));advance(1,1/30)
  for(let i=1;i<=12;i++)await both(env,i/STEPS*TAU)
  assert.ok(world.circling)
  world.reset()
  assert.equal(world.circling,false)
  advance(120)
  assert.ok(Math.abs(world.pose.angle)<.002,'reset restores opening angle')
})
