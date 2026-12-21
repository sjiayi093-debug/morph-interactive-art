import * as T from 'three'

const {sin,cos,exp,PI}=Math

// Filament motion, shape and colour.
export const STRANDS={
  // 1. One shared current for every strand; only strength differs.
  flowDir:[1,-.22],     // direction the current pushes the strands (x right, y up)
  omega:1.6,            // sway speed, radians per second
  amp:22,               // sway at the root side, px; the tip gets amp*tipGain
  fineStrength:.8,      // fine filaments
  // 2. Chain delay from the bell rim to the tip.
  delay:.9,             // seconds the tip lags behind the root
  tipGain:2.5,          // tip sway relative to the root
  // 3. Low-frequency waviness along each filament and tapering.
  undulate:10,          // px
  undulateCycles:1.5,   // waves along the full length
  taper:.25,            // tip width relative to the root
  // 4. Length limit and tail fade.
  maxX:.92,             // filament tips stay left of this fraction of the screen width
  softZone:90,          // px over which the limit eases in (no hard bend)
  reach:.75,            // horizontal reach of the filaments (1 = previous)
  fadeTail:.3,          // last fraction of the length that fades out
  // Resting current (previously 62,-8): halved so the strands hang lower.
  baseX:30,baseY:-8,
  // 5. Filament colour ramp: root violet -> tip blue.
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

export function drapery(group,body,bell,uniforms,random){
  // Retain the common attachment used by the five playable strings and glow.
  const root=new T.Vector3(),anchor=new T.Vector3()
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
    let k=0
    const decay=exp(-dt*1.4)
    for(const [n,f] of tentacles.entries()){
      f.kx*=decay;f.ky*=decay
      follow(f,dt,vx,vy,6+((n*.37)%1)*8)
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
        // Offset the current slightly per strand so they never move as one block.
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
    geo.attributes.position.needsUpdate=true
  }
  return {tentacles,update,root,setLimit(x){limitX=x},reset(){for(const f of tentacles)f.sx=f.sy=f.svx=f.svy=0}}
}
