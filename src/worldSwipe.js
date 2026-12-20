// World switch by showing the BACK of an open hand to the camera.
//   left hand back  -> previous world (-1)
//   right hand back -> next world (+1)
// Safeguards so ordinary gestures (turning the wrist, pointing, pinching) do not switch worlds:
// only one hand in view, open hand, back clearly facing the camera, roughly upright, held HOLD ms,
// then a COOLDOWN before the next switch.
export const BACK={
  hold:400,          // ms the open back of the hand must stay visible
  cooldown:1500,     // ms before another switch can happen
  facing:.35,        // |sin| of the angle between index and little-finger knuckle directions (0 = edge-on)
  upright:.5,        // max in-plane tilt of the hand, radians (turning the wrist for Gaia is excluded)
  // The tracker gets the raw (non-mirrored) camera frame, while MediaPipe assumes a mirrored selfie
  // image, so its Left/Right label is the opposite of the user's real hand. Set false if reversed.
  labelMirrored:true
}
export class WorldSwipe {
  constructor(){this.clear();this.lastFire=-1e9}
  clear(){this.since=-1;this.key='';this.candidate=false}
  // Returns -1 (previous), +1 (next) or 0.
  sample(hands,time){
    const h=hands[0]
    if(hands.length!==1||!h||h.missing||h.aiming||h.pinched||h.count||!h.form?.spread||!h.points||!h.side){
      this.clear();return 0
    }
    const p=h.points,w=p[0],a=p[5],b=p[17]
    const ax=a.x-w.x,ay=a.y-w.y,bx=b.x-w.x,by=b.y-w.y
    const cross=ax*by-ay*bx,len=Math.hypot(ax,ay)*Math.hypot(bx,by)
    if(len<1e-9||Math.abs(cross)/len<BACK.facing||Math.abs(h.angle??0)>BACK.upright){this.clear();return 0}
    // Image-space cross product: for a real RIGHT hand the palm gives cross<0, the back cross>0 (left hand reversed).
    const label=h.side==='Right'?'Right':'Left'
    const real=BACK.labelMirrored?(label==='Right'?'Left':'Right'):label
    const back=real==='Right'?cross>0:cross<0
    if(!back){this.clear();return 0}
    const key=h.id+real
    if(key!==this.key){this.key=key;this.since=time}
    this.candidate=time-this.since>=120
    if(time-this.since<BACK.hold||time-this.lastFire<BACK.cooldown)return 0
    this.lastFire=time
    this.clear()
    return real==='Right'?1:-1
  }
}
