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
vec3 veil(float u,float v){
  float t=uTime*.78-5.7*u,p=phase,s=1.-u;
  vec3 spine=3.*u*s*s*c1+3.*s*u*u*c2+tip*u*u*u;
  vec3 slope=c1*s*s+2.*(c2-c1)*s*u+(tip-c2)*u*u;
  vec2 lateral=normalize(vec2(-slope.y,slope.x));
  float bend=sin(17.*u-t+p)+.43*sin(29.*u-t*.72+p*.6);
  spine.xy+=drag*u*u+lateral*(11.*bend+9.*sin(t+p))*smoothstep(0.,.45,u);
  spine.z+=28.*sin(p+t)*u;
  float twist=.59*sin(t+1.7*p)+.92*sin(t*.76-6.*u+p)+.32*cos(t+14.*u);
  float flounce=sin(32.*u+3.*v-t+p)+.35*sin(74.*u-2.*v+.7*t);
  float fullness=(.215+.785*smoothstep(0.,.29,u))*(1.-.64*smoothstep(.4,1.,u));
  float w=width*fullness*(.93+.13*sin(t+14.*u)+.12*flounce*v*v);
  float pleat=sin(v*7.3+1.2*bend+p+t*.67)+.34*sin(v*16.5+4.*bend+p);
  float depth=.166*pleat+v*v*(.24*flounce+.33*sin(13.*u-t+v+p));
  float a=twist+.22*v*flounce;
  float side=v*cos(a)-depth*sin(a);
  vec3 fold=vec3(lateral*side,v*sin(a)+depth*cos(a));
  fold.xy+=normalize(slope.xy)*v*v*.13*flounce;
  vec3 gather=vec3(12.*sin(p),9.*cos(p)+6.,34.*sin(p*3.))*(1.-smoothstep(0.,.38,u));
  // The mantle leads the motion, displacement travelling down the sheet.
  vec3 origin=mix(root,vec3(-6.,38.,24.),smoothstep(.04,.83,u));
  origin.y+=5.*sin(1.49*uTime-.6-5.*u)*u;
  return origin+gather+spine+fold*w;
}
void main(){
  q=uv;
  float u=q.x,v=q.y*2.-1.;
  vec3 P=veil(u,v);
  vec3 N=normalize(cross(veil(u+.0005,v)-P,veil(u,v+.002)-P));
  normalEye=normalMatrix*N;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
}`
const silkFragment=`
uniform float uTime,phase,uTide,uBeat,uNight,charge,uGrow;
varying vec2 q;
varying vec3 normalEye;
void main(){
  vec3 n=normalize(normalEye);
  float u=q.x,v=q.y,p=phase,t=uTime*.57,edge=abs(2.*v-1.);
  float fold=1.-abs(n.z);
  float lines=sin(12.*v+u*8.+p-t)+.31*sin(29.*v-22.*u+1.4*t);
  float thread=v+.025*lines+.008*sin(40.*u+lines+p-t);
  float glints=.5+.5*sin(49.*u-17.*v+lines*6.-t);
  float fine=pow(.5+.5*cos(118.*thread+p),12.)*(1.-smoothstep(.014,.041,fwidth(thread)));
  float lip=smoothstep(.921,1.,edge);
  float light=pow(abs(dot(n,normalize(vec3(.63,.72,.15)))),14.);
  vec3 veil=mix(vec3(.27,.43,.85),vec3(.67,.45,.94),.47+.38*sin(4.*v+p+u*12.+lines));
  vec3 c=veil*(.149+.141*fold+.149*fine+.023*lines);
  c+=vec3(.79,.81,1.)*(.213*fold*fold+.31*lip+.167*light)*(.21+.74*glints);
  c+=vec3(.9,.61,.44)*lip*light*.28;
  float ridge=.5+.5*sin(thread*121.+3.*lines+t);
  float dots=pow(.5+.5*sin(124.*u+6.*thread+8.*lines),7.)*pow(ridge,4.);
  c+=vec3(.78,.76,1.)*dots*(.141+.37*lip+.28*light);
  float lace=pow(.5+.5*sin(103.*v+13.*u+7.*lines-t),7.);
  c+=vec3(.53,.6,1.)*lace*(.019+.15*lip+.038*fold);
  c+=vec3(.87,.73,.76)*pow(lip,4.)*(.2+.24*light)*glints;
  c*=mix(vec3(.84,.89,1.),vec3(.93,.69,1.12),uNight)*.92;
  c*=(.72+.43*uTide+.15*uNight+.22*uBeat+.12*charge+.04*uGrow)*(1.-smoothstep(.61,1.,u));
  // Shaded under the bell but with a soft, gentle bloom right at the junction so bell and arms read as joined.
  c*=mix(vec3(1.1,.92,1.12),vec3(.88,1.04,1.1),smoothstep(.1,.9,u)); // violet at the root, bluer toward the tips
  c*=(.58+.42*smoothstep(0.,.55,u))*(1.+.3*exp(-pow(u/.11,2.)));
  gl_FragColor=vec4(c,1.);
}`

// Control points are offsets in the animal's local frame, never screen pixels.
const trains=[
  [-93,-145,45, 203,-327,43, 753,-125,-94, 51],
  [32,-92,-60, 172,-297,10, 607,-252,76, 37],
  [-51,-127,75, 19,-197,95, 333,-339,83, 33],
  [37,-94,57, 70,-162,100, 417,-259,22, 38],
  [-41,-92,-60, 156,-143,-16, 400,-378,-44, 31],
  // Two more main arms (same style) to fill out the lower body.
  [-12,-108,28, 118,-246,58, 548,-196,-22, 40],
  [24,-98,-34, 236,-204,42, 662,-312,32, 34]
]

export function drapery(group,body,bell,uniforms,random){
  const root=new T.Vector3(),drag=new T.Vector2(),anchor=new T.Vector3()
  const silk=new T.PlaneGeometry(1,1,160,38)
  for(const [i,c] of trains.entries()){
    const mat=new T.ShaderMaterial({
      uniforms:{...uniforms,root:{value:root},drag:{value:drag},phase:{value:i*2.62},
        c1:{value:new T.Vector3(...c.slice(0,3))},c2:{value:new T.Vector3(...c.slice(3,6))},
        tip:{value:new T.Vector3(...c.slice(6,9))},width:{value:c[9]*1.31}},
      vertexShader:silkVertex,fragmentShader:silkFragment,
      transparent:true,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false,premultipliedAlpha:true
    })
    mat.forceSinglePass=true
    const arm=new T.Mesh(silk,mat)
    arm.frustumCulled=false;arm.renderOrder=2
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
    const strength=(fine?.2:.38)*(.3+1.9*random()**3)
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
        float l=.7+.3*sin(v.x*19.-uTime+v.z*107.);
        float a=smoothstep(0.,.046,v.x)*(1.-smoothstep(.52,1.,v.x))*v.z;
        vec3 c=mix(vec3(.39,.65,1.),vec3(.68,.48,1.),l);
        c=mix(c,vec3(.5,.72,1.),smoothstep(.3,1.,v.x)*.35); // root violet to tip blue
        // Far strands (behind) are dimmer, near ones brighter; everything sinks into the deep toward the bottom.
        float near=.62+.38*smoothstep(-70.,70.,depth.x);
        float fog=.5+.5*smoothstep(-480.,-80.,depth.y);
        gl_FragColor=vec4(c,a*l*near*fog*(1.-abs(v.y))*(.81+.71*pow(.5+.5*sin(48.*v.x-uTime*1.21+v.z*83.),5.))*(1.+uNight*.6+2.2*uTide));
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
        const lag=time*.79+f.ph-u*5.6
        const flex=f.a>=0?0:sin(u*PI)*15*cos(lag+11*u)
        const x=anchor.x+flex+f.x1*b+f.x2*c+f.x3*d+f.offset*16*b+u*(23*sin(lag)+u*(f.kx+f.sx))+sin(PI*u)*11*sin(2*lag+f.ph)+amp*sin(PI*u)*14*sin(lag*1.6+f.ph)
        const y=anchor.y+f.y1*b+f.y2*c+f.y3*d+u*(36*cos(lag*1.3)+16*sin(lag-8*u)+u*(f.ky+f.sy))+amp*sin(PI*u)*9*cos(lag*1.3)
        const z=anchor.z+u*(39*sin(lag)+14*cos(lag*1.9))
        const tx=x-lastX,ty=y-lastY,w=f.w*(1-u*.46)/Math.sqrt(tx*tx+ty*ty+.00001)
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
