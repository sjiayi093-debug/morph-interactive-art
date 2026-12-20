import test from 'node:test'
import assert from 'node:assert/strict'
import {OrthographicCamera} from 'three'
import {lumina} from '../src/lumina.js'

function rig(){
  const c=new OrthographicCamera(0,1672,0,-941,1,4000)
  c.position.z=1800
  c.updateMatrixWorld()
  const w=lumina(c,{})
  let t=0
  const step=n=>{for(let i=0;i<n;i++)w.update(t+=.04,.04)}
  function at(x,y){
    const p=w.toWorld(x,y)
    return {x:p.x/1672,y:-p.y/941}
  }
  step(1)
  return {w,step,at}
}

test('S5.5 synthetic: hover gathers, moving through strings delivers without plucking',()=>{
  const {w,step,at}=rig()
  Object.assign(w.food[0],{x:208,y:-87})
  const p=at(208,-87)
  w.pointerMove(p,null,1,'mouse')
  step(6)
  assert.equal(w.gathering,false)
  step(6)
  assert.ok(w.gathering)
  w.pointerMove(at(-5,62),p,1,'mouse')
  step(32)
  assert.ok(w.eaten>0)
  assert.equal(w.gathering,false)
  assert.equal(w.plucks,0)
})

test('S5.5 synthetic: growth stops at 130 percent',()=>{
  const {w,step,at}=rig()
  assert.equal(w.growth,1)
  for(const [count,scale] of [[6,1.1],[16,1.2],[30,1.3],[34,1.3]]){
    for(let attempt=0;w.eaten<count&&attempt<4;attempt++){
      for(let i=0;i<w.food.length;i++){
        w.food[i].x=i<count-w.eaten?-150:240
        w.food[i].y=-170
      }
      w.pointerMove(at(-150,-170),at(-151,-170),'m')
      step(17)
    }
    step(90)
    assert.ok(Math.abs(w.growth-scale)<.002)
  }
})

test('S5.5 synthetic: varied notes accelerate charge, active zoom prevents tide',()=>{
  const {w,step}=rig()
  w.playKey('1')
  const first=w.charge
  w.playKey('2')
  assert.ok(w.charge>2*first)
  for(let i=0;i<12;i++){step(4);w.playKey(String(i%5+1))}
  assert.ok(w.charged)
  const palms=[{form:{spread:true}},{form:{spread:true}}]
  w.sample(palms,0);w.magnify(1.07,true);w.sample(palms,450)
  assert.equal(w.tides,0)
  step(13);w.sample(palms,900);w.sample(palms,1300);w.sample(palms,1850)
  assert.equal(w.tides,1)
  assert.equal(w.charge,0)
})
