import * as T from 'three'

const {sin,cos,PI}=Math
const slices=320, rows=72, stride=slices+1
// Dome height above the lip; 1.3 = 30% fuller than the original flat mantle.
// Overall width factor (1 = original); 0.97 makes the bell 3% narrower, height unchanged.
const WIDTH=.97, HEIGHT=1.339, ARC_END=1.92, LIP_Y=102*(Math.cos(ARC_END)+.244)
const smooth=T.MathUtils.smoothstep
const surfaceVertex=`
uniform float inner;
varying vec3 P,N;
varying vec2 q;
void main(){
  q=uv;
  vec3 p=position;
  // A lining that nearly meets the turned lip, with a wider cavity above it.
  float seam=1.-smoothstep(.87,1.,uv.y);
  p-=normal*inner*(2.4+seam*(7.+2.5*sin(uv.x*31.416+uv.y*6.)));
  p.y-=inner*seam*4.;
  P=p;
  N=normalize(normalMatrix*normal);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`

const surfaceFragment=`
uniform float uTime,uBeat,uWave,uNight,uGrow,uTide,uTideR,inner,charge;
varying vec3 P,N;
varying vec2 q;
float band(float x,float w){return exp2(-x*x/(w*w));}
float filament(float x,float width){
  float aa=max(.001,fwidth(x));
  return (1.-smoothstep(width-.22*aa,width+.63*aa,abs(fract(x+.5)-.5)))*min(1.,width*2./aa);
}
void main(){
  float t=uTime,h=q.y,a=q.x*6.2831853;
  vec3 n=normalize(N);
  float front=smoothstep(-.19,.29,n.z);
  float f=1.-abs(n.z);
  float fres=f*f*(.52+.48*f);
  float edge=smoothstep(.61,1.,h);
  float depth=smoothstep(-188.,205.,P.z);
  float roll=sin(11.*a+3.5*h+t*.34)+.6*cos(23.*a-7.*h-.27*t);
  float ripple=sin(38.*a+4.3*h+roll*2.3)+.48*sin(76.*a-8.*h+roll*3.7);
  float scatter=.5+.5*sin(a*53.+3.*ripple+90.*h+.55*t);
  // Branching capillaries run over the dome in material space.
  float phi=a+.083*sin(3.*h-.15*t)+.022*sin(5.*a+5.*h)
    +.008*sin(13.*a+6.*h+roll)+.0013*ripple;
  float stem=phi*10.185916+.24*sin(phi*7.+h*3.+.26*t);
  float fork=stem+.28*sin(12.*h+roll)*smoothstep(.2,.9,h);
  float fine=filament(stem,.027);
  float net=filament(fork,.015)*(.55+.45*sin(22.*a+10.*h));
  float lace=filament(stem*2.+.23*ripple+.12*sin(40.*h+14.*a),.021);
  float current=pow(.5+.5*sin(15.*h+3.*roll-t*1.32),5.);
  float vessel=(fine*(.42+.55*current)+.46*net+.22*lace)*smoothstep(.03,.36,h);
  vessel*=.69+.31*sin(7.*a+6.*h+ripple);
  vec3 film=.5+.5*cos(vec3(.3,2.15,4.4)+16.*n.x+13.*n.y+2.*ripple+21.*h);
  vec3 bent=normalize(n+vec3(.025*ripple,.014*roll,.016*sin(19.*a+13.*h))*h);
  vec3 r=reflect(vec3(0.,0.,-1.),bent);
  // Broad softbox and narrow silver caustics, predominantly from upper left.
  float left=band(r.x+.61,.42)*smoothstep(.03,.96,r.y);
  float key=band(dot(r,vec3(-.55,.80,.21))-.927,.043);
  float strip=band(dot(r,vec3(-.72,.61,-.32))-.89,.022);
  float sparkle=band(dot(r,vec3(.53,.46,.71))-.92,.037);
  // Smooth, low-frequency modulation instead of fine speckle: big calm reflections.
  float calm=.5+.5*sin(3.*a+4.*h+.2*roll);
  float light=(left*.22+key*.59+strip*.61+.06*sparkle)*(.55+.45*calm);
  float lip=band(h-.965-.009*roll,.03);
  float curl=band(h-.895+.023*ripple,.041)*(.46+.46*sin(39.*a+roll));
  float hem=(.15*edge+.25*lip+.34*curl)*(.45+.55*scatter)*.75;
  float refractLine=band(f-.76-.055*ripple,.059);
  vec3 blue=vec3(.36,.55,1.),lilac=vec3(.69,.49,1.);
  float surface=.39+.61*depth;
  float rim=smoothstep(.72,1.,h);
  float gleam=.5+.5*sin(12.*a+roll+7.*h+.46*t);
  float bead=band(sin(47.*a+roll+2.*ripple),.21)*band(h-.933,.012);
  float glint=band(h-.952-.024*roll,.007)+.6*band(h-.921+.016*ripple,.011);
  // Reflected light is modulated by the depth and roughness of each fold.
  vec3 glass=mix(vec3(.023,.046,.105),vec3(.102,.088,.23),.48+.29*roll);
  vec3 col=glass*(.23+.39*front+.32*gleam);
  col+=mix(lilac,blue,h)*vessel*(.5+.4*edge);
  col+=blue*(.059+.058*scatter)*edge;
  col+=mix(blue,vec3(.96,.84,.82),.68+.17*ripple)*(hem*.33+glint*.47*gleam);
  vec3 pearly=mix(vec3(.69,.78,1.),vec3(1.,.94,.95),gleam)+.29*(film-.5);
  col+=pearly*(fres*.115+light*(.071+.135*gleam)+.046*refractLine);
  col+=vec3(1.,.78,.51)*(bead*.34+.26*glint*gleam*gleam);
  col+=film*edge*(.064*lip+.075*light);
  // A broken silver highlight catches the lifted shoulder and the rolled lip.
  // Use the curved surface coordinates so it stretches with each contraction.
  float sideKey=band(a-2.73,.58);
  float topKey=band(a-1.87,.77);
  float shoulder=h-(.68-.17*sin(a)+.019*roll+.008*ripple);
  float spectrum=band(shoulder,.054)*.33+band(shoulder+.027,.012)*.61;
  float skim=band(n.z-.22+.037*ripple,.107)*(.62+.38*calm);
  float crestLight=band(n.z-.042+.025*ripple,.036);
  float soft=sideKey*(spectrum+skim)*(.24+.76*gleam)+topKey*skim*.76;
  float flash=pow(.5+.5*sin(5.*a+11.*h+1.5*ripple),2.);
  float gloss=(.09+.91*flash)*band(h-.867-.028*roll,.092)*(.4+.6*gleam);
  float cap=band(h-.32-.068*roll,.034)*topKey*pow(scatter,4.)*.4;
  vec3 sun=mix(vec3(.74,.83,1.),vec3(1.,.93,.82),.36+.3*roll);
  col+=sun*(soft*.66+.27*cap+.43*crestLight*(sideKey+topKey)*(.4+.6*calm));
  col+=mix(blue,sun,flash)*gloss*.49+film*.09*(gloss+soft);
  // Thin caustics break into points as the lower membrane turns away.
  float grooves=band(sin(72.*phi+2.*ripple+.66*sin(h*17.)),.135);
  float pearls=band(h-.90+.034*roll-.014*ripple,.007)*pow(.5+.5*sin(133.*phi+roll),3.);
  float branches=filament(stem*2.+.52*sin(10.*h+3.*a)+.03*ripple,.012);
  float tint=.5+.5*sin(6.*a+3.*roll+23.*h);
  col+=mix(lilac,blue,h)*(.19*branches+.14*band(fork-stem,.035)*fine);
  col+=vec3(.38,.69,1.)*grooves*(.34*edge+.033)*tint;
  col+=vec3(1.,.77,.56)*(pearls*.6+lip*.06*gleam);
  col+=vec3(.35,.54,.98)*pow(scatter,5.)*.24*rim;
  // Large soft window reflection plus one sharp thin highlight line, like wet glass.
  col+=vec3(.8,.88,1.)*band(dot(n,normalize(vec3(-.5,.65,.55)))-.95,.07)*.2;
  col+=vec3(.9,.96,1.)*band(dot(n,normalize(vec3(-.62,.55,.56)))-.985,.011)*.55;
  // Very faint thin-film colour at the silhouette (pearly glass).
  col+=mix(vec3(.4,.7,1.),vec3(.8,.5,1.),film.r)*pow(f,2.2)*.1;
  col*=1.-.43*edge*(.57+.43*sin(27.*a+roll*2.+h*26.));
  // Fine radial ribs from crown to rim, a violet core with branching veins, and a cool rim light.
  float ribs=filament(q.x*104.+.012*ripple,.022);
  col+=mix(blue,vec3(.78,.94,1.),.45)*ribs*.075*smoothstep(.05,.3,h)*(1.-.55*smoothstep(.78,1.,h));
  float core=exp(-h*h*34.);
  float vein=filament(phi*9.5+.6*sin(h*21.+roll)+.2*ripple,.05)*exp(-h*6.5);
  col+=vec3(.71,.55,1.)*(core*.2+vein*.5*smoothstep(0.,.04,h));
  col+=vec3(.78,.94,1.)*pow(f,2.5)*.14*(.4+.6*front);
  // 1) Key light from the upper left: lit side, shaded side, and a cool rim light on the lit edge.
  float lit=max(dot(n,normalize(vec3(-.55,.7,.45))),0.);
  col*=.66+.5*lit;
  col+=vec3(.78,.94,1.)*pow(f,3.)*.2*smoothstep(-.25,.7,dot(n.xy,vec2(-.6,.55)));
  // 2) Fake translucency: thin edges glow through, the thick middle stays deeper.
  float thin=smoothstep(.15,1.,f);
  col+=vec3(.42,.5,1.)*thin*.09;
  // Soft aurora: slow cyan-to-violet light drifting down the meridians, like the glow running along the arms.
  float aur=smoothstep(.2,1.,.5+.5*sin(9.*a+5.*h-.55*t+2.*roll))*smoothstep(.12,.55,h)*(1.-.5*smoothstep(.9,1.,h));
  col+=mix(vec3(.3,.78,1.),vec3(.62,.46,1.),.5+.5*sin(3.*a+7.*h-.4*t))*aur*.115*surface;
  col*=.88+.12*thin;
  // Stronger, smooth colour gradient: violet toward the crown, cooler blue toward the rim.
  col*=mix(vec3(1.07,.95,1.1),vec3(.93,1.02,1.09),smoothstep(.1,.95,h));
  col*=surface;
  if(inner>.5)col=(col*.5+blue*hem*.21+lilac*.059*lace)*(.3+.61*h);
  float pulse=band(h-uWave,.119)*uBeat;
  float tide=band(length(P.xz)/232.-uTideR,.18)*uTide;
  col+=(lilac*(.15*pulse+.04*charge*rim)+blue*(.33*tide+.025*uBeat))*surface;
  col*=vec3(.93,.96,1.)+uGrow*vec3(.05,.045,.07)+charge*vec3(.05,.07,.09);
  col=mix(col,col.bgr*vec3(.55,.64,1.12)+vec3(.035,.01,.13)*surface+vessel*lilac*.28,uNight*.67);
  col+=rim*surface*vec3(.05,.058,.098)*(uNight+.35*uGrow+.6*charge);
  // Feeding must not blow out to white: compress highlights harder as the animal grows or charges.
  col=col/(1.+(.33+.55*uGrow+.4*charge)*max(col-.4,vec3(0.)));
  col=mix(vec3(dot(col,vec3(.3,.59,.11))),col,.82);
  {vec3 a=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);col=mix(col,clamp(a,0.,1.),.4);}
  // Soft volume glow from within (instead of more bright lines).
  col+=mix(blue,lilac,.5)*.025*(1.-thin)*(.4+.6*h);
  col*=.84+.1*thin; // keep the clearer middle from reading as milky
  // Transparency follows thickness: looking straight through the middle is clearest, the oblique
  // silhouette is denser. The cap is lower so the background, arms and inner wall show through.
  float coverage=min(.56,max(max(col.r,col.g),col.b)*.5)*(.72+.28*thin)*(1.-.35*smoothstep(.95,1.,h));
  gl_FragColor=vec4(col,coverage);
}`

// Both optical layers use this deforming mesh. The same vertices give
// skirt attachments and projected hit testing without GPU readback.
export function mantle(body,uniforms){
  const geometry=new T.BufferGeometry(),count=stride*(rows+1)
  const p=new Float32Array(count*3),n=new Float32Array(count*3)
  const uv=new Float32Array(count*2),index=[]
  const profile=[],rays=[]
  for(let j=0;j<=rows;j++){
    const u=j/rows,arc=.0002+1.73*u+.19*smooth(u,.82,1),lip=smooth(u,.61,1)
    profile.push({u,lip,r:248*sin(arc),y:LIP_Y+(102*(cos(arc)+.244)-LIP_Y)*HEIGHT,w:smooth(u,.27,1)})
    for(let i=0;i<=slices;i++){
      const k=j*stride+i
      uv[2*k]=i/slices;uv[2*k+1]=u
      if(j&&i)index.push(k-stride-1,k-stride,k,k-stride-1,k,k-1)
    }
  }
  for(let i=0;i<=slices;i++){
    const a=i*2*PI/slices
    rays.push({a,c:cos(a),s:sin(a),lobe:.015*sin(3*a+.8)+.016*cos(5*a-.5),
      phase:15*a+1.35*sin(5*a)+.41*sin(7*a),small:33*a+.7*sin(12*a)})
  }
  geometry.setAttribute('position',new T.BufferAttribute(p,3).setUsage(T.DynamicDrawUsage))
  geometry.setAttribute('normal',new T.BufferAttribute(n,3).setUsage(T.DynamicDrawUsage))
  geometry.setAttribute('uv',new T.BufferAttribute(uv,2))
  geometry.setIndex(index)
  const materials=[1,0].map(inner=>{
    const material=new T.ShaderMaterial({uniforms:{...uniforms,inner:{value:inner}},
      vertexShader:surfaceVertex,fragmentShader:surfaceFragment,transparent:true,depthWrite:false,
      premultipliedAlpha:true,blending:T.NormalBlending,side:T.DoubleSide})
    material.forceSinglePass=true
    const shell=new T.Mesh(geometry,material)
    shell.renderOrder=inner?3:4
    shell.frustumCulled=false
    body.add(shell)
    return material
  })
  // drive: 0 at rest .. 1 swimming hard; (lx,ly): swim direction (-1..1) so the rim trails behind the motion.
  function shape(time,drive=0,lx=0,ly=0){
    for(let i=0;i<=slices;i++){
      const {a,c,s,lobe,phase,small}=rays[i]
      const roll=phase+.86*sin(time*.87+3*a)
      const crest=sin(roll),ruffle=cos(small+time*.71)
      const beat=sin(3*a+.8*time)+.55*sin(7*a-.73*time)
      const radial=1.8*sin(47*a+.66*time)
      const lift=crest*(6.7+2.7*sin(4*a+time*.81))+2.3*ruffle+2.6*beat
      for(let j=0;j<=rows;j++){
        const k=(j*stride+i)*3,{u,r,y,lip,w}=profile[j]
        const warp=sin(roll+2.6*u)+.48*sin(small-3*u+.56*time)
        const turn=lip*lip*lip
        const radius=r*(1+w*lobe)+w*(warp*3.1+beat*3.6)+lip*(3.2*crest+3.4*ruffle)+turn*(5*warp-1.4)
        // Slightly wider on the left and a smaller rightward shift: both sides read alike, but not mirror-identical.
        p[k]=c*radius*WIDTH*(1+.048*Math.max(-c,0)-.03*Math.max(c,0))+32*(1-r/248)+7*u*lip*beat
        p[k+1]=y+lift*lip+2.75*w*warp+u*beat*1.8+u*(1.7*sin(7*a+5*u+.37*time)+1.16*sin(13*a+9*u-.46*time))+lip*lip*3.8*cos(roll+u*12)+lip*(radial+.54*warp)+turn*(13+1.6*warp)+turn*(-13*Math.max(s,0)-2.5*Math.max(s,0)*sin(3*a+.4)) // let the face toward the viewer (s>0) hang a little longer; the far lip stays as originally
        // Living rim: a travelling ripple at rest, stronger and quicker when swimming, plus a soft drag opposite to the motion.
        const flutter=turn*(1.5+3.4*drive)*sin(6*a-time*(1.2+1.8*drive)+2*u)
        p[k]+=turn*(-lx*(2+5*drive))+flutter*.35
        p[k+1]+=flutter+turn*(-ly*(2+5*drive))
        p[k+2]=s*radius*.94*WIDTH
      }
    }
    for(let j=0;j<=rows;j++)for(let i=0;i<=slices;i++){
      const k=(j*stride+i)*3
      const l=i===0?k+3*(slices-1):k-3,r=i===slices?k-3*(slices-1):k+3
      const b=j?k-stride*3:k,d=j===rows?k:k+stride*3
      const x=p[r]-p[l],y=p[r+1]-p[l+1],z=p[r+2]-p[l+2]
      const X=p[d]-p[b],Y=p[d+1]-p[b+1],Z=p[d+2]-p[b+2]
      const nx=y*Z-z*Y,ny=z*X-x*Z,nz=x*Y-y*X
      const inv=1/Math.sqrt(nx*nx+ny*ny+nz*nz+1e-14)
      n[k]=nx*inv;n[k+1]=ny*inv;n[k+2]=nz*inv
    }
    geometry.attributes.position.needsUpdate=geometry.attributes.normal.needsUpdate=true
    body.updateMatrix()
  }
  function attach(i,out){
    return out.fromArray(p,3*(rows*stride+i)).applyMatrix4(body.matrix)
  }
  const ray=new T.Raycaster(),inverse=new T.Matrix4(),hits=[]
  const picker=new T.Mesh(geometry,materials[1])
  // Static conservative bounds include the entire animated skirt.
  geometry.boundingSphere=new T.Sphere(new T.Vector3(),320)
  function contains(x,y){
    inverse.copy(body.matrix).invert()
    ray.ray.origin.set(x,y,500).applyMatrix4(inverse)
    ray.ray.direction.set(0,0,-1).transformDirection(inverse)
    hits.length=0
    picker.raycast(ray,hits)
    return hits.length>0
  }
  return {shape,attach,contains,slices}
}
