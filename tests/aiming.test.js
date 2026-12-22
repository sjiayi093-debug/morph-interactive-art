import test from 'node:test'
import assert from 'node:assert/strict'
import {Gestures} from '../src/gestures.js'
import {preselection} from '../src/preselection.js'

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

function input(){
  let now=0
  const log=[]
  const g=new Gestures((type,d)=>log.push({type,...d}),{expressive:true})
  const feed=(...landmarks)=>g.frame({landmarks},now+=40,640,480)
  const events=type=>log.filter(e=>e.type===type)
  return {feed,events,g}
}
test('S3.4: horizontal/vertical pointing with wrist noise and rapid sweeps never moves the view',()=>{
  const {feed,events,g}=input()
  for(let i=0;i<90;i++){
    feed(pointing(.5+.23*Math.sin(i*.36),.45+.2*Math.sin(i*.27),.24*Math.sin(.23*i)))
    assert.equal(g.intent,'AIMING')
  }
  for(const type of ['rotationChange','zoomChange','wave','bloomChange','pinchStart'])assert.equal(events(type).length,0,type)
})
test('S3.4: pinch preparation stops rotation, pinch works with three fingers curled, release stays aimed',()=>{
  const {feed,events,g}=input()
  for(let i=0;i<12;i++)feed(sample(.45,.5,1,false,i*.06))
  assert.ok(events('rotationChange').length)
  const n=events('rotationChange').length
  for(let i=0;i<8;i++){
    const palm=sample(.45,.5,1,false,.2*Math.sin(i))
    palm[4]={...palm[8],x:palm[8].x-.061}
    feed(palm)
    assert.equal(g.intent,'AIMING')
  }
  for(const gap of [.54,.2,.18,.16,.15,.52,.6,1])feed(pointing(.51,.44,.17,gap))
  assert.equal(events('pinchStart').length,1)
  assert.equal(events('pinchEnd').length,1)
  assert.equal(g.intent,'AIMING')
  for(let i=0;i<16;i++)feed(sample(.5,.45,1,false,-.42+.035*Math.sin(i)))
  assert.equal(events('rotationChange').length,n)
  assert.equal(g.intent,'READY')
  for(let i=0;i<9;i++)feed(sample(.5,.45,1,false,-.42+i*.052))
  assert.ok(events('rotationChange').length>n)
  assert.ok(Math.abs(events('rotationChange')[n].roll)<.09)
})
test('S3.4: open-palm translation and a single wrist spike do not arm rotation',()=>{
  const {feed,events}=input()
  for(let i=0;i<36;i++)feed(sample(.28+i*.01,.5,1,false,i===15?.28:.033*Math.sin(i)))
  assert.equal(events('rotationChange').length,0)
})
test('S3.4: symmetric slow zoom tolerates isolated shape dips and stops on pointing',()=>{
  for(const direction of [-1,1]){
    const {feed,events,g}=input()
    for(let i=0;i<86;i++){
      const d=direction>0?.193+i*.001:.278-i*.001
      feed(sample(.5-d),sample(.5+d,.45,i%9===5?.645:1))
    }
    const zoom=events('zoomChange')
    assert.ok(zoom.length>=80)
    assert.ok(zoom.every(x=>direction*(x.scale-1)>0))
    const total=zoom.reduce((v,e)=>v*e.scale,1)
    assert.ok(Math.abs(total-(.278/.193)**(.72*direction))<.001)
    // One odd frame only holds the zoom; pointing held for three frames ends it.
    for(let i=0;i<3;i++)feed(pointing(direction>0?.26:.34,.32),sample(.72))
    assert.equal(g.intent,'AIMING')
    assert.equal(events('zoomChange').length,zoom.length)
    assert.equal(events('rotationChange').length,0)
  }
})
test('S3.4: edge hysteresis is bounded in distance and time, including a newly occluded anchor',()=>{
  const make=()=>({uv:{x:.6},object:{userData:{radius:480,motion:{held:false}},matrixWorld:{elements:[1,0,0]}}})
  const a=make(),b=make()
  let occluded=false
  const picker={pick:p=>!occluded&&p.x<.5?a:b}
  const select=preselection(picker,{left:0,right:1600},{innerWidth:1200,innerHeight:720})
  const p=x=>({x,y:.4})
  assert.equal(select.choose(p(.499),0),a)
  assert.equal(select.choose(p(.501),40),a)
  assert.equal(select.choose(p(.501),65,true),a)
  occluded=true
  assert.equal(select.choose(p(.501),80,true),b)
  occluded=false
  assert.equal(select.choose(p(.48),90),a)
  assert.equal(select.choose(p(.51),110),b)
  select.clear()
  assert.equal(select.choose(p(.499),150),a)
  assert.equal(select.choose(p(.501),160),a)
  assert.equal(select.choose(p(.501),350),b)
})
