import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {sky} from '../src/gaiaSky.js'

function fixture(){
  const scene=new T.Scene(),pivot=new T.Group()
  scene.add(pivot)
  const s=sky(scene,pivot,new T.MeshBasicMaterial())
  s.update(0,1/60)
  return s
}

test('the comet follows one 24% circular arc at all tilts and remains depth-tested',()=>{
  const s=fixture(),{node,track,ring}=s
  const tail=node.children[0],dust=node.children[1],path=tail.geometry.attributes.position
  assert.equal(track.material.uniforms.halfWidth.value,1.125)
  assert.equal(track.geometry.attributes.position.getX(0),565)
  assert.equal(dust.geometry.attributes.position.count,15)
  assert.ok(node.children.every(m=>m.material.depthTest&&!m.material.depthWrite))
  const a=new T.Vector3(),b=new T.Vector3()
  for(const t of [0,5,11,24,36,60]){
    s.tilt(.026,.011)
    s.update(t,1/60)
    node.updateMatrix()
    a.fromBufferAttribute(path,0).applyMatrix4(node.matrix)
    assert.ok(a.distanceTo(node.position)<.001)
    for(let i=0;i<path.count;i+=2){
      b.fromBufferAttribute(path,i).applyMatrix4(node.matrix)
      assert.ok(Math.abs(b.length()-565)<.001&&Math.abs(b.z)<.001)
    }
    assert.ok(Math.abs(a.angleTo(b)/Math.PI/2-.24)<1e-6)
    assert.ok(a.applyQuaternion(ring.quaternion).distanceTo(s.halo.position)<.001)
  }
})

test('only a reachable node shows brackets, holds position on grip and resumes after release',()=>{
  const s=fixture(),p=s.halo.position.clone()
  const lit=()=>s.halo.children.some(c=>c.visible)
  assert.ok(!lit())
  assert.equal(s.aim(p,30),'ring')
  s.update(.1,.1)
  assert.ok(lit())
  s.grip=true
  const old=s.node.position.clone()
  s.update(.6,.1)
  assert.ok(old.equals(s.node.position))
  s.grip=false
  s.update(1,.4)
  assert.ok(!lit()&&!old.equals(s.node.position))
  s.update(26,1/60)
  const back=s.halo.position
  assert.ok(back.z<0&&Math.hypot(back.x,back.y)<384)
  assert.equal(s.nearNode(back,32),false)
})
