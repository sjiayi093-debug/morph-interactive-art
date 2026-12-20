import test from 'node:test'
import assert from 'node:assert/strict'
import {WorldSwipe,THUMB} from '../src/worldSwipe.js'
import {handForm} from '../src/handForm.js'

// Camera-image landmarks (y down, ratio 1). Wrist (.5,.8), middle knuckle (.5,.55): palm length .25.
function pose({thumbDx=0,open=false,pointing=false}={}){
  const p=Array.from({length:21},()=>({x:.5,y:.6,z:0}))
  p[0]={x:.5,y:.8,z:0};p[9]={x:.5,y:.55,z:0};p[5]={x:.45,y:.56,z:0};p[17]={x:.57,y:.6,z:0}
  p[2]={x:.43,y:.66,z:0}
  p[4]={x:.45+thumbDx*.25,y:.58,z:0}
  // fingers: [knuckle, pip, dip, tip] heights; folded curls back to the palm, open reaches out
  const shape=(isOpen)=>isOpen?[.56,.45,.37,.30]:[.56,.50,.53,.57]
  for(const [m,x] of [[5,.45],[9,.5],[13,.54],[17,.57]]){
    const [k,i,d,t]=shape(open||(pointing&&m===5))
    p[m]={x,y:k,z:0};p[m+1]={x,y:i,z:0};p[m+2]={x,y:d,z:0};p[m+3]={x,y:t,z:0}
  }
  p[4]={x:.45+thumbDx*.25,y:.58,z:0}
  return p
}
function hand(opts,over={}){
  const points=pose(opts)
  return {id:1,points,ratio:1,form:handForm({points,ratio:1}),count:0,...over}
}
function run(opts,{ms=700,over={},hands=1}={}){
  const swipe=new WorldSwipe(),hits=[]
  for(let t=0;t<=ms;t+=33){
    const list=[hand(opts,over)]
    if(hands>1)list.push(hand(opts,{id:2}))
    const hit=swipe.sample(list,t)
    if(hit)hits.push(hit)
  }
  return hits
}

test('thumb-out fist synthetic: thumb to viewer right = next, to viewer left = previous',()=>{
  // Mirrored display: camera X decreasing is the viewer's right.
  assert.deepEqual(run({thumbDx:-1.2}),[1])
  assert.deepEqual(run({thumbDx:1.2}),[-1])
})

test('thumb-out fist synthetic: fires within ~100 ms, ignores a single frame, then cools down',()=>{
  assert.deepEqual(run({thumbDx:-1.2},{ms:33}),[])
  assert.deepEqual(run({thumbDx:-1.2},{ms:100}),[1])
  assert.deepEqual(run({thumbDx:-.6},{ms:300}),[1])
  assert.deepEqual(run({thumbDx:.6},{ms:300}),[-1])
  const swipe=new WorldSwipe(),at=[]
  for(let t=0;t<=3300;t+=33){if(swipe.sample([hand({thumbDx:-1.2})],t))at.push(t)}
  assert.ok(at.length>=2&&at[1]-at[0]>=THUMB.cooldown)
})

test('thumb-out fist synthetic: tucked thumb, open palm, pointing, pinch, two hands never switch',()=>{
  assert.deepEqual(run({thumbDx:0}),[])
  assert.deepEqual(run({thumbDx:-1.2,open:true}),[])
  assert.deepEqual(run({thumbDx:-1.2,pointing:true}),[])
  assert.deepEqual(run({thumbDx:-1.2},{over:{pinched:true}}),[])
  assert.deepEqual(run({thumbDx:-1.2},{over:{missing:true}}),[])
  assert.deepEqual(run({thumbDx:-1.2},{hands:2}),[])
})
