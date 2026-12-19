import fs from 'node:fs'
import {MeshBasicMaterial,OrthographicCamera,DoubleSide,Vector3} from 'three'
import {surfacePicker} from '../../src/surfacePicker.js'
import {petals} from '../../src/petals.js'

// Re-evaluate the archived first pass without swapping files in the live site.
const prototype=fs.readFileSync(new URL('method/petals-v1.js.txt',import.meta.url),'utf8')
  .replace("'three'",JSON.stringify(import.meta.resolve('three')))
  .replace("'./pullMotion.js'",JSON.stringify(new URL('../../src/pullMotion.js',import.meta.url).href))
const first=(await import('data:text/javascript;base64,'+Buffer.from(prototype).toString('base64'))).petals
const camera=new OrthographicCamera(0,1672,0,-941,1,4000)
camera.position.z=1800
const material=new MeshBasicMaterial({side:DoubleSide})
const test=(create)=>{
 const meshes=create(()=>material)
 const picker=surfacePicker(camera,meshes)
 const h=picker.lock({x:999/1672,y:444/941})
 const {motion,grip,update,index}=h.object.userData
 const pos=h.object.geometry.attributes.position
 // Compare distances between the same UV offsets on either side of the grip.
 const point=(v=0)=>new Vector3().fromBufferAttribute(pos,index(h.uv.x,h.uv.y+v))
 const span=()=>Math.abs(point(.11).y-point(-.11).y)
 const initial=point(),before=span()
 grip(h)
 motion.aim(picker.displacement({x:1370/1672,y:446/941},new Vector3()))
 for(let i=0;i<60;i++)update(0,1/60)
 const result={petal:h.object.name,uv:h.uv.toArray(),gripTravel:motion.offset.length(),
   surfaceTravel:initial.distanceTo(point()),spanBefore:before,spanHeld:span()}
 motion.release()
 let settled=null
 for(let i=1;i<=150;i++){
   update(0,1/60)
   if(settled===null && motion.offset.length()===0)settled=i/60
 }
 for(const m of meshes)m.geometry.dispose()
 return {...result,settled,finalError:initial.distanceTo(point())}
}
console.log(JSON.stringify({method:'frozen rest surface, 60 Hz, 1672x941 design units, synthetic drag (999,444) to (1370,446)',first:test(first),final:test(petals)},null,2))
material.dispose()
