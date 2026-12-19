import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Mesh,MeshBasicMaterial,PerspectiveCamera,PlaneGeometry,Vector3} from 'three'
import {surfacePicker} from '../src/surfacePicker.js'

test('S3 synthetic geometry: nearest visible hit, occlusion, real vertex changes and fixed-depth drag',()=>{
  const camera=new PerspectiveCamera(60,1,.1,20)
  camera.position.z=5
  const plane=z=>{
    const mesh=new Mesh(new PlaneGeometry(2,2),new MeshBasicMaterial())
    mesh.position.z=z
    return mesh
  }
  const back=plane(0),front=plane(1),blocker=plane(2)
  const p=surfacePicker(camera,[back,front],[blocker])
  const center={x:.5,y:.5}
  assert.equal(p.pick(center),null)
  blocker.visible=false
  assert.equal(p.lock({x:.02,y:.02}),null)
  const hit=p.lock(center)
  assert.equal(hit.object,front)
  assert.equal(hit.uv.x,.5)
  assert.equal(hit.uv.y,.5)
  const out=new Vector3()
  front.scale.setScalar(2)
  p.displacement({x:.75,y:.25},out)
  assert.ok(Math.abs(out.x-Math.tan(Math.PI/6))<1e-6)
  assert.ok(Math.abs(out.y-out.x)<1e-6 && out.z===0)
  p.unlock()
  assert.equal(p.displacement(center,out),null)
  front.geometry.translate(3,0,0)
  front.geometry.computeBoundingSphere()
  assert.equal(p.pick(center).object,back)
  const next=new Vector3(6,0,1).project(camera)
  assert.equal(p.pick({x:(next.x+1)/2,y:.5}),null)
  for(const o of [back,front,blocker]){o.geometry.dispose();o.material.dispose()}
})
