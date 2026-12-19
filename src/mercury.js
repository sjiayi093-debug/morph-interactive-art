import * as T from 'three'
import {silver} from './silver.js'

const {sin,cos,exp,PI,sqrt,min,max}=Math
const smooth=(a,b,x)=>T.MathUtils.smoothstep(x,a,b)
const UP=new T.Vector3(0,1,0),VEL=new T.Vector3(),POS=new T.Vector3(),QUAT=new T.Quaternion()
function seeded(seed){
  let s=seed>>>0
  return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}
}

// A living mercury bead condenses in the heart when the flower closes and
// bursts when the hand opens. Droplets follow one-way ballistic arcs with
// drag, gravity and speed-based stretch, then shrink away like vaporised
// silver: nothing snaps back to the heart.
export function mercury(root){
  const group=new T.Group()
  group.name='mercury'
  group.position.set(570,-405,178)
  root.add(group)
  const material=silver(.18,1.8,0),sparkMat=silver(.03,2.6,0)
  sparkMat.uniforms.charge.value=.85
  const ball=new T.SphereGeometry(1,36,24)
  const small=new T.SphereGeometry(1,18,12)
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
  const rand=seeded(20261219)
  const DROPS=16,DURATION=1.9,GRAV=540
  const drops=[]
  for(let i=0;i<DROPS;i++){
    const m=new T.Mesh(small,sparkMat)
    m.name='mercuryDrop'
    m.visible=false
    group.add(m)
    const ang=(i/DROPS)*PI*2+(rand()-.5)*.55
    const speed=360+rand()*600
    const k=1.25+rand()*.48
    drops.push({
      m,vx:cos(ang)*speed,vy:sin(ang)*speed*.72+90,vz:(rand()-.5)*240,
      r:5.2+Math.pow(rand(),1.7)*9.6,life:.95+rand()*.62,delay:(i%5)*.011,
      k,gy:GRAV/k,spin:(rand()-.5)*6,phase:rand()*6
    })
  }
  // Fine silver mist rides on a single additive point cloud (one draw call).
  const MIST=96
  const mistPos=new Float32Array(MIST*3),mistAlpha=new Float32Array(MIST),mistSize=new Float32Array(MIST)
  const mistGeo=new T.BufferGeometry()
  mistGeo.setAttribute('position',new T.BufferAttribute(mistPos,3).setUsage(T.DynamicDrawUsage))
  mistGeo.setAttribute('alpha',new T.BufferAttribute(mistAlpha,1).setUsage(T.DynamicDrawUsage))
  mistGeo.setAttribute('size',new T.BufferAttribute(mistSize,1).setUsage(T.DynamicDrawUsage))
  const pixelRatio=min(globalThis.devicePixelRatio||1,1.5)
  const mistMat=new T.ShaderMaterial({
    uniforms:{uPixelRatio:{value:pixelRatio}},
    vertexShader:`attribute float alpha;attribute float size;varying float vA;uniform float uPixelRatio;
void main(){vA=alpha;vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=size*uPixelRatio;}`,
    fragmentShader:`varying float vA;
void main(){vec2 p=gl_PointCoord-.5;float r=length(p);if(r>.5)discard;float core=exp(-r*r*18.);float halo=(1.-smoothstep(0.,.5,r))*.34;gl_FragColor=vec4(vec3(.9,.94,1.)*(core+halo),(core*.9+halo)*vA);}`,
    transparent:true,depthWrite:false,blending:T.AdditiveBlending
  })
  const mist=new T.Points(mistGeo,mistMat)
  mist.name='mercuryMist'
  mist.frustumCulled=false
  mist.visible=false
  group.add(mist)
  const sparks=[]
  for(let i=0;i<MIST;i++){
    const ang=rand()*PI*2,speed=240+rand()*680,k=1.05+rand()*1.2
    sparks.push({
      vx:cos(ang)*speed,vy:sin(ang)*speed*.7+70+rand()*110,vz:(rand()-.5)*260,
      k,gy:360/k,life:.5+rand()*.6,delay:rand()*.06,size:2.8+rand()*6.2,bright:.65+rand()*.55
    })
  }
  let age=-1,strength=1,level=0,pulse=0,reducedBurst=false
  function burst(s=1,reduced=false){
    if(age>=0)return false
    age=0;strength=s;reducedBurst=reduced;pulse=1
    mist.visible=true
    return true
  }
  function ballistic(p,at,out){
    const e=1-exp(-p.k*at),inv=1/p.k
    out.set(p.vx*e*inv,(p.vy+p.gy)*e*inv-p.gy*at,p.vz*e*inv)
    return out
  }
  function update(dt,t,collapse=0){
    level+=(collapse-level)*(1-exp(-dt*9))
    if(age>=0){
      age+=dt
      if(age>=DURATION){age=-1;pulse=0;mist.visible=false}
      else{
        pulse=strength*exp(-age*5.5)*min(1,age/.035)
        mist.visible=true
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
      // Quick liquid "pinch off": a short swell then the bead collapses.
      const kick=min(1,age/.075)
      orbScale*=(1+reach*.22*kick*exp(-max(0,age-.05)*10))*(1-smooth(.045,.30,age)*.97)
    }
    orb.visible=orbScale>.8
    orb.scale.set(orbScale*wob2,orbScale*wob*.98,orbScale)
    orb.rotation.y=t*.24
    for(const b of blobs){
      const a=t*(.7+b.phase*.13)+b.phase
      const orbit=smooth(.25,1,level)*(.55+.45*sin(t*.8+b.phase))
      const rr=b.radius*orbit
      b.m.position.set(cos(a)*rr,sin(a*.83+b.phase)*rr*.62+sin(t*1.3+b.phase)*8,sin(a*.67)*rr*.35)
      const s=b.size*(.4+.6*smooth(.15,.8,level))*(1+.12*sin(t*2.6+b.phase))
      b.m.scale.setScalar(max(.01,s))
      b.m.visible=level>.03&&age<0
    }
    if(age>=0){
      for(const d of drops){
        const at=age-d.delay
        if(at<=0||at>=d.life){d.m.visible=false;continue}
        d.m.visible=true
        const frac=min(1,at/d.life),e=1-exp(-d.k*at),inv=1/d.k
        d.m.position.set(d.vx*e*inv,(d.vy+d.gy)*e*inv-d.gy*at,150+d.vz*e*inv)
        // Stretch along the velocity vector, conserves volume while cooling.
        VEL.set(d.vx*e,(d.vy+d.gy)*e-d.gy,d.vz*e)
        const speed=VEL.length()
        if(speed>1e-3){VEL.multiplyScalar(1/speed);QUAT.setFromUnitVectors(UP,VEL);d.m.quaternion.copy(QUAT)}
        const st=1+min(1.2,speed/230)*.82*(1-frac*.35)
        const base=d.r*Math.pow(1-frac,.42)*reach
        d.m.scale.set(base/sqrt(st),base*st,base/sqrt(st))
      }
      for(let i=0;i<MIST;i++){
        const s=sparks[i],at=age-s.delay
        if(at<=0||at>=s.life){mistAlpha[i]=0;mistPos[i*3]=mistPos[i*3+1]=mistPos[i*3+2]=0;continue}
        ballistic(s,at,POS)
        mistPos[i*3]=POS.x*reach;mistPos[i*3+1]=POS.y*reach;mistPos[i*3+2]=165+POS.z*reach
        const frac=at/s.life
        mistAlpha[i]=s.bright*Math.pow(1-frac,1.55)*strength
        mistSize[i]=s.size*(1-frac*.45)
      }
      mistGeo.attributes.position.needsUpdate=true
      mistGeo.attributes.alpha.needsUpdate=true
      mistGeo.attributes.size.needsUpdate=true
    } else {
      for(const d of drops)if(d.m.visible)d.m.visible=false
    }
  }
  return {group,update,burst,drops,mist,
    get level(){return level},get age(){return age},get pulse(){return pulse},get visible(){return group.visible}}
}
