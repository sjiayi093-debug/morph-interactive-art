import * as T from 'three'

const {sin,cos,PI}=Math
const slices=320, rows=72, stride=slices+1
// The same physical grid drives the silhouette, skirt attachments and picker.
// The lining thins into the rolled edge. The cavity is deepest at the crown.
// Elliptical shoulder and scroll-shaped margin. The bell is oblique in its
// own coordinates as well as in the swimming frame.
const WIDTH=.824*1.08, DEPTH=.788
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
  wall=.86+tissue*(7.46+2.4*sin(angle*5.+q.y*6.)*q.y);
  vec3 p=position-normal*(inner*wall);
  p.y-=inner*tissue*2.2;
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
  float sway=sin(3.*a+4.2*h)+.56*sin(7.*a-3.5*h);
  float path=56.*a/6.2831853+.49*sway+.12*sin(14.*a+5.4*h+sway)
    +.032*ripple+.039*sin(21.*a-18.*h+1.4*sway);
  float id=floor(path+.5),d=path-id;
  float k=mod(id,56.);
  float seed=fract(sin(k*49.825)*251.97);
  float fork=.17+.49*seed;
  float branch=smoothstep(fork,fork+.28,h);
  float hand=seed>.48?1.:-1.;
  float b=d-hand*branch*(.31+.064*sin(h*25.+k)+.019*sin(66.*h+k));
  float tip=1.-smoothstep(fork+.19,fork+.5,h);
  float mainVein=capillary(d,.011+.013*seed)*(.76+.24*sin(h*9.+k));
  float small=capillary(b,.014-.007*branch)*sqrt(branch)*tip;
  float fork2=smoothstep(.36,.87,branch);
  float fine=capillary(b+hand*.17*fork2,.008)*fork2*tip;
  float run=band(h-fract(t*.152+.152*seed+.047*breath)*1.35+.15,.078);
  float lit=.34+.35*seed+.33*run+.11*breath+.22*uBeat;
  float root=capillary(d+.023*ripple,.012+.07*smoothstep(.65,.86,h));
  return (mainVein+small+.66*fine+.51*root*band(h-.84-.044*seed,.081))
    *lit*smoothstep(.028,.29,h)*(1.-.69*smoothstep(.87,.97,h));
}
void main(){
  float h=q.y,a=q.x*6.2831853,t=uTime;
  vec3 n=normalize(N);
  if(n.z<0.)n=-n;
  float depth=smoothstep(-186.,171.,P.z);
  float roll=sin(11.*a+4.*h+.36*t)+.51*sin(17.*a-6.*h-.27*t);
  float ridge=sin(43.*a+4.*h+roll*1.73)+.44*sin(84.*a-11.*h+roll*2.74);
  float lip=smoothstep(.68,.972,h);
  float front=.52+.48*depth;
  vec3 blue=vec3(.28,.63,1.),violet=vec3(.65,.44,1.);
  vec3 shade=mix(violet,blue,smoothstep(.34,.96,h));
  vec3 micro=vec3(.021*ridge,.017*roll,.017*sin(27.*a+15.*h))*h;
  vec3 m=normalize(n+micro*(.69+1.52*lip));
  float grazing=1.-saturate1(m.z);
  float fresnel=.016+.984*pow(grazing,3.85);
  vec3 r=reflect(vec3(0.,0.,-1.),m);
  float facet=.5+.5*sin(a*7.+h*8.+.86*roll+t*.32);
  float flake=(.5+.5*sin(128.*a+8.*ridge+31.*h+2.*sin(h*94.+a*17.)))*smoothstep(.08,.25,h);
  float key=dot(m,normalize(vec3(-.58,.77,.28)));
  float skylight=band(key-.996,.0024)+.34*band(key-.977,.005);
  float left=band(a-2.86,.54);
  float skim=band(m.z-.19-.032*ridge,.062);
  float glint=band(r.y-.45+.076*ridge,.044)*band(r.x+.55,.51);
  float pool=band(P.x+48.,43.)*band(P.y-119.,34.);
  vec3 film=.5+.5*cos(vec3(.7,2.45,4.6)+13.*m.x+17.*m.y+.91*ridge+wall*1.2);
  vec3 pearl=mix(vec3(.59,.76,1.),vec3(1.,.88,.78),.21+.41*facet)+.255*(film-.5);
  // Caustics gather just inside the rolled rim. The warm pinpoints occupy
  // a much smaller area than the diffuse ice-blue band.
  float seam=band(h-.963+.006*ridge+.009*roll,.012);
  float curl=band(h-.913-.018*roll,.042);
  float rim=band(h-.869+.025*roll,.089);
  float lens=band(sin(56.*a+1.5*ridge+h*14.),.17);
  float droplets=pow(flake,6.)*band(h-.913+.017*ridge,.032);
  float seedLight=sin(a*115.+ridge*2.6+roll);
  float drop=band(h-.869-.037*roll,.013)*band(seedLight-.92,.099);
  float fire=pow(.5+.5*sin(a*97.+roll*4.1+h*21.+1.4*ridge),9.);
  float sparks=fire*band(h-.962-.009*ridge,.024)+.69*droplets;
  float caustic=band(m.z-.39+.05*ridge,.069)*(1.+.64*facet);
  float tissue=canals(a,h,ridge,t);
  float pulse=band(h-uWave,.115)*uBeat;
  float tide=band(length(P.xz/vec2(.824,.788))/246.-uTideR,.17)*uTide;
  float striae=pow(.5+.5*cos(63.*a+ridge+2.*h),3.);
  vec3 light=shade*(.021+.033*grazing+.021*facet+.015*striae);
  light+=shade*(tissue+.18*pulse+.046*charge+.25*tide);
  light+=mix(violet,blue,.63+.31*roll)*(.039+.14*striae+.15*facet)*rim;
  light+=blue*(.13*curl+.26*rim*lens+.19*lip*glint+.18*drop);
  light+=pearl*(seam*(.21+.39*facet)+curl*(.078+.29*caustic)+.29*lip*skim);
  light+=vec3(1.,.714,.47)*(1.1*sparks+.31*seam*caustic+.15*seam+.48*drop);
  // Tiny refractive inclusions sit in the folded tissue. They do not
  // move independently of the rim or require a second particle pass.
  float motePhase=81.*a+2.1*sin(16.*a);
  float firefly=band(sin(motePhase),.205)*band(h-.92-.037*sin(a*31.)-.015*ridge,.011);
  float gold=.45+.55*facet;
  light+=vec3(1.,.648,.36)*gold*(1.26*firefly+.16*seam+.091*curl);
  // Broad skylight and broken highlights on the convex shoulder.
  light+=pearl*(.17+.46*left+.26*pool)*fresnel;
  float broken=.22+.73*pow(.5+.5*sin(P.z*.41+P.x*.14+.83*ridge),3.);
  light+=vec3(.4,.61,1.)*pool*(.23+.74*skim+.61*fresnel+.8*glint)*broken;
  light+=vec3(.84,.85,1.)*pool*band(m.z-.28-.036*ridge,.027)*broken;
  light+=vec3(.29,.45,1.)*lip*rim*(.115+.27*lens)*depth;
  light+=pearl*(skylight+.38*glint+.29*skim*left)*(.33+.65*facet);
  float internalGlow=band(P.x-9.,36.)*band(P.y-62.,37.);
  light+=vec3(.6,.33,1.)*internalGlow*.143;
  light+=vec3(.93,.91,1.)*(.13*fire+.34*flake*flake)*skim;
  light*=front*mix(vec3(1.),vec3(.65,.71,1.13),uNight);
  light+=front*shade*(.042*uGrow+.074*uNight+.064*charge)*(.28+lip);
  vec3 excess=max(light-.52,vec3(0.));
  light=min(light,.52)+excess/(1.+excess*2.17);
#ifdef WINDOW
  vec3 ray=refract(vec3(0.,0.,-1.),m,.88);
  vec2 screen=gl_FragCoord.xy*inverseSize;
  vec2 delta=ray.xy*screenUnit*(wall+4.*lip)*(1.28+1.56*grazing);
  vec3 behind=texture2D(transmitted,screen+delta).rgb;
  float dispersion=.044+.052*lip;
  behind.r=texture2D(transmitted,screen+delta*(1.+dispersion)).r;
  behind.b=texture2D(transmitted,screen+delta*(1.-dispersion)).b;
  float path=wall/(6.+13.*abs(ray.z));
  vec3 passing=behind*exp(-vec3(.21,.155,.072)*path)*(1.-.5*fresnel-.18*lip);
  float cover=smoothstep(.29,.98,max(behind.r,max(behind.g,behind.b)));
  float weight=mix(.51+.36*grazing,.92,cover);
  gl_FragColor=vec4(passing*weight*(1.-.10*cover)+light*(1.-.49*cover),weight);
#else
  // Inside the bell, let the eye see through to the same fold on the far
  // side. Scattering is strongest close to the tissue, away from the edge.
  float strength=mix(.72,.315,inner);
  vec3 internal=blue*(.048+.083*striae+.046*facet)*smoothstep(.49,.84,h);
  float opacity=(.12+.21*lip+.23*grazing)*strength;
  gl_FragColor=vec4((light+internal)*strength,opacity);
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
    const u=j/rows,lip=smooth(u,.53,.99),arc=.0002+1.61*u
    // Reserve the last rows for the return of the lip under the exumbrella.
    const hem=smooth(u,.84,1),roll=hem*2.38
    const r=246*sin(arc)+2.45*sin(roll)-6.25*hem*hem
    // Leave headroom at the crown. Of the added meridian height, about
    // two thirds belong to the skirt, eased in below the shoulder.
    const skirt=smooth(u,.48,1)
    const y=142-113.5*(1-cos(1.674*u))-11*skirt+8.5*hem*hem
    // A broad shoulder turns into a rounded, inward-facing side wall.
    // The final tangent aims under the bell instead of flaring outward.
    const turn=Math.max(0,(u-.815)/.185)
    const inset=14*turn*turn-3.4*smooth(u,.59,.856)
    profile.push({u,lip,r,y,hem,inset,w:smooth(u,.17,.93)})
    for(let i=0;i<=slices;i++){
      const k=j*stride+i
      uv[2*k]=i/slices;uv[2*k+1]=u
      if(j&&i)index.push(k-stride-1,k-stride,k,k-stride-1,k,k-1)
    }
  }
  for(let i=0;i<=slices;i++){
    const a=i*2*PI/slices
    rays.push({a,c:cos(a),s:sin(a),lobe:.015*sin(3*a+.8)+.016*cos(5*a-.5),
      phase:13*a+.48*sin(4*a+.9)+.39*sin(7*a),small:29*a+.68*sin(9*a-.46)})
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
    const settle=7.5*breath.value+11*smooth(body.scale.y,1.225,1.34)
    for(let i=0;i<=slices;i++){
      const {a,c,s,lobe,phase,small}=rays[i]
      const roll=phase+.89*sin(time*.81+3*a)
      const crest=sin(roll),ruffle=cos(small+time*.71)
      const beat=sin(3*a+.8*time)+.55*sin(7*a-.73*time)
      const fold=cos(roll+.27*ruffle),flute=cos(43*a+.6*time+.8*crest)
      // Attenuate only the short creases at the flanks, keeping the
      // phase, speed and amplitude of the long travelling wave.
      const flank=c*c,soft=.93-.43*flank
      const lift=crest*(6.35+2.53*sin(5*a+time*.73))+.94*ruffle*soft+2.55*beat
      const vault=sin(2*a+time*.52)+.73*cos(3*a-1.2)
      const depth=-2.9*s-9.2*Math.max(0,s)-1.97*cos(2*a)+1.27*sin(6*a-time*.7)-3.4
      for(let j=0;j<=rows;j++){
        const k=(j*stride+i)*3,{u,r,y,lip,w,hem,inset}=profile[j]
        const warp=sin(roll+2.65*u)+.37*sin(small-3*u+.56*time)
        const rim=lip*lip, flounce=fold*hem
        const radius=r*(1+w*lobe)+w*(warp*1.62+beat*2.4)
          +rim*(2.9*crest+soft*(1.88*ruffle+1.07*flute))+flounce*4.
        // The everted edge rolls both sideways and up. Keep each fold
        // continuous through the translucent side at the silhouette.
        const sweep=2.95*rim*fold+hem*(1.5*ruffle*soft+2.17*beat)
        p[k]=c*(radius*WIDTH-flank*inset)-s*sweep+6+19*(1-r/246)+2.6*u*lip*beat
        p[k+1]=y-settle*(1.-.62*lip)+.8*close*w+lip*(lift+depth-8*flank)+flounce*1.91
          +w*(1.47*warp+1.3*beat)+u*(1-u)*15*vault
          +u*(1.38*sin(7*a+5*u+.37*time)+.86*sin(13*a+9*u-.46*time))
          +rim*(2.33*cos(roll+u*12)+.88*flute*soft+.45*warp)+hem*1.25*ruffle*soft
        p[k+2]=s*radius*DEPTH+c*sweep+rim*(3.7*fold+1.68*ruffle)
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
