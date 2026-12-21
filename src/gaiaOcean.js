import {cutGlobe} from './gaiaCrystal.js'
import * as T from 'three'

// UV zero is the date line. The stored channels are numeric heights, never albedo.
export const globeVertex=`
uniform sampler2D terrain;
uniform float t,fracture,collapse;
attribute vec3 shard,bary;
varying vec3 B;
varying vec3 P,N;
varying vec2 U;
void main(){
  U=vec2(uv.x+.25,uv.y);
  P=normalize(position);
  N=normalMatrix*P;
  vec3 relief=texture2D(terrain,U).rgb;
  float lift=dot(relief,vec3(2.7,4.8,4.1));
  B=bary;
  vec3 pt=position+(6.+.47*lift)*P;
  if(fracture>0. || collapse>0.){
    float seed=fract(sin(dot(shard,vec3(12.8,78.2,36.3)))*439.42);
    float k=smoothstep(seed*.13,1.,fracture);
    vec3 axis=normalize(shard.yzx+vec3(.4,-.26,.57));
    float angle=k*(seed-.5)*3.7;
    vec3 delta=pt-shard*373.;
    vec3 twist=delta*cos(angle)+cross(axis,delta)*sin(angle)+axis*dot(axis,delta)*(1.-cos(angle));
    vec3 center=shard*(373.+k*(64.+132.*seed)-collapse*37.);
    float a=k*(.39+.71*seed);
    center.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*center.xz;
    pt=center+twist*(1.-k*.34);
    N=normalMatrix*normalize(mix(P,normalize(shard+axis*.7),k));
  }
  gl_Position=projectionMatrix*modelViewMatrix*vec4(pt,1.);
}`
const studio=`
float band(float x,float size){return exp2(-x*x/(size*size));}
vec3 lightbox(vec3 d){
  float a=dot(d,normalize(vec3(.28,.87,-.43)));
  float b=dot(d,normalize(vec3(.86,-.38,.34)));
  float c=dot(d,normalize(vec3(.47,.42,.78)));
  float q=.063+.17*smoothstep(-.52,.66,a)+.165*band(b+.41,.44);
  q+=.59*band(a-.38,.17)+.34*band(a-.32,.052)+.64*band(b-.73,.078);
  q+=.42*band(c+.42,.21)+.83*band(c+.47,.035)+.43*band(b+.84,.15);
  q*=1.-.735*band(c-.23,.13);
  q+=.29*band(c-.68,.023)+.19*band(a+.91,.045);
  q+=.22*band(a+.19,.22)+.25*band(a+.20,.022)+.31*band(c-.58,.058);
  q*=.79+.17*band(a,.53);
  return vec3(.96,.97,1.04)*q+vec3(.13,.09,.045)*band(b+.47,.16)+vec3(.01,.042,.1)*band(a+.58,.33);
}
vec3 film(float p){return .5+.5*cos(p+vec3(0.,2.1,4.2));}
`
export const globeFragment=`
uniform sampler2D terrain;
uniform float t,night,inside,clock,fracture,collapse;
varying vec3 B;
uniform vec4 pulses[3];
uniform mat3 normalMatrix;
varying vec3 P,N;
varying vec2 U;
${studio}
float heightAt(vec2 uv){return dot(texture2D(terrain,uv).rgb,vec3(.22,.53,.25));}
vec3 ribbons(vec3 p){
  p.xy+=.13*sin(4.2*p.yx+vec2(.18,-.12)*t+2.*p.z);
  vec3 field=vec3(0.);
  for(int i=0;i<4;i++){
    float f=float(i),k=f*2.13;
    float x=p.x*cos(k)+p.z*sin(k);
    float y=p.y+.25*sin(x*3.9+.36*t+k)+.12*sin(p.z*6.2+x*3.-.28*t+k);
    float d=y-.39*cos(k+.15*t)+.075*sin(x*9.2+k+t*.23);
    float a=band(d,.10),l=band(d,.013),w=.5+.5*sin(72.*d+7.*sin(1.6+x*3.+k)+t*.48);
    float strands=pow(w,10.)*a;
    vec3 ink=mix(vec3(.07,.42,.94),vec3(.45,.30,.94),.5+.5*sin(k+x*3.));
    field+=ink*(.21*a+.09*l+.18*strands+.062*band(d,.27))*(.59+.42*sin(k+4.*x+t*.28));
  }
  return field;
}
void main(){
  vec3 p=normalize(P),n=normalize(N);
  float f=clamp(1.-abs(n.z),0.,1.);
  vec3 h=texture2D(terrain,U).rgb;
  float land=smoothstep(.20,.59,h.r);
  vec2 e=vec2(1./3072.,1./1536.);
  float dx=heightAt(U+vec2(e.x,0.))-heightAt(U-vec2(e.x,0.));
  float dy=heightAt(U+vec2(0.,e.y))-heightAt(U-vec2(0.,e.y));
  vec3 u=normalize(normalMatrix*vec3(p.z,0.,-p.x)+.000001);
  vec3 v=normalize(cross(n,u));
  vec3 q=p*5.35;
  q+=.61*sin(q.zxy*1.79+.36*sin(q.yzx*2.1)+t*.093);
  vec3 waves=sin(q.yzx*2.37+1.4*sin(q.zxy*1.61+t*.125)+t*.1)
      +.46*sin(q.zxy*5.3+q.yzx*1.83-t*.104)+.13*cos(q*11.3+q.zxy*4.2);
  vec3 m=normalize(n + normalMatrix*waves*.38-3.95*(u*dx+v*dy));
  vec3 r=reflect(vec3(0.,0.,-1.),m);
  r.xy+=.09*sin(t*.36+vec2(.4,1.9));
  float shore=band(h.g-.52,.25);
  vec3 silver=lightbox(r);
  silver+=vec3(.13,.13,.15)*shore+vec3(.22,.27,.35)*pow(1.-abs(m.z),3.);
  silver+=.12*film(18.*r.y+6.*r.z)*band(r.x+.68,.1);
  vec3 base=vec3(.009,.038,.089)+vec3(.024,.074,.135)*(.5+.5*sin(7.*q.y+sin(q.z*5.)));
  // Material frame aligned to the Pacific. Only the incident light and
  // the refracted view direction depend on the camera.
  vec3 basin=vec3(-.653*p.x-.757*p.z,p.y,.757*p.x-.653*p.z);
  basin.yz=mat2(.982,.189,-.189,.982)*basin.yz;
  vec3 grain=waves+.31*sin(q*6.4+waves.zxy*1.8);
  vec3 glassN=normalize(n+normalMatrix*grain*(.038+.053*f));
  vec3 ray=refract(vec3(0.,0.,-1.),glassN,.724);
  vec3 offset=transpose(normalMatrix)*ray;
  vec3 depth=p+.072*normalize(offset)+grain*.008;
  vec3 water=base+ribbons(depth+.058*basin);
  vec3 focus=basin-vec3(.24,.08,.968);
  water+=vec3(.06,.17,.31)*band(length(focus),.16);
  water+=vec3(.38,.57,.84)*band(length(focus),.024);
  for(int i=0;i<3;i++){
    float k=float(i),x=focus.x;
    float d=focus.y-x*(.24+.29*k)+sin(x*6.+.6*k+t*.29)*x*.28;
    d+=x*.12*sin(q.z*3.+k*3.+t*.26);
    float w=.014+abs(x)*.08;
    float threads=.5+.5*cos(227.*d+5.*sin(8.*x+k+t*.25));
    water+=mix(vec3(.15,.38,.68),vec3(.41,.25,.71),k*.46)*
        (band(d,w)*(.4+.45*threads)+.19*band(d,w*2.5))*band(x,.49)*band(focus.z,.52);
  }
  water+=.56*ribbons(1.4*depth.zxy-.55*basin.yzx);
  water*=.8+.21*band(q.x-q.y*.71,1.5);
  water+=vec3(.04,.24,.54)*pow(f,1.6)+vec3(.06,.11,.17)*h.b;
  water*=1.-.47*band(h.g-.33,.19);
  vec3 col=mix(water,silver,land);
  col+=shore*vec3(.24,.26,.31)*smoothstep(.19,.42,h.r);

  if(night>.001){
    vec2 grid=U*vec2(330.,165.);
    float seed=fract(sin(dot(floor(grid),vec2(127.1,311.7)))*43758.545);
    float dotLight=band(length(fract(grid)-.5),.114)*smoothstep(.72,.98,seed);
    vec3 city=vec3(.37,.71,1.)*dotLight*land*(.67+.33*sin(t+seed*12.));
    vec3 nocturne=mix(water*vec3(.53,.42,.92)+vec3(.013,.002,.041),silver*vec3(.21,.27,.41),land);
    nocturne+=vec3(.18,.51,.97)*shore*(.52+.28*sin(4.*q.x+q.y+t*.56));
    col=mix(col,nocturne+city,night);
  }
  for(int i=0;i<3;i++){
    float age=clock-pulses[i].w;
    if(age>=0.&&age<2.2){
      float radius=age*.96;
      float d=length(p-pulses[i].xyz)-radius;
      float wave=(band(d,.013)+.40*band(d,.072)+.24*band(d+.073,.009))*(1.-smoothstep(.1,2.2,age));
      col+=wave*mix(vec3(.2,.76,1.),vec3(.84,.9,1.),land);
    }
  }
  float edge=1.-smoothstep(.0,.046,min(B.x,min(B.y,B.z)));
  col+=vec3(.43,.78,1.)*(edge*.78*fracture+.24*collapse);
  col+=fracture*vec3(.08,.12,.19);
  // The clear coat lives on the relief itself. Surface grain and thin-film
  // thickness turn with the map, studio highlights follow the reflection ray.
  vec3 reflected=reflect(vec3(0.,0.,-1.),glassN);
  float fres=1.-abs(glassN.z);
  float seam=dot(grain,vec3(.56,-.26,.34));
  float crest=band(fres-.78-.11*seam,.064)+.58*band(fres-.59+.09*seam,.036);
  float fibre=.5+.5*sin(14.*q.z+3.*q.x+4.*seam);
  vec3 coat=lightbox(reflected)*vec3(.73,.88,1.15);
  coat+=vec3(.02,.09,.18)+film(22.*seam+fres*41.+q.y*3.)*.34*crest;
  float rim=pow(f,2.45)*(.43+.23*fibre)+crest*(.18+.26*fibre);
  float shine=.052*band(reflected.y-.67,.13)+.24*band(reflected.y-.56,.064)*band(reflected.x+.6,.32);
  // Roll off overlapping softbox highlights without bleaching coast detail.
  vec3 excess=max(col-.68,vec3(0.));
  col=min(col,vec3(.68))+excess/(1.+excess*2.75);
  float frost=band(fres-.84-.096*seam,.036)*(.23+.77*fibre);
  coat+=vec3(.1,.38,.78)*frost+film(14.*seam+q.x*3.)*.27*crest;
  col=mix(col,vec3(.11,.3,.63),.36*pow(f,3.)*land);
  col+=coat*(.017+shine*.58+rim)*(1.-.61*land)*(1.-.85*fracture)*(1.-.74*inside);
  float alpha=(.97-.18*f)*(1.-inside*(.96-.51*pow(f,.55)));
  gl_FragColor=vec4(col,alpha);
}`
export function sphereLayers(parent){
  const terrain=typeof document!=='undefined'?new T.TextureLoader().load((import.meta.env?.BASE_URL||'/')+'gaia-relief.png'):new T.Texture()
  terrain.wrapS=T.RepeatWrapping
  terrain.anisotropy=4
  const uniforms={fracture:{value:0},collapse:{value:0},clock:{value:0},pulses:{value:Array.from({length:3},()=>new T.Vector4(0,0,0,-100))},terrain:{value:terrain},t:{value:0},night:{value:0},inside:{value:0}}
  const skin=new T.Mesh(cutGlobe(),
    new T.ShaderMaterial({vertexShader:globeVertex,fragmentShader:globeFragment,uniforms,transparent:true,depthWrite:true}))
  skin.renderOrder=2
  skin.frustumCulled=false
  parent.add(skin)
  return {skin,uniforms}
}
