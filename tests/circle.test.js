import test from 'node:test'
import assert from 'node:assert/strict'
import {OrthographicCamera} from 'three'
import {couture} from '../src/couture.js'
import {bindPull} from '../src/bindPull.js'
import {renderGuide} from '../src/gestureGuide.js'

const TAU=Math.PI*2
const wait=ms=>new Promise(r=>setTimeout(r,ms))
const pace=()=>wait(6)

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

const C1={x:.52,y:.42},BLANK={x:.92,y:.14},STEPS=40
const pt=(c,a,rx=.022,ry=.022*1280/720)=>({x:c.x+rx*Math.cos(a),y:c.y+ry*Math.sin(a)})
const stopHold=env=>{
  env.advance(42,1/60)
}

test('single-hand loose circle: 1 loop magnetically aligns to stamen front (2π), half loop holds on back (~π)',async()=>{
  const env=rig(),{world,pointMove,advance}=env
  // Single hand clockwise 1 full loop -> turns right and settles on exact stamen front (+2π).
  pointMove('h1',pt(C1,0))
  let midAngle=0,midCircling=false,midDir=0
  for(let i=1;i<=STEPS;i++){
    pointMove('h1',pt(C1,i/STEPS*TAU))
    advance(2,1/60);await pace()
    if(i===14){midAngle=world.pose.angle;midCircling=world.circling;midDir=world.circleDir}
  }
  assert.ok(midAngle>.5,`single hand turns flower live early in the loop, got ${midAngle}`)
  assert.equal(midCircling,true)
  assert.equal(midDir,1,'clockwise loop reports positive right-turn direction')
  assert.deepEqual(world.locks,[null,null],'pointing never grabs petals')
  await stopHold(env)
  assert.equal(world.circling,false)
  assert.equal(world.circleDir,0)
  assert.ok(Math.abs(world.pose.angle-TAU)<.01,`one clockwise loop magnet-aligns to exact +2π stamen front, got ${world.pose.angle}`)

  // Even an under-drawn ~3/4 loop (0.76 turn) or slightly over-drawn 1.18 loop settles cleanly onto stamen front.
  pointMove('h1',pt(C1,0))
  for(let i=1;i<=Math.round(STEPS*.76);i++){
    pointMove('h1',pt(C1,i/STEPS*TAU))
    advance(2,1/60);await pace()
  }
  await stopHold(env)
  assert.ok(Math.abs(world.pose.angle-2*TAU)<.01,`~3/4 clockwise loop also aligns forward to 2*2π stamen front, got ${world.pose.angle}`)

  // Half loop counter-clockwise -> turns back left by ~π and stays at the back (no snap-back to front).
  const beforeHalf=world.pose.angle
  pointMove('h1',pt(C1,0))
  for(let i=1;i<=STEPS/2;i++){
    pointMove('h1',pt(C1,-i/STEPS*TAU))
    advance(2,1/60);await pace()
  }
  assert.equal(world.circleDir,-1,'counter-clockwise loop reports negative left-turn direction')
  await stopHold(env)
  const deltaHalf=world.pose.angle-beforeHalf
  assert.ok(deltaHalf<-2.5&&deltaHalf>-3.7,`half counter-clockwise loop turns ~-π and holds in place, got ${deltaHalf}`)
  const heldAngle=world.pose.angle
  advance(90)
  assert.ok(Math.abs(world.pose.angle-heldAngle)<1e-4,'flower stays where it stopped without returning to front')
})

test('imperfect small & flat oval loops still rotate smoothly; straight moves & stamen strumming never misfire',async()=>{
  const env=rig(),{world,pointMove,advance}=env
  // 1) Straight / gently curved approach to a petal does not rotate.
  for(let i=0;i<=16;i++){
    const u=i/16
    pointMove('h1',{x:.18+u*.32,y:.62-u*.14+.012*Math.sin(u*2.2)})
    advance(1,1/30);await pace()
  }
  assert.ok(Math.abs(world.pose.angle)<1e-6,'gentle approach path never rotates')
  assert.equal(world.circling,false)

  // 2) Back-and-forth strumming across the 5 stamen tips plucks notes and never rotates.
  const tips=world.stamenTips
  for(let pass=0;pass<3;pass++){
    const list=pass%2?[...tips].reverse():tips
    for(const tip of list){
      pointMove('h1',tip)
      advance(1,1/30);await pace()
    }
  }
  assert.ok(world.plucks>=5,'stamen harp still plucks cleanly')
  assert.ok(Math.abs(world.pose.angle)<1e-6,'stamen strumming never misfires rotation')

  // 3) Very small, squashed wobbly oval loop (rx=0.014, ry=0.009 with wobble) still turns easily.
  const c={x:.78,y:.24}
  pointMove('h1',{x:c.x+.014,y:c.y})
  for(let i=1;i<=44;i++){
    const a=i/44*TAU
    const wobble=1+.14*Math.sin(a*3)
    pointMove('h1',{x:c.x+.014*wobble*Math.cos(a),y:c.y+.009*wobble*Math.sin(a)})
    advance(2,1/60);await pace()
  }
  await stopHold(env)
  assert.ok(Math.abs(world.pose.angle-TAU)<.01,`small wobbly oval loop settles onto exact +2π stamen front, got ${world.pose.angle}`)
})

test('ribbon, mouse fallback, reset and bilingual gesture guide stay consistent',async()=>{
  const env=rig(),{world,send,advance}=env
  // Two empty hand pinches draw the ribbon and never rotate.
  send('pinchStart',{x:.05,y:.05},'a','hand')
  send('pinchStart',{x:.95,y:.05},'b','hand')
  assert.equal(world.ribbonActive,true)
  for(let i=1;i<=20;i++){
    const a=i/20*TAU
    send('pinchMove',{x:.06+.03*Math.cos(a),y:.05+.03*Math.sin(a)},'a','hand')
    send('pinchMove',{x:.96-.03*Math.cos(a),y:.05+.03*Math.sin(a)},'b','hand')
    advance(1,1/30)
  }
  assert.ok(Math.abs(world.pose.angle)<.02,'ribbon never rotates the flower')
  send('pinchEnd',{x:.06,y:.05},'a','hand');send('pinchEnd',{x:.96,y:.05},'b','hand');advance(40)
  assert.equal(world.ribbonActive,false)

  // Mouse drag circle in empty space rotates live and stops in place on release.
  send('pinchStart',pt(BLANK,0),'p1','mouse')
  for(let i=1;i<=20;i++){send('pinchMove',pt(BLANK,i/40*TAU),'p1','mouse');advance(2,1/60)}
  send('pinchEnd',pt(BLANK,.5*TAU),'p1','mouse')
  advance(40)
  assert.ok(world.pose.angle>2.4,`mouse half-circle rotates and holds angle, got ${world.pose.angle}`)

  // Reset restores opening angle.
  world.reset()
  advance(120)
  assert.ok(Math.abs(world.pose.angle)<.002,'reset restores front angle')

  // Bilingual gesture guide reflects single-hand loose circle + magnetic front alignment + half-loop back view.
  const en={innerHTML:''},zh={innerHTML:''}
  renderGuide(en,0,false);renderGuide(zh,0,true)
  assert.ok(en.innerHTML.includes('one index finger')&&en.innerHTML.includes('stamen front'))
  assert.ok(zh.innerHTML.includes('单手画圈旋转')&&zh.innerHTML.includes('花蕊正面')&&zh.innerHTML.includes('半圈'))
})
