import {Plane,Raycaster,Vector2,Vector3} from 'three'

// Coordinates from the shared input layer are already mirrored and normalized.
// Intersect the actual display meshes. Callers update their bounds after deformation.
export function surfacePicker(camera,surfaces,blockers=[]) {
  const ray=new Raycaster(),ndc=new Vector2(),hits=[]
  const objects=[...surfaces,...blockers]
  const selectable=new Set(surfaces)
  const fixedDepth=new Plane(),normal=new Vector3(),origin=new Vector3(),cursor=new Vector3()
  let locked=null
  function cast(point) {
    ndc.set(2*point.x-1,1-2*point.y)
    camera.updateWorldMatrix(true,false)
    ray.setFromCamera(ndc,camera)
  }
  function pick(point) {
    if(!point || !(point.x>=0 && point.x<=1 && point.y>=0 && point.y<=1))return null
    cast(point)
    hits.length=0
    for(const mesh of objects) {
      if(!mesh.visible)continue
      mesh.updateWorldMatrix(true,false)
      ray.intersectObject(mesh,false,hits)
    }
    const hit=hits[0]
    return hit && selectable.has(hit.object)?hit:null
  }
  function lock(point,hit=pick(point)) {
    if(!hit)return null
    locked=hit.object
    camera.getWorldDirection(normal)
    fixedDepth.setFromNormalAndCoplanarPoint(normal,hit.point)
    // A retained edge hit can lie a few pixels away from the finger. Start drag
    // displacement at the actual pointer, leaving the grip at the visible UV.
    cast(point)
    ray.ray.intersectPlane(fixedDepth,origin)
    locked.worldToLocal(origin)
    return hit
  }
  function displacement(point,out) {
    if(!locked)return null
    cast(point)
    if(!ray.ray.intersectPlane(fixedDepth,cursor))return null
    return out.copy(locked.worldToLocal(cursor)).sub(origin)
  }
  return {pick,lock,displacement,unlock(){locked=null}}
}
