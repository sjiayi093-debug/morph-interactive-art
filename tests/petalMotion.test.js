import test from 'node:test'
import assert from 'node:assert/strict'
import {MeshBasicMaterial,OrthographicCamera,Vector3} from 'three'
import {petals} from '../src/petals.js'
import {surfacePicker} from '../src/surfacePicker.js'

test('S3 real meshes, synthetic gesture: single local pull, stable root, repeat grab, finite normals and exact return',()=>{
 const camera=new OrthographicCamera(0,1672,0,-941,1,4000)
 camera.position.z=1800
 const material=new MeshBasicMaterial({side:2})
 const meshes=petals(()=>material)
 const picker=surfacePicker(camera,meshes)
 const frame=(dt=1/60)=>meshes.forEach(m=>m.userData.update(0,dt))
 const point={x:999/1672,y:444/941}
 const hit=picker.lock(point)
 assert.equal(hit.object.name,'fan')
 const before=meshes.map(m=>m.geometry.attributes.position.array.slice())
 const {motion,grip}=hit.object.userData
 grip(hit)
 const delta=picker.displacement({x:1370/1672,y:446/941},new Vector3())
 motion.aim(delta)
 for(let i=0;i<18;i++)frame()
 const array=hit.object.geometry.attributes.position.array
 const original=before[meshes.indexOf(hit.object)]
 for(const [i,m] of meshes.entries()) {
   if(m!==hit.object)assert.deepEqual(m.geometry.attributes.position.array,before[i])
   assert.ok(m.geometry.attributes.normal.array.every(Number.isFinite))
 }
 const index=hit.object.userData.index
 assert.deepEqual(array.slice(0,index(0,1)*3+3),original.slice(0,index(0,1)*3+3))
 const k=index(hit.uv.x,hit.uv.y)*3
 assert.ok(array[k]-original[k]>100)
 const updated=picker.pick({x:array[k]/1672,y:-array[k+1]/941})
 assert.equal(updated?.object,hit.object)
 motion.release()
 frame()
 const current=array.slice()
 const second=picker.lock({x:.5,y:.49})
 assert.equal(second.object,hit.object)
 grip(second)
 frame(0)
 assert.ok(current.every((v,k)=>Math.abs(v-array[k])<.001))
 motion.aim(new Vector3(2500,-700,0))
 for(let i=0;i<36;i++)frame()
 assert.ok(motion.offset.length()<=525.1)
 motion.release()
 for(let i=0;i<150;i++)frame()
 assert.deepEqual(array,original)
 for(const m of meshes)m.geometry.dispose()
 material.dispose()
})
