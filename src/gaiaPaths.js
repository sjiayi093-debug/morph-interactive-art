import * as T from 'three'
import {beacon} from './gaiaSky.js'

const {PI,sin,cos}=Math
const V=()=>new T.Vector3()
const smooth=(x,a,b)=>T.MathUtils.smoothstep(x,a,b)

// Every sample and endpoint is on the rotating planet, in unit sphere coordinates.
function aurora(parent,localUp){
  // A bounded pool of upright folds. Each stroke keeps its own local
  // tangent frame so turning the planet also turns the fading curtain.
  const size=240,rows=10,layers=3,stride=rows*layers
  const points=Array.from({length:size},V),up=Array.from({length:size},V)
  const birth=new Float64Array(size),distance=new Float64Array(size),stroke=new Uint32Array(size)
  const geometry=new T.BufferGeometry(),indices=new T.BufferAttribute(new Uint16Array((size-1)*(rows-1)*layers*6),1)
  const attr=(name,n)=>{
    const a=new T.BufferAttribute(new Float32Array(size*stride*n),n).setUsage(T.DynamicDrawUsage)
    geometry.setAttribute(name,a)
    return a
  }
  const positions=attr('position',3),lean=attr('lean',3),uv=attr('uv',2),life=attr('life',3)
  geometry.setIndex(indices.setUsage(T.DynamicDrawUsage))
  geometry.setDrawRange(0,0)
  const mat=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,
    uniforms:{time:{value:0}},
    vertexShader:`
    attribute vec3 lean,life;
    uniform float time;
    varying vec4 coord;
    varying float fade;
    void main(){
      float s=uv.x,h=uv.y,l=life.z,t=time;
      float a=max(0.,time-life.x);
      float twist=sin(s*13.-.69*t+.82*l+1.4*sin(s*5.7+.46*t));
      float fold=sin(29.*s+.71*t+l+2.*twist);
      float flow=.60*twist+.24*fold+.16*sin(51.*s-.62*t);
      float loft=h*(1.+.2*twist+.13*fold+.12*l);
      vec3 side=cross(position,lean);
      float wave=flow*(.016+.036*h)+.021*l+.013*sin(t*1.2+s*8.+3.*h);
      vec3 dir=normalize(position+lean*(loft*.216-.032+.026*l+.019*flow)+side*wave);
      vec3 v=dir*(383.9+5.*(l+1.)+loft*64.+a*3.);
      coord=vec4(s,h,l,flow);
      fade=life.y*(1.-smoothstep(.14,3.1,a));
      gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
    }`,
    fragmentShader:`
    uniform float time;
    varying vec4 coord;
    varying float fade;
    void main(){
      float s=coord.x,h=coord.y,l=coord.z,f=coord.w;
      float drift=2.4*f+.84*sin(s*16.+time*.77+h*2.)-.69*time+.82*l;
      float billow=.5+.5*sin(19.*s+drift+h*.75);
      float ray=.5+.5*sin(144.*s+drift*3.+sin(s*63.+time)*1.4+h*1.2);
      float silk=.5+.5*sin(323.*s+drift*5.+h*.72);
      float y=h+.052*f+.023*sin(24.*s+time);
      float edge=smoothstep(.0,.26,y)*smoothstep(.0,.17,h)*(1.-smoothstep(.24+.23*billow,1.,y));
      float light=(.28+.50*billow+.15*ray+.07*silk)*edge;
      vec3 ice=mix(vec3(.12,.99,.91),vec3(.31,.72,1.),smoothstep(.12,.43,y+.1*l));
      vec3 ink=mix(ice,vec3(.73,.52,1.),smoothstep(.32,.77,y+.13*f+.1*l));
      gl_FragColor=vec4(ink,fade*light*(.56-.23*abs(l)));
    }`})
  mat.forceSinglePass=true
  const strip=new T.Mesh(geometry,mat)
  strip.frustumCulled=false
  strip.visible=false
  strip.renderOrder=7
  parent.add(strip)
  const anchor=V(),direction=V(),along=V(),normal=V()
  let oriented=false
  let count=0,head=0,serial=0,dirty=false
  function end(){serial++}
  function add(p,now){
    const d=p.distanceTo(points[head])
    const start=!count||stroke[head]!==serial||now-birth[head]>.29||d>.34
    if(!start&&d<.006)return
    if(start){
      end()
      oriented=false
      direction.set(0,1,0)
    }else if(!oriented){
      // A vertical stroke also needs breadth when seen head on. Use the
      // first segment to lift the folds across the stroke in object space.
      along.subVectors(p,points[head])
      normal.crossVectors(points[head],along).normalize()
      if(normal.dot(localUp)<0)normal.negate()
      direction.copy(normal)
      up[head].copy(direction)
      oriented=true
    }
    const steps=start?1:Math.ceil(d/.016)
    anchor.copy(points[head])
    const from=birth[head],base=start?0:distance[head]
    for(let i=1;i<=steps;i++){
      const f=i/steps
      head=(head+1)%size
      const v=points[head].lerpVectors(anchor,p,f).normalize()
      up[head].copy(direction).addScaledVector(v,-direction.dot(v)).normalize()
      birth[head]=from+(now-from)*f
      distance[head]=base+(start?0:d*f)
      stroke[head]=serial
      count=Math.min(size,count+1)
    }
    dirty=true
    return !start
  }
  function update(now){
    while(count&&now-birth[(head-count+1+size)%size]>3.1){count--;dirty=true}
    strip.visible=count>1
    mat.uniforms.time.value=now
    if(!strip.visible||!dirty)return
    dirty=false
    let n=0,start=0,last=0
    const at=i=>(head-count+1+i+size)%size
    for(let i=0;i<count;i++){
      const j=at(i),p=points[j],u=up[j]
      if(i===0||stroke[j]!==stroke[at(i-1)]){
        start=last=i
        while(last+1<count&&stroke[at(last+1)]===stroke[j])last++
      }
      const fade=smooth(Math.min(distance[j]-distance[at(start)],distance[at(last)]-distance[j]),0,.097)
      for(let l=0;l<layers;l++)for(let r=0;r<rows;r++){
        const k=i*stride+l*rows+r
        positions.setXYZ(k,p.x,p.y,p.z)
        lean.setXYZ(k,u.x,u.y,u.z)
        uv.setXY(k,distance[j],r/(rows-1))
        life.setXYZ(k,birth[j],fade,l-1)
        if(i>start&&r){
          const a=k-stride
          indices.array[n++]=a-1;indices.array[n++]=a;indices.array[n++]=k
          indices.array[n++]=a-1;indices.array[n++]=k;indices.array[n++]=k-1
        }
      }
    }
    geometry.setDrawRange(0,n)
    indices.needsUpdate=positions.needsUpdate=lean.needsUpdate=uv.needsUpdate=life.needsUpdate=true
  }
  return {add,update,end,clear(){count=0;strip.visible=false;end()},get count(){return count}}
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
  const localUp=V(),trail=aurora(parent,localUp),anchor=beacon(77),origin=V()
  const links=Array.from({length:5},()=>linkSlot(parent))
  parent.add(anchor)
  anchor.visible=false
  let deadline=0,serial=0
  const pulses=uniforms.pulses.value
  function tap(p,now,pan,linking=true){
    const wave=pulses[serial++%pulses.length]
    wave.set(p.x,p.y,p.z,now)
    // Camera gestures only send the pulse; linking is mouse / touch only.
    if(!linking){sound.crystal?.('pulse',pan);return 'pulse'}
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
  return {trail,links,clear,tap,update,localUp,get pending(){return anchor.visible},get count(){return links.filter(l=>l.group.visible).length}}
}
