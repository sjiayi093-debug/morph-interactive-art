import * as T from 'three'
import {silver} from './silver.js'

const {sin,cos,exp}=Math
const V=(x,y,z)=>new T.Vector3(x,-y,z)
function filament(points,start,end,mat) {
  const curve=new T.CatmullRomCurve3(points)
  const tube=new T.TubeGeometry(curve,60,1,12,false)
  const {position:p,normal:n}=tube.attributes
  const v=new T.Vector3(),dir=new T.Vector3()
  for(let i=0;i<=60;i++) {
    const f=i/60,r=start*(1-f)**2+end+3*f**12
    for(let j=0;j<=12;j++) {
      const k=i*13+j
      v.fromBufferAttribute(p,k).addScaledVector(dir.fromBufferAttribute(n,k),r-1)
      p.setXYZ(k,v.x,v.y,v.z)
    }
  }
  tube.computeVertexNormals()
  return new T.Mesh(tube,mat)
}
export function details(scene) {
  const objects=[],sway=[],drops=[],stamens=[],plucks=new Array(5).fill(-1)
  const polished=silver(0,.2,0),ball=new T.SphereGeometry(1,40,26)
  function add(mesh,group=scene){
    objects.push(mesh)
    group.add(mesh)
    return mesh
  }
  function bead(x,y,z,w,h,a,parent=scene){
    const m=add(new T.Mesh(ball,polished),parent)
    m.position.set(x,-y,z)
    m.scale.set(w,h,w*.95)
    m.rotation.z=a
    return m
  }
  add(filament([V(574,575,-29),V(546,773,-80),V(357,1060,-158),V(177,1650,-216)],29,42,polished))
  // A tapered calyx overlaps the cut end of the stem when viewed from behind.
  bead(570,570,-44,62,77,-.24)
  bead(548,573,-51,31,70,.57)
  bead(600,562,-37,32,72,-.61)
  // Nest the tapered stamens in the fold just behind the raised front lip.
  bead(575,567,66,43,57,-.43)
  const pistils=[[655,242,14,105,-9],[699,294,15,83,0],[717,345,12,69,8],[634,339,7,63,6],[638,401,7,51,11]]
  for(const [i,[x,y,r,lift,off]] of pistils.entries()) {
    const group=new T.Group()
    group.position.copy(V(556+off,578,74+i*4))
    scene.add(group)
    const a=x-556-off,b=y-578
    const points=[V(0,0,0),V(a*.16,b*.53,14),V(a*.57,b*.9,31),V(a-22,b+(i===2?-4:11),lift),V(a,b,lift)]
    add(filament(points,5.6,1.85,polished),group)
    bead(a-5,b+1,lift,r*1.28,r*.72,i===2?-.27:.58,group)
    bead(a+2,b-2,lift+1,r*.77,r*.88,-.3,group)
    sway.push(group)
    stamens.push({index:i,group,localTip:V(a,b,lift)})
  }
  for(const [x,y,w,h,angle] of [[1266,196,20,33,-.54],[1347,644,21,39,.81],[1385,747,7,11,.65],[91,335,13,20,-.12],[1140,372,6,10,.8],[1204,395,4,5,.7],[1134,524,6,14,-.89],[1232,406,2,3,1],[1231,501,2.4,3.4,1],[1425,303,8,13,.4],[1324,241,3,5,-.7],[1016,115,5,8,.83]]) {
    const z=40+162*sin(1.95*drops.length+.5)
    const m=bead(x,y,z,w,h,angle)
    drops.push({m,x,y,z,angle,w,h,rate:.76+.17*cos(2.2*drops.length)})
  }
  function pluck(i){
    if(i>=0 && i<plucks.length && plucks[i]<0)plucks[i]=0
  }
  return {objects,stamens,pluck,update(t,open=1,flight=0,fx={}) {
    const burst=Math.max(0,Math.min(1.4,fx.burst||0))
    let hop=0
    for(let i=0;i<sway.length;i++){
      let age=plucks[i],kick=0,pulse=0
      if(age>=0){
        age+=fx.dt||0
        if(age>1.15)plucks[i]=-1
        else {plucks[i]=age;kick=exp(-age*4.6)*sin(age*30)*.36;pulse=exp(-age*6);hop=Math.max(hop,pulse)}
      }
      const base=.39+.61*open
      sway[i].scale.setScalar(base*(1+.14*pulse*Math.cos(Math.max(0,age)*24)))
      sway[i].position.z=(74+i*4)*open
      sway[i].rotation.z=.032*sin((.72+.04*i)*t+i*.87)+.009*sin(.49*t+i)+kick
      sway[i].rotation.x=.024*cos(.77*t+i*.87)+kick*.55
      sway[i].rotation.y=kick*.25
    }
    for(let i=0;i<drops.length;i++) {
      const {m,x,y,z,angle,w,h,rate}=drops[i],a=t*rate+i*1.78
      // A brief shock only nudges the drifting droplets; they never fly out
      // and rewind in step with the burst.
      const shock=burst*Math.min(1,burst*2.2)
      const reach=.69+.31*open+.19*flight+shock*(.035+.025*sin(i*2.1))
      const s=1+.055*shock*(.5+.5*sin(i*1.7))+.18*hop*(.5+.5*sin(i*1.7))
      m.position.set(570+(x-570)*reach+10*sin(a*.74)+4*cos(a)+shock*11*cos(i*1.9),
        -475+(475-y)*reach+16*cos(a)+shock*9*sin(i*2.3)-hop*34*(.55+.45*sin(i*2.1+.6)),
        z+47*sin(a)+shock*14*sin(i*1.3+.4)+hop*22*cos(i*1.4))
      m.rotation.set(.17*sin(a)+shock*.5*sin(i)+hop*.9*sin(i*1.6),.22*cos(a*.64)+shock*.35*cos(i*.7),angle+.19*sin(a*.8)+hop*1.1*cos(i))
      m.scale.set(w*s,h*s,w*.95*s)
    }
  }}
}
