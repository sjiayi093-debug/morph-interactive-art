import * as T from 'three'
import {beacon} from './gaiaSky.js'

const {PI,sin,cos}=Math
const V=()=>new T.Vector3()
const smooth=(x,a,b)=>T.MathUtils.smoothstep(x,a,b)

// Every sample and endpoint is on the rotating planet, in unit sphere coordinates.
function aurora(parent){
  const size=96,points=Array.from({length:size},V),age=new Float32Array(size)
  const geometry=new T.BufferGeometry(),indices=[]
  const positions=new T.BufferAttribute(new Float32Array(size*6),3).setUsage(T.DynamicDrawUsage)
  const aux=new T.BufferAttribute(new Float32Array(size*4),2).setUsage(T.DynamicDrawUsage)
  geometry.setAttribute('position',positions)
  geometry.setAttribute('uv',aux)
  for(let i=2;i<size*2;i+=2)indices.push(i-2,i-1,i,i,i-1,i+1)
  geometry.setIndex(indices)
  const mat=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,
    blending:T.AdditiveBlending,uniforms:{time:{value:0}},
    vertexShader:`varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 q;uniform float time;
    void main(){
      float a=q.x,d=q.y+.17*sin(9.*a+time*3.);
      float veil=exp(-d*d*3.8)*(.32+.24*pow(.5+.5*sin(d*35.+a*18.),3.));
      float beam=exp(-d*d*91.)+.48*exp(-210.*pow(abs(d-.27*sin(6.*a+time*2.)),2.));
      gl_FragColor=vec4(mix(vec3(.24,.84,1.),vec3(.65,.4,1.),.5+.5*sin(5.*a-time*2.)),(veil+beam)*(1.-smoothstep(.04,1.45,a)));
    }`})
  const strip=new T.Mesh(geometry,mat)
  strip.frustumCulled=false
  strip.renderOrder=7
  parent.add(strip)
  const side=V(),dir=V(),v=V()
  let count=0,head=0
  function add(p,now){
    if(count && (now-age[head]>.28||p.distanceTo(points[head])>.33))count=0
    if(count&&p.distanceToSquared(points[head])<.000025)return
    head=(head+1)%size
    age[head]=now
    points[head].copy(p)
    count=Math.min(size,count+1)
  }
  function update(now){
    while(count && now-age[(head-count+1+size)%size]>1.45)count--
    strip.visible=count>1
    if(!strip.visible)return
    mat.uniforms.time.value=now
    for(let i=0;i<count;i++){
      const j=(head-i+size)%size,p=points[j],a=now-age[j]
      dir.subVectors(i===0?p:points[(j+1)%size],i===count-1?p:points[(j+size-1)%size])
      side.crossVectors(p,dir).normalize()
      const w=(10+12*sin(a*2.2))*(1-a/1.55)
      for(let k=0;k<2;k++){
        v.copy(p).multiplyScalar(386+sin(6*a+2*now)*2).addScaledVector(side,k?w:-w)
        positions.setXYZ(i*2+k,v.x,v.y,v.z)
        aux.setXY(i*2+k,a,k?1:-1)
      }
    }
    geometry.setDrawRange(0,(count-1)*6)
    positions.needsUpdate=aux.needsUpdate=true
  }
  return {add,update,clear(){count=0;strip.visible=false},get count(){return count}}
}

function linkSlot(parent){
  const group=new T.Group(),a=V(),axis=V(),p=V()
  parent.add(group)
  group.visible=false
  const dot=beacon(58),start=beacon(54),end=beacon(54)
  const material=new T.MeshBasicMaterial({color:0xb2ebff,transparent:true,depthWrite:false})
  const curve=new T.CatmullRomCurve3(Array.from({length:45},V))
  const tube=new T.Mesh(new T.BufferGeometry(),material)
  tube.renderOrder=7
  group.add(tube,start,end,dot)
  let born=0,theta=0
  function at(f,out){
    return out.copy(a).applyAxisAngle(axis,theta*f).multiplyScalar(385+(48+theta*54)*sin(f*PI))
  }
  function place(from,to,now){
    theta=from.angleTo(to)
    axis.crossVectors(from,to)
    if(axis.lengthSq()<1e-8)axis.crossVectors(from,Math.abs(from.x)>.9?new T.Vector3(0,1,0):new T.Vector3(1,0,0))
    axis.normalize()
    a.copy(from)
    for(let i=0;i<45;i++)at(i/44,curve.points[i])
    curve.updateArcLengths()
    tube.geometry.dispose()
    tube.geometry=new T.TubeGeometry(curve,96,1.35,6,false)
    at(0,start.position);at(1,end.position)
    born=now
    group.visible=true
  }
  function update(now){
    if(!group.visible)return
    const age=now-born
    if(age>=26){group.visible=false;return}
    const strength=(1-smooth(age,20,26))*smooth(age,0,.28)
    material.opacity=strength*.94
    const k=age*.46%1
    dot.position.copy(at(k,p))
    dot.scale.setScalar(strength)
    start.scale.setScalar(strength*(.85+.52*(1-k)**6))
    end.scale.setScalar(strength*(.85+.52*k**6))
  }
  return {group,place,update,get born(){return born},get endpoints(){return [start.position,end.position]}}
}
export function celestial(parent,uniforms,sound){
  const trail=aurora(parent),anchor=beacon(77),origin=V()
  const links=Array.from({length:5},()=>linkSlot(parent))
  parent.add(anchor)
  anchor.visible=false
  let deadline=0,serial=0
  const pulses=uniforms.pulses.value
  function tap(p,now,pan){
    const wave=pulses[serial++%pulses.length]
    wave.set(p.x,p.y,p.z,now)
    if(anchor.visible && now<deadline && p.angleTo(origin)>.11){
      const slot=links.find(l=>!l.group.visible)??links.reduce((a,b)=>a.born<b.born?a:b)
      slot.place(origin,p,now)
      anchor.visible=false
      sound.crystal?.('link',pan)
      return 'link'
    }
    origin.copy(p)
    anchor.position.copy(p).multiplyScalar(386)
    deadline=now+8
    anchor.visible=true
    sound.crystal?.('pulse',pan)
    return 'pulse'
  }
  function clear(){
    for(const l of links)l.group.visible=false
    anchor.visible=false
    pulses.forEach(p=>p.w=-100)
    trail.clear()
  }
  function update(now){
    trail.update(now)
    if(now>=deadline)anchor.visible=false
    if(anchor.visible)anchor.scale.setScalar(.9+.16*sin(now*4))
    for(const l of links)l.update(now)
  }
  return {trail,links,clear,tap,update,get pending(){return anchor.visible},get count(){return links.filter(l=>l.group.visible).length}}
}
