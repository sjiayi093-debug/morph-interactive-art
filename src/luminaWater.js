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
        float t=uTime*.067;
        vec2 delta=p-vec2(.35,.32);
        float haze=exp(-dot(delta,delta)*7.);
        float x=(p.x-.28*p.y+.07)/(1.+p.y*.95);
        float caustic=noise(16.*x+t)*.44+noise(x*47.-t)*.26+noise(x*105.+t*.51)*.20+noise(310.*x-t)*.10;
        float shaft=pow(caustic,4.)*exp(-p.y*4.1)*exp(-19.*(x-.18)*(x-.18));
        vec3 base=vec3(.0006,.002,.006)+vec3(.018,.07,.138)*haze;
        base+=vec3(.008,.031,.069)*exp(-8.*length(p-vec2(.75,.6)));
        base+=vec3(.4,.68,1.)*shaft*.97;
        base+=vec3(.035,.071,.138)*exp(-p.y*5.5-7.*p.x);
        vec2 cell=p*vec2(85.,48.);
        vec2 seed=floor(cell);
        float id=seed.x+seed.y*85.;
        float grain=random(id);
        vec2 dust=fract(cell)-vec2(random(id+12.),random(id+386.));
        float sparkle=exp(-dot(dust,dust)*377.)*(.72+.28*sin(.72*uTime+id));
        base+=vec3(.37,.58,1.)*sparkle*smoothstep(.72,1.,grain)*(.129+.14*haze+shaft);
        base+=vec3(.017,.112,.20)*exp(-p.y*2.33-1.25*p.x)+vec3(.11,.3,.45)*shaft;
        base*=.8+.2*smoothstep(1.,.3,length(p-vec2(.55,.45))); // soft, wide darkening toward the corners
        base=mix(base,vec3(.002,.004,.016)+base*vec3(.22,.117,.21)+vec3(.047,.012,.098)*haze,uNight);
        base+=vec3(.07,.095,.21)*uTide*haze;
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
      float focus=abs(position.z)/115.;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      gl_PointSize=diameter*(2.18+focus*2.25);
      intensity=(.57+diameter*.098)*(1.-focus*.71);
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
        v.x+=(random()-.5)*.66;v.z+=(random()-.5)*.55
        v.y+=(random()-.44)*.3
        v.normalize()
        p.addScaledVector(v,len*.1)
        indices.push(prev,prev+1,k,k,prev+1,k+1)
      }
      prev=k
      const w=width*(1.-.81*f)
      side.set(-v.y,v.x,0).normalize()
      for(const a of [-1,1]){
        positions.push(p.x+side.x*a*w,p.y+side.y*a*w,p.z)
        params.push(a,phase)
      }
      if(level>0&&(i===4||i===8)){
        const turn=(i===4?-1:1)*(.37+random()*.64)
        branch(p,v.clone().applyAxisAngle(new T.Vector3(0,0,1),turn),len*.59,width*.63,level-1,phase+turn)
      }
    }
  }
  for(let i=0;i<28;i++){
    const a=(random()-.5)*2.3
    const v=new T.Vector3(Math.sin(a),Math.cos(a),random()*1.7-.74).normalize()
    branch(new T.Vector3((random()-.5)*25,19+random()*10,(random()-.48)*40),v,39+random()*35,.74+random()*.72,3,i)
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
        v=vec3(uv,p.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      uniform float uTime,uBeat,uGrow,charge;
      varying vec3 v;
      void main(){
        float wave=pow(.5+.5*sin(v.z*.12+v.y-2.1*uTime),3.);
        float a=pow(max(0.,1.-abs(v.x)),1.63)*(.32+.42*wave+.29*uBeat+.15*charge+.09*uGrow);
        a*=smoothstep(5.,37.,v.z)*(1.-smoothstep(78.,114.,v.z));
        gl_FragColor=vec4(.77,.53,1.,1.)*a;
      }`
  }))
  veins.material.forceSinglePass=true
  veins.renderOrder=2
  body.add(veins)
  const glow=new T.Mesh(new T.PlaneGeometry(310,268),new T.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,premultipliedAlpha:true,blending:T.AdditiveBlending,
    vertexShader:`varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`
    uniform float uTime,uBeat,uGrow,uNight,charge;
    varying vec2 q;
    void main(){
      vec2 p=q;
      p.x+=.022*sin(13.*p.y+.63*uTime)+.018*cos(17.*p.y-.51*uTime);
      p.y*=.76;
      p.x*=1.08+.15*cos(12.*p.y+uTime*.77);
      float a=dot(p,p);
      float pool=.29*exp(-a*15.)+.42*exp(-a*65.)+.29*exp(-a*276.);
      pool*=1.-smoothstep(.32,.5,max(abs(q.x),abs(q.y)));
      pool*=.74+.12*sin(uTime*1.13)+.38*uBeat+.16*uGrow+.12*uNight+.18*charge;
      gl_FragColor=vec4(.78,.54,1.,1.)*pool;
    }`
  }))
  glow.position.set(11,49,0)
  glow.renderOrder=1
  body.add(glow)
}
