import test from 'node:test'
import assert from 'node:assert/strict'
import {Gestures} from '../src/gestures.js'
import {OrthographicCamera} from 'three'
import {couture} from '../src/couture.js'

function sample(x=.5,y=.45,amount=1,pinch=false,angle=0) {
  const p=Array.from({length:21},()=>({x:1-x,y:y+.12,z:0}))
  for(let j=0;j<4;j++){
    const m=5+j*4
    for(let i=0;i<4;i++){
      const f=i/3
      p[m+i]={x:1-x+.038*(j-1),y:y-(i===1?.042:i===2?.087*amount:i===3?.2*amount-.058:0),
        z:-f*(1-amount)*.036}
    }
  }
  p[4]=pinch?{...p[8]}:{x:1-x-.136,y:y+.015,z:0}
  p[0].x+=Math.sin(angle)*.12
  p[0].y=y+.12*Math.cos(angle)
  return p
}
function rig(){
  const log=[]
  const g=new Gestures((type,d)=>log.push({type,...d}),{expressive:true})
  let now=0
  return {log,g,feed:(...landmarks)=>g.frame({landmarks},now+=40,640,480),
    of:type=>log.filter(e=>e.type===type)}
}
test('synthetic 21 points: fist confirmation, continuous bloom, latch and pinch exclusion',()=>{
  const {feed,of}=rig()
  for(let i=0;i<3;i++)feed(sample(.5,.45,0,true))
  assert.equal(of('bloomChange').length,0)
  feed(sample(.5,.45,0,true))
  assert.equal(of('bloomChange')[0].value,0)
  feed(sample(.5,.45,.55))
  const half=of('bloomChange').at(-1).value
  assert.ok(half>.15&&half<.85,String(half))
  for(let i=0;i<8;i++)feed(sample())
  assert.equal(of('bloomChange').length,6)
  assert.equal(of('pinchStart').length,0)
  for(let i=0;i<5;i++)feed(sample(.5,.45,1,true))
  assert.equal(of('pinchStart').length,1)
})
test('synthetic: rotation and zoom exclusion, restored hand rebases',()=>{
  const {feed,of}=rig()
  feed(sample());feed(sample(.5,.45,1,false,.17))
  feed(sample(.4),sample(.65));feed(sample(.38),sample(.67))
  assert.equal(of('rotationChange').length,1)
  assert.ok(of('zoomChange')[0].scale>1)
  for(let i=0;i<6;i++)feed(sample(.38))
  assert.equal(of('rotationChange').length,1)
})
test('3D CPU mesh: half bloom holds, sounds cross thresholds once, bounded zoom and 360 turn',()=>{
  const cues=[],camera=new OrthographicCamera(0,1672,0,-941,1,4000)
  camera.position.z=1800
  const w=couture(camera,{space(){},cue:k=>cues.push(k)},{hidden:true})
  const advance=(n=29)=>{for(let i=0;i<n;i++)w.update(0,.06)}
  w.blossom(0);w.blossom(0);advance()
  assert.equal(w.pose.bloom,0)
  w.blossom(.5);advance()
  assert.equal(w.pose.bloom,.5)
  w.blossom(1);w.blossom(1);w.magnify(10);advance()
  assert.deepEqual(cues,['close','bloom'])
  assert.ok(Math.abs(w.pose.zoom-2.2)<.001)
  for(let i=0;i<12;i++){w.rotate(Math.PI/6);advance(8)}
  assert.ok(Math.abs(w.pose.angle-2*Math.PI)<.003)
  w.reset();advance()
  assert.ok(Math.abs(w.pose.angle)<.001)
  for(const m of w.surfaces)assert.ok(m.geometry.attributes.normal.array.every(Number.isFinite))
})
