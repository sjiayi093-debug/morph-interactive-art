import * as T from 'three'

// Lumina -> Gaia return. f runs 1 -> 0 over the shared 5 s journey (t = 5*(1-f)).
// All timings and easing for the return live here; the forward dive is unchanged.
export const RETURN={
  sinkFrom:.99,        // t~0.05 s: the jellyfish starts to sink out of frame
  sinkTo:.54,          // t~2.3 s: fully out, just before the surface crossing
  sinkDepth:2.7,       // distance travelled, in screen heights
  riseFrom:.80,        // t~1.0 s: blue light and ripples start rising from the bottom
  riseTo:.55,          // t~2.25 s: they fill the frame and meet the surface
  riseColor:[.11,.36,.6],
  riseStrength:.5,     // kept below the surface light so the breach still reads brightest
  rippleDensity:24,    // ripple glints across the frame
  rippleSpeed:1.3      // how fast the glints drift upward
}
// Slow, steady easing: gentle start, even middle, gentle landing.
export const sink=x=>.5-.5*Math.cos(Math.PI*Math.min(1,Math.max(0,x)))
export function sinkAmount(f){return sink((RETURN.sinkFrom-f)/(RETURN.sinkFrom-RETURN.sinkTo))}
function riseAmount(f){return sink((RETURN.riseFrom-f)/(RETURN.riseFrom-RETURN.riseTo))}

// The water is a world-space surface, seen from both sides by a moving eye.
// Grid rows are dense near the lens. Wave phases stay in ocean coordinates,
// so successive crests pass the viewer instead of sliding with the camera.
const oceanVertex=`
uniform float f;
varying vec3 world,normalSea;
void swell(inout vec3 wave,vec2 p,vec2 k,float a,float rate,float phase){
  float u=dot(k,p)+rate*(f*5.-2.5)+phase;
  float s=sin(u),c=cos(u);
  wave+=a*vec3(s+.145*s*s,k*c*(1.+.29*s));
}
void main(){
  float q=uv.y;
  float dist=.03+q*(1.5+q*(10.+q*q*126.));
  float width=(dist+1.25)*1.87/projectionMatrix[0][0];
  vec2 p=vec2((uv.x*2.-1.)*width+cameraPosition.x,cameraPosition.z-dist);
  vec3 wave=vec3(0.);
  swell(wave,p,vec2(.43,1.18),.231,2.53,.13);
  swell(wave,p,vec2(-1.41,.73),.107,3.46,-.64);
  swell(wave,p,vec2(.95,2.85),.051,4.18,1.36);
  swell(wave,p,vec2(-3.74,2.10),.028,5.66,-.47);
  swell(wave,p,vec2(1.9,6.1),.013,7.16,.32);
  swell(wave,p,vec2(6.35,4.7),.009,8.43,-1.14);
  world=vec3(p.x,wave.x,p.y);
  normalSea=normalize(vec3(-wave.y,1.,-wave.z));
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`

const skyVertex=`
varying vec3 direction;
void main(){
  direction=vec3(position.xy/vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.)*mat3(viewMatrix);
  gl_Position=vec4(position.xy,.99999,1.);
}`

const optics=`
uniform sampler2D above,below;
uniform float f,rise,riseStrength,rippleDensity,rippleSpeed;
uniform vec3 riseColor;
uniform vec2 size;
const vec3 sun=vec3(-.411,.239,-.879);
float sat(float x){return clamp(x,0.,1.);}
float band(float x,float w){return exp2(-abs(x)/w);}
float wet(){return smoothstep(.468,.526,f);}
float emerge(){return smoothstep(.253,.405,f);}
float descent(){return 1.-smoothstep(.578,.846,f);}
vec3 air(vec3 d){
  float h=max(0.,d.y);
  float beam=sat(dot(d,sun));
  vec3 sky=mix(vec3(.015,.062,.166),vec3(.19,.46,.70),exp(-h*5.4));
  sky+=vec3(.13,.24,.32)*band(h,.037);
  sky+=vec3(.28,.41,.48)*pow(beam,15.)+vec3(.34,.42,.48)*pow(beam,155.);
  return sky;
}
vec3 deep(vec3 d,vec2 uv){
  float k=descent();
  float x=d.x-.38*d.y+.54;
  float ray=sin(x*17.+.8*sin(3.*x+f*5.))+sin(x*35.-f*4.)*.64+sin(x*62.+.9)*.37;
  float shaft=band(x,.296)*sat(.45+.28*ray)*sat(.87+d.y*1.46);
  float up=sat(.49+.83*d.y);
  vec3 volume=vec3(.003,.034,.084)+vec3(.018,.175,.245)*up*up;
  volume+=vec3(.11,.34,.43)*shaft;
  // The living scene sits behind a veil of water that thins with travel.
  vec3 life=texture2D(below,uv).rgb;
  vec3 water=life*(1.-k*vec3(.73,.57,.46))+k*volume;
  // Return only: blue light and drifting ripple glints rise from the bottom of the frame.
  float front=rise*1.3-uv.y;
  float cover=smoothstep(-.18,.14,front);
  float tt=f*5.*rippleSpeed;
  vec2 q=uv*vec2(rippleDensity*size.x/size.y,rippleDensity);
  float glint=pow(.5+.5*sin(q.x+1.4*sin(q.y*.62-tt)+tt*.6),6.)*pow(.5+.5*sin(q.y*.83-1.2*sin(q.x*.5+tt*.7)-tt),4.);
  vec3 add=riseColor*riseStrength*cover*(.55+.45*uv.y+1.1*glint)+riseColor*.35*riseStrength*band(front,.06)*step(.001,rise);
  return water+add*smoothstep(.47,.56,f);
}
`

const skyFragment=optics+`
varying vec3 direction;
void main(){
  vec2 uv=gl_FragCoord.xy/size;
  vec3 d=normalize(direction);
  vec3 color=mix(air(d),deep(d,uv),wet());
  vec4 globe=texture2D(above,uv);
  gl_FragColor=mix(globe,vec4(color,1.),emerge());
}`

const oceanFragment=optics+`
varying vec3 world,normalSea;
void main(){
  vec2 uv=gl_FragCoord.xy/size;
  vec3 eye=world-cameraPosition;
  float dist=length(eye);
  vec3 d=eye/dist;
  vec2 p=world.xz;
  float t=f*5.;
  // Short capillary waves ride the larger gravity waves, with the smallest
  // detail filtered out at grazing angles and in the distance.
  float fade=1.-smoothstep(.025,.24,length(fwidth(p)));
  vec2 r=p*vec2(7.2,10.8);
  r+=1.14*sin(r.yx*.39+vec2(t*1.7,-t*2.3))+.49*cos(r*.73+t*1.35);
  vec2 chop=sin(r.yx+vec2(2.5,-4.)*t)+.44*sin(2.74*r+sin(r.yx)*1.51-t*3.72)
           +.23*cos(5.08*r.yx+1.8*sin(r)+t*5.2);
  vec3 n=normalize(normalSea+fade*vec3(.061*chop.x,0.,.075*chop.y));
  vec3 reflectRay=reflect(d,n);
  vec3 transmit=refract(d,n,.751);
  float facing=abs(dot(d,n));
  float fres=.022+.978*pow(1.-sat(facing),5.);
  vec2 aspect=vec2(size.y/size.x,1.);
  vec2 shift=(transmit.xz-d.xz)*aspect*vec2(.135,.19);
  float gain=emerge();
  vec4 globe=texture2D(above,uv+gain*shift*.72);
  vec3 sky=air(reflectRay);
  float spec=pow(sat(dot(sun,reflectRay)),145.);
  float tight=pow(sat(dot(sun,reflectRay)),680.);
  float crest=smoothstep(-.19,.31,world.y);
  vec3 body=mix(vec3(.003,.041,.115),vec3(.035,.257,.36),crest*.69+.2*n.z);
  body+=vec3(.021,.13,.18)*pow(sat(dot(-transmit,sun)),3.)*crest;
  vec3 upper=mix(body,sky,.088+.82*fres);
  upper+=vec3(.74,.89,.99)*(.48*spec+1.43*tight);
  upper+=vec3(.08,.21,.25)*crest*crest*sat(chop.x)*fade;
  upper=mix(upper,air(d),1.-exp(-dist*.009));

  // Under the surface: Snell's window surrounded by total internal reflection.
  vec3 through=refract(d,-n,1.333);
  float windowLight=smoothstep(.60,.72,facing);
  vec3 underside=deep(reflectRay,uv-shift*.73);
  vec3 light=air(through)*vec3(.28,.74,.9);
  vec3 lower=mix(underside*.78,light,windowLight);
  lower+=vec3(.05,.25,.29)*band(facing-.69,.072)*(.7+.3*chop.x);
  lower+=vec3(.34,.52,.61)*pow(sat(dot(through,sun)),37.);
  lower=mix(deep(d,uv),lower,exp(-dist*.066)*descent());
  float crossing=smoothstep(.465,.529,f+.011*n.z);
  vec3 water=mix(upper,lower,crossing);
  // A close wave curves around the lens. Rays near its lip see a short,
  // refracted slice of the submerged view before the crest passes overhead.
  float lens=1.-smoothstep(.06,.87,dist);
  vec2 distortion=aspect*(n.xz+chop*.14)*(.095+.17*lens);
  vec3 meniscus=deep(d,uv+distortion);
  meniscus+=vec3(.12,.34,.45)*(spec+.38*crest+.13*chop.x+.44*fres);
  water=mix(water,meniscus,lens*.86);
  gl_FragColor=mix(globe,vec4(water,1.),gain);
}`

// A sparse volume of suspended matter supplies near-field parallax. It is
// confined to the dive and never becomes part of the resident Lumina scene.
function suspend(uniforms){
  const points=new Float32Array(320*3)
  let seed=543
  function random(){seed=Math.imul(seed,1664525)+1013904223|0;return (seed>>>0)/4294967296}
  for(let i=0;i<points.length;i+=3){
    points[i]=22*(random()-.5)
    points[i+1]=-.45-14*random()
    points[i+2]=1.-21*random()
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.BufferAttribute(points,3))
  const dust=new T.Points(geometry,new T.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      uniform vec2 size;
      uniform float f;
      varying float strength;
      void main(){
        vec3 p=position;
        p.y+=1.7*(f-.5);
        p.x+=.19*sin(p.z+f*7.);
        vec4 v=modelViewMatrix*vec4(p,1.);
        float d=max(.1,-v.z);
        float a=smoothstep(.47,.556,f)*(1.-smoothstep(.663,.835,f));
        strength=a*smoothstep(.42,2.4,d)*(1.-smoothstep(5.,16.,d));
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp(size.y*(.009+.011*fract(p.z*34.))/d,1.25,27.);
      }
    `,
    fragmentShader:`
      varying float strength;
      void main(){
        vec2 p=gl_PointCoord-.5;
        float glow=exp(-dot(p,p)*22.)+.41*exp(-dot(p,p)*115.);
        gl_FragColor=vec4(.41,.84,1.,.42*glow*strength);
      }
    `
  }))
  dust.frustumCulled=false
  return dust
}

const ease=(x,a,b)=>T.MathUtils.smoothstep(x,a,b)
const mix=T.MathUtils.lerp
export function dive(earth,jelly){
  const above=new T.WebGLRenderTarget(1,1),below=new T.WebGLRenderTarget(1,1)
  const size=new T.Vector2()
  const uniforms={f:{value:0},size:{value:size},above:{value:null},below:{value:null},
    rise:{value:0},riseStrength:{value:RETURN.riseStrength},rippleDensity:{value:RETURN.rippleDensity},
    rippleSpeed:{value:RETURN.rippleSpeed},riseColor:{value:new T.Color(...RETURN.riseColor)}}
  const sky=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    vertexShader:skyVertex,fragmentShader:skyFragment,uniforms,depthWrite:false,depthTest:false}))
  const waves=new T.Mesh(new T.PlaneGeometry(1,1,256,236),new T.ShaderMaterial({
    vertexShader:oceanVertex,fragmentShader:oceanFragment,uniforms,side:T.DoubleSide}))
  sky.frustumCulled=waves.frustumCulled=false
  sky.renderOrder=-1
  const scene=new T.Scene()
  scene.add(sky,waves,suspend(uniforms))
  const eye=new T.PerspectiveCamera(58,1,.055,190)
  const lens=new T.PerspectiveCamera(45,1,1,30000)
  // Match an existing orthographic frame at the endpoints. Move the optical
  // centre in 3D for the rest of the shot without touching the input camera.
  function frame(camera,perspective){
    const h=camera.top-camera.bottom
    const focal=h*1.025/Math.max(.003,perspective)
    lens.fov=2*Math.atan(h/(2*focal))*180/Math.PI
    lens.aspect=(camera.right-camera.left)/h
    lens.position.x=camera.position.x+(camera.left+camera.right)*.5
    lens.position.y=camera.position.y+(camera.top+camera.bottom)*.5
    return focal
  }
  function look(renderer,world){
    // Keep depth precision when the shot flattens back to orthographic.
    lens.near=Math.max(.5,lens.position.z-3400)
    lens.far=lens.position.z+5600
    lens.updateProjectionMatrix()
    renderer.render(world.scene,lens)
  }
  // 164° W, 11° S in Gaia's local, date-line oriented coordinates.
  const lon=-164*Math.PI/180,lat=-11*Math.PI/180
  const sea=new T.Quaternion().setFromUnitVectors(new T.Vector3(
    Math.sin(lon)*Math.cos(lat),Math.sin(lat),Math.cos(lon)*Math.cos(lat)),new T.Vector3(0,0,1))
  const pose=new T.Quaternion(),home=new T.Vector3(),scale=new T.Vector3()
  function surface(renderer,camera,f){
    const {orbit,pivot}=earth
    if(f<.006)return renderer.render(earth.scene,camera)
    const focal=frame(camera,ease(f,.005,.317))
    pose.copy(orbit.quaternion)
    orbit.quaternion.slerp(sea,ease(f,.004,.348))
    const width=camera.right-camera.left,height=camera.top-camera.bottom
    const radius=376*pivot.scale.x
    const approach=Math.pow(f/.363,3.44)
    const projected=radius+approach*Math.hypot(width,height)*.61
    // Solve the sphere's apparent radius, then move the eye towards the
    // near surface. Foreground crystals now move past the coasts in parallax.
    lens.position.z=Math.hypot(radius,focal*radius/projected)
    lens.position.y=mix(lens.position.y,pivot.position.y,ease(f,.108,.32))
    try{look(renderer,earth)}
    finally{orbit.quaternion.copy(pose)}
  }
  // Return shot (Lumina to Gaia): the eye rises towards the surface at full scale, so the animal drifts
  // out through the bottom of the frame on its own momentum and is hidden only once fully out of shot.
  function ascent(renderer,camera,f){
    const exit=sinkAmount(f)
    if(exit<=.0005)return renderer.render(jelly.scene,camera)
    const g=jelly.group
    const focal=frame(camera,1.-ease(f,.7,.985))
    home.copy(g.position);scale.copy(g.scale)
    const angle=g.rotation.z
    const span=camera.right-camera.left,height=camera.top-camera.bottom
    lens.position.z=focal
    g.position.x=home.x+exit*.05*span
    g.position.y=home.y-exit*RETURN.sinkDepth*height
    g.scale.y*=1+.09*Math.sin(exit*Math.PI)
    g.rotation.z-=.16*exit
    g.visible=exit<.999
    try{look(renderer,jelly)}
    finally{g.visible=true;g.position.copy(home);g.scale.copy(scale);g.rotation.z=angle}
  }
  function subsurface(renderer,camera,f,reverse){
    if(reverse)return ascent(renderer,camera,f)
    if(f>=.985)return renderer.render(jelly.scene,camera)
    const g=jelly.group,swim=ease(f,.512,.987)
    const focal=frame(camera,1.-ease(f,.63,.985))
    home.copy(g.position);scale.copy(g.scale)
    const angle=g.rotation.z
    const span=camera.right-camera.left,height=camera.top-camera.bottom
    const distance=.113+.887*swim
    lens.position.z=focal/distance
    // The displaced camera glides past the trailing filaments. The swimming
    // animal keeps its actual depth, while the bell opens before the train.
    const offset=1.-swim
    g.position.x=mix(lens.position.x+.145*span/distance,home.x,swim)
    g.position.y=mix(lens.position.y-.096*height/distance,home.y,swim)
       +.065*height*Math.sin(swim*Math.PI*1.65)*offset/distance
    g.scale.x*=.74+.26*ease(f,.63,.96)
    g.rotation.z-=.235*offset
    try{look(renderer,jelly)}
    finally{g.position.copy(home);g.scale.copy(scale);g.rotation.z=angle}
  }
  function draw(renderer,camera,f,reverse=false){
    if(f<=.253)return surface(renderer,camera,f)
    if(f>=.846)return subsurface(renderer,camera,f,reverse)
    renderer.getDrawingBufferSize(size)
    uniforms.f.value=f
    uniforms.rise.value=reverse?riseAmount(f):0
    const factor=Math.min(1,1920/size.x,1360/size.y)
    const w=Math.round(size.x*factor),h=Math.round(size.y*factor)
    const previous=renderer.getRenderTarget()
    try{
      if(f<.405){
        above.setSize(w,h)
        renderer.setRenderTarget(above)
        surface(renderer,camera,f)
      }
      if(f>.295){
        below.setSize(w,h)
        renderer.setRenderTarget(below)
        subsurface(renderer,camera,f,reverse)
      }
    }finally{renderer.setRenderTarget(previous)}
    uniforms.above.value=f<.405?above.texture:below.texture
    uniforms.below.value=f>.295?below.texture:above.texture
    const u=f-.5
    eye.aspect=size.x/size.y
    eye.fov=55+9*ease(f,.275,.507)-8*ease(f,.54,.84)
    eye.updateProjectionMatrix()
    eye.position.set(.33*Math.sin(6.*u),-u*(11.+Math.abs(u)*(u<0?89:47)),-u*23.)
    const pitch=-.794+.679*ease(f,.265,.453)+.223*ease(f,.47,.593)-.365*ease(f,.599,.827)
    eye.rotation.set(pitch,0,-.052*Math.cos(12.*u)*(1.-ease(f,.53,.76)),'YXZ')
    renderer.render(scene,eye)
  }
  return {draw,release(){above.dispose();below.dispose()}}
}
