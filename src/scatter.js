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
  let time=-1,cooldown=0,returning=false,strength=1
  function clear(){
    for(const {mesh} of paths){mesh.rotation.set(0,0,0);mesh.position.setScalar(0)}
    time=-1
  }
  function start(reduced=false){
    if(cooldown>0||time>=0)return false
    time=0
    returning=false
    strength=reduced?.22:1
    cooldown=5
    sound.cue('scatter')
    return true
  }
  function advance(dt){
    cooldown=Math.max(0,cooldown-dt)
    if(time<0)return 0
    time+=dt
    if(time>=3.55){clear();return 0}
    if(time>1.96&&!returning){returning=true;sound.cue('gather')}
    for(const {mesh,dx,dy,twist,lift,lag} of paths){
      const u=time-lag
      const a=ease(0,1.25,u)-ease(1.74,3.22,u)
      const f=a*strength,arc=sin(PI*a)*strength
      const sweep=arc*68*twist+f*13*sin(u*2.4+lift)
      mesh.rotation.set(f*(.24+lift*.29),f*twist*.55,f*lift*.21)
      // Absolute placement around the heart. No accumulation over repeated flights.
      mesh.position.copy(heart).applyQuaternion(mesh.quaternion).negate().add(heart)
      mesh.position.x+=dx*f*(192+48*twist)-dy*sweep
      mesh.position.y+=dy*f*(162+32*lift)+dx*sweep+arc*61
      mesh.position.z+=f*245*lift+arc*94
    }
    return strength*(ease(0,1.4,time)-ease(1.85,3.5,time))
  }
  return {start,advance,clear,get active(){return time>=0},
    get pulse(){return time<2.72?0:strength*sin(PI*(time-2.72)/.83)**2}}
}
