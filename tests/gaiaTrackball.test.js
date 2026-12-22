import test from 'node:test'
import assert from 'node:assert/strict'
import {OrthographicCamera,Quaternion,Vector3} from 'three'
import {gaia} from '../src/gaia.js'
import {trackball} from '../src/gaiaTrackball.js'
import {Gestures} from '../src/gestures.js'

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
  p[4]=pinch?{...p[8]}:{x:1-x-(amount<.4 ? .024 : .136),y:y+.015,z:0}
  p[0].x+=Math.sin(angle)*.12
  p[0].y=y+.12*Math.cos(angle)
  return p
}

function pointing(x,y,angle=0,gap=1){
 const hand=sample(x-.038,y+.142,0,false,angle)
 const straight=sample(x-.038,y+.142,1,false,angle)
 for(let i=5;i<=8;i++)hand[i]=straight[i]
 hand[4]={...hand[8],x:hand[8].x-.114*gap}
 return hand
}

function setup(){
  const w=gaia(new OrthographicCamera(0,1672,0,-941,1,4000),{})
  let ms=0
  const tick=(n=1)=>{for(let i=0;i<n;i++)w.update((ms+=1000/60)/1000,1/60)}
  tick()
  const g=new Gestures((name,d)=>{
    if(name==='intentChange')w.setIntent(d.mode)
    if(name==='zoomChange')w.magnify(d.scale,true)
    if(name==='pointerMove'&&g.hands.length===1)w.point(d)
    if(name==='pinchStart')w.press(d)
    if(name==='pinchEnd')w.release(d)
    if(name==='rotationChange'||name==='wave')assert.fail('duplicate legacy motion')
  },{expressive:true})
  g.setHandRotation('trackball')
  const feed=(...landmarks)=>{
    g.frame({landmarks},ms,640,480)
    w.sample(g.hands,ms)
    tick(2)
  }
  const q=w.orbit.quaternion
  return {w,q,tick,feed,reset(){g.reset();w.reset()}}
}

test('open hand travels horizontally, vertically, diagonally and rolls, without wrist gate',()=>{
  const {reset,q,feed}=setup()
  for(const [dx,dy,r] of [[.2,0,0],[0,-.18,0],[-.2,.2,0],[0,0,.4]]){
    reset()
    feed(sample())
    const initial=q.clone()
    for(let i=1;i<=18;i++)feed(sample(.5+dx*i/18,.45+dy*i/18,1,false,r*i/18))
    const diff=q.clone().multiply(initial.invert())
    if(dx)assert.ok(diff.y*dx>.035)
    if(dy)assert.ok(diff.x*dy>.035)
    if(r)assert.ok(diff.z<-.08)
    assert.ok(Math.abs(q.length()-1)<1e-6)
  }
})
test('trackball crosses both poles, completes full turns and damps after mouse release',()=>{
  const q=new Quaternion(),ball=trackball(q)
  let lo=1,hi=-1,travel=0
  const axis=new Vector3()
  for(let k=0;k<5;k++){
    for(let i=0;i<26;i++){
      const y=.86-i*.028
      ball.pointer({x:.5,y},{x:.5,y:y-.028},4,2.5,1/60)
      const prev=q.clone()
      ball.advance(1/60,0)
      const z=axis.set(0,1,0).applyQuaternion(q).z
      hi=Math.max(hi,z);lo=Math.min(lo,z)
      const arc=q.angleTo(prev)
      assert.ok(arc<=5.6/60+1e-6)
      travel+=arc
    }
  }
  assert.ok(lo<-.99&&hi>.99&&travel>Math.PI*2)
  ball.release()
  const prev=q.clone()
  for(let i=0;i<60;i++)ball.advance(1/60,0)
  assert.ok(prev.angleTo(q)>.12)
  prev.copy(q)
  ball.advance(1/60,0)
  assert.ok(prev.angleTo(q)<1e-5)
})
test('pointer, pinch and zoom freeze the actual quaternion. Loss and outliers never replay',()=>{
  const {q,w,tick,feed}=setup()
  for(let i=0;i<12;i++)feed(sample(.36+.018*i))
  const locked=q.clone()
  for(let i=0;i<15;i++)feed(pointing(.43+.008*i,.52))
  assert.ok(w.paths.trail.count>4)
  for(let i=0;i<5;i++)feed(sample(.5,.55,1,true))
  feed(sample(.5,.55));feed(sample(.5,.55))
  assert.equal(w.paths.pending,false,'camera pinches never start a link')
  for(let i=0;i<20;i++)feed(sample(.35-i*.005),sample(.65+i*.005))
  assert.equal(w.intent,'ZOOM')
  assert.ok(w.pose.zoom>1.1)
  assert.ok(q.angleTo(locked)<1e-6)
  feed();w.cancel();tick(12)
  feed(sample(.65));feed(sample(.5));tick(6)
  assert.ok(q.angleTo(locked)<1e-6)
  const count=w.paths.trail.count
  assert.ok(count>0)
  tick(195);assert.equal(w.paths.trail.count,0)
})
test('slow deliberate motion survives jitter rejection and reverses promptly',()=>{
  const {q,feed}=setup()
  const home=q.clone()
  for(let i=0;i<18;i++)feed(sample(.5+.00045*Math.sin(i)))
  assert.ok(q.angleTo(home)<1e-6)
  for(let i=0;i<40;i++)feed(sample(.5+.001*i))
  const peak=q.angleTo(home)
  assert.ok(peak>.12)
  feed(sample(.532));feed(sample(.524))
  assert.ok(q.angleTo(home)<peak-.015)
})
