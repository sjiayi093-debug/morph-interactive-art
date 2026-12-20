import * as T from 'three'

// A moving, subdivided interface between two live views. The eye crosses the
// wave at different times along its crest; refraction uses the displaced normals.
const vertexShader=`
uniform float f, aspect;
varying vec3 pos;
varying float depth;
varying vec3 normalWater;
vec3 wave(vec2 p,float t){
  float x=p.x,y=p.y;
  float surf=sin(3.1*x+2.5*t+.65*sin(6.*y-1.1*t))*.039
    +.022*sin(6.7*x-3.4*t+3.*y)+.009*cos(14.7*x+3.9*t+5.*y);
  float h=surf+.006*sin(23.*x-11.*y+5.*t)+.004*cos(33.*x+7.*y+2.*t);
  float z=h+.016*sin(y*18.+5.*surf+t*6.)+.075*exp(-abs(y)*12.);
  return vec3(x,y-.80*surf-.36*h,z);
}
void main(){
  float t=f*5.;
  float tide=3.18*(f-.494);
  float y=position.y-tide;
  vec2 p=vec2(position.x*aspect,y),dx=vec2(.003,0.);
  pos=wave(p,t);
  pos.y+=tide;
  normalWater=normalize(cross(wave(p+dx,t)-wave(p-dx,t),wave(p+dx.yx,t)-wave(p-dx.yx,t)));
  depth=-y;
  gl_Position=vec4(pos.x*2./aspect,pos.y*2.,-pos.z,1.);
}`
const fragmentShader=`
uniform sampler2D above, below;
uniform vec2 size;
uniform float f,aspect;
varying vec3 pos;
varying float depth;
varying vec3 normalWater;
float veil(float d,float w){return exp2(-abs(d)/w);}
void main(){
  vec2 uv=gl_FragCoord.xy/size;
  float t=5.*f;
  float immersion=smoothstep(.265,.47,f)*(1.-smoothstep(.55,.805,f));
  float d=depth+.004*sin(51.*pos.x+4.*t+sin(pos.x*26.-t))+.0018*cos(pos.x*94.-6.*t);
  float edge=veil(d,.058);
  vec2 p=vec2(pos.x*8.,pos.y*17.+2.*t+sin(pos.x*5.));
  for(int i=0;i<3;i++){
    p+=.62*sin(p.yx*(1.21+float(i)*.22)+vec2(.8,-1.2)*t+float(i));
  }
  // Short capillary waves and a curving meniscus over the broad swells.
  float ripple=sin(p.y*2.1+p.x)+.47*cos(p.x*3.-p.y*3.6+.7*t);
  float capillary=sin(36.*pos.x+sin(p.y*4.)+d*135.+t*7.);
  vec3 n=normalize(normalWater+vec3(.13*ripple,.15*cos(p.x*2.+p.y)
    +edge*(.44*capillary+.35*sin(p.x+d*138.)),0.));
  vec3 ray=refract(vec3(0.,0.,-1.),n,.748);
  vec2 shift=ray.xy*vec2(1./aspect,1.)*(.22+.39*edge)*immersion;
  float under=smoothstep(-.025,.029,d+.005*ripple);
  vec4 a=texture2D(above,uv+shift);
  vec4 b=texture2D(below,uv-shift*.75);
  vec4 col=mix(a,b,under);
  vec3 reflection=reflect(vec3(0.,0.,-1.),n);
  float spec=pow(max(dot(reflection,normalize(vec3(-.58,.8,.4))),0.),16.);
  float glint=veil(reflection.y-.49+.08*sin(p.x),.064);
  float caustic=pow(.5+.5*sin(p.x+p.y),9.);
  float lace=veil(d+.003*ripple,.0025)*(.57+.43*cos(p.x*3.+capillary));
  vec3 fold=texture2D(above,vec2(uv.x+shift.x,uv.y+d*1.9-shift.y)).rgb;
  col.rgb=mix(col.rgb,fold,.53*edge*under);
  float sun=pos.x+.38*aspect+.40*pos.y;
  float shaft=sin(17.*sun+sin(sun*8.+t)+.31*t)+.56*sin(sun*42.+.7*t);
  float shine=veil(sun,.32)*(.62+.25*shaft)*(.77+.67*pos.y);
  vec3 volume=vec3(.008,.065,.155)+vec3(.04,.18,.29)*(.49+pos.y)
    +vec3(.20,.42,.58)*shine+vec3(.12,.34,.5)*caustic*(.1+edge);
  volume+=vec3(.52,.82,1.)*(.20*edge+.43*spec+.10*glint+.54*lace
    +edge*(.18+.17*capillary)*(.6+.4*ripple));
  volume+=vec3(.44,.66,.79)*pow(.5+.5*sin(127.*d+p.x+.8*ripple),14.)*edge*.42;
  float mist=immersion*(.45+.43*edge+.12*under);
  col.rgb=col.rgb*(1.-mist)+volume*immersion;
  col.a=mix(col.a,1.,immersion);
  gl_FragColor=col;
}`

const ease=(x,a,b)=>T.MathUtils.smoothstep(x,a,b)
const mix=T.MathUtils.lerp
export function dive(earth,jelly){
  const above=new T.WebGLRenderTarget(1,1),below=new T.WebGLRenderTarget(1,1)
  const size=new T.Vector2()
  const uniforms={f:{value:0},aspect:{value:1},size:{value:size},
    above:{value:above.texture},below:{value:below.texture}}
  const water=new T.Mesh(new T.PlaneGeometry(1.16,1.24,186,132),
    new T.ShaderMaterial({vertexShader,fragmentShader,uniforms,depthTest:false,depthWrite:false}))
  water.frustumCulled=false
  const scene=new T.Scene()
  scene.add(water)
  // 164° W, 11° S in Gaia's local, date-line oriented coordinates.
  const lon=-164*Math.PI/180,lat=-11*Math.PI/180
  const sea=new T.Quaternion().setFromUnitVectors(new T.Vector3(
    Math.sin(lon)*Math.cos(lat),Math.sin(lat),Math.cos(lon)*Math.cos(lat)),new T.Vector3(0,0,1))
  const pose=new T.Quaternion(),home=new T.Vector3(),scale=new T.Vector3()
  function surface(renderer,camera,f){
    const {orbit,pivot}=earth
    pose.copy(orbit.quaternion)
    scale.copy(pivot.scale)
    const width=camera.right-camera.left,height=camera.top-camera.bottom
    const near=camera.near,far=camera.far
    camera.near=-12000
    camera.far=14000
    camera.updateProjectionMatrix()
    orbit.quaternion.slerp(sea,ease(f,.005,.355))
    // Orthographic equivalent of a forward dolly. Large views must fill every
    // corner before the waterline reaches the top of the frame.
    const reach=Math.hypot(width,height)/756
    const approach=ease(f,.04,.655)
    pivot.scale.setScalar(mix(scale.x,reach*2.6,approach*approach))
    try{renderer.render(earth.scene,camera)}
    finally{
      orbit.quaternion.copy(pose)
      pivot.scale.copy(scale)
      camera.near=near;camera.far=far
      camera.updateProjectionMatrix()
    }
  }
  function subsurface(renderer,camera,f){
    const g=jelly.group,swim=ease(f,.506,1)
    home.copy(g.position);scale.copy(g.scale)
    const x=(camera.left+camera.right)*.5,y=(camera.top+camera.bottom)*.5
    const span=camera.right-camera.left
    g.position.set(mix(x+.14*span,home.x,swim),
      mix(y-.08*span,home.y,swim)+42*Math.sin(swim*2*Math.PI),-540*(1-swim))
    g.scale.multiplyScalar(.105+.895*swim)
    // The train unfurls later than the bell.
    g.scale.x*=.76+.24*ease(f,.63,.97)
    g.rotation.z=-.23*(1-swim)
    try{renderer.render(jelly.scene,camera)}
    finally{g.position.copy(home);g.scale.copy(scale);g.rotation.z=0}
  }
  function draw(renderer,camera,f){
    if(f<=.265)return surface(renderer,camera,f)
    if(f>=.805)return subsurface(renderer,camera,f)
    renderer.getDrawingBufferSize(size)
    uniforms.f.value=f;uniforms.aspect.value=size.x/size.y
    const factor=Math.min(1,1900/size.x,1360/size.y)
    for(const target of [above,below])target.setSize(Math.round(size.x*factor),Math.round(size.y*factor))
    const previous=renderer.getRenderTarget()
    try{
      if(f<.695){
        renderer.setRenderTarget(above)
        surface(renderer,camera,f)
      }
      if(f>.295){
        renderer.setRenderTarget(below)
        subsurface(renderer,camera,f)
      }
    }finally{renderer.setRenderTarget(previous)}
    renderer.render(scene,camera)
  }
  return {draw,release(){above.dispose();below.dispose()}}
}
