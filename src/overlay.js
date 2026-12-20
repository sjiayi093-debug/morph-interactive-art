const paths=[[0,1,2,3,4],[0,5,6,7,8],[5,9,10,11,12],[9,13,14,15,16],[13,17,18,19,20],[17,0]]
export const accents={'Liquid Couture':'#d9ff43',Gaia:'#a6e6ff',Lumina:'#d3baff'}

export function skeleton(canvas,accent=accents['Liquid Couture']) {
  const ctx=canvas.getContext('2d')
  // Stamp pre-rendered highlights instead of blurring every joint on every frame.
  function sprite(color,radius,blur) {
    const image=document.createElement('canvas')
    image.width=image.height=96
    const c=image.getContext('2d')
    c.fillStyle=c.shadowColor=color
    c.shadowBlur=blur*3
    c.beginPath()
    c.arc(48,48,radius*3,0,2*Math.PI)
    c.fill()
    return image
  }
  const tip=sprite('#8fe9ff',2.4,6),pinch=sprite(accent,2.7,8)
  let painted=false
  function clear() {
    if(painted) ctx.clearRect(0,0,canvas.width,canvas.height)
    painted=false
  }
  function draw(hands,w,h) {
    clear()
    if(!hands.length) return
    if(canvas.width!==w || canvas.height!==h) {
      canvas.width=w
      canvas.height=h
    }
    const unit=w/220
    for(const hand of hands) {
      if(hand.missing) continue
      painted=true
      const p=hand.screen
      ctx.beginPath()
      for(const path of paths) {
        ctx.moveTo(p[path[0]].x*w,p[path[0]].y*h)
        for(let j=1;j<path.length;j++) ctx.lineTo(p[path[j]].x*w,p[path[j]].y*h)
      }
      ctx.lineWidth=.85*unit
      ctx.strokeStyle='rgba(234,242,255,.66)'
      ctx.stroke()
      ctx.beginPath()
      for(let i=0;i<p.length;i++) {
        const x=p[i].x*w,y=p[i].y*h
        if(i===8 || (hand.pinched && i===4)) {
          ctx.drawImage(hand.pinched?pinch:tip,x-16*unit,y-16*unit,32*unit,32*unit)
        } else {
          ctx.moveTo(x+1.12*unit,y)
          ctx.arc(x,y,1.12*unit,0,Math.PI*2)
        }
      }
      ctx.fillStyle='rgba(240,246,255,.87)'
      ctx.fill()
    }
  }
  return {draw,clear}
}
