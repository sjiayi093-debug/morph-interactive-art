// World switch: one hand in a V sign (index + middle up) sweeps sideways.
// The tracker exposes the raw camera centre; only the display is mirrored, so increasing
// camera X is a sweep to the viewer's left. Viewer right = next world, viewer left = previous.
export class WorldSwipe {
  constructor(){this.path=[];this.clear()}
  clear(){this.path.length=0;this.candidate=false}
  sample(hands,time){
    const h=hands[0],path=this.path
    if(hands.length!==1||!h.form?.victory||h.missing||h.aiming||h.pinched||h.count){
      this.clear()
      return 0
    }
    const {x,y}=h.center,last=path.at(-1)
    if(last&&(last.id!==h.id||time-last.time>110||time<=last.time||Math.abs(x-last.x)>.19))this.clear()
    path.push({x,y,time,id:h.id,angle:h.angle})
    while(time-path[0].time>440)path.shift()
    // A run-up may begin after any number of still frames or a slow rotation.
    this.candidate=false
    let travel=0
    for(let i=path.length-2;i>=0;i--){
      const a=path[i],ms=time-a.time,dx=x-a.x,da=h.angle-a.angle
      travel+=Math.abs(path[i+1].x-a.x)
      if(Math.abs(y-a.y)>.135||Math.abs(Math.atan2(Math.sin(da),Math.cos(da)))>.50)break
      if(Math.abs(dx)<travel*.91||Math.abs(dx)*1000<ms*1.14)continue
      if(ms>=60&&Math.abs(dx)>.165&&Math.abs(y-a.y)<Math.abs(dx)*.33)this.candidate=true
      if(ms>=145&&path.length-i>=5&&Math.abs(dx)>=.46){
        this.clear()
        return -Math.sign(dx)
      }
    }
    return 0
  }
}
