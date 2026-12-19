import * as T from 'three'
import {beacon} from './gaiaSky.js'

// A single persistent surface, with independent curved triangular patches.
// All edges coincide at phase zero. Both topography and sea use the same vertices.
export function cutGlobe(){
  const cols=16,rows=8,steps=30
  const pos=[],uv=[],cell=[],edge=[],index=[]
  const point=(u,v)=>{
    const a=2*Math.PI*u,b=(v-.5)*Math.PI,c=Math.cos(b)
    return [-Math.cos(a)*c,Math.sin(b),Math.sin(a)*c]
  }
  for(let x=0;x<cols;x++)for(let y=0;y<rows;y++)for(const sign of [1,-1]){
    const i0=x+(sign<0?1:0),j0=y+(sign<0?1:0)
    const center=point((i0+sign/3)/cols,(j0+sign/3)/rows)
    for(let j=0;j<=steps;j++){
      const stride=steps-j+1
      for(let i=0;i<stride;i++){
        const a=i/steps,b=j/steps,u=(i0+a*sign)/cols,v=(j0+b*sign)/rows
        const k=pos.length/3,[px,py,pz]=point(u,v)
        pos.push(px*370,py*370,pz*370)
        uv.push(u,v)
        cell.push(...center)
        edge.push(a,b,1-a-b)
        if(i+1<stride)index.push(k,k+1,k+stride)
        if(i+2<stride)index.push(k+1,k+stride+1,k+stride)
      }
    }
  }
  const g=new T.BufferGeometry()
  for(const [name,array,n] of [['position',pos,3],['uv',uv,2],['shard',cell,3],['bary',edge,3]])
    g.setAttribute(name,new T.Float32BufferAttribute(array,n))
  g.setIndex(index)
  return g
}

export function nucleus(parent){
  const core=new T.Group()
  parent.add(core)
  const sun=beacon(430)
  sun.renderOrder=1
  core.add(sun)
  const mat=new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{time:{value:0}},
    vertexShader:`varying vec3 n;varying vec3 p;
    void main(){p=position;n=normalMatrix*normal;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 n;varying vec3 p;uniform float time;
    void main(){
      vec3 v=normalize(n);
      float f=1.-abs(v.z),k=.5+.5*sin(dot(v,vec3(9.,5.,3.))+time*.58);
      float seam=pow(.5+.5*sin(dot(p,vec3(3.,5.,2.))+.53*time),11.);
      vec3 col=mix(vec3(.035,.11,.32),vec3(.31,.83,1.),k*k);
      col+=vec3(.28,.18,.49)*f+.7*pow(k,13.)+.11*seam;
      gl_FragColor=vec4(col,.36+.52*k);
    }`})
  const heart=new T.Mesh(new T.IcosahedronGeometry(1,1),mat)
  heart.scale.setScalar(64)
  heart.renderOrder=1
  core.add(heart)
  const crystal=new T.OctahedronGeometry(1,0)
  for(let i=0;i<62;i++){
    const y=1-2*(i+.5)/62,r=Math.sqrt(1-y*y),a=i*2.399963
    const m=new T.Mesh(crystal,mat)
    m.position.set(r*Math.cos(a),y,r*Math.sin(a)).multiplyScalar(111+33*Math.sin(4.1*i))
    m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),m.position.clone().normalize())
    m.scale.set(6+6*(i%4),18+26*(.5+.5*Math.sin(i)),10)
    m.renderOrder=1
    core.add(m)
  }
  const rings=[]
  for(let i=0;i<3;i++){
    const m=new T.Mesh(new T.TorusGeometry(159+i*22,.64,6,144),new T.MeshBasicMaterial({
      color:i===1?0xc0abff:0x83dafa,transparent:true,opacity:.53,depthWrite:false}))
    m.rotation.x=.7+.68*i
    m.renderOrder=1
    core.add(m);rings.push(m)
  }
  return (t,amount)=>{
    core.visible=amount>.005
    if(!core.visible)return
    core.scale.setScalar(.38+.62*amount)
    core.rotation.set(.21*t,.24*t,.05*t)
    mat.uniforms.time.value=t
    sun.scale.setScalar(.92+.09*Math.sin(t*1.85))
    for(let i=0;i<3;i++)rings[i].rotation.y=t*.27+i
  }
}
