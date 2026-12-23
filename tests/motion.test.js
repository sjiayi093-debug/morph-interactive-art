import {test} from 'node:test'
import assert from 'node:assert/strict'
import {advanceHand,follow,response} from '../src/motion.js'
import {controls} from '../src/input.js'

function setup(){
  const elements=new Map()
  globalThis.window=new EventTarget()
  globalThis.document={querySelector(k){
    if(!elements.has(k))elements.set(k,{hidden:true,style:{},classList:{toggle(){}}})
    return elements.get(k)
  }}
  globalThis.innerWidth=1200
  globalThis.innerHeight=787
  const c=controls({})
  return {...c,tip:elements.get('#tip1')}
}
function hand(x,angle=0,pinch=false){
  const p=Array.from({length:21},()=>({x,y:.4,z:0}))
  p[0]={x:x+Math.sin(angle)*.15,y:.4+Math.cos(angle)*.15,z:0}
  p[5].x+=.05;p[17].x-=.05;p[4].x+=pinch ? .02 : .06
  return p
}
function sample(c,t,...landmarks){c.frame({landmarks},t,640,640)}
const frame=1000/60

test('synthetic: smoothing follows elapsed time and converges with no overshoot',()=>{
  assert.ok(response(frame,.15,.034)>response(frame,.005,.034))
  for(const fps of [30,60,120]) {
    let value=0
    for(let i=0;i<fps/5;i++){
      const next=follow(value,.14,1000/fps,.034)
      assert.ok(next>=value && next<=.14)
      value=next
    }
    assert.ok(.14-value<.0006)
    assert.equal(follow(value,value,1000/fps,.034),value)
  }
  assert.equal(response(0,.12,.034),0)
})

test('synthetic: wrist advances between detections, then freezes on missing input',()=>{
  const c=setup()
  sample(c,100,hand(.3));c.advance(frame,true)
  sample(c,133,hand(.34,.08));c.advance(frame,true)
  const roll=c.shown.roll,position=c.tip.style.transform
  assert.ok(roll<0 && roll>c.pose.roll)
  c.advance(frame,true,163) // no new detection: short-horizon prediction moves the tip
  assert.ok(c.shown.roll<roll && c.shown.roll>c.pose.roll)
  assert.notEqual(position,c.tip.style.transform)
  const last=c.shown.roll
  sample(c,166);c.advance(frame,true)
  assert.equal(c.shown.roll,last)
  sample(c,200,hand(.45,-.8));c.advance(frame,true)
  assert.equal(c.shown.roll,last)
  assert.equal(c.hands[0].screen[8].x,.45)
  c.expire(355)
  assert.ok(c.tip.hidden)
})

test('synthetic: two hands update scale on successive draws, switch without residual zoom',()=>{
  const c=setup()
  sample(c,0,hand(.3),hand(.67));c.advance(frame)
  sample(c,33,hand(.28,.2),hand(.70));c.advance(frame)
  const scale=c.shown.scale
  assert.ok(scale>1 && scale<c.pose.scale)
  c.advance(frame)
  assert.ok(c.shown.scale>scale && c.shown.scale<c.pose.scale)
  const last=c.shown.scale
  sample(c,65,hand(.3,.3));c.advance(frame)
  sample(c,145,hand(.3,.7));c.advance(frame)
  sample(c,200,hand(.3,.9));c.advance(frame)
  assert.equal(c.shown.scale,last)
  assert.equal(c.shown.roll,0)
})

test('synthetic: pinch events are not delayed by pose smoothing',()=>{
  const c=setup(),log=[]
  for(const name of ['pinchStart','pinchEnd']) c.events.addEventListener(name,()=>log.push(name))
  sample(c,0,hand(.3,0,true));sample(c,33,hand(.35,0,true))
  assert.deepEqual(log,['pinchStart'])
  sample(c,66,hand(.36));sample(c,99,hand(.38))
  assert.deepEqual(log,['pinchStart','pinchEnd'])
})

test('synthetic: hidden preview only moves the tip, unhide reuses points and resets bones',()=>{
  const c=setup()
  sample(c,0,hand(.25));c.advance(frame,true)
  const h=c.hands[0],screen=h.screen
  sample(c,33,hand(.34));c.advance(frame,false)
  assert.equal(screen[5].x,.30)
  assert.ok(Math.abs(screen[8].x-.34)<.001) // real movement locks on with no lag
  advanceHand(h,frame,true)
  assert.ok(Math.abs(screen[5].x-.39)<.00001)
  assert.equal(h.screen,screen)
})
