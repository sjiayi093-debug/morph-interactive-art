import * as T from 'three'

// Draw in camera space, behind the moving animal. The radiance is generated
// analytically from shaft directions, attenuation and suspended matter.
export function deepWater(scene,uniforms){
  const water=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    depthWrite:false,depthTest:false,uniforms,
    vertexShader:`varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,.9999,1.);}`,
    fragmentShader:`
      varying vec2 q;
      uniform float uTime,uNight,uTide;
      float random(float v){return fract(sin(mod(v,1531.)*73.632)*6453.7);}
      float noise(float x){
        float a=floor(x),u=fract(x);
        return mix(random(a),random(a+1.),u*u*(3.-2.*u));
      }
      void main(){
        vec2 p=vec2(q.x,1.-q.y);
        float t=uTime*.065;
        // Light fans out from the broken surface at upper left. The broad
        // penumbra changes more slowly than the bright folds within it.
        float x=(p.x-.34*p.y+.067)/(1.+p.y*.83);
        float caustic=noise(x*17.+.71*t)*.39+noise(x*43.-t)*.29
          +noise(x*103.+1.12*t)*.21+noise(x*286.-.63*t)*.11;
        float wave=sin(x*35.+.58*sin(t*4.+x*11.)+t*1.8);
        float shaftsFine=noise(190.*x+1.45*t)*.6+noise(368.*x-.47*t)*.4;
        float beam=pow(caustic,3.6)*(.76+.24*wave)*(.55+.83*shaftsFine);
        // Fine streaks split and briefly rejoin as the surface moves.
        float ripple=noise(x*52.+noise(12.*x-.49*t)+t*.97);
        beam+=.32*pow(ripple,5.)*shaftsFine*(.72+.28*sin(x*34.+t));
        float haze=exp(-7.*dot(p-vec2(.32,.34),p-vec2(.32,.34)));
        float shafts=beam*exp(-p.y*3.07-21.*(x-.21)*(x-.21));
        float falloff=exp(-p.y*6.-9.*(p.x-.14)*(p.x-.14));
        float waterlight=noise(57.*x+noise(13.*x-t)+t);
        vec3 base=vec3(.0009,.003,.008)+vec3(.013,.053,.104)*haze;
        base+=vec3(.005,.024,.052)*exp(-9.*length(p-vec2(.63,.55)));
        base+=vec3(.34,.68,1.)*shafts*(.74+.56*waterlight);
        base+=vec3(.021,.057,.084)*pow(shaftsFine,3.)*exp(-p.y*3.-18.*(x-.19)*(x-.19));
        base+=vec3(.035,.115,.196)*falloff*(.58+.42*waterlight);
        base+=vec3(.021,.079,.155)*exp(-p.y*2.66-1.75*p.x);
        base=mix(base,vec3(.001,.003,.013)+base*vec3(.26,.18,.29)+vec3(.018,.008,.068)*haze,uNight);
        base+=vec3(.06,.095,.205)*uTide*haze;
        gl_FragColor=vec4(base,1.);
      }`
  }))
  water.frustumCulled=false;water.renderOrder=-20
  scene.add(water)
}

export function motes(geometry,count,random){
  const size=new Float32Array(count)
  for(let i=0;i<count;i++)size[i]=1.1+random()**3*5.4
  geometry.setAttribute('diameter',new T.BufferAttribute(size,1))
  const mat=new T.ShaderMaterial({uniforms:{strength:{value:1}},
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,premultipliedAlpha:true,
    vertexShader:`
    attribute float diameter;
    varying float intensity;
    void main(){
      float focus=abs(position.z-18.)/139.;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      gl_PointSize=diameter*(1.7+focus*focus*2.8);
      intensity=(.52+diameter*.083)*(1.-focus*.86);
    }`,
    fragmentShader:`
    uniform float strength;
    varying float intensity;
    void main(){
      vec2 p=gl_PointCoord-.5;
      gl_FragColor=vec4(.5,.72,1.,1.)*(strength*intensity*exp(-18.*dot(p,p)));
    }`
  })
  return new T.Points(geometry,mat)
}

// Forked, tapering capillaries inside the mantle. Each branch is a spatial
// curve; its light propagates outward from the feeding point.
export function medulla(body,uniforms,random){
  const positions=[],params=[],indices=[]
  function branch(start,dir,len,width,level,phase){
    const p=start.clone(),v=dir.clone(),side=new T.Vector3()
    for(let i=0,prev=0;i<=10;i++){
      const k=positions.length/3,f=i/10
      if(i){
        v.x+=(random()-.5)*.68;v.z+=(random()-.5)*.57
        v.y+=(random()-.44)*.38
        v.normalize()
        p.addScaledVector(v,len*.1)
        indices.push(prev,prev+1,k,k,prev+1,k+1)
      }
      prev=k
      const w=width*(1.-.68*f)
      side.set(-v.y,v.x,0).normalize()
      for(const a of [-1,1]){
        positions.push(p.x+side.x*a*w,p.y+side.y*a*w,p.z)
        params.push(a,phase)
      }
      if(level>0&&(i===4||i===8)){
        const turn=(i===4?-1:1)*(.37+random()*.64)
        branch(p,v.clone().applyAxisAngle(new T.Vector3(0,0,1),turn),len*.61,width*.69,level-1,phase+turn)
      }
    }
  }
  for(let i=0;i<34;i++){
    const a=(random()-.5)*2.31
    const v=new T.Vector3(Math.sin(a),Math.cos(a),random()*1.7-.74).normalize()
    branch(new T.Vector3(9+(random()-.5)*23,38+random()*17,(random()-.48)*51),v,44+random()*34,.67+random()*.78,3,i)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(params,2))
  g.setIndex(indices)
  const veins=new T.Mesh(g,new T.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,premultipliedAlpha:true,
    vertexShader:`
      uniform float uTime;
      varying vec3 v;
      void main(){
        vec3 p=position;
        p.x=1.16*p.x+2.6*sin(uTime*.78+p.y*.068+p.z*.05)+1.1*sin(p.z*.14+p.y*.26-uTime*.42);
        p.z+=3.*sin(p.x*.058-uTime*.7);
        v=vec3(uv,p.y+.09*p.z);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      uniform float uTime,uBeat,uGrow,charge;
      varying vec3 v;
      void main(){
        float wave=pow(.5+.5*sin(v.z*.103+.21*v.y-2.27*uTime),4.);
        float a=pow(max(0.,1.-abs(v.x)),1.15)*(.37+.54*wave+.2*uBeat+.1*charge+.05*uGrow);
        a*=smoothstep(42.,67.,v.z)*(1.-smoothstep(101.,134.,v.z));
        gl_FragColor=vec4(.74,.50,1.,1.)*a;
      }`
  }))
  veins.material.forceSinglePass=true
  veins.renderOrder=2
  body.add(veins)
  // Lobed gastric tissue surrounds the rising canals. Its radial folds have
  // a real back surface, and compress with the same parent as the two walls.
  const organ=new T.Mesh(new T.SphereGeometry(1,112,48),new T.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,side:T.DoubleSide,premultipliedAlpha:true,
    vertexShader:`
      varying vec3 local;
      varying float thickness;
      uniform float uTime,uBeat;
      void main(){
        vec3 p=position;
        float a=atan(p.z,p.x+.00001);
        float s=sin(5.*a+1.6*p.y+.62*sin(p.y*5.+uTime*.53));
        float fold=cos(11.*a+2.4*p.y-.54*uTime);
        float lobe=.85+.112*s+.043*fold+.045*sin(uTime*1.18)+.08*uBeat;
        local=p;
        thickness=lobe;
        p.xz*=lobe*(.81+.12*p.y);
        p.y+=.055*fold*(1.-abs(p.y));
        p.x+=.09*p.y;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      uniform float uTime,uBeat,uGrow,uNight,charge;
      varying vec3 local;
      varying float thickness;
      void main(){
        float f=abs(local.z);
        float caul=exp2(-pow(6.*abs(f-.3),2.));
        float pulse=.52+.48*cos(5.*local.y-uTime*1.33+thickness);
        float core=exp2(-6.*local.x*local.x-3.8*(local.y+.08)*(local.y+.08));
        float scatter=(.54*f*f+.04*caul+.55*pow(f,6.)+.28*core)*smoothstep(-.98,-.27,local.y);
        float light=scatter*(.49+.135*pulse+.13*uBeat+.07*uGrow+.1*uNight+.16*charge);
        light*=.67+.33*thickness;
        vec3 tissue=mix(vec3(.56,.36,1.),vec3(.83,.67,1.),.53*pulse+.28*core);
        gl_FragColor=vec4(tissue*light*.88,.12*f);
      }`
  }))
  organ.material.forceSinglePass=true
  organ.position.set(12,78,6)
  organ.scale.set(83,62,61)
  organ.renderOrder=1.5
  body.add(organ)

  // A fluted manubrium continues the centre of the bell into the oral
  // folds. Both ends taper optically into the adjoining soft tissue.
  const throat=new T.Mesh(new T.PlaneGeometry(1,1,144,60),new T.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,side:T.DoubleSide,premultipliedAlpha:true,
    vertexShader:`
      uniform float uTime;
      varying vec3 eye;
      varying vec2 param;
      void main(){
        float u=uv.y,angle=uv.x*6.2831853,t=uTime*.84-u*6.1;
        float ribs=sin(9.*angle+.57*sin(t)+.63*sin(2.*angle+t));
        float seam=sin(17.*angle+u*5.3+1.3*ribs);
        float r=(12.+25.*u*u+1.55*cos(t))*(1.+.23*ribs+.086*seam);
        float a=angle+.155*sin(t*.89)+.14*sin(t+3.*angle);
        vec3 p=vec3(cos(a)*r+13.-11.*u+4.1*sin(t)+5.*sin(7.*u+.32*uTime)*sin(3.14159*u),
                    83.-125.*u+6.*ribs*u,
                    sin(a)*r+26.+u*15.);
        param=vec2(angle,u);
        vec4 v=modelViewMatrix*vec4(p,1.);
        eye=v.xyz;
        gl_Position=projectionMatrix*v;
      }`,
    fragmentShader:`
      uniform float uTime,uBeat,charge,uNight;
      varying vec2 param;
      varying vec3 eye;
      void main(){
        float a=param.x,u=param.y;
        float t=uTime*.87-u*7.2;
        float grazing=1.-abs(normalize(cross(dFdx(eye),dFdy(eye))).z);
        float thread=sin(a*13.+1.51*sin(5.*a+t)+.39*sin(19.*u+a*4.-uTime));
        float path=pow(.5+.5*thread,8.);
        float caul=pow(.5+.5*cos(t+2.*a),3.);
        float f=smoothstep(0.,.25,u)*(1.-smoothstep(.41,1.,u));
        float light=(.104+.29*path+.142*grazing*grazing+.084*caul)*f;
        vec3 tint=mix(vec3(.54,.38,1.),vec3(.83,.69,1.),path*.57+.31*caul);
        gl_FragColor=vec4(tint*light*(.89+.15*uBeat+.07*charge+.24*uNight),.09*f);
      }`
  }))
  throat.material.forceSinglePass=true
  throat.renderOrder=2.1
  body.add(throat)
  return organ.position
}
