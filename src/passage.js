import {MathUtils} from 'three'
import {dive,sinkAmount} from './dive.js'
import {silverPassage,PASSAGE} from './silverPassage.js'

// One reversible clock per adjacent pair, owned by the existing render loop.
export function passage(renderer,camera,[flower,earth,jelly]){
  const silver=silverPassage(flower,earth),water=dive(earth,jelly)
  let route=null
  function begin(from,to){
    if(route||!Number.isInteger(to)||to<0||to>2||Math.abs(to-from)!==1)return false
    route={from,to,sea:Math.min(from,to)===1,reverse:from>to,elapsed:0}
    // World 2 -> 1 has no landing pulse, so skip that span instead of holding still (5 s -> 4.4 s).
    if(route.reverse&&!route.sea)route.elapsed=5*(1-PASSAGE.bounceFrom)
    return true
  }
  function frame(t,dt){
    const r=route
    r.elapsed=Math.min(5,r.elapsed+dt)
    const f=r.reverse?1-r.elapsed/5:r.elapsed/5
    if(r.sea){
      if(f<.405)earth.update(t,dt,MathUtils.smoothstep(f,0,.28))
      if(f>.295)jelly.update(t,dt,r.reverse?1:MathUtils.smoothstep(f,.49,.88),r.reverse?sinkAmount(f):0)
      water.draw(renderer,camera,f,r.reverse)
    }else{
      if(f<.96)flower.update(t,dt)
      earth.update(t,dt,1-MathUtils.smoothstep(f,.72,1))
      silver(renderer,camera,f,r.reverse)
    }
    if(r.elapsed<5)return null
    if(r.sea)water.release()
    route=null
    return r.to
  }
  return {begin,frame,get current(){return route}}
}
