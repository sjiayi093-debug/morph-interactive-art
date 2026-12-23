import test from 'node:test'
import assert from 'node:assert/strict'
import {OrthographicCamera,Vector3} from 'three'
import {gaia} from '../src/gaia.js'
import {lumina} from '../src/lumina.js'

function rig(){
  const camera=new OrthographicCamera(0,1672,0,-941,1,4000)
  camera.position.z=1800
  camera.updateMatrixWorld()
  const log=[]
  const sound={space(){},pluck(i,pan,s){log.push(['pluck',i,pan,s])},cue(k){log.push(['cue',k])},tier(){},burst(){}}
  return {camera,log,sound}
}

test('S4 synthetic: Gaia rotates, drags, zooms and resets within bounds',()=>{
  const {camera,log,sound}=rig()
  const g=gaia(camera,sound)
  assert.equal(g.handRotation,true)
  assert.equal(g.hasPull,false)
  g.update(0,1/60)
  assert.deepEqual(g.pose,{angle:0,zoom:1,bloom:1,tilt:0})
  g.rotate(.6)
  for(let i=0;i<60;i++)g.update(i/60,1/60)
  assert.ok(g.pose.angle>.45&&g.pose.angle<=.60001,`angle ${g.pose.angle}`)
  g.drag(.1,.08)
  for(let i=0;i<30;i++)g.update(1+i/60,1/60)
  assert.ok(g.pose.angle>.9,`drag angle ${g.pose.angle}`)
  assert.ok(g.pose.tilt>.05)
  g.drag(0,.6)
  for(let i=0;i<30;i++)g.update(2+i/60,1/60)
  assert.ok(g.pose.tilt>Math.PI/2,'drag passes the old polar clamp')
  g.magnify(3)
  for(let i=0;i<90;i++)g.update(3+i/60,1/60)
  assert.ok(Math.abs(g.pose.zoom-2.8)<.002,`zoom ${g.pose.zoom}`)
  g.magnify(.1)
  for(let i=0;i<120;i++)g.update(4+i/60,1/60)
  assert.ok(Math.abs(g.pose.zoom-.65)<.002)
  g.reset()
  for(let i=0;i<180;i++)g.update(6+i/60,1/60)
  assert.ok(Math.abs(g.pose.angle)<.002&&Math.abs(g.pose.zoom-1)<.002&&Math.abs(g.pose.tilt)<.002)
  // Scene really rotates and contains finite geometry.
  let finite=true
  g.scene.traverse(o=>{if(o.geometry?.attributes?.position&&!o.geometry.attributes.position.array.every(Number.isFinite))finite=false})
  assert.ok(finite)
})

test('S5 synthetic: crossing each of the five Lumina strings plucks its pentatonic voice',()=>{
  const {camera,log,sound}=rig()
  const w=lumina(camera,sound)
  w.update(0,1/60)
  assert.equal(w.strings.length,5)
  assert.equal(w.handRotation,false)
  const toScreen=(lx,ly)=>{
    const q=w.toWorld(lx,ly),p=new Vector3(q.x,q.y,0).project(camera)
    return {x:(p.x+1)/2,y:(1-p.y)/2}
  }
  // Stationary pointer never plucks.
  assert.equal(w.pointerMove({x:.5,y:.5},{x:.5,y:.5},'m'),0)
  assert.equal(w.plucks,0)
  // Sweep across each string at mid height.
  for(let i=0;i<5;i++){
    const s=w.strings[i],mid=Math.floor(36/2)
    const lx=s.world[mid*2],ly=s.world[mid*2+1]
    const left=toScreen(lx,ly-18),right=toScreen(lx,ly+18)
    const hits=w.pointerMove(right,left,'m')
    assert.ok(hits>=1,`string ${i} hit`)
  }
  assert.equal(w.plucks,5)
  const notes=log.filter(e=>e[0]==='pluck'&&e[3]!==.32).map(e=>e[1]) // .32 is the soft plankton chime, not a string
  assert.deepEqual(notes,[0,1,2,3,4])
  // Immediately re-crossing the same vibrating string is guarded, then allowed after decay.
  const s=w.strings[2],mid=Math.floor(36/2)
  const left=toScreen(s.world[mid*2],s.world[mid*2+1]-18),right=toScreen(s.world[mid*2],s.world[mid*2+1]+18)
  w.pointerMove(right,left,'m')
  assert.equal(w.plucks,5)
  for(let k=0;k<10;k++)w.update(.2+k/60,1/60)
  w.pointerMove(left,right,'m')
  assert.equal(w.plucks,6)
  // A path far below the strings never triggers.
  const a=toScreen(0,-420),b=toScreen(120,-420)
  w.pointerMove(b,a,'m')
  assert.equal(w.plucks,6)
  // Reset clears vibration and zoom; zoom follows magnify with bounds.
  w.magnify(2,false)
  for(let k=0;k<120;k++)w.update(2+k/60,1/60)
  assert.ok(Math.abs(w.pose.zoom-1.36)<.002,`zoom ${w.pose.zoom}`)
  w.reset()
  for(let k=0;k<120;k++)w.update(4+k/60,1/60)
  assert.ok(Math.abs(w.pose.zoom-1)<.002)
  assert.ok(w.strings.every(s=>s.glow===0&&s.strum<0))
  // Every dynamic string buffer is finite.
  assert.ok(w.strings.every(s=>s.geo.attributes.position.array.every(Number.isFinite)))
})

test('S5 synthetic: Lumina stir, pulse, steer, feeding, night, resonance and light tide',()=>{
  const {camera,log,sound}=rig()
  const w=lumina(camera,sound)
  let t=0
  const step=n=>{for(let k=0;k<n;k++){t+=1/60;w.update(t,1/60)}}
  step(2)
  const toScreen=(lx,ly)=>{const q=w.toWorld(lx,ly),p=new Vector3(q.x,q.y,0).project(camera);return {x:(p.x+1)/2,y:(1-p.y)/2}}
  const cross=i=>{const s=w.strings[i],m=18;return w.pointerMove(toScreen(s.world[m*2],s.world[m*2+1]+18),toScreen(s.world[m*2],s.world[m*2+1]-18),'m')}
  // Stir: moving a pointer through the water kicks nearby tentacles.
  const s0=w.strings[1],m=18
  w.pointerMove(toScreen(s0.world[m*2]+30,s0.world[m*2+1]),toScreen(s0.world[m*2],s0.world[m*2+1]),'m')
  assert.ok(w.stirs>=1)
  assert.ok(Math.abs(s0.kx)+Math.abs(s0.ky)>1)
  // Breathing pulse is button / key only: closing and opening the hand does nothing.
  const hand=a=>({missing:false,pinched:false,form:{curled:false,amount:a}})
  let ms=0
  const breath=()=>{w.sample([hand(.2)],ms);ms+=150;w.sample([hand(.8)],ms);ms+=500}
  breath();step(30);assert.equal(w.pulses,0)
  const y0=w.pos.y
  w.pulse();step(30);assert.equal(w.pulses,1)
  w.pulse();step(30);assert.equal(w.pulses,2)
  assert.equal(w.combo,2)
  assert.ok(w.pos.y>y0||w.pos.y!==y0,'pushed')
  step(60*4)
  // Steer: pinching the bell tows the whole jelly; releasing it glides and drifts home.
  const bellPt=toScreen(-5,62)
  const before=w.pos.x
  assert.equal(w.pinchDown({source:'hand',id:3,point:bellPt}),true)
  assert.equal(w.steering,true)
  const to=toScreen(-5,62)
  w.pinchMove({source:'hand',id:3,point:{x:to.x-.08,y:to.y+.1}})
  step(40)
  assert.ok(Math.abs(w.pos.x-before)>40,`moved ${w.pos.x-before}`)
  assert.equal(w.pointerMove(bellPt,{x:bellPt.x-.01,y:bellPt.y},'m'),0)
  w.pinchUp({id:3})
  assert.equal(w.steering,false)
  step(60*20)
  assert.ok(Math.abs(w.pos.x-640)<60,`home ${w.pos.x}`)
  // Feeding: touching plankton makes it fly into the bell; enough of it grows the jellyfish.
  for(let k=0;k<7;k++){
    const f=w.food[k];f.x=-100;f.y=-150
    w.pointerMove(toScreen(f.x+3,f.y),toScreen(f.x-3,f.y),'m')
    step(50)
  }
  assert.ok(w.eaten>=6,`eaten ${w.eaten}`)
  assert.equal(w.stage,Math.min(8,w.eaten))
  assert.ok(w.growth>1)
  // Deep-sea night: a fist held about 0.8 s toggles once and waits for the hand to open again.
  const fist={missing:false,pinched:false,form:{curled:true,amount:.1}}
  for(let k=0;k<10;k++)w.sample([fist],20000+k*100)
  assert.equal(w.nights,1)
  step(120)
  assert.ok(w.night>.7,`night ${w.night}`)
  assert.equal(w.pulses,2)
  // The tide needs full resonance first.
  assert.equal(w.tide(),false)
  let n=0
  while(!w.charged&&n++<80){cross(n%5);step(14)}
  assert.ok(w.charged,`charge ${w.charge}`)
  assert.equal(w.hint,'luminaTide')
  step(60*3)
  const open={missing:false,pinched:false,form:{curled:false,amount:.9,spread:true}}
  const before2=log.filter(e=>e[0]==='pluck').length
  for(let k=0;k<6;k++)w.sample([open,open],30000+k*100)
  assert.equal(w.tides,0,'open palms no longer release the tide')
  assert.equal(w.tide(),true)
  assert.equal(w.tides,1)
  assert.equal(w.charge,0)
  assert.equal(w.hint,'luminaTideGo')
  step(60)
  assert.ok(log.filter(e=>e[0]==='pluck').length>before2)
  step(60*4)
  // Pinch pull still works on a string.
  const s=w.strings[1]
  const p0=toScreen(s.world[m*2],s.world[m*2+1])
  assert.equal(w.pinchDown({source:'hand',id:7,point:p0}),true)
  w.pinchMove({source:'hand',id:7,point:toScreen(s.world[m*2]+s.px*100,s.world[m*2+1]+s.py*100)})
  assert.ok(Math.abs(s.pull)>60)
  w.pinchUp({id:7})
  assert.equal(w.pulls,1)
  // Reset clears everything.
  w.reset();step(2)
  assert.equal(w.eaten,0)
  assert.equal(w.charge,0)
  assert.equal(w.pos.x,640)
})
