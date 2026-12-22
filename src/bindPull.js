// A missed pinch stays a miss until release. Each tracked identity has its own lock.
export function bindPull(events,world,sound,measure,handsFn) {
  const owners=new Map(),listeners=new Map()
  const handCount=()=>{try{return (handsFn?.()||[]).length}catch{return 0}}
  function on(type,fn) {
    const listen=e=>fn(e.detail)
    listeners.set(type,listen)
    events.addEventListener(type,listen)
  }
  function release(id,interrupted=false){
    const owner=owners.get(id)
    owners.delete(id)
    world.ribbonUp?.(id)
    world.circleUp?.(id)
    if(!owner?.held)return
    measure?.()?.release(interrupted,id)
    world.release(id)
    sound.release(id,interrupted)
  }
  function reset(){
    for(const id of owners.keys())release(id,true)
    world.hover(null)
  }
  on('intentChange',d=>world.setIntent(d.mode))
  on('pinchStart',d=>{
    if(owners.has(d.id)||owners.size>=2||world.busy)return
    world.circleUp?.(d.id)
    const held=world.grab(d.point,d.id)
    owners.set(d.id,{source:d.source,held})
    measure?.()?.grab(held,d.id)
    if(held)sound.strike(d.id,(d.point.x-.5)*1.34)
    else {
      world.ribbonDown?.(d.id,d.point)
      // Index-finger circle is separate; only mouse/touch drag uses this path.
      if(d.source!=='hand')world.circleDown?.(d.id,d.point)
    }
  })
  on('pinchMove',d=>{
    const owner=owners.get(d.id)
    if(owner?.held)world.move(d.point,d.id)
    else if(owner){
      world.ribbonMove?.(d.id,d.point)
      if(owner.source!=='hand')world.circleMove?.(d.id,d.point)
    }
  })
  on('pinchEnd',d=>{
    release(d.id,!!d.interrupted)
    world.hover(d.source==='hand'&&!d.interrupted&&!world.busy ? d.point : null,d.id)
  })
  on('pointerMove',d=>{
    if(owners.has(d.id)||world.busy)return
    // Open palms zoom or turn. Do not spend two full mesh picks per camera frame.
    const aiming=d.source!=='hand'||!!d.hand?.aiming
    const pointing=d.source!=='hand'||d.hand?.aiming||world.intent==='AIMING'
    // If a circle gesture is ALREADY live, rotation owns the pointer until it stops
    // (don't abort mid-loop on a brief foreshortened frame unless the hand curls into a fist or spreads flat).
    if(!owners.size&&world.circleEngaged?.()){
      if(d.source==='hand'){
        const keepCircling=aiming||(!d.hand?.form?.curled&&!d.hand?.form?.spread)
        if(keepCircling)world.indexCircle?.(d.id,d.point)
        else world.circleUp?.(d.id)
      }
      world.hover(null,d.id)
      return
    }
    // Before rotation latches, a pointing finger over a stamen tip plucks the harp
    // and clears any unlatched arc so strumming across the stamens never misfires rotation.
    if(pointing&&!owners.size&&world.pluckStamen?.(d.point,d.id)){
      world.circleUp?.(d.id,true)
      world.hover(null,d.id)
      return
    }
    // Otherwise feed single-hand loose circle detection anywhere on or around the flower.
    if(d.source==='hand'&&!owners.size){
      if(aiming)world.indexCircle?.(d.id,d.point)
      else world.circleUp?.(d.id)
      if(world.circleEngaged?.()){
        world.hover(null,d.id)
        return
      }
    }
    world.hover(pointing?d.point:null,d.id)
  })
  on('trackingRestored',()=>{if(!owners.size)world.hover(null)})
  function interrupt(d){
    for(const [id,owner] of owners)if(owner.source==='hand'&&(!d.ids||d.ids.includes(id)))release(id,true)
    world.pluckReset?.(d.ids)
    world.circleReset?.(d.ids)
    if(d.ids)for(const id of d.ids)world.hover(null,id)
    else world.hover(null)
  }
  on('trackingLost',interrupt)
  on('handInterrupted',interrupt)
  on('inputReset',d=>{
    if(d.reason==='reset'||d.reason==='blur'||d.reason==='pointer'){world.pluckReset?.();world.circleReset?.();reset()}
    else interrupt(d)
  })
  return {
    get held(){for(const o of owners.values())if(o.held)return true;return false},
    get count(){let n=0;for(const o of owners.values())if(o.held)n++;return n},
    get source(){return owners.values().next().value?.source},
    reset,
    dispose(){reset();for(const [type,fn] of listeners)events.removeEventListener(type,fn)}
  }
}
