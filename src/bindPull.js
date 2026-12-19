// One pinch owns exactly one surface hit. A miss stays a miss until release.
// The world supplies its own hit test, depth projection and animated surface.
export function bindPull(events,world,sound,measure) {
  let owner=null,held=false
  const listeners=new Map()
  function on(type,fn) {
    const listen=e=>fn(e.detail)
    listeners.set(type,listen)
    events.addEventListener(type,listen)
  }
  const owns=d=>owner && owner.id===d.id && owner.source===d.source
  function release(interrupted=false) {
    owner=null
    if(!held) return
    held=false
    measure?.()?.release(interrupted)
    world.release()
    sound.release()
  }
  function reset() {
    release(true)
    world.hover(null)
  }
  on('pinchStart',d=>{
    if(owner) return
    owner={source:d.source,id:d.id}
    held=world.grab(d.point)
    measure?.()?.grab(held)
    if(held) sound.strike()
  })
  on('pinchMove',d=>{
    if(held && owns(d)) world.move(d.point)
  })
  on('pinchEnd',d=>{
    if(owns(d)) {
      release()
      if(d.source==='touch') world.hover(null)
    }
  })
  on('pointerMove',d=>{
    if(!owner) world.hover(d.point)
  })
  on('trackingLost',d=>{
    if(!owner || (owner.source==='hand' && (!d.ids || d.ids.includes(owner.id)))) reset()
  })
  on('inputReset',d=>{
    // Background camera resets must not interrupt a valid mouse or touch drag.
    if(!owner || owner.source==='hand' || d.reason==='reset' || d.reason==='blur') reset()
  })
  return {
    get held(){return held},
    get source(){return owner?.source},
    reset,
    dispose(){
      reset()
      for(const [type,fn] of listeners) events.removeEventListener(type,fn)
    }
  }
}
