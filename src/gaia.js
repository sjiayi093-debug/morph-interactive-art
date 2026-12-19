import * as T from 'three'

const {sin,cos,exp,PI,min,max,abs}=Math
const clamp=(x,a,b)=>min(b,max(a,x))

const shellVert=`
varying vec3 vN;
varying vec3 vW;
varying vec3 vP;
void main(){
  vP=position;
  vN=normalize(normalMatrix*normal);
  vec4 world=modelMatrix*vec4(position,1.);
  vW=world.xyz;
  gl_Position=projectionMatrix*viewMatrix*world;
}`
const shellFrag=`
uniform float uTime;
uniform float uBeat;
varying vec3 vN;
varying vec3 vW;
varying vec3 vP;
void main(){
  vec3 n=normalize(vN);
  vec3 view=normalize(cameraPosition-vW);
  if(dot(n,view)<0.) n=-n;
  float fres=pow(1.-clamp(dot(n,view),0.,1.),2.1);
  vec3 r=reflect(-view,n);
  float band1=pow(.5+.5*sin(r.y*10.+r.x*4.4+uTime*.32+vP.y*.012),5.);
  float band2=pow(.5+.5*sin(r.x*8.-r.z*6.+uTime*.21+vP.z*.01),7.);
  float sweep=pow(.5+.5*sin(r.x*3.2-r.z*2.2+uTime*.4+1.3),18.);
  vec3 ice=vec3(.30,.68,.96);
  vec3 pale=vec3(.78,.94,1.0);
  vec3 col=vec3(.015,.05,.09)+ice*(.16+.42*band1)+pale*(.62*band2+.85*sweep);
  col+=ice*fres*1.15+pale*fres*.35;
  float vein=pow(.5+.5*sin(vP.y*.034+uTime*.55+sin(vP.x*.02+vP.z*.015)*2.2),12.);
  col+=pale*vein*(.30+.35*uBeat);
  col+=pale*uBeat*.10*(.35+.65*fres);
  float alpha=.055+.58*fres+.16*band1+.10*band2+.25*sweep+vein*.12;
  gl_FragColor=vec4(col,clamp(alpha*(.85+.2*uBeat),0.,.95));
}`
const coreFrag=`
uniform float uTime;
uniform float uBeat;
varying vec3 vN;
varying vec3 vW;
varying vec3 vP;
void main(){
  vec3 n=normalize(vN);
  vec3 view=normalize(cameraPosition-vW);
  float rim=pow(1.-clamp(abs(dot(n,view)),0.,1.),2.4);
  float swirl=sin(vP.y*.045+uTime*.9+sin(vP.x*.03+uTime*.6)*2.1)*.5+.5;
  float bands=pow(.5+.5*sin(vP.y*.085-uTime*1.25+vP.x*.018),4.);
  vec3 deep=vec3(.03,.14,.26);
  vec3 ice=vec3(.44,.82,1.0);
  vec3 col=mix(deep,ice,.25+.55*swirl+.35*bands)+vec3(.75,.95,1.)*rim*.85;
  col*=1.+.45*uBeat*sin(uTime*4.+vP.y*.05);
  gl_FragColor=vec4(col,clamp(.55+.35*rim+.2*bands,0.,1.));
}`

export function gaia(camera,sound){
  const scene=new T.Scene()
  const pivot=new T.Group()
  pivot.position.set(720,-472,0)
  scene.add(pivot)
  const orbit=new T.Group()
  pivot.add(orbit)

  const shellMat=new T.ShaderMaterial({
    uniforms:{uTime:{value:0},uBeat:{value:0}},
    vertexShader:shellVert,fragmentShader:shellFrag,
    transparent:true,depthWrite:false,side:T.DoubleSide
  })
  const coreMat=new T.ShaderMaterial({
    uniforms:{uTime:{value:0},uBeat:{value:0}},
    vertexShader:shellVert,fragmentShader:coreFrag,
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide
  })

  // Outer faceted crystal shell with luminous edges.
  const shellSpin=new T.Group()
  orbit.add(shellSpin)
  const shellGeo=new T.IcosahedronGeometry(266,3)
  const shell=new T.Mesh(shellGeo,shellMat)
  shell.renderOrder=3
  shellSpin.add(shell)
  const shellEdges=new T.LineSegments(new T.EdgesGeometry(shellGeo,1),
    new T.LineBasicMaterial({color:0xbfeaff,transparent:true,opacity:.30,blending:T.AdditiveBlending,depthWrite:false}))
  shellEdges.renderOrder=4
  shellSpin.add(shellEdges)
  // Inner glow and living mantle.
  const coreSpin=new T.Group()
  orbit.add(coreSpin)
  const mantle=new T.Mesh(new T.IcosahedronGeometry(158,2),coreMat)
  mantle.geometry.computeVertexNormals()
  mantle.renderOrder=1
  coreSpin.add(mantle)
  const coreSphere=new T.Mesh(new T.SphereGeometry(62,32,18),new T.MeshBasicMaterial({color:0xdff5ff,transparent:true,opacity:.85,blending:T.AdditiveBlending,depthWrite:false}))
  coreSphere.renderOrder=2
  coreSpin.add(coreSphere)
  const innerWire=new T.LineSegments(new T.EdgesGeometry(new T.IcosahedronGeometry(118,1)),
    new T.LineBasicMaterial({color:0x8fe0ff,transparent:true,opacity:.22,blending:T.AdditiveBlending,depthWrite:false}))
  coreSpin.add(innerWire)

  // Tilted crystal rings and orbiting motes.
  const ringMat=new T.MeshBasicMaterial({color:0xa6e6ff,transparent:true,opacity:.30,blending:T.AdditiveBlending,depthWrite:false})
  const ringMat2=new T.MeshBasicMaterial({color:0xd8f4ff,transparent:true,opacity:.20,blending:T.AdditiveBlending,depthWrite:false})
  const ringA=new T.Group()
  orbit.add(ringA)
  const torusA=new T.Mesh(new T.TorusGeometry(338,2.1,8,180),ringMat)
  torusA.rotation.x=1.16;torusA.rotation.z=.28
  ringA.add(torusA)
  const ringB=new T.Group()
  orbit.add(ringB)
  const torusB=new T.Mesh(new T.TorusGeometry(392,1.25,6,200),ringMat2)
  torusB.rotation.x=1.36;torusB.rotation.z=-.52
  ringB.add(torusB)
  // Motes tracing two inclined orbits.
  const orbits=[]
  function motes(count,radius,tiltX,tiltZ,size,opacity){
    const geo=new T.BufferGeometry(),arr=new Float32Array(count*3),seeds=[]
    for(let i=0;i<count;i++)seeds.push({a:i/count*PI*2,r:radius*(.93+.14*Math.sin(i*7.3)),y:(Math.sin(i*3.1)*14)})
    geo.setAttribute('position',new T.BufferAttribute(arr,3).setUsage(T.DynamicDrawUsage))
    const pts=new T.Points(geo,new T.PointsMaterial({color:0xd6f4ff,size,sizeAttenuation:false,transparent:true,opacity,blending:T.AdditiveBlending,depthWrite:false}))
    const g=new T.Group()
    g.rotation.x=tiltX;g.rotation.z=tiltZ
    g.add(pts);orbit.add(g)
    orbits.push({arr,seeds,geo,speed:.07+.03*Math.sin(radius),phase:radius})
  }
  motes(70,338,1.16,.28,3.2,.72)
  motes(54,392,1.36,-.52,2.4,.5)

  // Floating crystal shards circling the shell.
  const shardGroup=new T.Group()
  orbit.add(shardGroup)
  const shards=[]
  for(let i=0;i<11;i++){
    const m=new T.Mesh(new T.OctahedronGeometry(1,0),shellMat)
    const a=i/11*PI*2,baseR=352+((i*53)%70)
    m.scale.set(7+((i*17)%10),20+((i*31)%24),7+((i*13)%8))
    m.rotation.set(i*1.3,i*.7,i*.4)
    m.renderOrder=5
    shardGroup.add(m)
    shards.push({m,a,r:baseR,y:sin(i*2.1)*120,speed:.055+.02*cos(i*1.7),spin:.25+((i%4)*.12)})
  }
  // Star dust across the scene.
  {
    const N=170,geo=new T.BufferGeometry(),arr=new Float32Array(N*3)
    for(let i=0;i<N;i++){
      const a=i*2.399963,r=430+((i*97)%330),y=((i*57)%700)-350
      arr[i*3]=cos(a)*r;arr[i*3+1]=y;arr[i*3+2]=sin(a)*r-180
    }
    geo.setAttribute('position',new T.BufferAttribute(arr,3))
    const dust=new T.Points(geo,new T.PointsMaterial({color:0xa6e6ff,size:2,sizeAttenuation:false,transparent:true,opacity:.42,blending:T.AdditiveBlending,depthWrite:false}))
    scene.add(dust)
  }

  let intent='IDLE'
  let angle=0,turn=0,tilt=0,tiltTarget=0,zoom=1,scale=1,handZoom=false,beat=0
  function rotate(d){
    turn=clamp(turn+d,-Math.PI*4,Math.PI*4)
    beat=max(beat,min(1,.35+abs(d)*2.2))
  }
  function drag(dx,dy=0){
    turn=clamp(turn+dx*4.4,-Math.PI*4,Math.PI*4)
    tiltTarget=clamp(tiltTarget+dy*2.0,-.62,.62)
    beat=max(beat,min(1,.5+abs(dx)*3))
  }
  function magnify(r,hand=false){
    handZoom=hand
    scale=clamp(scale*r,.72,1.55)
    beat=max(beat,.55)
  }
  function reset(){
    turn=0;angle=Math.atan2(Math.sin(angle),Math.cos(angle))
    tilt=tiltTarget=0;scale=zoom=1;beat=.35
  }
  function freeze(){turn=angle;scale=zoom;tiltTarget=tilt}
  function setIntent(next){intent=next}
  function pose(dt){
    const spin=clamp((turn-angle)*(1-exp(-dt*7.5)),-dt*4.2,dt*4.2)
    angle+=spin
    tilt+=(tiltTarget-tilt)*(1-exp(-dt*7))
    zoom+=(scale-zoom)*(1-exp(-dt*(handZoom?10:12)))
    beat*=exp(-dt*3.1)
    orbit.rotation.y=angle
    orbit.rotation.x=tilt
    orbit.scale.setScalar(zoom)
  }
  function update(t,dt){
    pose(dt)
    shellMat.uniforms.uTime.value=t
    coreMat.uniforms.uTime.value=t
    shellMat.uniforms.uBeat.value=beat
    coreMat.uniforms.uBeat.value=beat
    shellSpin.rotation.y+=dt*(.05+beat*.08)
    shellSpin.rotation.x=sin(t*.17)*.08
    coreSpin.rotation.y-=dt*(.10+beat*.12)
    coreSpin.rotation.z=sin(t*.23)*.12
    coreSphere.scale.setScalar(1+.08*sin(t*1.6)+.12*beat)
    innerWire.rotation.y+=dt*.07
    ringA.rotation.y=t*.11
    ringA.rotation.z=sin(t*.19)*.08
    ringB.rotation.y=-t*.085
    ringB.rotation.z=sin(t*.16+1)*.07
    for(const o of orbits){
      const a=t*o.speed+o.phase
      for(let i=0;i<o.seeds.length;i++){
        const s=o.seeds[i],ang=s.a+a
        o.arr[i*3]=cos(ang)*s.r
        o.arr[i*3+1]=s.y+sin(ang*2+o.phase)*8
        o.arr[i*3+2]=sin(ang)*s.r
      }
      o.geo.attributes.position.needsUpdate=true
    }
    shardGroup.rotation.y=t*.035
    for(const s of shards){
      const a=s.a+t*s.speed
      s.m.position.set(cos(a)*s.r,s.y+sin(t*.6+s.a*2)*26,sin(a)*s.r)
      s.m.rotation.x+=dt*s.spin*.4
      s.m.rotation.y+=dt*s.spin
    }
    sound.space?.(t,zoom,0)
  }
  return {
    id:'gaia',scene,update,rotate,drag,magnify,reset,freeze,setIntent,cancelFlight(){},
    get intent(){return intent},get busy(){return false},get opening(){return 1},
    get pose(){return {angle,zoom,bloom:1,tilt}},
    hasPull:false,handRotation:true,tips:['gaiaRotate','gaiaZoom'],baseHint:'gaiaDrag'
  }
}
