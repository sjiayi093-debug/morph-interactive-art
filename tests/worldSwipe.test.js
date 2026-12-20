import test from 'node:test'
import assert from 'node:assert/strict'
import {WorldSwipe} from '../src/worldSwipe.js'
import {Wave} from '../src/wave.js'

const palm=x=>({center:{x,y:.52},id:1,angle:0,gap:1,form:{spread:true}})
// World switching uses a V sign; an open palm no longer switches.
const vee=x=>({center:{x,y:.52},id:1,angle:0,gap:1,form:{victory:true}})
function run(distance=.52,dt=33,change=()=>{}){
  const swipe=new WorldSwipe(),hits=[]
  for(let i=0;i<=10;i++){
    const hands=[vee(.5+distance*(i/10-.5))]
    change(hands,i)
    const hit=swipe.sample(hands,dt*i)
    if(hit)hits.push(hit)
  }
  return hits
}

test('V sign synthetic: viewer-right sweep = next, viewer-left = previous, one crossing per fast horizontal sweep',()=>{
  // Camera X increasing is the viewer's left (mirrored display), so it returns -1 (previous).
  assert.deepEqual(run(),[-1])
  assert.deepEqual(run(-.52),[1])
  assert.deepEqual(run(.57,45),[-1])
  assert.deepEqual(run(.52,70),[])
  assert.deepEqual(run(.55,33,([h],i)=>{h.center.y+=i*.041}),[])
  assert.deepEqual(run(.54,33,([h],i)=>{h.angle=i*.118}),[])
})

test('S5.5 synthetic: short waves still belong to the flower',()=>{
  const wave=new Wave()
  assert.ok(Array.from({length:9},(_,i)=>wave.sample(palm(.2+i*.045),i*32)).some(Boolean))
  assert.deepEqual(run(.36,25),[])
})

test('S5.5 synthetic: reject lost/reassigned hands, pointing, pinches, two hands and jumps',()=>{
  for(const patch of [{missing:true},{id:2},{form:{victory:false}},{form:{spread:true}},{aiming:true},{pinched:true},{count:1}]){
    assert.deepEqual(run(.52,33,([h],i)=>{if(i===5)Object.assign(h,patch)}),[])
  }
  assert.deepEqual(run(.52,33,(hands,i)=>{if(i===5)hands.push(vee(.4))}),[])
  assert.deepEqual(run(.52,33,([h],i)=>{if(i===5)h.center.x=1}),[])
})
