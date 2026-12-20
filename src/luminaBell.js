import * as T from 'three'

const {sin,cos,PI}=Math
const slices=320, rows=72, stride=slices+1
// The same physical grid drives the silhouette, skirt attachments and picker.
// The lining thins into the rolled edge. The cavity is deepest at the crown.
// Broaden the equator independently of the crown and the optical depth.
// Let the extra height unfold below the apex, leaving air above the crown.
const WIDTH=.996, DEPTH=.888, RISE=173
const smooth=T.MathUtils.smoothstep
const surfaceVertex=`
uniform float inner;
varying vec3 P,N;
varying vec2 q,screenUnit;
varying float wall;
void main(){
  q=uv;
  float angle=q.x*6.2831853;
  float tissue=1.-smoothstep(.64,1.,q.y);
  wall=1.35+tissue*(12.4+2.2*sin(angle*5.+q.y*6.)*q.y);
  vec3 p=position-normal*(inner*wall);
  p.y-=inner*tissue*5.;
  P=p;
  N=normalMatrix*normal;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  screenUnit=.5*vec2(projectionMatrix[0][0],projectionMatrix[1][1])
      *length(modelMatrix[0].xyz)/gl_Position.w;
}`

const surfaceFragment=`
uniform float uTime,uBeat,uWave,uNight,uGrow,uTide,uTideR,charge,inner,breath;
#ifdef WINDOW
uniform sampler2D transmitted;
uniform vec2 inverseSize;
#endif
varying vec3 P,N;
varying vec2 q,screenUnit;
varying float wall;
float band(float d,float w){return exp2(-d*d/(w*w));}
float saturate1(float x){return clamp(x,0.,1.);}
float capillary(float x,float radius){
  float span=max(.0001,fwidth(x));
  return (1.-smoothstep(max(0.,radius-span*.52),radius+span*.52,abs(x)))
    *min(1.,radius*2./span);
}
// Branches emerge at different heights on each canal. Their tips taper and
// terminate in the veil, rather than repeating full-length radial stripes.
float canals(float a,float h,float ripple,float t){
  float along=7.3*h+.66*sin(3.*a+4.*h)+.36*sin(9.*a+2.7*h);
  float path=48.*a/6.2831853+.36*sin(4.*a+2.65*h)+.116*sin(along+7.*a)
    +.067*sin(13.*a+along*1.2)+.012*ripple
    +.045*sin(17.*a-16.*h+1.4*sin(along))*smoothstep(.12,.65,h);
  float id=floor(path+.5);
  float d=path-id;
  float seed=fract(sin(mod(id,48.)*49.825)*251.97);
  float fork=.23+.41*seed;
  float branch=smoothstep(fork,fork+.295,h);
  float hand=seed>.48?1.:-1.;
  float b=d-hand*branch*(.32+.065*sin(along*2.+id)+.042*sin(26.*h+id));
  float tip=1.-smoothstep(fork+.24,fork+.46,h);
  float mainVein=capillary(d,.012+.009*seed)*(.86+.14*sin(along*2.8+id));
  float small=capillary(b,.014-.007*branch)*branch*tip;
  float fine=capillary(b+hand*.13*smoothstep(.32,.68,branch),.008)
    *smoothstep(.3,.7,branch)*tip;
  float run=band(h-fract(t*.192+.152*seed+.046*breath)*1.35+.15,.104);
  float lit=.22+.22*seed+.235*run+.087*breath+.22*uBeat;
  return (mainVein+1.06*small+.68*fine)*lit*smoothstep(.07,.36,h)
    *(1.-.73*smoothstep(.77,.97,h));
}
void main(){
  float h=q.y,a=q.x*6.2831853,t=uTime;
  vec3 n=normalize(N);
  if(n.z<0.)n=-n;
  float depth=smoothstep(-186.,171.,P.z);
  float roll=sin(11.*a+4.*h+.36*t)+.51*sin(17.*a-6.*h-.27*t);
  float ridge=sin(41.*a+4.*h+roll*2.2)+.46*sin(79.*a-11.*h+roll*3.1);
  float lip=smoothstep(.69,.986,h);
  float front=.51+.49*depth;
  vec3 blue=vec3(.365,.71,1.),violet=vec3(.60,.57,.95);
  vec3 shade=mix(violet,blue,smoothstep(.27,.95,h));
  vec3 micro=vec3(.021*ridge,.011*roll,.016*sin(27.*a+15.*h))*h;
  vec3 m=normalize(n+micro*(.65+1.45*lip));
  float grazing=1.-saturate1(m.z);
  float fresnel=.021+.979*pow(grazing,4.);
  vec3 reflected=reflect(vec3(0.,0.,-1.),m);
  float top=band(a-1.88,.72);
  float left=band(a-2.67,.58);
  float skim=band(m.z-.236-.023*ridge,.11);
  float facet=.5+.5*sin(a*7.+h*8.+.86*roll+t*.32);
  float windowDir=dot(m,normalize(vec3(-.57,.72,.405)));
  float key=band(windowDir-.932,.061)*.18+band(windowDir-.977,.012)*.65;
  float strip=band(dot(reflected,vec3(-.64,.74,-.19))-.86,.029);
  float flash=band(reflected.y-.45+.058*ridge,.056)*band(reflected.x+.55,.48);
  float curl=band(h-.919-.026*roll,.046);
  float seam=band(h-.979+.009*ridge,.014);
  float bead=pow(.5+.5*sin(117.*a+roll*3.+ridge+47.*h),7.);
  float rain=band(h-.9-.02*roll,.016)*bead;
  float facing=saturate1(.35+.65*dot(m,normalize(vec3(-.58,.71,.34))));
  vec3 film=.5+.5*cos(vec3(.2,2.5,4.75)+12.*m.x+19.*m.y+.75*ridge+wall*1.2);
  vec3 pearl=mix(vec3(.53,.75,1.),vec3(1.,.89,.81),.26+.46*facet)+.25*(film-.5);
  float tissue=canals(a,h,ridge,t);
  float aurora=smoothstep(.28,1.,.5+.5*sin(9.*a+5.*h-.55*t+2.*roll))
     *smoothstep(.13,.55,h)*(1.-.56*lip);
  float pulse=band(h-uWave,.115)*uBeat;
  float tide=band(length(P.xz/vec2(.996,.888))/246.-uTideR,.17)*uTide;
  float rimLight=(.105+.31*facet)*seam+curl*(.066+.149*facet)+.14*lip*flash;
  float glints=.56*rain+.24*lip*bead*band(m.z-.54,.16);
  float stitch=band(h-.954-.015*roll-.009*ridge,.005)*(.35+.65*facet);
  glints+=.47*stitch+.23*lip*bead*band(ridge,.21);
  vec3 scattered=shade*(.023+.036*lip+.024*facet+.053*grazing)
    +mix(blue,violet,.5+.41*sin(3.*a+7.*h-.4*t))*.115*aurora;
  vec3 light=scattered+shade*(tissue+.18*pulse+.046*charge+.25*tide);
  light+=pearl*(rimLight+.37*fresnel+.19*skim*(.28+left+top));
  light+=vec3(.91,.88,.81)*glints*.78;
  light+=(pearl*(key+.23*strip+.26*flash))*(.16+.49*facet)*(.45+.55*facing);
  light+=blue*lip*(.025+.147*band(sin(58.*a+2.*ridge+h*15.),.22)*facet);
  light*=front*mix(vec3(1.),vec3(.65,.71,1.13),uNight);
  light+=front*shade*(.042*uGrow+.074*uNight+.064*charge)*(.28+lip);
  // Shoulder roll-off retains colour in overlapping surfaces and during a tide.
  vec3 excess=max(light-.395,vec3(0.));
  light=min(light,.395)+excess/(1.+excess*2.55);
#ifdef WINDOW
  vec3 ray=refract(vec3(0.,0.,-1.),m,.886);
  vec2 screen=gl_FragCoord.xy*inverseSize;
  vec2 delta=ray.xy*screenUnit*(wall+5.*lip)*(1.28+1.56*grazing);
  vec3 behind=texture2D(transmitted,screen+delta).rgb;
  float dispersion=.032+.045*lip;
  behind.r=texture2D(transmitted,screen+delta*(1.+dispersion)).r;
  behind.b=texture2D(transmitted,screen+delta*(1.-dispersion)).b;
  float path=wall/(6.+13.*abs(ray.z));
  vec3 glass=exp(-vec3(.239,.145,.075)*path);
  float weight=.53+.32*grazing;
  vec3 passing=behind*glass*(1.-.61*fresnel-.38*lip);
  // Preserve local contrast where the luminous tissue and the lip overlap.
  float glare=max(behind.r,max(behind.g,behind.b));
  float cover=smoothstep(.35,1.,glare);
  weight=mix(weight,.91,cover);
  gl_FragColor=vec4(passing*weight*(1.-.15*cover)+light*(1.-.54*cover),weight);
#else
  float strength=mix(.73,.345,inner);
  float opacity=(.10+.23*lip+.25*grazing)*strength;
  gl_FragColor=vec4(light*strength,opacity);
#endif
}`

// Both optical layers use this deforming mesh. The same vertices give
// skirt attachments and projected hit testing without GPU readback.
export function mantle(body,uniforms){
  const geometry=new T.BufferGeometry(),count=stride*(rows+1)
  const p=new Float32Array(count*3),n=new Float32Array(count*3)
  const uv=new Float32Array(count*2),index=[]
  const profile=[],rays=[]
  for(let j=0;j<=rows;j++){
    const u=j/rows,lip=smooth(u,.57,1),arc=.0002+1.57*u+.185*smooth(u,.805,1)
    profile.push({u,lip,r:246*sin(arc),y:-28+RISE*cos(1.68*u)+3.8*sin(PI*u)**2,w:smooth(u,.21,.98)})
    for(let i=0;i<=slices;i++){
      const k=j*stride+i
      uv[2*k]=i/slices;uv[2*k+1]=u
      if(j&&i)index.push(k-stride-1,k-stride,k,k-stride-1,k,k-1)
    }
  }
  for(let i=0;i<=slices;i++){
    const a=i*2*PI/slices
    rays.push({a,c:cos(a),s:sin(a),lobe:.015*sin(3*a+.8)+.016*cos(5*a-.5),
      phase:12*a+.65*sin(5*a)+.28*sin(7*a),small:27*a+.52*sin(12*a)})
  }
  geometry.setAttribute('position',new T.BufferAttribute(p,3).setUsage(T.DynamicDrawUsage))
  geometry.setAttribute('normal',new T.BufferAttribute(n,3).setUsage(T.DynamicDrawUsage))
  geometry.setAttribute('uv',new T.BufferAttribute(uv,2))
  geometry.setIndex(index)
  // Render the far wall, living tissue, lining and front in optical order.
  // Only the front samples the current scene underneath. The texture stays
  // on the GPU and is reused until the actual framebuffer dimensions change.
  const size=new T.Vector2(),inverseSize={value:new T.Vector2()}
  const transmitted={value:null},breath={value:0}
  function capture(renderer){
    const target=renderer.getRenderTarget()
    if(target)size.set(target.width,target.height)
    else renderer.getDrawingBufferSize(size)
    const current=transmitted.value
    if(!current||current.image.width!==size.x||current.image.height!==size.y){
      current?.dispose()
      const image=new T.FramebufferTexture(size.x,size.y)
      image.minFilter=image.magFilter=T.LinearFilter
      transmitted.value=image
      inverseSize.value.set(1/size.x,1/size.y)
    }
    renderer.copyFramebufferToTexture(transmitted.value)
  }
  const materials=[T.BackSide,T.DoubleSide,T.FrontSide].map((side,i)=>{
    const front=i===2
    const material=new T.ShaderMaterial({
      defines:front?{WINDOW:1}:{},
      uniforms:{...uniforms,inner:{value:i===1?1:0},breath,...(front?{transmitted,inverseSize}:{})},
      vertexShader:surfaceVertex,fragmentShader:surfaceFragment,transparent:true,depthWrite:false,
      premultipliedAlpha:true,blending:T.NormalBlending,side})
    material.forceSinglePass=true
    const shell=new T.Mesh(geometry,material)
    shell.renderOrder=[-.5,3,4][i]
    shell.frustumCulled=false
    if(front){
      shell.onBeforeRender=capture
      material.addEventListener('dispose',()=>{transmitted.value?.dispose();transmitted.value=null})
    }
    body.add(shell)
    return material
  })
  function shape(time,close=0){
    breath.value=smooth(body.scale.y,1.098,1.222)
    const settle=7*breath.value+8*smooth(body.scale.y,1.225,1.34)
    // A close or mature bell turns its lobes under the shoulders.
    // Only the outer rim bends, leaving the crown and interaction scale intact.
    const curl=Math.max(close,smooth(uniforms.uGrow.value,.29,1))
    for(let i=0;i<=slices;i++){
      const {a,c,s,lobe,phase,small}=rays[i]
      const roll=phase+.86*sin(time*.87+3*a)
      const crest=sin(roll),ruffle=cos(small+time*.71)
      const beat=sin(3*a+.8*time)+.55*sin(7*a-.73*time)
      const radial=.85*sin(39*a+.66*time)
      const lift=crest*(6.35+1.7*sin(4*a+time*.81))+1.19*ruffle+2.58*beat
      const face=Math.max(s,0),fold=sin(roll+1.34+.27*ruffle)
      const flick=sin(6*a-time*1.2+1.9)
      const vault=sin(2*a+time*.52)+.73*cos(3*a-1.2)
      const tuck=close*(12-12*c)+16*curl*(1-close)*Math.max(0,-c)
      for(let j=0;j<=rows;j++){
        const k=(j*stride+i)*3,{u,r,y,lip,w}=profile[j]
        const warp=sin(roll+2.6*u)+.29*sin(small-3*u+.56*time)
        const turn=lip*lip*lip,hem=smooth(u,.896,1)
        const radius=r*(1+w*lobe)+w*(warp*1.75+beat*2.2)+lip*(2.4*crest+1.46*ruffle)
          +turn*(1.94*warp+3.2*fold)+hem*(1.8*crest-4.2)
        const raise=(11-6*face+2.6*sin(3*a+.4))*lip+hem*(5.6+2.45*fold)
        // A folded lip curls under the bell. It is part of the picked mesh,
        // so the fringe follows every crest, including while steering.
        p[k]=c*radius*WIDTH*(1+.019*c-.068*curl*w)
          +29-18*r/246+3*u*lip*beat+1.2*turn*flick
        p[k+1]=y-settle+tuck*w+raise+lift*lip+1.4*w*warp+u*beat*1.8+u*(1-u)*11*vault
          +u*(1.36*sin(7*a+5*u+.37*time)+.79*sin(13*a+9*u-.46*time))
          +lip*lip*1.65*cos(roll+u*12)+lip*(radial+.42*warp)+turn*1.94*flick
        p[k+2]=s*radius*DEPTH+turn*(5.2*fold+2.2*ruffle)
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
