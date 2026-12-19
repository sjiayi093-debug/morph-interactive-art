// This gate is only for the flower. Camera angle samples are radians.
const wrap=x=>Math.atan2(Math.sin(x),Math.cos(x))
export class WristGate {
  clear(){this.id=null;this.active=false;this.direction=0}
  sample(hand,now){
    const angle=hand.angle
    if(this.id!==hand.id || now-this.last>115 || Math.abs(wrap(angle-this.previous))>.48){
      this.clear()
      this.id=hand.id
      this.since=now
      this.count=0
      this.base=angle
    }
    this.previous=angle
    this.last=now
    if(++this.count<4 || now-this.since<105){
      this.base=angle
      return 0
    }
    if(this.active && now-this.moved>220){
      this.active=false
      this.direction=0
      this.base=angle
    }
    const delta=wrap(angle-this.base)
    if(!this.active){
      // Require a deliberate excursion and confirmation in the same direction.
      const direction=Math.abs(delta)>=.12?Math.sign(delta):0
      if(!direction || direction!==this.direction){
        this.direction=direction
        return 0
      }
      this.active=true
      this.base=angle
      this.moved=now
      return 0 // Rebase at engagement, never replay the threshold angle.
    }
    if(Math.abs(delta)<.009)return 0
    this.moved=now
    this.base=angle
    return Math.max(-.16,Math.min(.16,delta))
  }
}
