import * as T from 'three'
import {pullMotion} from './pullMotion.js'

// Each station has three independent 3D rails: margin, midrib, opposite margin.
// x runs to the right, y down the composition, z toward the viewer.
const designs=[
 ['veil',.78,1.2,[
  [530,560,-166, 550,532,-72, 595,555,-70],
  [417,433,-40, 483,380,-130, 664,400,-165],
  [178,483,-88, 387,233,-186, 712,237,-220],
  [93,240,-112, 428,98,-218, 740,129,-242],
  [220,122,-160, 493,17,-248, 663,67,-215]]],
 ['crown',.72,3.1,[
  [541,535,-65, 580,541,-50, 618,558,-45],
  [554,367,-65, 683,352,-112, 751,431,-111],
  [668,259,-115, 778,232,-155, 919,332,-97],
  [703,159,-72, 807,119,-88, 972,210,-130],
  [767,136,-84, 821,83,-149, 956,143,-135]]],
 ['train',.58,5.2,[
  [565,540,-42, 587,562,-40, 589,588,-18],
  [830,492,-62, 836,579,-103, 722,711,-45],
  [1034,545,-80, 985,632,-116, 803,814,-28],
  [1220,568,-116, 1140,696,-185, 976,877,-80],
  [1284,614,-168, 1242,780,-66, 1072,946,-158]]],
 ['spear',.09,1.75,[
  [570,525,-24, 570,560,-32, 612,562,5],
  [687,330,-48, 750,380,-44, 816,409,4],
  [890,194,-40, 955,258,72, 1034,307,18],
  [1038,118,87, 1089,178,164, 1168,213,36],
  [1056,-62,132, 1152,65,2, 1134,154,-55],
  [1130,-75,31, 1194,38,-114, 1220,182,-116]]],
 ['spire',.06,4.5,[
  [515,535,0, 554,550,-17, 583,519,-31],
  [483,326,55, 536,341,35, 567,352,-68],
  [484,200,74, 531,205,-68, 637,159,-41],
  [421,62,57, 534,79,-101, 657,104,34],
  [456,-67,85, 555,-59,28, 628,49,76]]],
 ['ruff',.02,3.9,[
  [520,579,45, 539,553,32, 569,554,15],
  [412,452,25, 468,421,123, 563,435,52],
  [337,395,112, 392,347,196, 479,318,94],
  [246,295,92, 385,230,211, 542,177,63],
  [322,163,18, 466,180,66, 506,321,-16]]],
 ['fan',.06,2.5,[
  [576,545,8, 597,573,40, 603,599,35],
  [733,399,34, 725,458,104, 739,552,91],
  [879,285,96, 844,479,48, 839,676,130],
  [943,255,137, 983,442,8, 976,632,69],
  [1008,333,85, 1086,446,85, 998,571,78]]],
 ['cascade',.03,5.6,[
  [589,559,52, 609,605,46, 572,672,9],
  [797,519,69, 749,572,185, 662,671,74],
  [920,578,38, 884,774,31, 726,808,179],
  [1130,681,88, 1044,790,205, 800,963,95],
  [1346,802,2, 1209,818,262, 962,1041,-80],
  [1430,716,-63, 1385,940,112, 1261,1072,-68]]],
 ['wing',.08,.6,[
  [502,516,52, 539,591,71, 565,631,67],
  [336,478,69, 323,512,118, 361,668,86],
  [146,323,115, 145,489,43, 123,702,107],
  [12,421,56, -17,568,198, -21,774,54],
  [-92,527,6, -95,732,82, -111,805,5]]],
 ['apron',.02,2.2,[
  [505,497,136, 610,585,178, 627,675,112],
  [413,449,171, 466,538,223, 717,717,177],
  [175,459,97, 335,625,309, 723,887,221],
  [39,520,117, 164,771,97, 396,555,285],
  [-97,622,196, -32,914,197, 241,820,195],
  [-180,792,133, -46,1038,148, 192,1040,120]]]
]

const {sin,cos,exp,sqrt,PI}=Math
const U=102,V=70,stride=V+1
function rail(stations,t,k) {
  const end=stations.length-1,x=t*end,i=Math.min(end-1,Math.floor(x)),f=x-i
  const b=stations[i][k],c=stations[i+1][k]
  const a=i>0?stations[i-1][k]:2*b-c,d=i+2<=end?stations[i+2][k]:2*c-b
  return ((1-f)**3*a+(4-6*f*f+3*f**3)*b+(1+3*f+3*f*f-3*f**3)*c+f**3*d)/6
}

function point(rows,u,v,phase,pos,k,name) {
  const lip=u**5
  const side=Math.sign(v),width=name==='apron' && side>0?.31:.135
  const arc=Math.max(0,(Math.abs(v)-1+width)/width)
  const turn=name==='apron' && side>0?2.78:1.83+.5*sin(u*7+phase)
  const r=arc*turn
  if(arc>0)v=side*(1-width+width*sin(r)/turn)
  const rim=v*v
  const t=u-lip*(.144*rim**2+.016*sin(phase+v*7))
  const edge=t*t*(rim**3)
  for(let axis=0;axis<3;axis++) {
    const a=rail(rows,t,axis),b=rail(rows,t,axis+3),c=rail(rows,t,axis+6)
    const x=b+.5*v*((c-a)+v*(a+c-2*b))
    pos[k+axis]=axis===1?-x:x
  }
  const fold=sin(4.7*t+phase+v*3.2)
  pos[k]+=edge*(18*fold+6*sin(t*19+phase))+lip*9*sin(phase+v*6)
  pos[k+1]+=edge*19*sin(t*13+phase)+lip*11*cos(v*7+phase)
  pos[k+2]-=u*(width*254)*(1-cos(r))
  // A curled inner lip and long wavering ridges break up reflected strips.
  const pleat=sin(7*v+phase+3.4*t+1.2*sin(4*t+phase))
  pos[k+2]+=11*t*pleat+2.1*t*sin(14*v+phase+2*t+pleat)
  pos[k+2]+=edge*2.8*sin(29*t+phase)+lip*2.3*sin(16*v+phase)
  pos[k]+=edge*3.8*sin(t*32+phase)+lip*2.4*sin(18*v+phase)
  pos[k+1]+=edge*4*cos(t*25+phase)+lip*3.4*sin(15*v+phase)
  if(name==='apron' && side>0) {
    const under=(1-cos(r))*T.MathUtils.smoothstep(t,0,.34)
    pos[k]+=under*17
    pos[k+1]+=under*(34*t+8)
    pos[k+2]+=24*sin(6*t)*under
  }
  if(name==='cascade'){
    pos[k]-=side>0?38*sin(11*t)*edge:0
    pos[k+2]+=27*sin(7*t-3*v)*sin(PI*t)
  }
  if(name==='fan'){
    pos[k+1]+=20*sin(7*t+v*.7)*sin(PI*t)
    pos[k+2]+=19*sin(v*4+5*t+phase)*sin(PI*t)
  }
  pos[k+2]+=t*(10*sin(v*5+phase+t*2)+4*cos(9*v+phase-t*4))
    +edge*(25*fold+9*sin(t*15+phase))+lip*(20*cos(v*5+phase)-16)
}

function normals(p,n) {
  for(let i=0;i<=U;i++)for(let j=0;j<=V;j++) {
    const k=(i*stride+j)*3,a=i?k-3*stride:k,b=i<U?k+3*stride:k
    const c=j?k-3:k,d=j<V?k+3:k
    const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2]
    const s=p[d]-p[c],t=p[d+1]-p[c+1],w=p[d+2]-p[c+2]
    const X=y*w-z*t,Y=z*s-x*w,Z=x*t-y*s,L=1/sqrt(X*X+Y*Y+Z*Z+1e-18)
    n[k]=X*L;n[k+1]=Y*L;n[k+2]=Z*L
  }
}

export function petals(makeMaterial) {
  const indices=[]
  for(let i=0;i<U;i++)for(let j=0;j<V;j++) {
    const k=i*stride+j
    indices.push(k,k+stride,k+1,k+1,k+stride,k+stride+1)
  }
  return designs.map(([name,satin,phase,rows],layer)=>{
    const count=(U+1)*stride
    const base=new Float32Array(count*3),uv=new Float32Array(count*2)
    // Individual folded rails wrap around a vertical, slightly leaning receptacle.
    const bud=base.slice(),azimuth=[-2.78,2.79,2.12,1.58,-2.09,-1.46,.95,.34,-.87,-.27][layer]
    const wave=new Float32Array(count*3),weights=new Float32Array(count)
    // Spatial wave bases are baked once. Only the phase changes each frame.
    const edgeA=new Float32Array(count),edgeB=edgeA.slice(),ridgeA=edgeA.slice(),ridgeB=edgeA.slice(),leanW=new Float32Array(count)
    const tip=rows.at(-1),theta=Math.atan2(571-tip[4],tip[3]-571)
    const ax=cos(theta),ay=sin(theta)
    const speed=.84+.086*sin(phase*2.47),sweep=1.11+.16*cos(phase)
    let clock=0,prev=0,rate=1,lightClock=0
    for(let i=0;i<=U;i++)for(let j=0;j<=V;j++) {
      const m=i*stride+j,u=i/U,v=2*j/V-1
      point(rows,u,v,phase,base,m*3,name)
      const arch=Math.max(0,sin(PI*u))**.72
      const phi=azimuth+v*(.46+.18*arch)+.95*(u-.55)+.08*sin(5*u+phase)
      const radius=27+arch*(150+11*sin(phase)+22*cos(3*v+u*5+phase))
        +u*u*(14*cos(phase+3*v)+9*sin(6*v))-24*v*v*arch
      bud[3*m]=570+radius*sin(phi)+49*u*u
      bud[3*m+1]=-582+u*(413+35*cos(phase)-42*v*v+17*sin(v*3+phase))+19*arch*sin(phi)
      bud[3*m+2]=radius*cos(phi)+17*u
      uv[2*m]=u;uv[2*m+1]=j/V
      const lip=u*u*(.2+.8*v*v),q=u*4.4+phase+v*2.1
      const ripple=6.7*u+2.9*v+phase+sin(v*3+phase)*.48
      wave[3*m]=u*u*(19+4*cos(phase)+4*v)
      wave[3*m+1]=u*(.3+.7*u)*(11+5*v)
      wave[3*m+2]=u*(24+7*cos(phase+v*2))
      edgeA[m]=lip*sin(q)
      edgeB[m]=lip*cos(q)
      ridgeA[m]=u*sin(ripple)
      ridgeB[m]=u*cos(ripple)
      leanW[m]=u*u*(.3+.7*u)
    }
    const geo=new T.BufferGeometry(),p=base.slice(),n=new Float32Array(p.length)
    geo.setIndex(indices)
    geo.setAttribute('position',new T.BufferAttribute(p,3).setUsage(T.DynamicDrawUsage))
    geo.setAttribute('normal',new T.BufferAttribute(n,3).setUsage(T.DynamicDrawUsage))
    geo.setAttribute('uv',new T.BufferAttribute(uv,2))
    const mesh=new T.Mesh(geo,makeMaterial(satin,phase))
    mesh.name=name
    const motion=pullMotion(525)
    const rest=base.slice(),carry=new Float32Array(p.length),origin=new T.Vector3()
    let residue=0
    function grip(hit) {
      // A second grab while the first is returning starts from the visible mesh.
      if(motion.offset.lengthSq() || residue>0) {
        for(let k=0;k<p.length;k++) carry[k]=p[k]-rest[k]
        residue=1
      }
      motion.restart()
      origin.copy(hit.point)
      const {x:u,y:v}=hit.uv
      for(let m=0;m<count;m++) {
        const a=uv[2*m],b=uv[2*m+1]
        const du=(a-u)/.294,dv=(b-v)/.315
        const falloff=exp(-1.12*(du*du+dv*dv))
        weights[m]=Math.min(1,a/Math.min(u,.24))**2*falloff
      }
      motion.grab()
    }
    function update(t,dt,open=1,pulse=0,aiming=false,lean=null) {
      motion.advance(dt)
      // Ease the grabbed sheet's clock to a stop instead of snapping it to rest.
      rate+=((motion.held?0:1)-rate)*(1-exp(-dt*(motion.held?24:4.6)))
      clock+=(t-prev)*rate*(aiming ? .065 : 1)
      lightClock+=(t-prev)*rate*(aiming ? .48 : 1)
      prev=t
      const off=motion.offset
      const breath=.66*pulse+.67*sin(clock*.811+.52*sin(phase*2))+.43*sin(clock*speed+phase)
      const curl=cos(clock*sweep+phase*.78)
      const a=clock*(1.26+.13*sin(phase))
      const c=cos(a),s=sin(a)
      const b=clock*(.7+.083*cos(phase*2.4))
      const r=cos(b),q=sin(b)
      if(mesh.material.uniforms?.drift)mesh.material.uniforms.drift.value=.09*pulse+.165*sin(.51*lightClock+.42*phase)+.052*sin(.73*lightClock+phase)
      const length=off.length(),gain=1/sqrt(1+(length/164)**2)
      const narrow=.93*T.MathUtils.smoothstep(length,38,315)
      const nx=-off.y/(length||1),ny=off.x/(length||1)
      residue*=exp(-dt*14)
      if(residue<.0001)residue=0
      const fold=1-T.MathUtils.smoothstep(open,layer*.014,.85+layer*.016)
      const live=1-.84*fold,bend=fold*(1-fold)*355
      const depth=sin(clock*speed+phase+.6)
      for(let m=0,k=0;m<count;m++,k+=3) {
        const f=weights[m]
        const edge=edgeA[m]*c-edgeB[m]*s
        const flowing=ridgeA[m]*r-ridgeB[m]*q
        const reach=wave[k]*breath+5*edge
        const side=wave[k+1]*curl+10*edge
        const x=rest[k]=base[k]+fold*(bud[k]-base[k])+live*(ax*reach-ay*side)
        const y=rest[k+1]=base[k+1]+fold*(bud[k+1]-base[k+1])+live*(ay*reach+ax*side)
        const z=rest[k+2]=base[k+2]+fold*(bud[k+2]-base[k+2])
          +live*(wave[k+2]*depth+14*edge+10*flowing)+bend*uv[2*m]*cos(azimuth)
        const pinch=((x-origin.x)*nx+(y-origin.y)*ny)*narrow
        p[k]=x+carry[k]*residue+f*(gain*off.x-nx*pinch)
        p[k+1]=y+carry[k+1]*residue+f*(gain*off.y-ny*pinch)
        p[k+2]=z+carry[k+2]*residue+f*(narrow*(origin.z-z)*.72+gain*(length*.23+off.z))
        if(lean){
          const g=leanW[m]*lean.amount
          p[k]+=lean.x*g;p[k+1]+=lean.y*g;p[k+2]+=lean.z*g
        }
      }
      normals(p,n)
      geo.attributes.position.needsUpdate=geo.attributes.normal.needsUpdate=true
      if(!geo.boundingSphere)geo.computeBoundingSphere()
      if(!mesh.userData.radius)mesh.userData.radius=geo.boundingSphere.radius+124
      geo.boundingSphere.radius=mesh.userData.radius+fold*680+motion.offset.length()+residue*460+(lean?Math.hypot(lean.x,lean.y,lean.z)*lean.amount:0)
    }
    update(0,0)
    mesh.userData.index=(u,v)=>Math.round(u*U)*stride+Math.round(v*V)
    mesh.userData.grip=grip
    mesh.userData.motion=motion
    mesh.userData.update=update
    return mesh
  })
}
