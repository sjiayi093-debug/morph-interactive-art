// A wave translates the palm, not just the fingertip. Reject wrist turns and reversals.
export class Wave {
  constructor(){this.path=[];this.until=0}
  clear(){this.path.length=0}
  sample(hand,now){
    if(!hand.form?.spread || hand.gap<.5 || now<this.until){this.clear();return false}
    const path=this.path,last=path.at(-1)
    if(last&&(last.id!==hand.id||now-last.t>130))this.clear()
    path.push({id:hand.id,t:now,x:hand.center.x,y:hand.center.y,a:hand.angle})
    while(now-path[0].t>340)path.shift()
    // Idle time before a sweep should not lower the measured speed.
    while(path.length>3 && Math.abs(path[1].x-path[0].x)<.006)path.shift()
    const first=path[0],ms=now-first.t,dx=Math.abs(first.x-hand.center.x)
    // Three camera samples at 30 Hz span about 67 ms. A quick sweep
    // must still travel a quarter of the frame across at least two steps.
    if(path.length<3||ms<60||dx<.25||dx*1000/ms<.85)return false
    if(ms<75){
      const dir=Math.sign(hand.center.x-first.x)
      if(!path.some(p=>(p.x-first.x)*dir>.025&&(hand.center.x-p.x)*dir>.025))return false
    }
    let walk=0
    for(let i=1;i<path.length;i++){
      const p=path[i],da=p.a-first.a
      if(Math.abs(p.y-first.y)>.17||Math.abs(Math.atan2(Math.sin(da),Math.cos(da)))>.48)return false
      walk+=Math.abs(p.x-path[i-1].x)
    }
    if(dx<.88*walk)return false
    this.clear()
    // Debounce the return stroke only. The flower owns the full cooldown
    // and starts it only when a flight actually launches.
    this.until=now+450
    return true
  }
}
