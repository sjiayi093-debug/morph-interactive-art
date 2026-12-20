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
uniform float uTime,phase,width,lane;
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
  // The three veils enter a common current, then spread out in depth.
  // Their centre lines share a slow S-bend, so the waist stays open in motion.
  float neck=smoothstep(.012,.205,u);
  float fan=smoothstep(.35,.82,u);
  float drift=sin(6.7*u-lag+.28*lane);
  float billow=drift+.28*sin(12.3*u-.78*lag+p*.57);
  float bend=12.*sin(11.*u-1.63)+10.*drift+fan*13.*sin(lag*1.16+p);
  float gap=mix(8.,36.,neck)*(1.-.54*fan);
  spine+=side*(bend*neck+lane*gap);
  spine.xy+=drag*u*u;
  spine.z+=u*25.*sin(p+lag);
  float turn=.72*sin(5.1*u-lag*.73+p)+.38*cos(3.*u-lag+p*.6)+.27*sin(u*14.-time+p);
  float ripple=sin(21.*u+v*2.1-lag+p)+.32*sin(39.*u-v*3.-lag)
    +.13*sin(73.*u+3.*v-lag+p);
  float edge=v*v;
  float flared=.35+.65*neck+.34*fan;
  float taper=1.-.81*smoothstep(.53,1.,u);
  float w=width*flared*taper*(.97+.087*billow+.058*ripple*edge);
  float pleat=sin(v*4.8+.96*billow+p+lag*.48)+.28*sin(v*10.5+1.5*billow+p-5.*u);
  float lip=v*edge*edge;
  float furrow=.176*pleat+edge*(.111*ripple+.26*sin(9.*u-lag+v+p))
    +.023*cos(16.*v+1.6*pleat+11.*u+lag);
  float twist=turn+.26*v*ripple+.52*lip*sin(12.*u+p-lag);
  float x=v-.096*lip*(1.+cos(26.*u-lag+v))+.034*lip*sin(58.*u+p+v-lag);
  float c=cos(twist),b=sin(twist);
  vec3 crossSection=side*(x*c-furrow*b)+down*(x*b+furrow*c);
  crossSection+=axis*edge*(.081*ripple+.023*sin(53.*u+p+v-lag));
  vec3 gather=vec3(0.,13.+3.*cos(p),11.*sin(p))*(1.-smoothstep(0.,.31,u));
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
  body=width/22.;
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
  float lines=sin(7.*v+u*6.+p-t)+.28*sin(19.*v-12.*u+1.4*t);
  float thread=v+.018*lines+.008*sin(36.*u+lines+p-t);
  float crease=sin(37.*thread+7.*u+p)+.5*sin(58.*thread-5.*u+lines);
  vec3 m=normalize(n+vec3(.037*crease,.032*sin(24.*u+4.*lines-t),0.));
  vec3 r=reflect(vec3(0.,0.,-1.),m);
  float glints=.5+.5*sin(53.*u-13.*v+lines*5.-t);
  float fine=pow(.5+.5*cos(91.*thread+p),9.)*(1.-smoothstep(.015,.046,fwidth(thread)));
  float lip=smoothstep(.92,1.,edge);
  float hem=bell(edge-.98,.022);
  float fold=lightPath*lightPath;
  float key=pow(max(0.,dot(m,normalize(vec3(-.57,.67,.54)))),19.);
  float strip=bell(r.y+.41*r.x-.42,.087);
  float cloud=.5+.5*sin(4.*v+p+u*12.+lines);
  vec3 veil=mix(vec3(.32,.63,.89),vec3(.68,.59,.93),.12+.55*cloud);
  vec3 pearl=mix(vec3(.53,.78,1.),vec3(.98,.96,1.),.19+.47*glints);
  float grain=pow(.5+.5*sin(u*134.+7.*thread+4.3*crease),7.)*pow(glints,3.);
  float shine=strip*(.048+.09*fold)+.143*key+.115*fold*fold;
  float loose=pow(.5+.5*sin(58.*v+8.*u+3.*lines-t),9.);
  float weight=(.46+.54*farSide)*(.74+.26*body);
  float thickness=(.92-.5*u)*weight;
  float translucency=(.235+.30*lightPath+.12*cloud+.059*lip)*thickness;
  float threadLight=pow(.5+.5*cos(49.*thread-8.*u+lines*1.17),9.);
  float rimGlint=bell(edge-.954+.012*lines,.009)*(.45+.55*glints);
  float silver=bell(dot(r,vec3(-.33,.79,.514))-.8,.047)*(.55+.45*cloud);
  // Let light travel across the face of each fold, leaving its hem sheer.
  float gleam=bell(r.x-.43*r.y+.24,.27)*(.4+.6*cloud);
  vec3 c=veil*(.164+.103*cloud+.126*fold+.048*fine+.025*loose+.032*threadLight);
  c+=pearl*(.087*gleam+.045*key)*(1.-.69*lip);
  c+=pearl*(.135*rimGlint+.122*silver+.085*fold*fold)*(.53+.47*farSide);
  c+=pearl*(shine+lip*.075+hem*.163)*(.35+.65*glints);
  c+=vec3(.78,.88,1.)*grain*(.104+.18*lip+.085*key);
  c*=mix(vec3(.91,.94,1.),vec3(.86,.69,1.16),uNight);
  c*=mix(vec3(.96,.99,1.),vec3(.82,1.02,1.04),smoothstep(.1,.79,u));
  float end=(1.-smoothstep(.54,.972,u))*(.76+.24*smoothstep(.04,.32,u));
  float energy=.89+.28*uTide+.11*uNight+.18*uBeat+.1*charge+.07*uGrow;
  gl_FragColor=vec4(c*weight*energy*end,translucency*end);
}`

// Three independent ribbons, listed from back to front. Separate the tips
// along the fan, keeping the first control handles together at the waist.
const trains=[
  [-28,-155,-49,  106,-260,-78,  563,-29,-56,   18],
  [-25,-152,25,   103,-279,34,   576,-143,41,   21],
  [-20,-153,96,    86,-296,122,  484,-232,109,  18.5]
]

export function drapery(group,body,bell,uniforms,random){
  const root=new T.Vector3(),drag=new T.Vector2(),anchor=new T.Vector3()
  const silk=new T.PlaneGeometry(1,1,198,48)
  for(const [i,c] of trains.entries()){
    const mat=new T.ShaderMaterial({
      uniforms:{...uniforms,root:{value:root},drag:{value:drag},phase:{value:.6+i*2.26},lane:{value:1-i},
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
    const offset=fringe?(h-.5)*2.1:(h-.5)*.44+(random()-.5)*.075
    const length=.79+random()*.44
    const strength=(fine?.178:.343)*(.27+1.78*random()**3)
    tentacles.push({a,offset,ph:random()*6.28,w:fine?.64:1.12,
      x1:fringe?-43+156*h:-67+108*h,y1:-142+38*h-random()*28,
      x2:fringe?67+235*h:-37+244*h,y2:-378+158*h,
      x3:length*(168+519*h),y3:length*(-381+481*h)+42*(random()-.5),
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
        float a=smoothstep(0.,.065,v.x)*(1.-smoothstep(.555,.986,v.x))*v.z;
        a*=.39+.61*smoothstep(.19,.49,v.x);
        vec3 c=mix(vec3(.38,.7,1.),vec3(.65,.61,.96),l);
        c=mix(c,vec3(.49,.81,1.),smoothstep(.29,.87,v.x)*.74);
        // Far strands (behind) are dimmer, near ones brighter; everything sinks into the deep toward the bottom.
        float near=.32+.79*smoothstep(-122.,104.,depth.x);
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
        const flex=f.a>=0?0:sin(u*PI)*7*cos(lag+7*u)
        const x=anchor.x+flex-f.svx*bow+f.x1*b+f.x2*c+f.x3*d+f.offset*16*b+u*(17*sin(lag)+u*(f.kx+f.sx))+sin(PI*u)*6*sin(1.5*lag+f.ph)+amp*sin(PI*u)*8*sin(lag*1.3+f.ph)
        const y=anchor.y-f.svy*bow+f.y1*b+f.y2*c+f.y3*d+u*(23*cos(lag*1.1)+8*sin(lag-6*u)+u*(f.ky+f.sy))+amp*sin(PI*u)*6*cos(lag*1.3)
        const z=anchor.z+u*(41*sin(lag)+14*cos(lag*1.9)+97*cos(f.ph))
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
