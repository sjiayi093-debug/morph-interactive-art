import test from 'node:test'
import assert from 'node:assert/strict'
import {OrthographicCamera} from 'three'
import {couture} from '../src/couture.js'
import {bindPull} from '../src/bindPull.js'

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

test('S3.7 synthetic: one index finger tracing a circle in empty space rotates the flower both ways',()=>{
  const {world,pointMove,advance}=rig()
  const cx=.9,cy=.14,rx=.07,ry=.07*1280/720
  const pt=a=>({x:cx+rx*Math.cos(a),y:cy+ry*Math.sin(a)})
  const steps=48
  pointMove('h1',pt(0))
  for(let i=1;i<=steps;i++){
    pointMove('h1',pt(i/steps*Math.PI*2))
    advance(1,1/30)
  }
  assert.equal(world.circling,true,'circle locks after tracing a sufficient arc')
  assert.ok(world.circleDir>0,'clockwise circle reports positive direction for key highlight')
  assert.deepEqual(world.locks,[null,null],'pointing does not grab petals')
  world.setIntent('READY') // index stops pointing
  advance(90)
  assert.equal(world.circling,false)
  const forward=world.pose.angle
  assert.ok(forward>5.4&&forward<6.5,`clockwise circle turns about +2π, got ${forward}`)
  // Counter-clockwise loop turns the other way.
  pointMove('h1',pt(0))
  for(let i=1;i<=steps;i++){
    pointMove('h1',pt(2*Math.PI-i/steps*Math.PI*2))
    advance(1,1/30)
  }
  assert.ok(world.circleDir<0,'counter-clockwise reports negative direction')
  world.setIntent('READY')
  advance(90)
  const delta=world.pose.angle-forward
  assert.ok(delta<-5.4&&delta>-6.5,`counter-clockwise turns back, got ${delta}`)
})

test('S3.7 synthetic: aiming, plucking, hand-pinch and ribbon keep priority; mouse drag still circles',()=>{
  const {world,send,pointMove,advance}=rig()
  const cx=.9,cy=.14,rx=.07,ry=.07*1280/720
  const pt=a=>({x:cx+rx*Math.cos(a),y:cy+ry*Math.sin(a)})
  // Small arc below the lock threshold: no rotation.
  pointMove('h1',pt(0))
  for(let i=1;i<=4;i++){pointMove('h1',pt(i/4*.22));advance(1,1/30)}
  assert.equal(world.circling,false)
  advance(20)
  assert.ok(Math.abs(world.pose.angle)<.001,'short arc does not rotate')
  world.setIntent('READY') // look away from the flower; candidate resets
  // Straight line in empty space: no rotation.
  for(let i=1;i<=12;i++){pointMove('h1',{x:.86+i*.006,y:.06});advance(1,1/30)}
  assert.equal(world.circling,false)
  world.setIntent('READY')
  advance(20)
  assert.ok(Math.abs(world.pose.angle)<.001,'straight pointing does not rotate')
  // A single hand empty pinch + circular movement must NOT rotate (pure index only).
  send('pinchStart',pt(0),'h2','hand')
  for(let i=1;i<=30;i++){send('pinchMove',pt(i/30*Math.PI*2),'h2','hand');advance(1,1/30)}
  send('pinchEnd',pt(0),'h2','hand')
  advance(30)
  assert.equal(world.circling,false)
  assert.ok(Math.abs(world.pose.angle)<.001,'hand pinch is reserved for hooks/ribbon, not circle rotation')
  // Hovering a petal keeps petal priority: a circular wiggle on the petal cannot rotate.
  world.hover({x:.18,y:.62},'probe');advance(3)
  assert.ok(world.hovered,'petal is hovered')
  for(let i=1;i<=24;i++){
    const a=i/24*Math.PI*2
    pointMove('h3',{x:.18+.02*Math.cos(a),y:.62+.02*Math.sin(a)});advance(1,1/30)
  }
  world.setIntent('READY');advance(20)
  world.hover(null,'probe');world.setIntent('AIMING');advance(2)
  assert.ok(Math.abs(world.pose.angle)<.001,'circle over a hovered petal does not rotate')
  // Two empty pinches still start the ribbon; moving them in circles does not rotate.
  send('pinchStart',{x:.05,y:.05},'a','hand')
  send('pinchStart',{x:.95,y:.05},'b','hand')
  assert.equal(world.ribbonActive,true)
  for(let i=1;i<=30;i++){
    const a=i/30*Math.PI*2
    send('pinchMove',{x:.06+.03*Math.cos(a),y:.05+.03*Math.sin(a)},'a','hand')
    send('pinchMove',{x:.94+.03*Math.cos(a),y:.05+.03*Math.sin(a)},'b','hand')
    advance(1,1/30)
  }
  assert.equal(world.circling,false)
  assert.ok(Math.abs(world.pose.angle)<.001,'ribbon suppresses circle rotation')
  send('pinchEnd',{x:.06,y:.05},'a','hand');send('pinchEnd',{x:.94,y:.05},'b','hand');advance(60)
  assert.equal(world.ribbonActive,false)
  // Mouse fallback: press and drag a circle in empty space rotates the flower.
  send('pinchStart',pt(0),'p1','mouse')
  for(let i=1;i<=48;i++){send('pinchMove',pt(i/48*Math.PI*2),'p1','mouse');advance(1,1/30)}
  assert.equal(world.circling,true)
  send('pinchEnd',pt(0),'p1','mouse');advance(90)
  const mouseAngle=world.pose.angle
  assert.ok(mouseAngle>5.4,`mouse drag circle rotates, got ${mouseAngle}`)
  // Mid-circle reset clears tracking and returns to the opening angle.
  pointMove('h1',pt(0))
  for(let i=1;i<=14;i++){pointMove('h1',pt(i/48*Math.PI*2));advance(1,1/30)}
  assert.equal(world.circling,true)
  world.reset()
  assert.equal(world.circling,false)
  advance(120)
  assert.ok(Math.abs(world.pose.angle)<.002,'reset restores opening angle')
})
