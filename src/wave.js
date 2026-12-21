// A wave translates the palm, not just the fingertip. Reject wrist turns and jitter,
// while cleanly isolating each single-direction sweep so one deliberate wave triggers immediately.
export class Wave {
  constructor(){this.path=[];this.until=0}
  clear(){this.path.length=0}
  sample(hand,now){
    if((!hand.form?.spread && !(hand.form?.amount>.56)) || hand.gap<.46 || now<this.until){this.clear();return false}
    const path=this.path,last=path.at(-1)
    if(last&&(last.id!==hand.id||now-last.t>240))this.clear()
    path.push({id:hand.id,t:now,x:hand.center.x,y:hand.center.y,a:hand.angle})
    while(now-path[0].t>420)path.shift()
    if(path.length<3)return false
    // Isolate the latest single-direction stroke from the most recent turning point
    // so a wind-up or previous return swing never poisons the current sweep.
    const end=path[path.length-1]
    const prev=path[path.length-2]
    const dir=Math.sign(end.x-prev.x)
    if(!dir)return false
    let startIdx=path.length-2
    for(let i=path.length-2;i>0;i--){
      const step=(path[i].x-path[i-1].x)*dir
      if(step<-.012)break
      startIdx=i-1
    }
    // Trim leading idle frames before the stroke actually starts moving.
    while(startIdx<path.length-2 && (path[startIdx+1].x-path[startIdx].x)*dir<.005)startIdx++
    const first=path[startIdx],ms=now-first.t,dx=Math.abs(end.x-first.x)
    if(path.length-startIdx<3||ms<50||dx<.17||dx*1000/ms<.48)return false
    if(ms<75){
      let hasMid=false
      for(let i=startIdx+1;i<path.length-1;i++){
        const p=path[i]
        if((p.x-first.x)*dir>.014&&(end.x-p.x)*dir>.014){hasMid=true;break}
      }
      if(!hasMid)return false
    }
    let walk=0
    for(let i=startIdx+1;i<path.length;i++){
      const p=path[i],da=p.a-first.a
      if(Math.abs(p.y-first.y)>.28||Math.abs(Math.atan2(Math.sin(da),Math.cos(da)))>.72)return false
      walk+=Math.abs(p.x-path[i-1].x)
    }
    if(dx<.78*walk)return false
    this.clear()
    // Debounce the return stroke only. The flower owns the full cooldown
    // and starts it only when a flight actually launches.
    this.until=now+450
    return true
  }
}
