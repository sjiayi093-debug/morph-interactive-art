import test from 'node:test'
import assert from 'node:assert/strict'
import {WorldSwipe,BACK} from '../src/worldSwipe.js'

// Camera image (not mirrored), y down. Wrist at (.5,.8); index knuckle (5) and little-finger knuckle (17).
// A real RIGHT hand with the palm to the camera has the thumb side (index knuckle) on image-right.
function hand(real,backward,over={}){
  const palmRight=real==='Right'
  const indexRight=backward?!palmRight:palmRight   // back of hand flips which side the index knuckle is on
  const p=Array.from({length:21},()=>({x:.5,y:.5,z:0}))
  p[0]={x:.5,y:.8,z:0}
  p[5]={x:indexRight?.58:.42,y:.58,z:0}
  p[17]={x:indexRight?.42:.58,y:.6,z:0}
  // the tracker label is the opposite of the real hand (raw, non-mirrored frame)
  const side=BACK.labelMirrored?(real==='Right'?'Left':'Right'):real
  return {id:1,side,points:p,angle:0,form:{spread:true},count:0,...over}
}
function run(real,backward,{ms=700,step=33,over={},hands=1}={}){
  const swipe=new WorldSwipe(),hits=[]
  for(let t=0;t<=ms;t+=step){
    const list=[hand(real,backward,over)]
    if(hands>1)list.push(hand('Left',true,{id:2}))
    const hit=swipe.sample(list,t)
    if(hit)hits.push(hit)
  }
  return hits
}

test('back of hand synthetic: right hand back = next world, left hand back = previous world',()=>{
  assert.deepEqual(run('Right',true),[1])
  assert.deepEqual(run('Left',true),[-1])
})

test('back of hand synthetic: palm to the camera never switches',()=>{
  assert.deepEqual(run('Right',false),[])
  assert.deepEqual(run('Left',false),[])
})

test('back of hand synthetic: needs a stable hold, then cools down',()=>{
  assert.deepEqual(run('Right',true,{ms:300}),[])
  assert.deepEqual(run('Right',true,{ms:1200}),[1])
  const swipe=new WorldSwipe(),hits=[]
  for(let t=0;t<=2400;t+=33){const hit=swipe.sample([hand('Right',true)],t);if(hit)hits.push(t)}
  assert.equal(hits.length,1+(hits.length>1?1:0))
  assert.ok(hits.length<2||hits[1]-hits[0]>=BACK.cooldown)
})

test('back of hand synthetic: rejects closed/pointing/pinching, tilted, lost and two-hand cases',()=>{
  for(const over of [{form:{spread:false}},{aiming:true},{pinched:true},{count:1},{missing:true},{angle:1.2}]){
    assert.deepEqual(run('Right',true,{over}),[])
  }
  assert.deepEqual(run('Right',true,{hands:2}),[])
})
