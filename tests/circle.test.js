import test from 'node:test'
import assert from 'node:assert/strict'
import {OrthographicCamera} from 'three'
import {couture} from '../src/couture.js'
import {bindPull} from '../src/bindPull.js'
import {Gestures} from '../src/gestures.js'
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
  const pointMove=(id,point,source='hand')=>send('pointerMove',point,id,source,source==='hand'?{hand:{aiming:true,twoFinger:true}}:{})
  const onePoint=(id,point)=>send('pointerMove',point,id,'hand',{hand:{aiming:true}})
  let t=0
  const advance=(n=1,dt=1/60)=>{for(let i=0;i<n;i++){t+=dt;world.update(t,dt)}}
  world.update(0,1/60)
  return {world,events,pull,send,pointMove,onePoint,advance,log}
}

const C1={x:.52,y:.42},BLANK={x:.92,y:.14},STEPS=40
const pt=(c,a,rx=.022,ry=.022*1280/720)=>({x:c.x+rx*Math.cos(a),y:c.y+ry*Math.sin(a)})
const stopHold=env=>{
  env.advance(110,1/60)
}

// Away from the stamens; around their tips the harp has priority.
const OPEN={x:.86,y:.2}
test('two-finger loose circle: 1 loop magnetically aligns to stamen front (2π), half loop also returns to front',async()=>{
  const env=rig(),{world,pointMove,advance}=env
  // Single hand clockwise 1 full loop -> turns right and settles on exact stamen front (+2π).
  pointMove('h1',pt(OPEN,0))
  let midAngle=0,midCircling=false,midDir=0
  for(let i=1;i<=STEPS;i++){
    pointMove('h1',pt(OPEN,i/STEPS*TAU))
    advance(2,1/60);await pace()
    if(i===26){midAngle=world.pose.angle;midCircling=world.circling;midDir=world.circleDir}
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
  pointMove('h1',pt(OPEN,0))
  for(let i=1;i<=Math.round(STEPS*.76);i++){
    pointMove('h1',pt(OPEN,i/STEPS*TAU))
    advance(2,1/60);await pace()
  }
  await stopHold(env)
  assert.ok(Math.abs(world.pose.angle-2*TAU)<.01,`~3/4 clockwise loop also aligns forward to 2*2π stamen front, got ${world.pose.angle}`)

  // Half loop counter-clockwise -> still comes to rest on a stamen front, never on the back.
  pointMove('h1',pt(OPEN,0))
  for(let i=1;i<=STEPS/2;i++){
    pointMove('h1',pt(OPEN,-i/STEPS*TAU))
    advance(2,1/60);await pace()
  }
  assert.equal(world.circleDir,-1,'counter-clockwise loop reports negative left-turn direction')
  await stopHold(env)
  advance(90)
  const offFront=Math.abs(world.pose.angle-Math.round(world.pose.angle/TAU)*TAU)
  assert.ok(offFront<.01,`half loop settles on a stamen front, got ${world.pose.angle}`)
})

test('imperfect small & flat oval loops still rotate smoothly; straight moves & stamen strumming never misfire',async()=>{
  const env=rig(),{world,pointMove,onePoint,advance}=env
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
      onePoint('h1',tip)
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
  advance(110)
  assert.ok(Math.abs(world.pose.angle-Math.round(world.pose.angle/TAU)*TAU)<.01,`mouse half-circle also returns to front, got ${world.pose.angle}`)

  // Reset restores opening angle.
  world.reset()
  advance(120)
  assert.ok(Math.abs(world.pose.angle)<.002,'reset restores front angle')

  // Bilingual gesture guide reflects single-hand loose circle + magnetic front alignment + half-loop back view.
  const en={innerHTML:''},zh={innerHTML:''}
  renderGuide(en,0,false);renderGuide(zh,0,true)
  assert.ok(en.innerHTML.includes('index and middle finger')&&en.innerHTML.includes('stamen front'))
  assert.ok(zh.innerHTML.includes('两指画圈旋转')&&zh.innerHTML.includes('花蕊正面')&&zh.innerHTML.includes('回到花蕊正面'))
})

test('a resting but trembling finger lets the flower settle once and stay still',()=>{
  const real=performance.now,env=rig(),{world,pointMove,advance}=env
  let clock=1000,seed=991
  const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647-.5}
  performance.now=()=>clock
  try{
    const step=p=>{clock+=1000/30;pointMove('h1',p);advance(2,1/60)}
    for(let i=0;i<=60;i++)step(pt(BLANK,i/40*TAU,.05,.05))
    const rest=pt(BLANK,1.5*TAU,.05,.05)
    const tremble=n=>{for(let i=0;i<n;i++)step({x:rest.x+.004*rnd(),y:rest.y+.004*rnd()})}
    tremble(60)
    const angle=world.pose.angle
    assert.ok(Math.abs(angle-Math.round(angle/TAU)*TAU)<.01,`rests on the front, got ${angle}`)
    tremble(120)
    assert.equal(world.circling,false)
    assert.ok(Math.abs(world.pose.angle-angle)<.01,'tremor never restarts the turn')
    for(let i=0;i<=40;i++)step(pt(BLANK,i/40*TAU,.05,.05))
    assert.equal(world.circling,true,'a deliberate new circle still turns the flower')
  }finally{performance.now=real}
})

// Full path from 21 landmarks to the flower. Fingers fold as fractions; gap spreads index and middle.
function fingers(x,y,[a,b,c,d],gap=0){
  const p=Array.from({length:21},()=>({x:1-x,y:y+.32,z:0})),open=[a,b,c,d]
  // The index fingertip is placed exactly at (x, y).
  for(let j=0;j<4;j++){
    const f=open[j],bx=1-x+.03*j,tilt=j===1?gap:0
    for(let i=0;i<4;i++)p[5+j*4+i]={x:bx+tilt*(i/3),y:y+.2-(i===1?.042:i===2?.087*f:i===3?.2*f-.058*(1-f):0),z:-(i/3)*(1-f)*.036}
  }
  p[4]={x:1-x+.05,y:y+.21,z:0}
  p[0]={x:1-x+.04,y:y+.32,z:0}
  return p
}
function handRig(){
  const env=rig(),real=performance.now
  let clock=1000,spun=false
  performance.now=()=>clock
  const g=new Gestures((type,d)=>env.events.dispatchEvent(new CustomEvent(type,{detail:d})),{expressive:true,handRotation:false})
  return {...env,g,show(p){clock+=1000/30;g.frame({landmarks:[p]},clock,640,480);env.advance(2,1/60);spun||=env.world.circling},
    get spun(){return spun},end(){performance.now=real}}
}
const ONE=[1,.05,.05,.05],TWO=[1,1,.05,.05]

for(const [name,gap] of [['together',0],['spread apart',.07]])test(`landmarks: index + middle ${name} circles, even over the stamens, and never plucks`,()=>{
  const h=handRig()
  try{
    const c=h.world.stamenTips[2]
    for(let i=0;i<=45;i++)h.show(fingers(c.x+.08*Math.cos(i/30*TAU),c.y+.1*Math.sin(i/30*TAU),TWO,gap))
    assert.ok(h.spun,'two fingers turn the flower')
    assert.ok(h.world.pose.angle>3,`turned ${h.world.pose.angle}`)
    assert.equal(h.world.plucks,0)
  }finally{h.end()}
})
test('landmarks: a lone index finger plucks and never turns, even when it draws circles',()=>{
  const h=handRig()
  try{
    const tips=h.world.stamenTips
    for(let i=0;i<=60;i++)h.show(fingers(.7+.08*Math.cos(i/30*TAU),.4+.1*Math.sin(i/30*TAU),ONE))
    for(const t of [...tips,...tips])for(let i=0;i<3;i++)h.show(fingers(t.x,t.y,ONE))
    assert.equal(h.spun,false)
    assert.ok(Math.abs(h.world.pose.angle)<1e-6)
    assert.ok(h.world.plucks>=5,`plucks ${h.world.plucks}`)
  }finally{h.end()}
})
test('landmarks: brief middle-finger flicker neither breaks a circle nor starts one',()=>{
  const h=handRig()
  try{
    let stops=0,was=false
    for(let i=0;i<=90;i++){
      h.show(fingers(.75+.08*Math.cos(i/30*TAU),.4+.1*Math.sin(i/30*TAU),i%12<2&&i>12?[1,.45,.05,.05]:TWO))
      if(was&&!h.world.circling)stops++
      was=h.world.circling
    }
    assert.ok(h.spun);assert.equal(stops,0,'flicker does not interrupt')
  }finally{h.end()}
  const k=handRig()
  try{
    for(let i=0;i<=90;i++)k.show(fingers(.75+.08*Math.cos(i/30*TAU),.4+.1*Math.sin(i/30*TAU),i%10===0?TWO:ONE))
    assert.equal(k.spun,false,'one stray sample is not two fingers')
  }finally{k.end()}
})
