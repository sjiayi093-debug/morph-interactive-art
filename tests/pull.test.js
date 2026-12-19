import {controls} from '../src/input.js'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {pullMotion} from '../src/pullMotion.js'
import {bindPull} from '../src/bindPull.js'
import {metalSound} from '../src/metalSound.js'

test('S3 synthetic: one pinch cannot acquire a missed surface or switch petals',()=>{
  const events=new EventTarget()
  const log=[]
  const world={hover(){},grab(p){log.push('hit');return p.x>.25},move(){log.push('pull')},release(){log.push('return')}}
  const sound={strike(){log.push('tone')},release(){log.push('ring')}}
  const pull=bindPull(events,world,sound)
  const send=(type,x,id=1,source='hand')=>events.dispatchEvent(new CustomEvent(type,{detail:{source,id,point:{x,y:.5}}}))
  send('pinchStart',.1)
  send('pinchMove',.6)
  send('pinchStart',.7)
  send('pinchEnd')
  assert.deepEqual(log,['hit'])
  for(const source of ['hand','mouse','touch']){
    log.length=0
    send('pinchStart',.6,1,source)
    send('pinchStart',.8,1,source)
    send('pinchMove',.2,2,source)
    send('pinchMove',.8,1,source)
    send('pinchEnd',.1,2,source)
    assert.equal(pull.held,true)
    if(source==='hand') send('trackingLost')
    else send('pinchEnd',.2,1,source)
    send('pinchEnd',.3,1,source)
    assert.deepEqual(log,['hit','tone','pull','return','ring'])
    assert.equal(pull.held,false)
  }
  send('pinchStart',.7)
  send('inputReset')
  assert.equal(pull.held,false)
  pull.dispose()
})

test('S3 synthetic: bounded travel, small overshoot and exact rest at 30/60/120 Hz',()=>{
  for(const fps of [30,60,120]) {
    const m=pullMotion(2.5)
    for(let cycle=0;cycle<10;cycle++){
      m.grab()
      m.aim(new Vector3(200,0,0))
      for(let i=0;i<fps/2;i++)m.advance(1/fps)
      assert.ok(Math.abs(m.offset.x-2.5)<.0001)
      m.release()
      const initial=m.offset.x
      let min=initial
      for(let i=0;i<fps*2;i++){
        m.advance(1/fps)
        min=Math.min(min,m.offset.x)
      }
      assert.ok(min<0 && min>-.1*initial)
      assert.equal(m.offset.length(),0)
    }
  }
})

test('S3 synthetic: sound is opt-in, sustained tension never retriggers, mute is immediate',async()=>{
  let contexts=0,starts=0,stops=0
  const param=()=>({exponentialRampToValueAtTime(){},setTargetAtTime(){},setValueAtTime(){},linearRampToValueAtTime(){},cancelAndHoldAtTime(){}})
  const node=()=>({threshold:param(),ratio:param(),attack:param(),release:param(),Q:param(),gain:param(),frequency:param(),pan:param(),connect(next){return next},start(){starts++},stop(){stops++}})
  const sound=metalSound(()=>{
    contexts++
    return {currentTime:0,state:'running',sampleRate:480,
      createGain:node,createOscillator:node,createStereoPanner:node,createBiquadFilter:node,
      createConvolver:node,createDynamicsCompressor:node,createBufferSource:node,
      createBuffer:(_,n)=>({getChannelData:()=>new Float32Array(n)})}
  })
  sound.strike()
  assert.equal(contexts,0)
  assert.equal(await sound.toggle(),true)
  const room=starts
  sound.strike()
  for(let i=0;i<100;i++){
    sound.strike()
    sound.tension(i/100)
  }
  assert.equal(starts-room,4)
  sound.release()
  sound.release()
  assert.equal(stops,4)
  sound.strike()
  assert.equal(starts-room,8)
  assert.equal(await sound.toggle(),false)
  sound.strike()
  assert.equal(starts-room,8)
  assert.equal(contexts,1)
})

test('S3 synthetic: S2 recognition stays active, a missing frame releases without relatching, second touch ignored',()=>{
  const nodes=new Map()
  globalThis.window=new EventTarget()
  globalThis.document={querySelector(key){if(!nodes.has(key))nodes.set(key,{});return nodes.get(key)}}
  globalThis.innerWidth=1000
  globalThis.innerHeight=800
  const canvas={setPointerCapture(){},hasPointerCapture(){return false}}
  const input=controls(canvas,{pullOnly:true})
  let grabs=0,ends=0,turns=0,zooms=0
  input.events.addEventListener('rotationChange',()=>turns++)
  input.events.addEventListener('zoomChange',()=>zooms++)
  const world={grab(){grabs++;return true},move(){},hover(){},release(){ends++}}
  const pull=bindPull(input.events,world,{strike(){},release(){}})
  function hand(x,angle=0){
    const p=Array.from({length:21},()=>({x,y:.4,z:0}))
    p[0].x+=angle;p[0].y=.6
    p[5].x+=.05;p[17].x-=.05;p[4].x+=.015
    return p
  }
  const frame=(t,...landmarks)=>input.frame({landmarks},t,640,480)
  frame(0,hand(.35));frame(33,hand(.35,.03))
  assert.ok(turns>0 && pull.held)
  frame(66)
  assert.equal(ends,1)
  frame(99,hand(.35));frame(132,hand(.35))
  assert.equal(grabs,1)
  frame(165,hand(.35),hand(.7));frame(198,hand(.34),hand(.73))
  assert.ok(zooms>0)
  input.advance(16,true)
  assert.deepEqual(input.shown,{x:0,y:0,scale:1,roll:0})
  const touch=pointerId=>({pointerId,pointerType:'touch',clientX:320,clientY:240,button:0})
  canvas.onpointerdown(touch(1));canvas.onpointerdown(touch(2))
  canvas.onpointerup(touch(2))
  assert.equal(pull.held,true)
  canvas.onpointercancel(touch(1))
  assert.equal(grabs,2)
  assert.equal(ends,2)
})
