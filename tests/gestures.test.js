// Pure synthetic unit fixtures. No video, camera access or model outputs.
import test from 'node:test'
import assert from 'node:assert/strict'
import {Gestures} from '../src/gestures.js'

function hand(x=.35,gap=.6,angle=0,span=.12,side='Right'){
  const p=Array.from({length:21},()=>({x,y:.42,z:0}))
  p[0]={x:x+Math.sin(angle)*.15,y:.42+Math.cos(angle)*.15,z:0}
  p[5].x=x+span/2
  p[17].x=x-span/2
  p[8].y=p[4].y=.25
  p[4].x=x+gap*span
  return {p,side}
}
function fixture() {
  const events=[]
  const g=new Gestures((name,data)=>events.push({name,...data}))
  const frame=(time,...hands)=>g.frame({
    landmarks:hands.map(h=>h.p),worldLandmarks:hands.map(h=>h.p),
    handedness:hands.map(h=>[{categoryName:h.side,score:.95}])
  },time,640,640)
  return {g,frame,events,of:name=>events.filter(e=>e.name===name)}
}
test('synthetic: pinch hysteresis, scale normalization, repeat guard',()=>{
  const {frame,of}=fixture()
  const series=[.21,.32,.2,.22,.32,.33,.46,.38,.45,.44,.6]
  series.forEach((v,i)=>frame(i*33,hand(.35,v,0,i%2?.08:.17)))
  assert.equal(of('pinchStart').length,1)
  assert.equal(of('pinchEnd').length,1)
  assert.ok(of('pinchMove').length>0)
})
test('synthetic: brief loss, expiry, safety release and fresh baseline',()=>{
  const {frame,of,g}=fixture()
  frame(0,hand(.3,.2));frame(30,hand(.3,.2));frame(70)
  assert.equal(of('pinchEnd').length,0)
  frame(130,hand(.4,.2,.4))
  assert.equal(of('rotationChange').length,0)
  assert.equal(g.hands[0].trail.length,1)
  frame(170);g.expire(281);g.expire(500)
  assert.equal(of('pinchEnd').length,1)
  assert.equal(of('trackingLost').length,1)
  assert.equal(of('inputReset').length,1)
  assert.equal(g.hands.length,0)
  const [newHand]=frame(520,hand(.8,.3,-.9))
  assert.equal(of('trackingRestored').length,2)
  assert.equal(of('rotationChange').length,0)
  assert.ok(Math.abs(newHand.index.x-.2)<1e-6)
})
test('synthetic: two hands lock rotation, order swaps, distance and single-hand reset',()=>{
  const {frame,of}=fixture()
  const a=hand(.3,.2),b=hand(.69,.5,0,.12,'Left')
  frame(0,a);frame(35,a);frame(70,a,b)
  const both=frame(100,hand(.76,.6,0,.12,'Left'),hand(.28,.6,.2))
  assert.equal(both[0].side,'Right')
  assert.equal(of('pinchEnd').length,1)
  assert.ok(of('zoomChange')[0].scale>1)
  frame(133,hand(.32),hand(.68,.6,0,.12,'Left'))
  assert.ok(of('zoomChange')[1].scale<1)
  frame(165,hand(.32,.6,.4));frame(234,hand(.32,.6,.5));frame(302,hand(.32,.6,.6))
  assert.equal(of('rotationChange').length,0)
  frame(335,hand(.32,.6,.7))
  assert.ok(Math.abs(of('rotationChange')[0].roll-.1)<1e-6)
})
test('synthetic: reject jumps and NaN, suppress jitter, cap trail, direction normal',()=>{
  const {frame,of,g}=fixture()
  const [h]=frame(0,hand())
  assert.ok(h.palmNormal.z<0)
  assert.equal(h.points.length,21)
  assert.equal(h.index.x,.65)
  assert.ok(h.thumb.x<h.index.x)
  frame(30,hand(.3505,.6,.01))
  assert.equal(h.index.x,.65)
  assert.equal(of('rotationChange').length,0)
  assert.equal(frame(60,hand(.95)).length,0)
  const bad=hand();bad.p[8].x=NaN
  assert.equal(frame(90,bad).length,0)
  for(let i=0;i<60;i++) frame(120+33*i,hand(.35+i*.001))
  assert.equal(g.hands[0].trail.length,32)
  assert.equal(of('trackingLost').length,0)
})
test('synthetic: turn across ±π, no release duplication on reset',()=>{
  const {g,frame,of}=fixture()
  frame(0,hand(.3,.2,3.1))
  frame(33,hand(.3,.2,-3.1))
  assert.ok(Math.abs(of('rotationChange')[0].roll)<.1)
  g.reset();g.reset()
  assert.equal(of('pinchEnd').length,1)
  assert.equal(of('trackingLost').length,1)
})

test('easy two-hand zoom: bent palms and fast pulls count, fists do not, the flower too',()=>{
  const hand=(x,amount)=>{
    const y=.45,p=Array.from({length:21},()=>({x:1-x,y:y+.12,z:0}))
    for(let j=0;j<4;j++)for(let i=0;i<4;i++)p[5+j*4+i]={x:1-x+.038*(j-1),
      y:y-(i===1?.042:i===2?.087*amount:i===3?.2*amount-.058:0),z:-(i/3)*(1-amount)*.036}
    p[4]={x:1-x-.136,y:y+.015,z:0}
    return p
  }
  const total=(easy,amount,step)=>{
    let sum=0,now=0
    const g=new Gestures((type,d)=>{if(type==='zoomChange')sum+=Math.log(d.scale)},{expressive:true,handRotation:false})
    g.easyZoom=easy
    for(let d=.12;d<=.34;d+=step)g.frame({landmarks:[hand(.5-d,amount),hand(.5+d,amount)]},now+=90,640,480)
    return sum
  }
  assert.ok(total(true,.6,.02)>.7,'bent palms zoom')
  assert.ok(total(false,.6,.02)>.3,'naturally bent palms zoom the flower')
  assert.equal(total(false,0,.02),0,'fists never zoom the flower')
  assert.ok(total(true,1,.1)>.7,'a fast pull is not discarded')
  assert.equal(total(true,0,.02),0,'fists never zoom')
})
