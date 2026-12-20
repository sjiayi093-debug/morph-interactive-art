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

test('the comet follows one 18% circular arc at all tilts and remains depth-tested',()=>{
  const s=fixture(),{node,track,ring}=s
  const tail=node.children[0],dust=node.children[1],path=tail.geometry.attributes.position
  assert.equal(track.material.uniforms.halfWidth.value,.56)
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
    assert.ok(Math.abs(a.angleTo(b)/Math.PI/2-.18)<1e-6)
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

test('projection fits narrow screens without changing the default radius or picking anchor',()=>{
  const {ring,update,node,halo,nearNode,reset,tilt}=fixture()
  const home=.39-T.MathUtils.degToRad(4)
  for(const halfWidth of [837,724,492.5]){
    reset()
    assert.equal(ring.rotation.z,home)
    for(let i=0;i<64;i++){
      update(i,1/60,halfWidth)
      const p=node.position.clone().applyQuaternion(ring.quaternion)
      assert.ok(halo.position.distanceTo(p)<1e-6)
      assert.ok(Math.abs(p.x)<halfWidth-22)
      if(p.z>0)assert.ok(nearNode(p,25))
      assert.equal(node.children[2].scale.x,1)
      assert.ok(Math.abs(node.position.length()-(halfWidth<500?490.72:565))<.01)
    }
    tilt(.1,.04)
  }
})

test('orbit guide fades only on approach and grip, even when the star flies behind the planet',()=>{
  const s=fixture(),guide=s.track.material.uniforms.fade
  assert.ok(!s.track.visible&&guide.value===0)
  s.aim(s.halo.position,25)
  s.update(.02,.02)
  assert.ok(s.track.visible&&guide.value>0&&guide.value<.68)
  s.grip=true
  s.aim(null)
  s.update(.35,.33)
  assert.ok(guide.value>.8)
  s.grip=false
  s.update(.45,.1)
  assert.ok(guide.value>0&&guide.value<.4)
  s.update(1.4,.95)
  assert.equal(s.track.visible,false)
  s.update(26,1/60)
  s.aim(s.halo.position,25)
  s.update(26.1,.1)
  assert.ok(!s.track.visible&&guide.value===0)
})
