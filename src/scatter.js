import {Vector3,MathUtils} from 'three'

const ease=(a,b,t)=>MathUtils.smoothstep(t,a,b)
const {sin,cos,PI}=Math
export function scatter(surfaces,sound){
  const heart=new Vector3(570,-570,0)
  const paths=surfaces.map((mesh,i)=>{
    const p=mesh.geometry.attributes.position
    const v=new Vector3().fromBufferAttribute(p,mesh.userData.index(.82,.5)).sub(heart)
    const theta=Math.atan2(v.y,v.x)
    return {mesh,dx:cos(theta),dy:sin(theta),twist:sin(i*4.2+.4),lift:cos(i*3.8),lag:(i*7%10)*.026}
  })
  let time=-1,cooldown=0,returning=false,strength=1,superMode=false,amp=1,span=3.55,backAt=1.96
  function clear(){
    for(const {mesh} of paths){mesh.rotation.set(0,0,0);mesh.position.setScalar(0)}
    time=-1
  }
  function start(reduced=false,supernova=false){
    if(cooldown>0||time>=0)return false
    time=0
    returning=false
    strength=reduced?.22:1
    superMode=!!supernova
    amp=superMode?1.55:1
    span=superMode?5.3:3.55
    backAt=superMode?2.75:1.96
    cooldown=superMode?6.2:5
    sound.cue(superMode?'supernova':'scatter')
    return true
  }
  function advance(dt){
    cooldown=Math.max(0,cooldown-dt)
    if(time<0)return 0
    time+=dt
    if(time>=span){clear();return 0}
    if(time>backAt&&!returning){returning=true;sound.cue('gather')}
    for(const {mesh,dx,dy,twist,lift,lag} of paths){
      const u=time-lag
      const a=superMode?ease(0,1.9,u)-ease(2.75,4.95,u):ease(0,1.25,u)-ease(1.74,3.22,u)
      const f=a*strength,arc=sin(PI*a)*strength
      const sweep=arc*68*twist*amp+f*13*sin(u*2.4+lift)
      mesh.rotation.set(f*(.24+lift*.29)*amp,f*twist*.55*amp,f*lift*.21*amp)
      // Absolute placement around the heart. No accumulation over repeated flights.
      mesh.position.copy(heart).applyQuaternion(mesh.quaternion).negate().add(heart)
      mesh.position.x+=dx*f*(192+48*twist)*amp-dy*sweep
      mesh.position.y+=dy*f*(162+32*lift)*amp+dx*sweep+arc*61*(superMode?1.4:1)
      mesh.position.z+=f*245*lift*amp+arc*94*amp
    }
    return strength*(ease(0,superMode?1.8:1.4,time)-ease(superMode?2.9:1.85,superMode?5.15:3.5,time))
  }
  return {start,advance,clear,get active(){return time>=0},get isSuper(){return time>=0&&superMode},
    get pulse(){
      if(time<0)return 0
      if(superMode)return time<3.2?0:Math.min(1,strength*1.35)*sin(PI*(time-3.2)/1.7)**2
      return time<2.72?0:strength*sin(PI*(time-2.72)/.83)**2
    }}
}
