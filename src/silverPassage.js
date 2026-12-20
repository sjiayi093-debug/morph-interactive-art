import * as T from 'three'
import {silverLighting} from './silver.js'

// Fluid coordinates are shared by neighbouring rails. The petal clock delays
// the free edges but vanishes completely once the moving weld has passed.
const common=`
uniform float journey;
uniform vec3 center;
uniform float fit;
uniform mat3 toLocal;
uniform sampler2D terrain;
varying vec3 surface,incident,axis,slope;
varying vec2 rail;
varying float melted;
vec2 atlas(vec3 p){
  return vec2(.5+atan(p.x,p.z)/6.2831853,.5+asin(clamp(p.y,-1.,1.))/3.14159265);
}
`
const vertexShader=common+`
uniform vec2 sector;
float silk(vec2 p,float t){
  vec2 q=p+.16*vec2(sin(4.*p.y+1.8*t),cos(3.*p.x-t));
  return .74*sin(q.y*6.5+q.x*2.4-t*2.1)
    +.43*sin(q.x*8.-q.y*2.6+t*1.7+1.45*sin(4.1*q.y+t))
    +.16*cos(q.y*14.+q.x*8.+t*2.2);
}
void main(){
  float f=journey,r=uv.x,t=f*5.;
  rail=uv;
  vec3 old=(modelMatrix*vec4(position,1.)).xyz;
  incident=normalMatrix*normal;
  float az=sector.x+sector.y*(uv.y-.5);
  float lag=.5+.30*sin(sector.x*2.+.35)+.20*cos(sector.x*3.-.7);
  float petalTime=f-.087*lag*smoothstep(0.,.47,r);
  float lift=sin(3.14159*smoothstep(.015,.367,petalTime));
  // The wave runs out from the receptacle. Edges join before their raised
  // centre ribs settle, stretching a thin neck between neighbouring petals.
  float rib=sin(3.14159*uv.y);
  float delay=r*(.123+.021*rib)+.023*r*sin(az*3.+.4);
  melted=smoothstep(.006+delay,.284+delay,petalTime);
  float bridge=4.*melted*(1.-melted);
  vec2 outward=vec2(cos(sector.x),sin(sector.x));
  vec2 curl=vec2(-outward.y,outward.x);
  old.xy+=fit*r*lift*(88.*outward+curl*34.*sin(6.*r-t*2.6+sector.x));
  old.z+=fit*r*lift*(53.*sin(r*6.6-t*3.8)+18.*cos(uv.y*7.+sector.x+t));

  // An expanding spherical cap cups the membrane continuously. At the limit
  // it has exactly Gaia's radius, normals and local longitude/latitude.
  float bend=smoothstep(.315,.782,f);
  float angle=mix(.24,1.5707963,bend);
  float fluid=1.-smoothstep(.37,.765,f);
  float theta=az+fluid*(.76*(1.-r)+.21*sin(3.7*r-t*2.2)+.45*sin(t*1.28-.71));
  vec2 d=vec2(cos(theta),sin(theta)),p=r*d;
  float edge=pow(r,3.)*(.074*sin(3.*theta+t*1.4)+.047*sin(5.*theta-1.85*t)+.021*cos(9.*theta+t));
  float radius=mix(445.,376.,bend);
  float globeR=radius/sin(angle);
  vec3 cap=vec3(d*sin(r*angle),cos(r*angle));
  axis=vec3(d*sin(r*1.5707963),cos(r*1.5707963));
  vec3 relief=texture2D(terrain,atlas(toLocal*axis)).rgb;
  float liftMap=dot(relief,vec3(2.7,4.8,4.1))*smoothstep(.415,.646,f);
  float wave=silk(p,t);
  vec2 dx=vec2(.003,0.);
  vec2 grad=vec2(silk(p+dx,t)-silk(p-dx,t),silk(p+dx.yx,t)-silk(p-dx.yx,t))/.006;
  float crown=exp2(-100.*(melted-.77)*(melted-.77))*rib;
  vec3 sheet=globeR*(cap-vec3(0.,0.,cos(angle)));
  sheet.xy+=d*radius*edge*fluid;
  sheet+=cap*(fluid*(wave*36.+crown*15.)+liftMap*mix(1.25,.47,bend));
  slope=normalize(cap-vec3(grad*.077*fluid,0.));

  // A curved approach maintains momentum perpendicular to the seam, without
  // pulling every vertex through the same straight interpolation path.
  vec3 bow=vec3(curl*(31.+57.*r)+outward*(34.-52.*r),49.+54.*rib);
  surface=mix(old,center+fit*sheet,melted)+fit*bow*bridge*r;
  gl_Position=projectionMatrix*viewMatrix*vec4(surface,1.);
}`
const fragmentShader=common+silverLighting+`
void main(){
  float f=journey, t=f*5.;
  vec3 p=normalize(axis),src=normalize(incident);
  if(src.z<0.)src=-src;
  float join=smoothstep(.09,.97,melted);
  vec3 n=normalize(mix(src,normalize(slope),join));
  vec3 silver=silverLight(n,surface,rail);
  // Coarse banks of mercury first, then a moving fine coastline. In the last
  // part of the roll both the distortion and mip bias reach zero.
  vec3 q=p*4.6;
  q+=.56*sin(q.zxy*1.62+t*.71+sin(q.yzx*1.25-t*.56));
  vec3 flow=sin(q.yzx*1.93+1.38*sin(q.zxy*1.64+t*.99))+.32*sin(q.zxy*4.5-t*1.46);
  float freezeMap=smoothstep(.396,.745,f);
  vec3 local=toLocal*normalize(p+.093*(1.-freezeMap)*flow);
  vec2 uv=atlas(local);
  vec3 h=texture2D(terrain,uv,(1.-freezeMap)*4.35).rgb;
  float resolve=smoothstep(.375,.61,f+.032*flow.x-.021*p.y);
  float land=smoothstep(.20,.59,h.r);
  float shore=soft(h.g-.52,.23)*resolve;
  vec2 e=vec2(1./3072.,0.);
  vec2 rim=vec2(texture2D(terrain,uv+e).g-texture2D(terrain,uv-e).g,
                texture2D(terrain,uv+e.yx).g-texture2D(terrain,uv-e.yx).g);
  float edgeWave=soft(melted-.75,.164);
  vec3 m=normalize(n+flow*(.105+.158*land*resolve)-vec3(rim,0.)*resolve*1.77);
  vec3 r=reflect(normalize(vec3((surface.xy-center.xy)*.00020,-1.)),m);
  vec3 alloy=studio(r,.031)+vec3(.064,.075,.102)+.19*pow(1.-abs(m.z),3.);
  alloy+=vec3(.26,.30,.37)*shore+.17*edgeWave*soft(r.y-.37,.24);
  float pool=(1.-land)*resolve;
  alloy=mix(alloy,vec3(.04,.112,.216)+alloy*vec3(.21,.32,.51),pool);
  alloy=min(alloy,.72)+.28*(1.-exp(-3.57*max(alloy-.72,vec3(0.))));
  vec3 col=mix(silver,alloy,join);
  // Ocean breaks through the thinnest parts first. A moving meniscus picks
  // up the studio highlights, then recedes as the live water takes over.
  float arrival=.544+.095*rail.x+.048*flow.x+.023*flow.y+.027*h.b;
  arrival=max(.534,arrival);
  float wet=smoothstep(arrival,arrival+.145,f);
  float clear=mix(wet,smoothstep(.69,.927,f+.025*flow.z),land);
  col+=vec3(.09,.183,.252)*pool*4.*wet*(1.-wet)*(.42+soft(r.y-.38,.23));
  gl_FragColor=vec4(col,(1.-clear)*opacity);
}`

const ease=(x,a,b)=>T.MathUtils.smoothstep(x,a,b)
export function silverPassage(flower,earth){
  const uniforms={journey:{value:0},center:{value:earth.pivot.position},fit:{value:1},
    terrain:earth.layers.uniforms.terrain,toLocal:{value:new T.Matrix3()}}
  const petals=flower.surfaces.map(mesh=>{
    const {position:p,uv}=mesh.geometry.attributes
    const end=p.count-1
    let start=end
    while(start>0&&uv.getX(start-1)===1)start--
    const mid=(start+end)>>1
    const x=p.getX(mid)-570,y=p.getY(mid)+570
    const sign=x*(p.getY(end)-p.getY(start))-y*(p.getX(end)-p.getX(start))
    return {mesh,original:mesh.material,angle:Math.atan2(y,x),dir:Math.sign(sign)||1}
  }).sort((a,b)=>a.angle-b.angle)
  const arc=2*Math.PI/petals.length
  const phase=petals.reduce((sum,p,i)=>sum+p.angle-i*arc,0)/petals.length
  for(const [i,p] of petals.entries()){
    p.sheet=new T.ShaderMaterial({vertexShader,fragmentShader,transparent:true,
      side:T.DoubleSide,forceSinglePass:true,depthWrite:true,
      uniforms:{...p.original.uniforms,...uniforms,sector:{value:new T.Vector2(phase+i*arc,p.dir*arc)}}})
  }
  const trim=[...new Set(flower.ornaments.objects.map(m=>m.material))]
  return function draw(renderer,camera,f){
    const {pivot,orbit,space}=earth
    const base=pivot.scale.x
    const fit=Math.min((camera.right-camera.left)/985,(camera.top-camera.bottom)/941)
    // An orthographic dolly changes the framing of the entire globe, including
    // the surface annotations, without moving the map under the silver.
    pivot.scale.setScalar(T.MathUtils.lerp(1.365*fit,base,ease(f,.31,.975)))
    uniforms.fit.value=pivot.scale.x
    uniforms.journey.value=f
    orbit.updateMatrix()
    uniforms.toLocal.value.setFromMatrix4(orbit.matrix).transpose()
    const stars=ease(f,.52,.86)
    const opacity=space.dust.material.opacity
    space.dust.material.opacity=opacity*stars
    for(const {m,r} of space.shards)m.scale.set(r,r*1.83,r*.97).multiplyScalar(stars)
    if(f>=.52)renderer.render(earth.scene,camera)
    for(const {m,r} of space.shards)m.scale.set(r,r*1.83,r*.97)
    space.dust.material.opacity=opacity
    pivot.scale.setScalar(base)
    if(f>=.96)return
    const auto=renderer.autoClear
    if(f>=.52){renderer.autoClear=false;renderer.clearDepth()}
    // Keep the petals in the opaque pass while the stamens recede. A zero
    // alpha calyx must never leave a depth-only silhouette on the joined film.
    for(const p of petals){
      p.sheet.transparent=f>.448
      p.mesh.material=p.sheet
    }
    for(const mat of trim){
      mat.visible=f<.245
      mat.transparent=true
      mat.uniforms.opacity.value=1-ease(f,.035,.245)
    }
    try{renderer.render(flower.scene,camera)}
    finally{
      renderer.autoClear=auto
      for(const p of petals)p.mesh.material=p.original
      for(const mat of trim){mat.visible=true;mat.transparent=false;mat.uniforms.opacity.value=1}
    }
  }
}
