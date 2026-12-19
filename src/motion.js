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

// Use the same presentation landmarks for the preview and the main cursor.
// Targets are raw video coordinates. Only the main cursor needs x -> 1-x.
export function advanceHand(hand,dt,preview) {
  const shown=hand.screen
  if(hand.missing) return
  for(let i=0;i<21;i++) {
    if(i!==8 && !preview) continue
    const target=hand.points[i],p=shown[i]
    const dx=target.x-p.x,dy=target.y-p.y
    if(hand.snap || (!hand.previewed && i!==8)) {
      p.x=target.x
      p.y=target.y
    } else {
      const d=Math.hypot(dx*hand.ratio,dy)
      if(d<.00045) continue
      const k=response(dt,d,.022)
      p.x+=dx*k
      p.y+=dy*k
    }
  }
  hand.snap=false
  hand.previewed=preview
}
