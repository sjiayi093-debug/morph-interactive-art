// A single time-based response, with less damping when the error is large.
// Milliseconds, radians, scale factors and normalized image units respectively.
export function response(dt,error,range) {
  const ratio=error/range
  const tau=15+22/(1+ratio*ratio)
  return -Math.expm1(-Math.min(50,Math.max(0,dt))/tau)
}

export function follow(value,target,dt,range) {
  const delta=target-value
  if(Math.abs(delta)<.00005) return target
  return value+delta*response(dt,delta,range)
}

// Presentation-rate landmark interpolation + short-horizon anti-overshoot
// motion prediction. Primary noise filtering already happens once in gestures.js,
// so this step stays ultra-responsive (4-12 ms) and never adds rubber-band lag.
export function advanceHand(hand,dt,preview,now=null) {
  const shown=hand.screen
  if(hand.missing) return
  const age=now!=null&&hand.sampleTime!=null?Math.max(0,now-hand.sampleTime):0
  const horizon=Math.min(age,55) // cap prediction to 55 ms to compensate inference without overshoot
  const ratio=hand.ratio||1
  for(let i=0;i<21;i++) {
    if(i!==8 && !preview) continue
    const base=hand.points[i],p=shown[i]
    let tx=base.x,ty=base.y
    const v=hand.vel?.[i]
    if(horizon>0 && v) {
      const spd=Math.hypot(v.x*ratio,v.y)
      // Zero prediction when still; smoothly engage above micro-jitter speed.
      const gain=Math.max(0,Math.min(1,(spd-.00014)/.00036))
      if(gain>0) {
        let px=v.x*horizon*gain,py=v.y*horizon*gain
        const mag=Math.hypot(px*ratio,py)
        if(mag>.06) { const s=.06/mag; px*=s; py*=s }
        tx=Math.max(0,Math.min(1,tx+px))
        ty=Math.max(0,Math.min(1,ty+py))
      }
    }
    const dx=tx-p.x,dy=ty-p.y
    if(hand.snap || (!hand.previewed && i!==8)) {
      p.x=tx
      p.y=ty
    } else {
      const d=Math.hypot(dx*ratio,dy)
      if(d<.0003) continue
      // Direct lock on real movement (zero secondary lag); tiny micro-smoothing only when nearly still.
      if(d>.003) {
        p.x=tx
        p.y=ty
      } else {
        const k=-Math.expm1(-Math.min(50,Math.max(0,dt))/4)
        p.x+=dx*k
        p.y+=dy*k
      }
    }
  }
  hand.snap=false
  hand.previewed=preview
}
