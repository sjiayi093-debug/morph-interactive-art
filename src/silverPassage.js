import * as T from 'three'
import {silverLighting} from './silver.js'

// Flower -> liquid silver -> Gaia. All tunable values live here.
// The passage clock f runs 0..1 over the shared 5 s journey (1 s = .2).
export const PASSAGE={
  // 1. Camera: a perspective lens matched to the orthographic frame at both ends.
  pushIn:.12,          // extra zoom at the peak of the push (0 = off)
  yawDeg:6,            // swing around the vertical axis at the peak, degrees (0 = off)
  perspective:.42,     // how much depth the lens adds at the peak (0 = flat)
  lensEnd:.88,         // f where push/yaw/perspective have eased back to the Gaia frame
  // 2. Generated environment (dark room + bright strips), baked once.
  envSize:256,         // cube face size; 128 on weak devices
  envStrength:.34,     // reflection added to the silver
  envSpin:1.1,         // radians the reflections slide across the whole passage
  // 3. Motion curve: squeeze, then swell into the globe.
  easeMix:.6,          // blend of easeInOutCubic into the morph clock (0 = old timing)
  squeeze:.08,         // inward contraction of the flower before it swells
  squeezePeak:.18,     // f at full contraction
  squeezeRelease:.32,  // f where the contraction has fully released
  // 4. Ocean seeps along the folds first.
  seep:.07,            // how much earlier grooves turn blue (in f)
  grooveTint:.16,      // faint blue glint inside grooves before the water arrives
  // 6. Landing bounce.
  bounceFrom:.88,      // f where the bounce starts (4.4 s)
  bounceAmount:.05     // peak overscale (1.05 -> 1)
}
// Low-power fallback: envSize 128, yawDeg 0, perspective 0. Everything else costs no extra draw calls.

// Fluid coordinates are shared by neighbouring rails. The petal clock delays
// the free edges but vanishes completely once the moving weld has passed.
const common=`
uniform float journey;
uniform vec3 center;
uniform float fit;
uniform mat3 toLocal;
uniform sampler2D terrain;
uniform float squeeze;
varying vec3 surface,incident,axis,slope;
varying vec2 rail;
varying float melted,crease;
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
  // Gather in before the swell: the whole flower contracts towards its heart.
  old.xy=center.xy+(old.xy-center.xy)*(1.-squeeze);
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
  crease=wave*fluid;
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
uniform samplerCube envMap;
uniform float envStrength,envTurn,seep,grooveTint;
vec3 roomLight(vec3 n){
  vec3 r=reflect(vec3(0.,0.,-1.),n);
  float c=cos(envTurn),s=sin(envTurn);
  r.xz=mat2(c,-s,s,c)*r.xz;
  return textureCube(envMap,r).rgb;
}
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
  float groove=smoothstep(.1,1.,-crease);
  float arrival=.544+.095*rail.x+.048*flow.x+.023*flow.y+.027*h.b-seep*groove;
  arrival=max(.534-seep,arrival);
  float wet=smoothstep(arrival,arrival+.145,f);
  float clear=mix(wet,smoothstep(.69,.927,f+.025*flow.z),land);
  col+=vec3(.09,.183,.252)*pool*4.*wet*(1.-wet)*(.42+soft(r.y-.38,.23));
  // Blue first gathers in the folds, then spreads out of them.
  col+=vec3(.05,.16,.34)*grooveTint*groove*smoothstep(.4,.56,f)*(1.-wet);
  // Baked room reflections slide over the metal as the lens swings.
  vec3 nn=normalize(mix(n,m,join));
  col+=roomLight(nn)*envStrength*(.45+.55*pow(1.-abs(nn.z),2.))*(1.-clear);
  gl_FragColor=vec4(col,(1.-clear)*opacity);
}`

const ease=(x,a,b)=>T.MathUtils.smoothstep(x,a,b)
const cubic=x=>{x=Math.min(1,Math.max(0,x));return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}

// A dark studio with a few soft bright strips, rendered once into a cube map.
function bakeRoom(renderer,size){
  const room=new T.Scene()
  room.add(new T.Mesh(new T.SphereGeometry(10,48,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,
    vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 d;
      float strip(float x,float w){return exp(-x*x/(w*w));}
      void main(){
        vec3 n=normalize(d);
        vec3 c=mix(vec3(.012,.016,.026),vec3(.05,.06,.085),.5+.5*n.y);
        c+=vec3(.95,.97,1.)*strip(n.y-.55,.06)*smoothstep(-.2,.6,n.x+.3);
        c+=vec3(.55,.75,1.)*strip(n.x+.62,.05)*smoothstep(-.4,.4,n.y);
        c+=vec3(.9,.82,.7)*.55*strip(n.z-.7+.25*n.x,.07);
        c+=vec3(.4,.55,.8)*.3*strip(n.y+.35,.12);
        gl_FragColor=vec4(c,1.);
      }`})))
  const target=new T.WebGLCubeRenderTarget(size,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
  new T.CubeCamera(.1,100,target).update(renderer,room)
  return target
}
export function silverPassage(flower,earth){
  const uniforms={journey:{value:0},center:{value:earth.pivot.position},fit:{value:1},
    terrain:earth.layers.uniforms.terrain,toLocal:{value:new T.Matrix3()},
    squeeze:{value:0},envMap:{value:null},envStrength:{value:PASSAGE.envStrength},envTurn:{value:0},
    seep:{value:PASSAGE.seep},grooveTint:{value:PASSAGE.grooveTint}}
  let room=null
  const lens=new T.PerspectiveCamera(30,1,1,10000),pivotY=new T.Vector3()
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
  // Perspective lens that equals the orthographic frame when depth is 0.
  function lensFor(camera,f){
    const k=Math.sin(Math.PI*cubic(f/PASSAGE.lensEnd))*(f<PASSAGE.lensEnd?1:0)
    if(k<.002)return camera
    const zoom=camera.zoom*(1+PASSAGE.pushIn*k)
    const h=(camera.top-camera.bottom)/zoom,w=(camera.right-camera.left)/zoom
    const depth=Math.max(.004,PASSAGE.perspective*k)
    const focal=h*1.025/depth
    lens.fov=2*Math.atan(h/(2*focal))*180/Math.PI
    lens.aspect=w/h
    const cx=camera.position.x+(camera.left+camera.right)*.5/camera.zoom
    const cy=camera.position.y+(camera.top+camera.bottom)*.5/camera.zoom
    // Swing around the vertical axis through the globe's centre.
    const yaw=PASSAGE.yawDeg*Math.PI/180*k
    pivotY.copy(earth.pivot.position)
    const ox=cx-pivotY.x,oz=focal
    lens.position.set(pivotY.x+ox*Math.cos(yaw)+oz*Math.sin(yaw),cy,-ox*Math.sin(yaw)+oz*Math.cos(yaw))
    lens.rotation.set(0,yaw,0)
    lens.near=Math.max(.5,focal-3400)
    lens.far=focal+5600
    lens.updateProjectionMatrix()
    lens.updateMatrixWorld()
    return lens
  }
  return function draw(renderer,camera,raw,reverse=false){
    if(!room)room=bakeRoom(renderer,PASSAGE.envSize)
    uniforms.envMap.value=room.texture
    // Morph clock with an easeInOutCubic blend; camera and bounce keep real time.
    const f=T.MathUtils.lerp(raw,cubic(raw),PASSAGE.easeMix)
    const view=lensFor(camera,raw)
    uniforms.envTurn.value=PASSAGE.envSpin*raw
    uniforms.squeeze.value=PASSAGE.squeeze*(raw<PASSAGE.squeezePeak?cubic(raw/PASSAGE.squeezePeak)
      :1-cubic((raw-PASSAGE.squeezePeak)/(PASSAGE.squeezeRelease-PASSAGE.squeezePeak)))
    const {pivot,orbit,space}=earth
    const base=pivot.scale.x
    const fit=Math.min((camera.right-camera.left)/985,(camera.top-camera.bottom)/941)
    // An orthographic dolly changes the framing of the entire globe, including
    // the surface annotations, without moving the map under the silver.
    // Landing: settle at 1.05 then come back to exactly 1.
    // Only when arriving at Gaia (world 1 -> 2). Leaving Gaia (2 -> 1) starts without this pulse.
    const u=Math.max(0,(raw-PASSAGE.bounceFrom)/(1-PASSAGE.bounceFrom))
    const bounce=reverse?1:1+PASSAGE.bounceAmount*Math.sin(Math.PI*cubic(u))
    pivot.scale.setScalar(T.MathUtils.lerp(1.365*fit,base,ease(f,.31,.975))*bounce)
    uniforms.fit.value=pivot.scale.x
    uniforms.journey.value=f
    orbit.updateMatrix()
    uniforms.toLocal.value.setFromMatrix4(orbit.matrix).transpose()
    const stars=ease(f,.52,.86)
    const opacity=space.dust.material.opacity
    space.dust.material.opacity=opacity*stars
    for(const {m,r} of space.shards)m.scale.set(r,r*1.83,r*.97).multiplyScalar(stars)
    if(f>=.52)renderer.render(earth.scene,view)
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
    try{renderer.render(flower.scene,view)}
    finally{
      renderer.autoClear=auto
      for(const p of petals)p.mesh.material=p.original
      for(const mat of trim){mat.visible=true;mat.transparent=false;mat.uniforms.opacity.value=1}
    }
  }
}
