import * as T from 'three'

const {sin,cos,exp,PI}=Math

// Main strands (thick oral arms + fine filaments). All tunables live here.
export const STRANDS={
  // 1. One shared current for every strand; only strength differs.
  flowDir:[1,-.22],     // direction the current pushes the strands (x right, y up)
  omega:1.6,            // sway speed, radians per second
  amp:22,               // sway at the root side, px; the tip gets amp*tipGain
  armStrength:1,        // thick oral arms
  fineStrength:.8,      // fine filaments
  ownMotion:.35,        // how much of each arm's old private sway is kept (0..1)
  // 2. Chain delay from the bell rim to the tip.
  delay:.9,             // seconds the tip lags behind the root
  tipGain:2.5,          // tip sway relative to the root
  // 3. Low-frequency waviness along each filament and tapering.
  undulate:10,          // px
  undulateCycles:1.5,   // waves along the full length
  taper:.25,            // tip width relative to the root
  // 5. Length limit and tail fade.
  maxX:.92,             // filament tips stay left of this fraction of the screen width
  softZone:90,          // px over which the limit eases in (no hard bend)
  reach:.75,            // horizontal reach of the filaments (1 = previous)
  fadeTail:.3,          // last fraction of the length that fades out
  // Resting current (previously 62,-8): halved so the strands hang lower.
  baseX:30,baseY:-8,
  // 6. One colour ramp for arms and filaments: root violet -> tip blue.
  rootColor:[.72,.55,1.],
  tipColor:[.40,.70,1.]
}
const glsl=v=>Number(v).toFixed(4)
const vec3s=a=>`vec3(${a.map(glsl).join(',')})`
const flowNorm=Math.hypot(...STRANDS.flowDir)
const FLOW_X=STRANDS.flowDir[0]/flowNorm,FLOW_Y=STRANDS.flowDir[1]/flowNorm
// Shared current: travelling wave from root (u=0) to tip (u=1), delayed along the chain.
export function sway(u,time){
  const ph=STRANDS.omega*(time-STRANDS.delay*u)
  return (sin(ph)+.35*sin(1.7*ph+1.3))*STRANDS.amp*u*(1+(STRANDS.tipGain-1)*u)
}
const swayGLSL=`
float sharedSway(float u,float time){
  float ph=${glsl(STRANDS.omega)}*(time-${glsl(STRANDS.delay)}*u);
  return (sin(ph)+.35*sin(1.7*ph+1.3))*${glsl(STRANDS.amp)}*u*(1.+${glsl(STRANDS.tipGain-1)}*u);
}
const vec2 flowDir=vec2(${glsl(FLOW_X)},${glsl(FLOW_Y)});
`
// Swim follow-through: each filament is an under-damped spring chasing the opposite of the
// animal's velocity, so it trails, overshoots a little and settles back after stopping.
// K (stiffness) differs per filament, so neighbours lag by different amounts and the fringe bends.
const BASE_X=STRANDS.baseX,BASE_Y=STRANDS.baseY
export function follow(f,dt,vx,vy,K){
  const C=2*Math.sqrt(K)*.6,lim=150
  // Resting current: filaments are carried to the lower right; swimming drag adds on top.
  const tx=Math.max(-lim,Math.min(lim,BASE_X-vx*.55)),ty=Math.max(-lim,Math.min(lim,BASE_Y-vy*.55))
  const h=Math.min(dt,.033)
  f.svx+=((tx-f.sx)*K-f.svx*C)*h;f.svy+=((ty-f.sy)*K-f.svy*C)*h
  f.sx+=f.svx*h;f.sy+=f.svy*h
}
const silkVertex=`
uniform float uTime,phase,width;
uniform vec3 root,c1,c2,tip;
uniform vec2 drag;
varying vec2 q;
varying vec3 normalEye;
varying float depth,strain;
${swayGLSL}
vec3 sheet(float u,float v){
  float t=uTime*.72,p=phase,s=1.-u;
  float travel=t-u*6.2;
  float flutter=sin(travel+p)+.4*sin(2.12*travel+p*.71);
  vec3 spine=3.*u*s*s*c1+3.*s*u*u*c2+u*u*u*tip;
  vec3 tangent=c1*s*s+2.*(c2-c1)*s*u+(tip-c2)*u*u;
  // Ease into the current together, then recover the original long arms.
  // The displacement and its derivative both vanish at the tail join.
  float h=min(u/.54,1.);
  float ease=1.-h*h*(3.-2.*h);
  float bend=72.+.66*c1.x;
  spine.x-=bend*u*ease;
  tangent.x-=bend*(ease-6.*h*h*(1.-h))/3.;
  vec3 axis=normalize(tangent);
  // Measure along the unperturbed arm so the opening follows the current.
  float reach=length(spine.xy);
  float unfold=smoothstep(34.,192.+16.*sin(p),reach);
  float swell=smoothstep(.04,.77,u);
  float bow=smoothstep(.025,.42,u);
  vec3 side=normalize(vec3(-axis.y,axis.x,0.));
  vec3 across=cross(axis,side);

  // Keep the original delayed wake along the long lamellae.
  float swellPhase=14.2*u-travel+.51*p;
  float wake=sin(swellPhase)+.39*cos(1.69*swellPhase+p);
  float current=14.3*wake+flutter*10.4;
  float flow=sin(t-.023*reach+.23*sin(p));
  spine+=side*bow*mix(6.5*flow+.14*current,current,unfold)*${glsl(STRANDS.ownMotion)};
  spine.z+=u*39.*sin(p+travel)*${glsl(STRANDS.ownMotion)};
  // Shared current with the filaments: same wave, delay and direction; only strength differs.
  spine.xy+=flowDir*sharedSway(min(u,1.),uTime)*${glsl(STRANDS.armStrength)};
  spine.xy+=drag*u*u;
  vec3 tether=root+vec3(4.,40.,-1.);
  vec3 origin=mix(tether,vec3(-4.,69.,25.),smoothstep(.06,.75,u));
  origin.y+=u*4.*sin(1.49*uTime-.6-5.*u);

  // Retain the broad cross-section and slow roll, without travelling edge ripples.
  float edge=v*v;
  float pleating=mix(.34,1.,unfold);
  float turn=.48*sin(6.5*u-travel+p)+.44*cos(5.2*u-travel*.62+p*.6);
  turn*=1.07*(.65+.35*unfold);
  float roll=(.26+.45*swell)*v+.12*sin(p+travel);
  float flutes=v*(5.8+2.55*u)+p+.65*sin(7.*u-travel+.8*v);
  float fold=sin(flutes)+.37*sin(2.12*flutes+p+2.4*u);
  float flare=.155+.845*smoothstep(.01,.414+.034*sin(p),u);
  float w=width*flare*(1.-.68*smoothstep(.38,1.,u))*(1.+pleating*.1*flutter);
  float theta=turn+roll+.14*fold*pleating;
  float x=v-.064*v*edge*cos(flutes);
  float z=.196*fold;
  float b=sin(theta),c=cos(theta);
  vec3 P=side*(x*c-z*b)+across*(x*b+z*c);
  return origin+spine+P*w;
}
void main(){
  q=uv;
  float u=q.x,v=q.y*2.-1.;
  vec3 P=sheet(u,v);
  vec3 a=sheet(u+.00048,v)-P,b=sheet(u,v+.0018)-P;
  normalEye=normalMatrix*normalize(cross(a,b));
  depth=P.z;
  strain=clamp(length(b)/(.0018*width),0.,2.);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
}`
const silkFragment=`
uniform float phase,uTime,uTide,uBeat,uNight,charge,uGrow;
varying vec2 q;
varying vec3 normalEye;
varying float depth,strain;
float band(float x,float w){return exp2(-x*x/(w*w));}
void main(){
  float u=q.x,v=q.y,p=phase,t=uTime*.69;
  float edge=abs(v*2.-1.);
  vec3 n=normalize(normalEye);
  if(n.z<0.) n=-n;
  float nearSide=smoothstep(-72.,119.,depth);
  float path=1.-clamp(n.z,0.,1.);
  // The weave bends with the macroscopic folds. Anti-alias the fine veins
  // on receding folds so they do not sparkle as the animal swims.
  float grain=sin(9.*v+u*11.+p-t)+.34*sin(21.*v-13.*u+1.7*t);
  float thread=v+.022*grain+.007*sin(29.*u+grain+p-t);
  float pleat=sin(55.*thread+8.*u+p)+.51*sin(87.*thread-8.*u+grain);
  float hair=pow(.5+.5*cos(138.*thread+p),10.)*(1.-smoothstep(.009,.041,fwidth(thread)));
  vec3 m=normalize(n+vec3(.046*pleat,.037*sin(23.*u+4.*grain-t),0.));
  vec3 r=reflect(vec3(0.,0.,-1.),m);
  float key=pow(max(0.,dot(m,normalize(vec3(-.57,.67,.54)))),19.);
  float reflection=band(r.y+.41*r.x-.42,.092);
  float glints=.5+.5*sin(53.*u-13.*v+grain*5.-t);
  float panel=.5+.5*sin(4.*v+p+u*12.+grain);
  float lip=smoothstep(.84,.99,edge);
  float fold=path*path;
  // Only the lengthwise edges catch the light. No transverse rim at u=1.
  float hem=band(edge-.977,.023);
  float curl=band(edge-.925+.021*grain,.016);
  float speck=pow(.5+.5*sin(u*199.+71.*thread+4.3*pleat),7.)*pow(glints,4.);
  float shine=reflection*(.064+.095*fold)+.127*key+.16*fold*fold;
  float veil=.69+.31*band(strain-.75,.94);
  float light=(.46+.54*nearSide)*veil;
  float fading=1.-smoothstep(.58,1.,u);
  fading*=mix(.42,1.,smoothstep(.035,.31,u))*(1.-.48*pow(edge,10.));
  float thickness=(.239+.2*path+.114*panel+.067*lip)*light;
  vec3 icy=${vec3s(STRANDS.tipColor)};
  vec3 violet=${vec3s(STRANDS.rootColor)};
  // Same ramp as the filaments: violet at the root, blue at the tip.
  vec3 dye=mix(violet,icy,smoothstep(0.,1.,u))*(.88+.24*panel);
  vec3 pearl=mix(vec3(.53,.76,1.),vec3(1.,.835,.72),.18+.55*glints);
  float caustic=band(dot(r,vec3(-.33,.79,.514))-.8,.064)*(.55+.45*panel);
  vec3 c=dye*(.117+.072*panel+.13*fold+.068*hair);
  float undulation=pow(.5+.5*sin(36.*thread+7.*u+p+.6*grain),6.);
  c+=icy*(.064+.057*reflection)*undulation;
  float fibre=band(thread-.36-.11*sin(17.*u-t),.007);
  c+=mix(icy,violet,panel)*(.112*fibre+.165*band(u-.23,.162))*glints;
  c+=dye*(.25+.17*glints)*band(u-.097,.115);
  c+=pearl*(.212*curl+.077*caustic+.072*fold*fold)*(.56+.44*nearSide);
  c+=pearl*(shine*.82+lip*.125+hem*.36)*(.23+.77*glints);
  c+=vec3(.99,.754,.53)*(.083*hem*glints);
  c+=vec3(.92,.764,.91)*speck*(.12+.54*lip+.16*key);
  c*=mix(vec3(.97,.98,1.077),vec3(.86,.72,1.1),uNight);
  float energy=.98+.26*uTide+.12*uNight+.19*uBeat+.1*charge+.14*uGrow;
  gl_FragColor=vec4(c*energy*fading*light,thickness*fading);
}`

// Two control handles and tip, half-width and phase. Back to front.
const trains=[
  [-33,-165,-59, 146,-286,-94, 474,-313,-125, 56, 2.11],
  [ 38,-138,-48, 211,-301,-82, 588, -49, -60, 46, 4.29],
  [ -8,-163, 16, 166,-266, 27, 526,-196,   4, 46,  .38],
  [-16,-184, 23,  95,-265, 71, 483,-233,  54, 47, 5.71]
]

export function drapery(group,body,bell,uniforms,random){
  const root=new T.Vector3(),drag=new T.Vector2(),anchor=new T.Vector3()
  const silk=new T.PlaneGeometry(1,1,180,56)
  for(const [i,c] of trains.entries()){
    const mat=new T.ShaderMaterial({
      uniforms:{...uniforms,root:{value:root},drag:{value:drag},phase:{value:c[10]},
        c1:{value:new T.Vector3(...c.slice(0,3))},c2:{value:new T.Vector3(...c.slice(3,6))},
        tip:{value:new T.Vector3(...c.slice(6,9))},width:{value:c[9]}},
      vertexShader:silkVertex,fragmentShader:silkFragment,
      transparent:true,side:T.DoubleSide,blending:T.NormalBlending,depthWrite:false,premultipliedAlpha:true
    })
    mat.forceSinglePass=true
    const arm=new T.Mesh(silk,mat)
    arm.frustumCulled=false;arm.renderOrder=1.61+i*.05
    group.add(arm)
  }

  // Both layers of filaments share a single draw call and the same drag field.
  const tentacles=[],steps=64,total=128,count=total*(steps+1)*2
  const pos=new Float32Array(count*3),data=new Float32Array(count*3),index=[]
  for(let i=0;i<total;i++){
    const fine=i%4!==0,fringe=i<46
    const fraction=fringe?i/46:random()
    const theta=PI*(.91+1.18*fraction)
    const a=fringe?Math.floor(theta/(PI*2)*bell.slices)%bell.slices:-1
    const h=fringe?fraction:random()
    const offset=fringe?(h-.5)*2.1:(h-.5)*.73+(random()-.5)*.27
    const length=.71+random()*.63
    const strength=(fine?.33:.51)*(.32+1.31*random()**2)
    tentacles.push({a,offset,ph:random()*6.28,w:fine?.83:1.26,
      x1:fringe?-54+174*h:-149+251*h,y1:-123+45*h-random()*71,
      x2:fringe?-16+244*h:-118+364*h,y2:-319+(fringe?172:127)*h,
      x3:length*(fringe?173+372*h:120+556*h)*STRANDS.reach,
      y3:length*(-354+(fringe?573:469)*h)+69*(random()-.5),
      mx:0,my:0,kx:0,ky:0,sx:0,sy:0,svx:0,svy:0})
    for(let j=0;j<=steps;j++){
      const k=(i*(steps+1)+j)*2
      data.set([j/steps,-1,strength,j/steps,1,strength],k*3)
      if(j<steps)index.push(k,k+2,k+1,k+1,k+2,k+3)
    }
  }
  const geo=new T.BufferGeometry()
  geo.setIndex(index)
  geo.setAttribute('position',new T.BufferAttribute(pos,3).setUsage(T.DynamicDrawUsage))
  geo.setAttribute('strand',new T.BufferAttribute(data,3))
  const mat=new T.ShaderMaterial({
    uniforms,side:T.DoubleSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`attribute vec3 strand; varying vec3 v; varying vec2 depth;
      void main(){v=strand;depth=position.zy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 v;varying vec2 depth;uniform float uTime,uNight,uTide;
      void main(){
        float l=.69+.24*sin(v.x*15.-uTime*.74+v.z*107.);
        float a=smoothstep(0.,.035,v.x)*(1.-smoothstep(${glsl(1-STRANDS.fadeTail)},.997,v.x))*v.z;
        a*=.74+.26*smoothstep(.1,.42,v.x);
        vec3 c=mix(${vec3s(STRANDS.rootColor)},${vec3s(STRANDS.tipColor)},smoothstep(0.,1.,v.x))*(.85+.3*l);
        // Far strands (behind) are dimmer, near ones brighter; everything sinks into the deep toward the bottom.
        float near=.37+.84*smoothstep(-170.,85.,depth.x);
        float fog=.46+.54*smoothstep(-370.,-70.,depth.y);
        float current=.81+.26*sin(9.*v.x+depth.x*.026+uTime*.32);
        gl_FragColor=vec4(c,a*l*current*near*fog*exp2(-3.75*v.y*v.y)*(.75+.64*pow(.5+.5*sin(48.*v.x-uTime*1.21+v.z*83.),5.))*(1.+uNight*.6+2.2*uTide));
      }`
  })
  mat.forceSinglePass=true
  const mesh=new T.Mesh(geo,mat)
  mesh.frustumCulled=false;mesh.renderOrder=1
  group.add(mesh)

  let limitX=Infinity
  function update(time,dt,vx=0,vy=0){
    root.set(0,24,26).applyMatrix4(body.matrix)
    let dx=0,dy=0,k=0
    const decay=exp(-dt*1.4)
    for(const [n,f] of tentacles.entries()){
      f.kx*=decay;f.ky*=decay
      follow(f,dt,vx,vy,6+((n*.37)%1)*8)
      dx+=f.kx+f.sx;dy+=f.ky+f.sy
      const amp=Math.min(1,Math.hypot(f.sx,f.sy)/90)
      if(f.a>=0)bell.attach(f.a,anchor)
      else anchor.set(f.offset*112+7,38+13*sin(f.ph),46*cos(f.ph)).applyMatrix4(body.matrix)
      let lastX=anchor.x,lastY=anchor.y+1
      for(let j=0;j<=steps;j++){
        const u=j/steps,v=1-u,b=3*v*v*u,c=3*v*u*u,d=u*u*u
        // A small trailing bend from the existing spring velocity. It goes
        // through zero at the stir sample and never offsets the root.
        const lag=time*.79+f.ph-u*5.6
        const bow=.124*u*(u-38/steps)*Math.min(1,2.1*v)
        // Shared current (same as the oral arms), a slight per-strand offset so they never move as one block.
        const sw=sway(u,time+.12*sin(f.ph))*STRANDS.fineStrength*(1+.25*amp)
        // Low-frequency waviness along the length, growing towards the tip.
        const wav=STRANDS.undulate*u*sin(2*PI*STRANDS.undulateCycles*u+f.ph+.3*time)
        let x=anchor.x-f.svx*bow+f.x1*b+f.x2*c+f.x3*d+f.offset*16*b+u*u*(f.kx+f.sx)+FLOW_X*sw+wav
        const y=anchor.y-f.svy*bow+f.y1*b+f.y2*c+f.y3*d+u*u*(f.ky+f.sy)+FLOW_Y*sw+.35*wav
        // Soft limit: tips ease in before the right edge instead of being cut.
        const L=limitX,L0=L-STRANDS.softZone
        if(x>L0)x=L0+STRANDS.softZone*Math.tanh((x-L0)/STRANDS.softZone)
        const z=anchor.z+u*(41*sin(lag)+14*cos(lag*1.9)+97*cos(f.ph))
        const tx=x-lastX,ty=y-lastY,w=f.w*(1-u*(1-STRANDS.taper))*(1+.19*sin(lag+u*12)+.09*cos(u*31+f.ph))/Math.sqrt(tx*tx+ty*ty+.00001)
        if(j===38){f.mx=x;f.my=y}
        pos[k++]=x-ty*w;pos[k++]=y+tx*w;pos[k++]=z
        pos[k++]=x+ty*w;pos[k++]=y-tx*w;pos[k++]=z
        lastX=x;lastY=y
      }
    }
    const ease=1-exp(-dt*3.2)
    drag.x+=(dx/total-drag.x)*ease;drag.y+=(dy/total-drag.y)*ease
    geo.attributes.position.needsUpdate=true
  }
  return {tentacles,update,root,setLimit(x){limitX=x},reset(){drag.set(0,0);for(const f of tentacles)f.sx=f.sy=f.svx=f.svy=0}}
}
