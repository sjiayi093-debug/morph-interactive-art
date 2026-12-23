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
  p[4]=pinch?{...p[8]}:{x:1-x-(amount<.4?.024:.136),y:y+.015,z:0}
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
  const arrived=of('bloomChange').map(e=>e.value)
  assert.ok(arrived.length>=6&&arrived.length<=9,`emitted ${arrived.length}`)
  for(let i=1;i<arrived.length;i++)assert.ok(arrived[i]>=arrived[i-1],'opening stays monotonic')
  assert.equal(arrived.at(-1),1)
  assert.equal(of('pinchStart').length,0)
  for(let i=0;i<5;i++)feed(sample(.5,.45,1,true))
  assert.equal(of('pinchStart').length,1)
})
test('synthetic: rotation and zoom exclusion, restored hand rebases',()=>{
  const {feed,of}=rig()
  for(let i=0;i<5;i++)feed(sample())
  for(const angle of [.12,.15,.18,.21])feed(sample(.5,.45,1,false,angle))
  feed(sample(.4),sample(.65));feed(sample(.38),sample(.67))
  const turns=of('rotationChange').length
  assert.ok(turns>0)
  assert.ok(of('zoomChange')[0].scale>1)
  for(let i=0;i<6;i++)feed(sample(.38))
  assert.equal(of('rotationChange').length,turns)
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

test('synthetic crossing with shuffled hands and swapped labels keeps velocity identities',()=>{
  const {g,of}=rig()
  for(let i=0;i<=10;i++){
    const left=sample(.235+i*.051,.51,1,true),right=sample(.765-i*.051,.50,1,true)
    const order=i%2?[right,left]:[left,right]
    g.frame({landmarks:order,handedness:[[{categoryName:'Left',score:.99}],[{categoryName:'Right',score:.99}]]},i*40,640,480)
  }
  assert.ok(g.hands[0].index.x>g.hands[1].index.x)
  assert.equal(of('pinchStart').length,2)
  assert.equal(of('zoomChange').length,0)
  assert.equal(of('rotationChange').length,0)
  assert.equal(of('wave').length,0)
})
test('synthetic wave requires speed, direction and open hand, then cooldown',()=>{
  for(const kind of ['slow','turn','pinch','dual','reverse','wave']){
    const {feed,of}=rig()
    const n=kind==='slow'?38:8
    for(let pass=0;pass<2;pass++)for(let i=0;i<=n;i++){
      const dx=kind==='reverse'?[0,.08,.16,.23,.105,.16,.24,.32,.38][i]:i*.4/n
      const p=sample(.26+dx,.52,1,kind==='pinch',kind==='turn'?i*.2:0)
      if(kind==='dual')feed(p,sample(.83))
      else feed(p)
    }
    // 'reverse': a wind-up never blocks the stroke, and the return stroke is debounced.
    assert.equal(of('wave').length,kind==='wave'||kind==='reverse'?1:0,kind)
  }
})
test('two raycasts cannot take the same petal, independent return and exact scatter resets',()=>{
  const camera=new OrthographicCamera(0,1672,0,-941,1,4000)
  camera.position.z=1800
  const cues=[],w=couture(camera,{space(){},tension(){},cue:k=>cues.push(k)})
  const tick=n=>{for(let i=0;i<n;i++)w.update(0,.06)}
  tick(1)
  const a={x:.18,y:.62},b={x:.568,y:.47}
  assert.ok(w.grab(a,1))
  assert.equal(w.grab(a,2),false)
  assert.ok(w.grab(b,2))
  assert.notEqual(...w.locks)
  assert.equal(w.scatter(),false)
  w.move({x:.08,y:.54},1);w.move({x:.84,y:.47},2)
  tick(3)
  const held=w.locks[1]
  w.release(1);tick(3)
  assert.deepEqual(w.locks,[null,held])
  w.release(2);tick(36)
  assert.equal(w.distance,0)
  for(let i=0;i<3;i++){
    assert.ok(w.scatter())
    tick(21)
    assert.ok(w.surfaces.every(m=>m.position.length()>1))
    assert.equal(w.grab(a,3),false)
    tick(40)
    assert.equal(w.busy,false)
    assert.equal(w.scatter(),false)
    assert.ok(w.surfaces.every(m=>m.position.length()===0&&m.quaternion.w===1))
    tick(24)
  }
  assert.deepEqual(cues,['scatter','gather','scatter','gather','scatter','gather'])
})
test('synthetic duplicate held pinch cannot start a wave; lost and restored palms reset opening mode',()=>{
  const {feed,g,of}=rig()
  for(let i=0;i<4;i++)feed(sample(.45,.45,0))
  assert.equal(of('bloomChange').length,1)
  feed()
  g.expire(g.hands[0].time+200)
  for(let i=0;i<6;i++)feed(sample(.45,.45,.6))
  assert.equal(of('bloomChange').length,1)
  g.reset('suspended')
  assert.equal(g.hands.length,0)
  assert.equal(of('wave').length,0)
})
test('dual release: returning hands and small idle shifts do not start zoom',()=>{
  const {feed,of}=rig()
  for(let i=0;i<5;i++)feed(sample(.2,.5,1,true),sample(.8,.5,1,true))
  for(let i=0;i<12;i++)feed(sample(.24,.5),sample(.76-.003*Math.sin(i),.5))
  assert.equal(of('zoomChange').length,0)
  feed(sample(.2,.5),sample(.8,.5))
  assert.equal(of('zoomChange').length,1)
})
test('four folded fingers with extended thumb are not a closed fist',()=>{
  const {feed,of}=rig()
  const p=sample(.5,.45,0)
  p[4]={x:.445,y:.367,z:.012}
  for(let i=0;i<12;i++)feed(p)
  assert.equal(of('bloomChange').length,0)
  for(let i=0;i<8;i++)feed(sample(.5,.45,0))
  assert.equal(of('bloomChange')[0].value,0)
})


test('S3.5 synthetic: brief single-hand dropout during bloom preserves opening control and target',()=>{
  const {g,feed,of}=rig()
  for(let i=0;i<4;i++)feed(sample(.45,.45,0))
  assert.equal(g.intent,'BLOOM')
  assert.equal(g.form.active,true)
  for(let i=0;i<4;i++)feed(sample(.45,.45,.5))
  const before=of('bloomChange').length
  assert.ok(before>1)
  assert.equal(g.intent,'BLOOM')
  // One missed detection inside the grace window must not freeze or reset the opening.
  feed()
  assert.equal(g.intent,'BLOOM')
  assert.equal(g.form.active,true)
  assert.equal(g.hands.length,1)
  for(let i=0;i<6;i++)feed(sample(.45,.45,1))
  const after=of('bloomChange')
  assert.ok(after.length>before,'opening resumes after the brief dropout')
  assert.equal(after.at(-1).value,1)
  assert.equal(of('trackingLost').length,0)
  // A real expiry beyond the grace window still resets the form safely.
  feed();g.expire(g.hands[0].time+200)
  assert.equal(g.form.active,false)
  assert.equal(g.hands.length,0)
})

test('S3.5 synthetic: bloom acceleration eases at 60 Hz and settles exactly',()=>{
  const camera=new OrthographicCamera(0,1672,0,-941,1,4000)
  camera.position.z=1800
  const w=couture(camera,{space(){},cue(){}},{hidden:true},{hidden:true})
  const dt=1/60
  let t=0
  const advance=()=>{t+=dt;w.update(t,dt);return w.pose.bloom}
  w.update(t,dt)
  w.blossom(0)
  let prev=w.pose.bloom,prevStep=0,maxAccel=0,monotonic=true
  for(let i=0;i<120;i++){
    const b=advance(),step=b-prev
    if(step>1e-9)monotonic=false
    if(i>0)maxAccel=Math.max(maxAccel,Math.abs(step-prevStep))
    prev=b;prevStep=step
  }
  assert.ok(monotonic,'closing is monotonic with no overshoot')
  assert.ok(maxAccel<.015,`acceleration is eased (${maxAccel})`)
  assert.equal(w.pose.bloom,0)
  w.blossom(1)
  let up=true
  prev=w.pose.bloom
  for(let i=0;i<120;i++){
    const b=advance()
    if(b<prev-1e-9)up=false
    prev=b
  }
  assert.ok(up,'opening is monotonic with no overshoot')
  assert.equal(w.pose.bloom,1)
  // Rapid noisy target reversals do not produce sudden slope reversals.
  w.blossom(0)
  for(let i=0;i<8;i++)advance()
  for(let i=0;i<40;i++){
    w.blossom(i%2?.55:.45)
    const before=w.pose.bloom
    const b=advance()
    const step=b-before
    assert.ok(Math.abs(step)<=1.65*dt+.002,'speed limit holds under noisy targets')
  }
  w.blossom(1)
  for(let i=0;i<160;i++)advance()
  assert.equal(w.pose.bloom,1)
})
