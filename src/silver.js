import * as T from 'three'

// An analytic studio reflected by the current surface normals. Strip lights
// and flags live in reflection space, independent of the black backdrop.
const vertexShader=`
varying vec3 vN;
varying vec3 vP;
varying vec2 vUv;
void main(){
 vUv=uv;
 vP=(modelMatrix*vec4(position,1.)).xyz;
 vN=normalMatrix*normal;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`
export const silverLighting=`
uniform float satin;
uniform float phase;
uniform float drift;
uniform vec3 preview;
uniform float detail;
uniform float charge;
uniform float echo;
uniform vec2 echoCenter;
uniform float echoR;
uniform float echoW;
uniform float opacity;
float soft(float x,float span){return exp2(-x*x/(span*span));}
float card(float x,float width,float blur){return 1.-smoothstep(width,width+blur,abs(x));}
vec3 studio(vec3 r,float blur){
 float a=dot(r,vec3(.26,.86,-.44));
 float b=dot(r,vec3(.87,-.45,.17));
 float c=dot(r,vec3(.58,.31,.75));
 float d=dot(r,vec3(.27,.48,.835));
 // Broad satin fill under long, bright softboxes with dark gaps.
 float t=.042+.22*soft(a-.24,.53)+.128*soft(b+.56,.42);
 t+=.20*soft(c+.12,.56)*smoothstep(-.64,.38,r.y);
 t*=1.-.67*soft(b-.38,.34);
 t+=.18*soft(a-.58,.22+blur)+.13*soft(r.x+.17,.34+blur);
 t+=.93*card(a-.63,.029,.048+blur)*smoothstep(-.48,.42,b);
 t+=.18*soft(b+.67,.18+blur)*smoothstep(-.55,.4,r.z);
 t+=.92*card(b+.71,.041,.059+blur)*smoothstep(-.45,.51,r.z);
 t+=.27*soft(c+.66,.15+blur)*smoothstep(.15,.98,-r.z);
 t+=.57*card(c+.655,.034,.043+blur)*smoothstep(-.39,.24,-r.y);
 t+=.72*soft(d-.29,.037+blur)*smoothstep(-.19,.53,r.x);
 t+=.11*soft(d-.34,.115+blur)*smoothstep(-.11,.6,r.x);
 t+=.21*soft(a+.51,.086+blur)*smoothstep(-.35,.52,r.x);
 t+=.76*soft(a+.65,.048+blur)*smoothstep(-.52,.02,-r.x);
 t+=.63*soft(b-.91,.039+blur);
 t+=.32*soft(r.x-.08,.032+blur)*smoothstep(-.34,.25,r.y);
 t+=.42*soft(r.y-.12,.013+blur)*smoothstep(.26,.83,-r.x);
 t+=.79*soft(d+.88,.027+blur);
 t+=.23*soft(d+.83,.09+blur);
 t+=.31*soft(c-.85,.014+blur);
 t+=.54*soft(dot(r,vec3(.12,.88,-.46))+.016,.093+blur)*smoothstep(-.76,.06,r.z);
 t+=.18*soft(d-.79,.017+blur)*smoothstep(-.25,.14,r.y);
 t*=1.-.36*soft(d+.13,.37);
 t*=1.-.26*soft(b+.18,.18);
 vec3 col=vec3(.967,.959,1.)*t;
 col+=vec3(.13,.09,.028)*soft(a+.23,.14)*smoothstep(-.18,.85,-r.z);
 col+=vec3(.01,.02,.035)*soft(b-.55,.19);
 return col;
}
vec3 silverLight(vec3 vN,vec3 vP,vec2 vUv){
 vec3 n=normalize(vN);
 if(n.z<0.) n=-n;
 float u=vUv.x,v=vUv.y;
 float border=min(1.-u,min(v,1.-v));
 float edge=detail*(1.-smoothstep(0.,.024,border));
 vec3 eye=normalize(vec3((vP.xy-vec2(770.,-470.))*.00024,-1.));
 vec3 r=reflect(eye,n);
 float fres=pow(1.-clamp(dot(n,-eye),0.,1.),3.);
 float blur=.014+satin*.108;
 // Move the reflected strip-light rig, never the global brightness.
 float tilt=drift*(.55+.45*u);
 r.yz=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*r.yz;
 vec3 col=studio(r,blur);
 vec3 shade=vec3(.128,.127,.14)+.49*vec3(.87,.87,.94)*soft(r.y-r.x*.28-.24,.72);
 col=mix(col,shade,satin*.84);
 float flutes=v+.036*sin(u*5.4+phase)+.01*sin(11.*u+phase+6.*v);
 float grain=.45*sin(181.*flutes)+.27*cos(373.*flutes+u)+.14*sin(632.*flutes);
 col+=detail*(.009+.018*satin)*grain;
 col+=vec3(.20,.20,.23)*detail*soft(r.y-.17,.46)*soft(r.x-.35,.75)*(1.-satin);
 float cusp=soft(dot(r,vec3(.9,-.27,-.33))-.61,.12);
 float grazing=smoothstep(.25,.94,1.-n.z);
 float film=(.025+.4*edge+.4*fres+.77*grazing*detail)*cusp;
 film+=.31*soft(r.x+.46,.13)*soft(r.z+.29,.43)*detail;
 film+=.38*soft(r.y-.39,.14)*soft(r.z+.28,.27)*detail;
 film*=.26+.43*smoothstep(.11,.44,abs(r.z));
 film*=1.+charge*1.45;
 // Neutral silver sheen: keep the polished-metal glints but drop the
 // thin-film rainbow phase so petals stay liquid silver.
 float filmSheen=.5+.5*cos(28.*r.y+19.*r.x+phase);
 col+=film*(.04+.30*filmSheen)*vec3(.86,.89,.95);
 float lip=detail*(1.-smoothstep(.0,.11,border));
 col+=vec3(.23,.12,.01)*soft(r.z+.22,.105)*(lip+fres);
 col+=vec3(.06,.11,.28)*soft(r.z+.05,.09)*(lip+fres);
 col+=.33*lip*soft(r.x+.29,.045);
 col*=1.-.21*soft(r.y-.2,.104)*lip;
 float warm=detail*soft(length(vP.xy-vec2(573.,-567.)),164.);
 float vein=soft(r.y-r.x*.28-.24,.72);
 col+=warm*vec3(.179,.127,.044)*(.5+.5*r.y)*(1.+charge*.7);
 col+=charge*(.085+.10*vein)*vec3(.88,.92,.98);
 col*=mix(1.,.57+.43*smoothstep(0.,.42,u),detail);
 col+=fres*vec3(.18,.17,.15)+edge*(.115+.15*r.y);
 col+=.22*detail*(1.-smoothstep(0.,.004,border));
 col*=.92;
 col*=.69+.31*smoothstep(.09,.42,col.g);
 col+=vec3(.106,.08,.026)*soft(r.x-.27,.26)*warm;
 col+=.20*detail*soft(border-.024,.005)*smoothstep(-.12,.9,r.y);
 col=mix(col,col*vec3(.86,.86,.93)+.08*soft(r.y-.2,.2),satin*.38);
 col=min(col,vec3(.69))+.30*(1.-exp(-3.25*max(vec3(0.),col-.69)));
 col*=.91+.09*smoothstep(-170.,120.,vP.z);
 col+=vec3(.006,.003,0.);
 col=mix(col,vec3(.043,.047,.064),.43*detail*(1.-smoothstep(-126.,94.,vP.z))*(1.-satin));
 // A local silver glint follows the sheet's ribs and rolls off at its margins.
 if(preview.z>0.){
   vec2 d=(vUv-preview.xy)*vec2(5.3,6.8);
   float sheen=exp2(-dot(d,d)*1.65)*(.42+.58*soft(d.y+.18*d.x,.38));
   col=mix(col,vec3(.965,.976,1.),preview.z*sheen*.31);
 }
 if(echo>0.){
  float ed=length(vP.xy-echoCenter);
  float ew=max(echoW,12.);
  float ring=exp(-((ed-echoR)/ew)*((ed-echoR)/ew));
  float wake=soft(ed-echoR,ew*2.4);
  col+=echo*(.95*ring+.16*wake)*vec3(.94,.97,1.);
 }
 col=clamp(col,.025,.997);
 return col;
}`
const fragmentShader=`
varying vec3 vN;
varying vec3 vP;
varying vec2 vUv;
${silverLighting}
void main(){
 gl_FragColor=vec4(silverLight(vN,vP,vUv),opacity);
}`
export function silver(satin=0,phase=0,detail=1) {
  return new T.ShaderMaterial({uniforms:{preview:{value:new T.Vector3()},drift:{value:0},satin:{value:satin},phase:{value:phase},detail:{value:detail},
      charge:{value:0},echo:{value:0},echoCenter:{value:new T.Vector2()},echoR:{value:0},echoW:{value:40},opacity:{value:1}},
    vertexShader,fragmentShader,side:T.DoubleSide})
}
