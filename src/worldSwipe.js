// World switch: a fist with the thumb stretched out sideways ("hitchhiker").
//   thumb to the viewer's right -> next world (+1); to the viewer's left -> previous world (-1).
// Uses only the thumb's direction in the image, so it needs neither the left/right hand label nor
// palm/back detection. Safeguards: one hand in view, four fingers folded, thumb clearly out and
// roughly horizontal, held HOLD ms (two frames), then a COOLDOWN before the next switch.
export const THUMB={
  hold:70,        // ms: about two frames, so a single noisy frame cannot fire but it still feels instant
  cooldown:1000,  // ms before another switch
  // The display is mirrored, so camera X increasing is the viewer's LEFT. Flip if it feels reversed.
  mirrored:true
}
export class WorldSwipe {
  constructor(){this.clear();this.lastFire=-1e9}
  clear(){this.since=-1;this.dir=0;this.candidate=false}
  // Returns -1 (previous), +1 (next) or 0.
  sample(hands,time){
    const h=hands[0]
    if(hands.length!==1||!h||h.missing||h.pinched||h.count||!h.form?.thumbSide){this.clear();return 0}
    const right=(h.form.thumbX>0)===!THUMB.mirrored
    const dir=right?1:-1
    if(dir!==this.dir||h.id!==this.id){this.dir=dir;this.id=h.id;this.since=time}
    this.candidate=time-this.since>=120
    if(time-this.since<THUMB.hold||time-this.lastFire<THUMB.cooldown)return 0
    this.lastFire=time
    this.clear()
    return dir
  }
}
