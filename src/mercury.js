import * as T from 'three'
import {silver} from './silver.js'

const {sin,cos,exp,PI}=Math
const smooth=(a,b,x)=>T.MathUtils.smoothstep(x,a,b)

// A living mercury bead condenses in the heart when the flower closes and
// bursts into droplets that curl home when the hand opens again.
export function mercury(root){
  const group=new T.Group()
  group.name='mercury'
  group.position.set(570,-405,178)
  root.add(group)
  const material=silver(.18,1.8,0),sparkMat=silver(.04,2.6,0)
  const ball=new T.SphereGeometry(1,36,24)
  const small=new T.SphereGeometry(1,20,14)
  const orb=new T.Mesh(ball,material)
  orb.name='mercuryOrb'
  group.add(orb)
  const blobs=[]
  for(let i=0;i<3;i++){
    const m=new T.Mesh(small,material)
    m.name='mercurySatellite'
    group.add(m)
    blobs.push({m,phase:i*2.1+.4,radius:100+i*22,size:13+i*4})
  }
  const shards=[]
  for(let i=0;i<26;i++){
    const m=new T.Mesh(small,sparkMat)
    m.visible=false
    group.add(m)
    const a=i*2.399963+.7,ring=.35+.65*((i%5)/4),up=(i%3-1)*.35
    shards.push({m,dir:new T.Vector3(cos(a)*ring,-sin(a)*ring+up*.4+.15,sin(i*1.7)*.6),
      speed:190+((i*53)%125),size:4+((i*37)%9),spin:(i%2?1:-1)*(1.5+(i%4)*.5),delay:(i%6)*.014})
  }
  const DURATION=1.95
  let age=-1,strength=1,level=0,pulse=0,reducedBurst=false
  function burst(s=1,reduced=false){
    if(age>=0)return false
    age=0;strength=s;reducedBurst=reduced;pulse=1
    return true
  }
  function update(dt,t,collapse=0){
    level+=(collapse-level)*(1-exp(-dt*9))
    if(age>=0){
      age+=dt
      if(age>=DURATION){age=-1;pulse=0}
      else {
        const k=Math.max(0,Math.min(1,age/DURATION))
        pulse=strength*Math.pow(1-k,1.5)
      }
    }
    const show=level>.002||age>=0
    group.visible=show
    if(!show)return
    const reach=reducedBurst?.4:1
    const grow=smooth(.05,.85,level)
    const wob=1+.035*sin(t*2.1)+.02*sin(t*3.4+1)
    const wob2=1+.045*cos(t*1.7+.6)
    let orbScale=(28+58*grow)*wob
    if(age>=0){
      const swell=sin(PI*Math.min(1,age/.5))
      orbScale*=1+reach*.58*swell-smooth(.22,.68,age)*.95
    }
    orb.visible=orbScale>.8
    orb.scale.set(orbScale*wob2,orbScale*wob*.98,orbScale)
    orb.rotation.y=t*.24
    for(const b of blobs){
      const a=t*(.7+b.phase*.13)+b.phase
      const orbit=smooth(.25,1,level)*(.55+.45*sin(t*.8+b.phase))
      const rr=b.radius*orbit*(1+(age>=0?.35:0))
      b.m.position.set(cos(a)*rr,sin(a*.83+b.phase)*rr*.62+sin(t*1.3+b.phase)*8,sin(a*.67)*rr*.35)
      const s=b.size*(.4+.6*smooth(.15,.8,level))*(1+.12*sin(t*2.6+b.phase))
      b.m.scale.setScalar(Math.max(.01,s))
      b.m.visible=level>.03&&age<0
    }
    if(age>=0){
      for(const s of shards){
        const at=age-s.delay
        if(at<=0||at>=DURATION){s.m.visible=false;continue}
        s.m.visible=true
        const k=at/DURATION
        const out=sin(Math.min(1,k/.42)*PI*.5),back=smooth(.42,.95,k)
        const r=out*(1-back*.96)*s.speed*reach
        const swirl=at*(1.3+s.spin*.4)
        s.m.position.set(
          s.dir.x*r*cos(swirl*.35)-s.dir.y*r*sin(swirl*.35)*.6+s.dir.x*26,
          s.dir.y*r*.7+s.dir.x*r*sin(swirl*.35)*.6+sin(k*PI)*34+s.dir.y*26,
          s.dir.z*r+sin(k*PI)*70*reach+18)
        s.m.scale.setScalar(Math.max(.01,s.size*(1-k*.35)*(1+.25*sin(k*PI))*reach))
        s.m.rotation.set(at*s.spin,at*s.spin*.7,0)
      }
    } else for(const s of shards)s.m.visible=false
  }
  return {group,update,burst,
    get level(){return level},get age(){return age},get pulse(){return pulse},get visible(){return group.visible}}
}
