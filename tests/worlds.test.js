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
    const p=new Vector3(790+lx,-445+ly,0).project(camera)
    return {x:(p.x+1)/2,y:(1-p.y)/2}
  }
  // Stationary pointer never plucks.
  assert.equal(w.pointerMove({x:.5,y:.5},{x:.5,y:.5},'m'),0)
  assert.equal(w.plucks,0)
  // Sweep across each string at mid height.
  for(let i=0;i<5;i++){
    const s=w.strings[i],mid=Math.floor(36/2)
    const lx=s.world[mid*2],ly=s.world[mid*2+1]
    const left=toScreen(lx-18,ly),right=toScreen(lx+18,ly)
    const hits=w.pointerMove(right,left,'m')
    assert.ok(hits>=1,`string ${i} hit`)
  }
  assert.equal(w.plucks,5)
  const notes=log.filter(e=>e[0]==='pluck').map(e=>e[1])
  assert.deepEqual(notes,[0,1,2,3,4])
  // Immediately re-crossing the same vibrating string is guarded, then allowed after decay.
  const s=w.strings[2],mid=Math.floor(36/2)
  const left=toScreen(s.world[mid*2]-18,s.world[mid*2+1]),right=toScreen(s.world[mid*2]+18,s.world[mid*2+1])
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
