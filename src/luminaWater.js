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
        float beam=pow(caustic,4.)*(.73+.27*wave);
        float haze=exp(-7.*dot(p-vec2(.32,.34),p-vec2(.32,.34)));
        float shafts=beam*exp(-p.y*3.7-13.*(x-.19)*(x-.19));
        float falloff=exp(-p.y*6.-9.*(p.x-.14)*(p.x-.14));
        float waterlight=noise(57.*x+noise(13.*x-t)+t);
        vec3 base=vec3(.0009,.003,.008)+vec3(.013,.053,.104)*haze;
        base+=vec3(.005,.024,.052)*exp(-9.*length(p-vec2(.63,.55)));
        base+=vec3(.41,.73,1.)*shafts*(.79+.44*waterlight);
        base+=vec3(.034,.092,.164)*falloff*(.58+.42*waterlight);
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
  for(let i=0;i<28;i++){
    const a=(random()-.5)*2.18
    const v=new T.Vector3(Math.sin(a),Math.cos(a),random()*1.7-.74).normalize()
    branch(new T.Vector3((random()-.5)*22,26+random()*13,(random()-.48)*46),v,47+random()*37,.57+random()*.69,3,i)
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
        p.x+=2.6*sin(uTime*.78+p.y*.068+p.z*.05);
        p.z+=3.*sin(p.x*.058-uTime*.7);
        v=vec3(uv,p.y+.09*p.z);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      uniform float uTime,uBeat,uGrow,charge;
      varying vec3 v;
      void main(){
        float wave=pow(.5+.5*sin(v.z*.103+.21*v.y-2.27*uTime),4.);
        float a=pow(max(0.,1.-abs(v.x)),1.27)*(.35+.45*wave+.2*uBeat+.1*charge+.05*uGrow);
        a*=smoothstep(25.,51.,v.z)*(1.-smoothstep(100.,144.,v.z));
        gl_FragColor=vec4(.72,.55,1.,1.)*a*.93;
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
        float scatter=(.49*f*f+.048*caul+.64*pow(f,6.))*smoothstep(-.95,-.18,local.y);
        float light=scatter*(.44+.11*pulse+.13*uBeat+.07*uGrow+.1*uNight+.16*charge);
        light*=.67+.33*thickness;
        vec3 tissue=mix(vec3(.48,.36,.98),vec3(.83,.69,1.),pulse);
        gl_FragColor=vec4(tissue*light*.7,.105*f);
      }`
  }))
  organ.material.forceSinglePass=true
  organ.position.set(7,78,6)
  organ.scale.set(79,65,61)
  organ.renderOrder=1.5
  body.add(organ)
}
