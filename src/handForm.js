// Use 3D joint extension and reach, normalized by palm length. Prefer the model's metric landmarks.
const unit=x=>Math.min(1,Math.max(0,x))
function extension(p,i,r,w) {
  const m=p[i],j=p[i+1],tip=p[i+3]
  const a=(j.x-m.x)*r,b=j.y-m.y,c=(j.z-m.z)*r
  const x=(tip.x-j.x)*r,y=tip.y-j.y,z=(tip.z-j.z)*r
  const den=Math.hypot(a,b,c)*Math.hypot(x,y,z)
  if(den<1e-10)return NaN
  const straight=unit(((a*x+b*y+c*z)/den+.52)/1.42)
  const reach=Math.hypot((tip.x-(p[0].x+p[9].x)*.5)*r,tip.y-(p[0].y+p[9].y)*.5,
    (tip.z-(p[0].z+p[9].z)*.5)*r)/w
  return .24*straight+.76*unit((reach-.45)/1.14)
}
export function handForm(h){
  const metric=h.world?.length===21,p=metric?h.world:h.points,r=metric?1:h.ratio
  const w=Math.hypot((p[0].x-p[9].x)*r,p[0].y-p[9].y,(p[0].z-p[9].z)*r)
  if(w<1e-6)return null
  const a=extension(p,5,r,w),b=extension(p,9,r,w),c=extension(p,13,r,w),d=extension(p,17,r,w)
  const amount=(a+b+c+d)/4
  if(!Number.isFinite(amount))return null
  // Four folded fingers plus an extended thumb is a thumbs-up, not a fist.
  const thumb=p[4]
  const reach=q=>Math.hypot((thumb.x-q.x)*r,thumb.y-q.y,(thumb.z-q.z)*r)/w
  const raised=reach(p[5])>.48 && (reach(p[0])>1.18 || reach(p[9])>.88)
  // Victory / V sign: index and middle up, ring and pinky folded. Used to switch worlds,
  // so it never counts as a pointing finger (no accidental string plucks).
  // Judged relatively so camera angle matters less: both index (a) and middle (b) clearly
  // more extended than both ring (c) and little finger (d), and neither of the two is folded.
  const up=Math.min(a,b),down=Math.max(c,d)
  const victory=up>.42 && up-down>.2 && Math.abs(a-b)<.45
  const pointing=a>.56 && (b+c+d)/3<.58 && !victory
  return {amount,pointing,victory,curled:!raised&&(b+c+d)/3<.34&&a<.43,spread:Math.min(a,b,c,d)>.59&&amount>.78}
}

export class HandFormControl {
  reset(){this.id=null;this.closed=0;this.opened=0;this.active=false;this.raw=0}
  sample(hand,emit){
    if(this.id!==hand.id){this.reset();this.id=hand.id}
    const f=hand.form
    if(!f){this.reset();return false}
    if(!this.active){
      this.closed=f.curled&&f.amount<.30?this.closed+1:0
      if(this.closed<4)return !!this.closed
      this.active=true
      this.value=0;this.raw=0
    }
    const goal=unit((f.amount-.29)/.57)
    // Light temporal smoothing softens single-frame landmark noise while
    // keeping the hand-driven response immediate enough at about 30 Hz.
    this.raw+=(goal-this.raw)*.68
    if(this.raw>.985)this.raw=1
    if(this.raw<.015)this.raw=0
    if(Math.abs(this.raw-this.value)>.024 || this.raw===1 || this.raw===0)this.value=this.raw
    emit('bloomChange',{value:this.value})
    this.opened=this.value>.97?this.opened+1:0
    if(this.opened>=4)this.reset()
    return true
  }
}
