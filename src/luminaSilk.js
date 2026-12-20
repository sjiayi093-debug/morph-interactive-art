import * as T from 'three'

const {sin,cos,exp,PI}=Math
// Swim follow-through: each filament is an under-damped spring chasing the opposite of the
// animal's velocity, so it trails, overshoots a little and settles back after stopping.
// K (stiffness) differs per filament, so neighbours lag by different amounts and the fringe bends.
const BASE_X=62,BASE_Y=-8
export function follow(f,dt,vx,vy,K){
  const C=2*Math.sqrt(K)*.6,lim=150
  // Resting current: filaments are carried to the lower right; swimming drag adds on top.
  const tx=Math.max(-lim,Math.min(lim,BASE_X-vx*.55)),ty=Math.max(-lim,Math.min(lim,BASE_Y-vy*.55))
  const h=Math.min(dt,.033)
  f.svx+=((tx-f.sx)*K-f.svx*C)*h;f.svy+=((ty-f.sy)*K-f.svy*C)*h
  f.sx+=f.svx*h;f.sy+=f.svy*h
}
// Longitudinal coordinates follow a curved spine. A twisting cross section,
// scalloped free edges and depth folds give each oral arm a real underside.
const silkVertex=`
uniform float uTime,phase,width;
uniform vec3 root,c1,c2,tip;
uniform vec2 drag;
varying vec2 q;
varying vec3 normalEye;
varying float height,body;
vec3 veil(float u,float v){
  float p=phase,s=1.-u,time=uTime*.68;
  float lag=time-5.55*u;
  vec3 spine=3.*u*s*s*c1+3.*s*u*u*c2+tip*u*u*u;
  vec3 axis=normalize(c1*s*s+2.*(c2-c1)*s*u+(tip-c2)*u*u);
  vec3 side=normalize(vec3(-axis.y,axis.x,0.));
  vec3 down=cross(axis,side);
  float billow=sin(9.4*u-lag+p)+.38*sin(21.*u-.8*lag+p*.72);
  float train=smoothstep(0.,.47,u);
  spine+=side*(16.*billow+9.*sin(lag+p))*train;
  spine.xy+=drag*u*u;
  spine.z+=u*36.*sin(p+lag);
  float turn=.83*sin(7.1*u-lag*.84+p)+.42*cos(4.*u-lag+p*.6)+.34*sin(u*23.-time+p);
  turn+=.35*sin(u*12.2+p-lag*.67)*smoothstep(.23,.42,u);
  float ripple=sin(36.*u+v*3.-lag+p)+.39*sin(68.*u-v*4.-lag*1.08)
    +.19*sin(123.*u+3.*v-lag+p);
  float edge=v*v;
  // A pleated cross-section in the local normal plane. Curl the free hems
  // around the spine as they turn over, including the undersides of folds.
  float flared=.22+.78*smoothstep(.01,.213,u);
  float taper=1.-.64*smoothstep(.42,1.,u);
  float w=width*flared*taper*(.93+.106*billow+.07*ripple*edge);
  float pleat=sin(v*7.8+1.15*billow+p+lag*.58)+.34*sin(v*17.3+2.6*billow+p-8.*u);
  float lip=sign(v)*edge*edge;
  float furrow=.126*pleat+edge*(.18*ripple+.26*sin(13.*u-lag+v+p))+.025*cos(27.*v+2.2*pleat+18.*u+lag);
  float twist=turn+.34*v*ripple+.43*lip*sin(19.*u+p-lag);
  float x=v-.087*lip*(1.+cos(43.*u-lag+v))+.042*lip*sin(96.*u+p+v-lag);
  float c=cos(twist),b=sin(twist);
  vec3 crossSection=side*(x*c-furrow*b)+down*(x*b+furrow*c);
  crossSection+=axis*edge*(.089*ripple+.031*sin(89.*u+p+v-lag));
  vec3 gather=vec3(13.*sin(p),11.*cos(p)+18.,26.*sin(p*3.))*(1.-smoothstep(0.,.38,u));
  vec3 origin=mix(root,vec3(-6.,38.,24.),smoothstep(.04,.83,u));
  origin.y+=5.*sin(1.49*uTime-.6-5.*u)*u;
  return origin+gather+spine+crossSection*w;
}
void main(){
  q=uv;
  float u=q.x,v=q.y*2.-1.;
  vec3 P=veil(u,v);
  vec3 N=normalize(cross(veil(u+.00045,v)-P,veil(u,v+.002)-P));
  normalEye=normalMatrix*N;
  height=P.z;
  body=width/65.;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
}`
const silkFragment=`
uniform float uTime,phase,uTide,uBeat,uNight,charge,uGrow;
varying vec2 q;
varying vec3 normalEye;
varying float height,body;
float bell(float x,float w){return exp2(-x*x/(w*w));}
void main(){
  float u=q.x,v=q.y,edge=abs(2.*v-1.),p=phase,t=uTime*.57;
  vec3 n=normalize(normalEye);
  if(n.z<0.)n=-n;
  float lightPath=1.-clamp(n.z,0.,1.);
  float farSide=smoothstep(-89.,123.,height);
  float lines=sin(11.*v+u*8.+p-t)+.31*sin(31.*v-22.*u+1.4*t);
  float thread=v+.018*lines+.008*sin(36.*u+lines+p-t);
  float crease=sin(62.*thread+7.*u+p)+.59*sin(98.*thread-6.*u+lines);
  vec3 m=normalize(n+vec3(.037*crease,.032*sin(24.*u+4.*lines-t),0.));
  vec3 r=reflect(vec3(0.,0.,-1.),m);
  float glints=.5+.5*sin(53.*u-13.*v+lines*5.-t);
  float fine=pow(.5+.5*cos(151.*thread+p),9.)*(1.-smoothstep(.015,.046,fwidth(thread)));
  float lip=smoothstep(.92,1.,edge);
  float hem=bell(edge-.98,.022);
  float fold=lightPath*lightPath;
  float key=pow(max(0.,dot(m,normalize(vec3(-.57,.67,.54)))),19.);
  float strip=bell(r.y+.41*r.x-.42,.087);
  float cloud=.5+.5*sin(4.*v+p+u*12.+lines);
  vec3 veil=mix(vec3(.26,.43,.91),vec3(.65,.465,.97),.19+.61*cloud);
  vec3 pearl=mix(vec3(.56,.77,1.),vec3(1.,.86,.78),.19+.49*glints);
  float grain=pow(.5+.5*sin(u*134.+7.*thread+4.3*crease),7.)*pow(glints,3.);
  float shine=strip*(.033+.14*fold)+.105*key+.22*fold*fold;
  float loose=pow(.5+.5*sin(101.*v+10.*u+6.*lines-t),9.);
  float weight=(.28+.72*farSide)*(.68+.32*body);
  float thickness=(.92-.5*u)*weight;
  float translucency=(.185+.29*lightPath+.104*cloud+.18*lip)*thickness;
  float threadLight=pow(.5+.5*cos(49.*thread-8.*u+lines*1.17),9.);
  float rimGlint=bell(edge-.954+.012*lines,.009)*(.45+.55*glints);
  float silver=bell(dot(r,vec3(-.33,.79,.514))-.8,.047)*(.55+.45*cloud);
  vec3 c=veil*(.13+.074*cloud+.113*fold+.095*fine+.042*loose+.052*threadLight);
  c+=pearl*(.33*rimGlint+.16*silver+.106*fold*fold)*(.53+.47*farSide);
  c+=pearl*(shine+lip*.23+hem*.48)*(.29+.71*glints);
  c+=vec3(.88,.78,1.)*grain*(.18+.49*lip+.11*key);
  c+=vec3(.82,.62,.51)*hem*key*.32;
  c*=mix(vec3(.91,.94,1.),vec3(.86,.69,1.16),uNight);
  c*=mix(vec3(1.05,.89,1.04),vec3(.86,1.04,1.06),smoothstep(.1,.79,u));
  float end=(1.-smoothstep(.63,1.,u))*(.79+.21*smoothstep(.02,.28,u));
  float energy=.89+.28*uTide+.11*uNight+.18*uBeat+.1*charge+.07*uGrow;
  gl_FragColor=vec4(c*weight*energy*end,translucency*end);
}`

// Broad, separate foreground folds, and longer translucent trains behind them.
// Each row gives the two handles, free tip and half-width in local coordinates.
const trains=[
  [-50,-116,-50, 271,-353,-115, 755,-123,-105, 49],
  [53,-99,-81, 192,-269,-54, 613,-247,-64, 41],
  [-42,-156,-18, 131,-230,-27, 541,-369,-26, 38],
  [49,-76,32, 194,-232,28, 699,-92,-19, 43],
  [-13,-110,31, 157,-298,38, 620,-227,45, 57],
  [60,-86,64, 86,-172,90, 401,-288,66, 57],
  [-56,-99,94, 12,-180,110, 429,-223,114, 65]
]

export function drapery(group,body,bell,uniforms,random){
  const root=new T.Vector3(),drag=new T.Vector2(),anchor=new T.Vector3()
  const silk=new T.PlaneGeometry(1,1,198,48)
  for(const [i,c] of trains.entries()){
    const mat=new T.ShaderMaterial({
      uniforms:{...uniforms,root:{value:root},drag:{value:drag},phase:{value:i*2.62},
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
    const fine=i%3!==0,fringe=i<38
    const fraction=fringe?i/38:random()
    const theta=PI*(.805+1.347*fraction)
    const a=fringe?Math.floor(theta/(PI*2)*bell.slices)%bell.slices:-1
    const h=fringe?fraction:random()
    const offset=fringe?(h-.5)*2.1:(random()-.5)*.88
    const length=.76+random()*.51
    const strength=(fine?.24:.45)*(.32+1.84*random()**3)
    tentacles.push({a,offset,ph:random()*6.28,w:fine?.79:1.25,
      x1:(fringe?-47:-108)+173*h,y1:-100-random()*96,x2:(fringe?61:-24)+251*h,y2:-355+121*h,
      x3:length*(101+544*h),y3:length*(-350+482*h)+90*(random()-.5),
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
        float a=smoothstep(0.,.033,v.x)*(1.-smoothstep(.53,1.,v.x))*v.z;
        vec3 c=mix(vec3(.39,.65,1.),vec3(.68,.48,1.),l);
        c=mix(c,vec3(.5,.72,1.),smoothstep(.3,1.,v.x)*.35); // root violet to tip blue
        // Far strands (behind) are dimmer, near ones brighter; everything sinks into the deep toward the bottom.
        float near=.46+.58*smoothstep(-122.,104.,depth.x);
        float fog=.45+.55*smoothstep(-480.,-80.,depth.y);
        gl_FragColor=vec4(c,a*l*near*fog*exp2(-3.75*v.y*v.y)*(.75+.64*pow(.5+.5*sin(48.*v.x-uTime*1.21+v.z*83.),5.))*(1.+uNight*.6+2.2*uTide));
      }`
  })
  mat.forceSinglePass=true
  const mesh=new T.Mesh(geo,mat)
  mesh.frustumCulled=false;mesh.renderOrder=1
  group.add(mesh)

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
      else anchor.set(f.offset*132,13+12*sin(f.ph),24*cos(f.ph)).applyMatrix4(body.matrix)
      let lastX=anchor.x,lastY=anchor.y+1
      for(let j=0;j<=steps;j++){
        const u=j/steps,v=1-u,b=3*v*v*u,c=3*v*u*u,d=u*u*u
        // A small trailing bend from the existing spring velocity. It goes
        // through zero at the stir sample and never offsets the root.
        const lag=time*.79+f.ph-u*5.6
        const bow=.124*u*(u-38/steps)*Math.min(1,2.1*v)
        const flex=f.a>=0?0:sin(u*PI)*15*cos(lag+11*u)
        const x=anchor.x+flex-f.svx*bow+f.x1*b+f.x2*c+f.x3*d+f.offset*16*b+u*(23*sin(lag)+u*(f.kx+f.sx))+sin(PI*u)*11*sin(2*lag+f.ph)+amp*sin(PI*u)*14*sin(lag*1.6+f.ph)
        const y=anchor.y-f.svy*bow+f.y1*b+f.y2*c+f.y3*d+u*(36*cos(lag*1.3)+16*sin(lag-8*u)+u*(f.ky+f.sy))+amp*sin(PI*u)*9*cos(lag*1.3)
        const z=anchor.z+u*(39*sin(lag)+14*cos(lag*1.9)+62*cos(f.ph))
        const tx=x-lastX,ty=y-lastY,w=f.w*(1-u*.61)*(1+.19*sin(lag+u*12)+.09*cos(u*31+f.ph))/Math.sqrt(tx*tx+ty*ty+.00001)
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
  return {tentacles,update,root,reset(){drag.set(0,0);for(const f of tentacles)f.sx=f.sy=f.svx=f.svy=0}}
}
