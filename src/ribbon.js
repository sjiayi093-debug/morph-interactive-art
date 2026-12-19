import * as T from 'three'
import {silver} from './silver.js'

const {sin,cos,PI}=Math
const Z_AXIS=new T.Vector3(0,0,1)

// A liquid-metal ribbon stretches between two pinching hands. The strip is
// rebuilt each frame from its smoothed world endpoints, with a fading trail
// and sliding beads that dissolve on release.
export function ribbon(scene){
  const SEG=48,count=(SEG+1)*2
  const geo=new T.BufferGeometry()
  const positions=new Float32Array(count*3),uv=new Float32Array(count*2),indices=[]
  for(let i=0;i<=SEG;i++){
    const u=i/SEG
    uv[(i*2)*2]=u;uv[(i*2)*2+1]=0
    uv[(i*2+1)*2]=u;uv[(i*2+1)*2+1]=1
    if(i<SEG){const a=i*2,b=a+1,c=a+2,d=a+3;indices.push(a,c,b,b,c,d)}
  }
  geo.setIndex(indices)
  geo.setAttribute('position',new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage))
  geo.setAttribute('uv',new T.BufferAttribute(uv,2))
  const material=silver(.1,2.4,0)
  material.transparent=true
  material.depthWrite=false
  material.uniforms.opacity.value=0
  const mesh=new T.Mesh(geo,material)
  mesh.name='silverRibbon'
  mesh.frustumCulled=false
  mesh.renderOrder=6
  mesh.visible=false
  scene.add(mesh)
  const beadGeo=new T.SphereGeometry(1,18,12),beadMat=silver(.2,.6,0)
  const beads=[]
  for(let i=0;i<5;i++){
    const m=new T.Mesh(beadGeo,beadMat)
    m.name='ribbonBead'
    m.frustumCulled=false
    m.renderOrder=7
    m.visible=false
    scene.add(m)
    beads.push(m)
  }
  const a=new T.Vector3(),b=new T.Vector3(),ta=new T.Vector3(),tb=new T.Vector3()
  const center=new T.Vector3(),prev=new T.Vector3(),next=new T.Vector3(),tan=new T.Vector3()
  const side=new T.Vector3(),normal=new T.Vector3(),across=new T.Vector3(),probe=new T.Vector3()
  let active=false,fading=false,fade=1,opacity=0,time=0,length=0
  function start(p1,p2){
    if(active)return false
    a.copy(p1);ta.copy(p1);b.copy(p2);tb.copy(p2)
    active=true;fading=false;fade=1;opacity=0;time=0
    mesh.visible=true
    return true
  }
  function setTargets(p1,p2){
    if(!active)return
    ta.copy(p1);tb.copy(p2)
  }
  function release(){
    if(!active)return
    active=false;fading=true;fade=1
  }
  function clear(){
    active=false;fading=false;fade=0;opacity=0
    mesh.visible=false
    for(const m of beads)m.visible=false
  }
  function pointAt(u,out){
    const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1,px=-dy/len,py=dx/len
    const arc=sin(PI*u),bend=Math.min(1,len/460)
    const sway=(26*sin(time*1.5+u*4.2)+11*sin(time*2.3-u*6.3))*arc
    const sag=(72*(.4+.6*bend)+12*sin(time*1.15+.5)+15*sin(time*1.9+u*7))*arc
    out.set(
      a.x+dx*u+px*sway,
      a.y+dy*u+py*sway-sag+arc*12*sin(time*2.1+u*8),
      a.z+(b.z-a.z)*u+arc*(44+18*sin(time*1.3+u*2.6)+16*sin(u*9+time*2.1))
    )
    return out
  }
  function rebuild(){
    length=a.distanceTo(b)
    const fadeScale=Math.max(.05,Math.min(1,fade))
    for(let i=0;i<=SEG;i++){
      const u=i/SEG
      pointAt(u,center)
      pointAt(Math.min(1,u+.012),next)
      pointAt(Math.max(0,u-.012),prev)
      tan.subVectors(next,prev).normalize()
      side.crossVectors(tan,Z_AXIS)
      if(side.lengthSq()<1e-8)side.set(1,0,0)
      side.normalize()
      normal.crossVectors(tan,side).normalize()
      const twist=.72*sin(u*PI*1.7+time*1.15)+.32*sin(time*.8+u*4.5)
      let width=(Math.sin(PI*u)**.5)*(52+11*sin(time*2.1+u*7))*fadeScale+1.5
      width*=1+.2*sin(time*3.1+u*11)+.09*sin(time*1.7+u*17)
      across.copy(side).multiplyScalar(cos(twist)).addScaledVector(normal,sin(twist))
      const k=i*2*3,h=width*.5
      positions[k]=center.x+across.x*h
      positions[k+1]=center.y+across.y*h
      positions[k+2]=center.z+across.z*h
      positions[k+3]=center.x-across.x*h
      positions[k+4]=center.y-across.y*h
      positions[k+5]=center.z-across.z*h
    }
    geo.attributes.position.needsUpdate=true
    geo.computeVertexNormals()
    for(let i=0;i<beads.length;i++){
      const u=(time*.26+i/beads.length)%1
      pointAt(u,probe)
      probe.z+=10
      beads[i].position.copy(probe)
      const s=(6.4+3*sin(time*3+i*2.1))*(active?1:fade)
      beads[i].scale.setScalar(Math.max(.01,s*(.6+.4*sin(PI*u))))
      beads[i].visible=active||fading
    }
  }
  function update(dt,t){
    time=t
    if(active||fading){
      const k=1-Math.exp(-dt*18)
      a.lerp(ta,k);b.lerp(tb,k)
    }
    if(active){
      opacity+=(1-opacity)*(1-Math.exp(-dt*14))
      material.uniforms.opacity.value=opacity
      rebuild()
    } else if(fading){
      fade-=dt/.55
      if(fade<=0){clear();return}
      opacity=Math.pow(fade,1.35)*.95
      material.uniforms.opacity.value=opacity
      rebuild()
    }
  }
  function midpoint(out){
    return pointAt(.5,out)
  }
  return {mesh,geometry:geo,update,start,setTargets,release,clear,midpoint,
    get active(){return active},get fading(){return fading},get opacity(){return opacity},
    get length(){return length},get visible(){return mesh.visible}}
}
