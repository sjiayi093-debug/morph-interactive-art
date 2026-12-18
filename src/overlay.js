const paths=[[0,1,2,3,4],[0,5,6,7,8],[5,9,10,11,12],[9,13,14,15,16],[13,17,18,19,20],[17,0]]
export const accents={'Liquid Couture':'#d9ff43',Gaia:'#a6e6ff',Lumina:'#d3baff'}

export function skeleton(canvas,accent=accents['Liquid Couture']) {
  const ctx=canvas.getContext('2d')
  const clear=()=>ctx.clearRect(0,0,canvas.width,canvas.height)
  function draw(hands,w,h) {
    if(canvas.width!==w || canvas.height!==h) {
      canvas.width=w
      canvas.height=h
    }
    clear()
    // The same mirrored wrapper and aspect ratio are used for video and overlay.
    const unit=w/220
    for(const hand of hands) {
      const p=hand.points
      ctx.beginPath()
      for(const path of paths) {
        ctx.moveTo(p[path[0]].x*w,p[path[0]].y*h)
        for(let j=1;j<path.length;j++) ctx.lineTo(p[path[j]].x*w,p[path[j]].y*h)
      }
      ctx.lineWidth=.85*unit
      ctx.strokeStyle='rgba(234,242,255,.66)'
      ctx.stroke()
      for(let i=0;i<p.length;i++) {
        const tip=i===8, glow=hand.pinched && (tip || i===4)
        ctx.fillStyle=glow?accent:tip?'#fff':'rgba(240,246,255,.87)'
        ctx.shadowColor=ctx.fillStyle
        ctx.shadowBlur=unit*(glow?8:tip?4:0)
        ctx.beginPath()
        ctx.arc(p[i].x*w,p[i].y*h,unit*(glow?2.7:tip?2.2:1.12),0,Math.PI*2)
        ctx.fill()
      }
      ctx.shadowBlur=0
    }
  }
  return {draw,clear}
}
