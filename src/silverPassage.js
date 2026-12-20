import * as T from 'three'
import {silverLighting} from './silver.js'

// Each live petal has a longitudinal coordinate and two rails. Share both
// boundary curves with its neighbours once the petals flow into one sheet.
const common=`
uniform float journey;
uniform vec3 center;
uniform float fit;
uniform mat3 toLocal;
uniform sampler2D terrain;
varying vec3 surface,incident,axis;
varying vec2 rail;
varying vec3 slope;
float swell(vec2 p,float f){
  return sin(7.*p.y+2.3*sin(3.*p.x-6.*f)+11.*f)
    +.50*cos(11.*p.x-6.*p.y+2.*sin(8.*p.y+f*7.)-13.*f)
    +.23*sin(14.*p.y+9.*p.x+11.*f);
}
vec2 atlas(vec3 p){
  return vec2(.5+atan(p.x,p.z)/6.2831853,.5+asin(clamp(p.y,-1.,1.))/3.14159265);
}
`
const vertexShader=common+`
uniform vec2 sector;
void main(){
  float f=journey, r=uv.x;
  rail=uv;
  vec3 old=(modelMatrix*vec4(position,1.)).xyz;
  vec3 normal0=normalMatrix*normal;
  float surge=sin(3.14159*smoothstep(0.,.33,f));
  float open=smoothstep(.058+.065*r,.37+.038*r,f);
  float roll=smoothstep(.41,.79,f);
  float liquid=1.-smoothstep(.47,.78,f);
  old.xy+=(old.xy-center.xy)*(.12*surge*r);
  old.z+=surge*(34.*sin(7.*r-f*22.)+16.*sin(12.*uv.y+f*14.))*r;
  float theta=sector.x+sector.y*(uv.y-.5)+liquid*(.63*(1.-r)+.19*sin(f*11.-4.*r));
  vec2 d=vec2(cos(theta),sin(theta));
  vec2 p=d*r;
  float rim=r*r*r*(.08*sin(5.*theta+f*8.)+.035*cos(9.*theta-f*14.));
  float a=1.5707963*r;
  axis=vec3(sin(a)*d,cos(a));
  vec3 relief=texture2D(terrain,atlas(toLocal*axis)).rgb;
  float height=dot(relief,vec3(2.7,4.8,4.1));
  float h=swell(p,f);
  // Continuous gradients rather than flat triangle normals on the stretched
  // mesh. Both sides of each shared rail now reflect the same strip light.
  vec2 dx=vec2(.002,0.);
  vec2 grad=vec2(swell(p+dx,f)-swell(p-dx,f),swell(p+dx.yx,f)-swell(p-dx.yx,f))/.004;
  slope=mix(normalize(vec3(170.*p-40.*grad,458.)),axis,roll);
  vec3 film=vec3(p*458.*(1.+rim),h*40.+85.*(1.-r*r));
  vec3 sphere=axis*(376.+.47*height);
  vec3 folded=mix(film,sphere,roll);
  folded.z+=height*1.8*liquid*smoothstep(.29,.48,f);
  surface=mix(old,center+fit*folded,open);
  incident=normal0;
  gl_Position=projectionMatrix*viewMatrix*vec4(surface,1.);
}`
const fragmentShader=common+silverLighting+`
void main(){
  float f=journey;
  vec3 p=normalize(axis);
  vec3 n=normalize(slope);
  vec3 src=normalize(incident);
  if(src.z<0.)src=-src;
  n=normalize(mix(src,n,smoothstep(.14,.41,f)));
  float join=smoothstep(.21,.42,f);
  vec3 silver=silverLight(normalize(mix(src,n,.7)),surface,rail);
  // Once joined the reflection is continuous, independent of satin, ribs or
  // original petal boundaries. The same relief map drives height and wetting.
  vec2 uv=atlas(toLocal*p);
  vec3 h=texture2D(terrain,uv).rgb;
  float land=smoothstep(.20,.59,h.r);
  float resolve=smoothstep(.34,.53,f);
  float bevel=soft(h.g-.53,.24)*resolve;
  vec3 q=p*5.6;
  q+=.55*sin(q.zxy*1.7+f*4.);
  vec3 ripples=sin(q.yzx*2.+1.35*sin(q.zxy*1.72+f*3.))+.39*sin(q.zxy*4.1+f*4.);
  vec2 stepUV=vec2(1./3072.,0.);
  vec2 rim=vec2(texture2D(terrain,uv+stepUV).g-texture2D(terrain,uv-stepUV).g,
                texture2D(terrain,uv+stepUV.yx).g-texture2D(terrain,uv-stepUV.yx).g);
  vec3 m=normalize(n+(.14+.17*land)*ripples-vec3(rim,0.)*resolve*1.7);
  vec3 reflected=reflect(vec3(0.,0.,-1.),m);
  vec3 alloy=studio(reflected,.045)+vec3(.105,.125,.16)+.15*pow(1.-abs(m.z),3.);
  alloy+=bevel*vec3(.36,.42,.52);
  alloy=mix(alloy,vec3(.16,.22,.31)+.27*alloy,(1.-land)*resolve*.96);
  alloy=alloy/(1.+max(vec3(0.),alloy-.7));
  vec3 col=mix(silver,alloy,join);
  float reach=.48+.16*rail.x+.05*ripples.x+.06*h.b+.105*land;
  reach=min(.79,reach);
  float clear=smoothstep(reach,reach+.16,f);
  col+=vec3(.03,.13,.21)*4.*clear*(1.-clear);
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
    pivot.scale.setScalar(T.MathUtils.lerp(1.32*fit,base,ease(f,.45,.97)))
    uniforms.fit.value=pivot.scale.x
    uniforms.journey.value=f
    orbit.updateMatrix()
    uniforms.toLocal.value.setFromMatrix4(orbit.matrix).transpose()
    const stars=ease(f,.4,.83)
    const opacity=space.dust.material.opacity
    space.dust.material.opacity=opacity*stars
    for(const {m,r} of space.shards)m.scale.set(r,r*1.83,r*.97).multiplyScalar(stars)
    if(f>=.415)renderer.render(earth.scene,camera)
    for(const {m,r} of space.shards)m.scale.set(r,r*1.83,r*.97)
    space.dust.material.opacity=opacity
    pivot.scale.setScalar(base)
    if(f>=.96)return
    const auto=renderer.autoClear
    if(f>=.415){renderer.autoClear=false;renderer.clearDepth()}
    // Keep the petals in the opaque pass while the stamens recede. A zero
    // alpha calyx must never leave a depth-only silhouette on the joined film.
    for(const p of petals){
      p.sheet.transparent=f>.36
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
