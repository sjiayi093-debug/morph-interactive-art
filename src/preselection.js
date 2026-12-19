// Keep the last visible surface only inside a small CSS-pixel radius.
// Camera projection, projected petal extent and viewport all participate.
export function preselection(picker,camera,viewport=globalThis){
  let target=null,anchor=null,since=null
  function clear(){target=anchor=since=null}
  function valid(hit){return hit && hit.uv.x>=.14 && !hit.object.userData.motion.held ? hit : null}
  function choose(p,now,locking=false){
    if(!p){clear();return null}
    const hit=valid(picker.pick(p))
    if(target && !target.object.userData.motion.held && hit?.object!==target.object){
      const w=viewport.innerWidth,h=viewport.innerHeight
      const m=target.object,world=m.matrixWorld.elements
      const scale=Math.hypot(world[0],world[1],world[2])
      const extent=m.userData.radius*scale*w/(camera.right-camera.left)
      const r=Math.max(3,Math.min(14,.016*Math.min(w,h),extent*.028))
      const distance=Math.hypot((anchor.x-p.x)*w,(anchor.y-p.y)*h)
      if(since===null)since=now
      const holdMs=distance<r*.35 ? 175 : 95
      if(distance<=r && now-since<holdMs){
        // Never latch to a stale or newly occluded surface at pinch time.
        if(!locking)return target
        const held=valid(picker.pick(anchor))
        if(held?.object===target.object)return held
      }
    }
    target=hit
    anchor=hit?p:null
    since=null
    return hit
  }
  return {choose,clear}
}
