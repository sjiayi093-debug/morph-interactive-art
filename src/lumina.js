import * as T from 'three'

const {sin,cos,exp,PI,min,max,abs,hypot}=Math
const clamp=(x,a,b)=>min(b,max(a,x))
const SEG=36

const bellVert=`
uniform float uTime;
uniform float uBeat;
varying vec2 vUv;
varying vec3 vN;
varying vec3 vW;
varying vec3 vP;
void main(){
  vUv=uv;
  vec3 p=position;
  float ang=atan(p.z,p.x);
  float skirt=smoothstep(150.,10.,p.y);
  p.y+=sin(ang*5.+uTime*1.15)*7.5*skirt+sin(ang*10.-uTime*1.5)*2.6*skirt;
  p.xz+=normalize(p.xz+vec2(1e-4))*sin(ang*5.+uTime*1.15+1.2)*5.*skirt;
  p*=1.+uBeat*.022*sin(uTime*4.+p.y*.02);
  vP=p;
  vN=normalize(normalMatrix*normal);
  vec4 world=modelMatrix*vec4(p,1.);
  vW=world.xyz;
  gl_Position=projectionMatrix*viewMatrix*world;
}`
const bellFrag=`
uniform float uTime;
uniform float uBeat;
uniform float uWave;
varying vec2 vUv;
varying vec3 vN;
varying vec3 vW;
varying vec3 vP;
void main(){
  vec3 n=normalize(vN);
  vec3 view=normalize(cameraPosition-vW);
  float fres=pow(1.-abs(dot(n,view)),2.3);
  float ang=atan(vP.z,vP.x);
  float ribs=.5+.5*sin(ang*18.+sin(vP.y*.022+uTime*.8)*.9);
  float h=clamp(vP.y/262.,0.,1.);
  float rim=smoothstep(92.,-10.,vP.y);
  float inner=exp(-dot(vP.xz,vP.xz)/(150.*150.))*smoothstep(-20.,170.,vP.y);
  vec3 base=vec3(.46,.32,.95);
  vec3 lilac=vec3(.83,.73,1.0);
  vec3 aqua=vec3(.56,.82,1.0);
  vec3 col=mix(base,lilac,pow(h,1.5)*.55)+aqua*fres*.55;
  col+=lilac*ribs*(.12+.12*h)+lilac*rim*rim*.55;
  col+=lilac*inner*(.35+.55*uBeat);
  float wave=exp(-pow((h-uWave)*7.,2.))*uBeat;
  col+=vec3(.96,.92,1.)*wave*.55;
  col+=lilac*uBeat*.16*(.4+.6*ribs);
  float alpha=.14+.5*fres+.22*rim*rim+.14*ribs+.22*inner+uBeat*.10;
  gl_FragColor=vec4(col,clamp(alpha,.0,.94));
}`
const stringVert=`
varying vec2 vUv;
void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`
const stringFrag=`
uniform float uGlow;
uniform float uWave;
uniform float uTime;
uniform vec3 uColor;
varying vec2 vUv;
void main(){
  float edge=1.-abs(vUv.y*2.-1.);
  float core=pow(edge,3.0);
  float halo=pow(edge,1.15);
  float travel=exp(-pow((vUv.x-uWave)*6.5,2.))*uGlow;
  float breathe=.76+.24*sin(uTime*.9+vUv.x*4.+uColor.r*12.);
  vec3 col=mix(uColor,vec3(.99,.95,1.),core*.55+travel*.65);
  float glow=(.42+halo*.38+core*1.05+travel*1.5)*breathe;
  float a=clamp(glow*(.6+.4*uGlow),0.,1.);
  gl_FragColor=vec4(col*(1.15+travel*.9),a*.94);
}`
const mistVert=`
attribute float alpha;attribute float size;varying float vA;uniform float uPixelRatio;
void main(){vA=alpha;vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=size*uPixelRatio;}`
const mistFrag=`
varying float vA;
void main(){vec2 p=gl_PointCoord-.5;float r=length(p);if(r>.5)discard;float core=exp(-r*r*17.);float halo=(1.-smoothstep(0.,.5,r))*.35;gl_FragColor=vec4(vec3(.88,.8,1.)*(core+halo),(core*.9+halo)*vA);}`
function seeded(seed){
  let s=seed>>>0
  return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}
}

export function lumina(camera,sound){
  const scene=new T.Scene()
  const group=new T.Group()
  group.position.set(790,-445,0)
  scene.add(group)

  // Translucent bell dome.
  const profile=[[0,262],[48,256],[98,236],[150,200],[194,150],[222,92],[234,38],[226,4],[206,-10],[194,10]]
    .map(([r,y])=>new T.Vector2(r,y))
  const bellGeo=new T.LatheGeometry(profile,72)
  const bellMat=new T.ShaderMaterial({
    uniforms:{uTime:{value:0},uBeat:{value:0},uWave:{value:0}},
    vertexShader:bellVert,fragmentShader:bellFrag,
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide
  })
  const bell=new T.Mesh(bellGeo,bellMat)
  bell.renderOrder=3
  group.add(bell)
  // Inner glow and soft core.
  const coreMat=new T.MeshBasicMaterial({color:0xcdb8ff,transparent:true,opacity:.34,blending:T.AdditiveBlending,depthWrite:false})
  const core=new T.Mesh(new T.SphereGeometry(66,30,16),coreMat)
  core.position.set(0,116,0)
  core.renderOrder=1
  group.add(core)
  const subCore=new T.Mesh(new T.SphereGeometry(32,20,12),new T.MeshBasicMaterial({color:0xf1e8ff,transparent:true,opacity:.55,blending:T.AdditiveBlending,depthWrite:false}))
  subCore.position.set(0,128,0)
  subCore.renderOrder=2
  group.add(subCore)
  const rimRing=new T.Mesh(new T.TorusGeometry(222,2.2,6,120),new T.MeshBasicMaterial({color:0xd3baff,transparent:true,opacity:.42,blending:T.AdditiveBlending,depthWrite:false}))
  rimRing.rotation.x=PI/2
  rimRing.position.y=8
  group.add(rimRing)

  // Seven drifting tentacles below the bell.
  const tentacles=[]
  for(let k=0;k<7;k++){
    const ang=(k/7)*PI*2+.5,r=170+((k*23)%40)
    const sx=cos(ang)*r,sz=sin(ang)*r*.72, sy=6
    const pts=new Float32Array((SEG+1)*3)
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.BufferAttribute(pts,3).setUsage(T.DynamicDrawUsage))
    const line=new T.Line(geo,new T.LineBasicMaterial({color:k%2?0xcbb6ff:0x9fdcff,transparent:true,opacity:.46+.07*(k%3),blending:T.AdditiveBlending,depthWrite:false}))
    line.frustumCulled=false
    group.add(line)
    tentacles.push({pts,geo,sx,sy,sz,k,len:170+((k*41)%110)})
  }

  // Five luminous harp strings:
  // crossing any string with a pointing finger or mouse plucks a pentatonic note.
  const colors=[0xa9e6ff,0xb8d8ff,0xd3baff,0xe4bcff,0xffd6f2]
  const strings=[]
  for(let i=0;i<5;i++){
    const x=-176+i*88
    const top=new T.Vector3(x*.88,46-abs(x)*.08,42+cos(i*2.1)*12)
    const bottom=new T.Vector3(x*.82+sin(i*1.8)*14,-316-(i%2)*22,52+sin(i*1.3)*18)
    const count=(SEG+1)*2
    const positions=new Float32Array(count*3),uvs=new Float32Array(count*2),indices=[]
    for(let j=0;j<=SEG;j++){
      const t=j/SEG
      uvs[(j*2)*2]=t;uvs[(j*2)*2+1]=0
      uvs[(j*2+1)*2]=t;uvs[(j*2+1)*2+1]=1
      if(j<SEG){const a=j*2,b=a+1,c=a+2,d=a+3;indices.push(a,c,b,b,c,d)}
    }
    const geo=new T.BufferGeometry()
    geo.setIndex(indices)
    geo.setAttribute('position',new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage))
    geo.setAttribute('uv',new T.BufferAttribute(uvs,2))
    const mat=new T.ShaderMaterial({
      uniforms:{uTime:{value:0},uGlow:{value:0},uWave:{value:0},uColor:{value:new T.Color(colors[i])}},
      vertexShader:stringVert,fragmentShader:stringFrag,
      transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide
    })
    const mesh=new T.Mesh(geo,mat)
    mesh.frustumCulled=false
    mesh.renderOrder=6
    group.add(mesh)
    strings.push({i,geo,mat,mesh,top,bottom,strum:-1,glow:0,world:new Float32Array((SEG+1)*2)})
  }
  function stringCenter(s,t,time,out){
    const arc=sin(PI*t)
    const vib=s.strum>=0?exp(-s.strum*4.4)*sin(s.strum*44.+t*PI*2.2)*22*arc:0
    out.set(
      s.top.x+(s.bottom.x-s.top.x)*t+arc*((s.i-2)*5+(s.i-2)*2+14*sin(t*4.2+time*1.05+s.i*.9))+vib,
      s.top.y+(s.bottom.y-s.top.y)*t-arc*(5*sin(time*1.2+s.i*.8))+arc*4*sin(t*3.+time*.8+s.i),
      s.top.z+(s.bottom.z-s.top.z)*t+arc*(26+12*sin(t*3.6+time*1.35+s.i))
    )
    return out
  }
  const pa=new T.Vector3(),pb=new T.Vector3(),pc=new T.Vector3(),tan=new T.Vector3(),side=new T.Vector3(),zAxis=new T.Vector3(0,0,1)
  function updateStrings(time,dt){
    for(const s of strings){
      if(s.strum>=0){
        s.strum+=dt
        s.glow=exp(-s.strum*3.4)
        if(s.strum>1.5){s.strum=-1;s.glow=0}
      }
      const mat=s.mat.uniforms
      mat.uTime.value=time
      mat.uGlow.value=s.glow
      mat.uWave.value=s.strum>=0?min(1,s.strum/.55):1
      const pos=s.geo.attributes.position.array
      for(let j=0;j<=SEG;j++){
        const t=j/SEG
        stringCenter(s,t,time,pa)
        stringCenter(s,Math.min(1,t+.012),time,pb)
        stringCenter(s,Math.max(0,t-.012),time,pc)
        tan.subVectors(pb,pc).setZ(0)
        if(tan.lengthSq()<1e-8)tan.set(0,1,0)
        tan.normalize()
        side.crossVectors(tan,zAxis).normalize()
        const w=(7.2+3.2*s.glow)*(.55+.45*sin(PI*t)**.35)
        const k=j*2*3,h=w*.5
        pos[k]=pa.x+side.x*h;pos[k+1]=pa.y+side.y*h;pos[k+2]=pa.z+side.z*h
        pos[k+3]=pa.x-side.x*h;pos[k+4]=pa.y-side.y*h;pos[k+5]=pa.z-side.z*h
        s.world[j*2]=pa.x;s.world[j*2+1]=pa.y
      }
      s.geo.attributes.position.needsUpdate=true
    }
  }

  // Ambient motes and pluck sparkles.
  const rand=seeded(20261220)
  const AMBIENT=110
  const ambPos=new Float32Array(AMBIENT*3),ambSeed=[]
  for(let i=0;i<AMBIENT;i++){
    const p={x:(rand()-.5)*820,y:(rand()-.5)*560-60,z:(rand()-.5)*220,ph:rand()*6,sp:.25+rand()*.5}
    ambSeed.push(p)
    ambPos[i*3]=p.x;ambPos[i*3+1]=p.y;ambPos[i*3+2]=p.z
  }
  const ambGeo=new T.BufferGeometry()
  ambGeo.setAttribute('position',new T.BufferAttribute(ambPos,3).setUsage(T.DynamicDrawUsage))
  const ambient=new T.Points(ambGeo,new T.PointsMaterial({color:0xd3baff,size:3.2,sizeAttenuation:false,transparent:true,opacity:.55,blending:T.AdditiveBlending,depthWrite:false}))
  ambient.frustumCulled=false
  group.add(ambient)
  const POOL=110
  const poolPos=new Float32Array(POOL*3),poolAlpha=new Float32Array(POOL),poolSize=new Float32Array(POOL)
  const poolGeo=new T.BufferGeometry()
  poolGeo.setAttribute('position',new T.BufferAttribute(poolPos,3).setUsage(T.DynamicDrawUsage))
  poolGeo.setAttribute('alpha',new T.BufferAttribute(poolAlpha,1).setUsage(T.DynamicDrawUsage))
  poolGeo.setAttribute('size',new T.BufferAttribute(poolSize,1).setUsage(T.DynamicDrawUsage))
  const poolMat=new T.ShaderMaterial({
    uniforms:{uPixelRatio:{value:min(globalThis.devicePixelRatio||1,1.5)}},
    vertexShader:mistVert,fragmentShader:mistFrag,
    transparent:true,depthWrite:false,blending:T.AdditiveBlending
  })
  const pool=new T.Points(poolGeo,poolMat)
  pool.frustumCulled=false
  pool.renderOrder=8
  group.add(pool)
  const sparks=[]
  for(let i=0;i<POOL;i++)sparks.push({age:-1,life:0,vx:0,vy:0,vz:0,x:0,y:0,z:0,size:0,bright:0})
  let sp=0
  function emit(x,y,z,n=10){
    for(let k=0;k<n;k++){
      const s=sparks[sp];sp=(sp+1)%POOL
      const a=rand()*PI*2,v=26+rand()*90
      s.age=0;s.life=.55+rand()*.6;s.x=x;s.y=y;s.z=z+18
      s.vx=cos(a)*v;s.vy=sin(a)*v*.65+22+rand()*38;s.vz=(rand()-.5)*40
      s.size=2.4+rand()*4.2;s.bright=.5+rand()*.5
    }
  }

  let intent='IDLE',zoom=1,scale=1,handZoom=false,beat=0,waveT=0,plucks=0,time=0
  function pluckString(i,crossT=0.5,pan=null){
    const s=strings[i]
    if(!s)return
    s.strum=0;s.glow=1
    beat=1;waveT=0
    plucks++
    sound.pluck?.(i,pan??(i-2)*.32,.92)
    stringCenter(s,crossT,time,pa)
    emit(pa.x,pa.y,pa.z,12)
  }
  const wa=new T.Vector3(),wb=new T.Vector3()
  function pointerMove(point,previous,id){
    if(!point||!previous)return 0
    camera.updateMatrixWorld()
    unproject(previous,wa);unproject(point,wb)
    let hits=0
    for(const s of strings){
      if(s.strum>=0&&s.strum<.11)continue
      for(let j=0;j<SEG;j++){
        // string points are group-local; transform to world XY (translation + uniform zoom)
        const ax=group.position.x+s.world[j*2]*zoom,ay=group.position.y+s.world[j*2+1]*zoom
        const bx=group.position.x+s.world[j*2+2]*zoom,by=group.position.y+s.world[j*2+3]*zoom
        if(segIntersect(wa.x,wa.y,wb.x,wb.y,ax,ay,bx,by)){
          const crossT=(j+.5)/SEG
          pluckString(s.i,crossT,(s.i-2)*.3)
          hits++
          break
        }
      }
    }
    return hits
  }
  function unproject(point,out){
    return out.set(point.x*2-1,1-point.y*2,.5).unproject(camera)
  }
  function segIntersect(ax,ay,bx,by,cx,cy,dx,dy){
    const rx=bx-ax,ry=by-ay,sx=dx-cx,sy=dy-cy
    const den=rx*sy-ry*sx
    if(abs(den)<1e-9)return false
    const qx=cx-ax,qy=cy-ay
    const t=(qx*sy-qy*sx)/den,u=(qx*ry-qy*rx)/den
    return t>=0&&t<=1&&u>=0&&u<=1
  }
  function magnify(r,hand=false){
    handZoom=hand
    scale=clamp(scale*r,.78,1.36)
  }
  function reset(){
    zoom=scale=1;beat=0;waveT=0
    for(const s of strings){s.strum=-1;s.glow=0}
    for(const s of sparks)s.age=-1
    poolAlpha.fill(0)
  }
  function freeze(){scale=zoom}
  function setIntent(next){intent=next}
  function update(t,dt){
    time=t
    zoom+=(scale-zoom)*(1-exp(-dt*(handZoom?10:12)))
    beat*=exp(-dt*2.8)
    waveT=min(1,waveT+dt*.9)
    group.scale.setScalar(zoom)
    bell.rotation.y=sin(t*.2)*.08
    bellMat.uniforms.uTime.value=t
    bellMat.uniforms.uBeat.value=beat
    bellMat.uniforms.uWave.value=waveT
    coreMat.opacity=.28+.10*sin(t*1.3)+.18*beat
    core.scale.setScalar(1+.05*sin(t*1.7)+.10*beat)
    subCore.scale.setScalar(1+.06*sin(t*2.3+1)+.15*beat)
    rimRing.rotation.z=t*.1
    rimRing.scale.setScalar(1+.01*sin(t*1.4)+.03*beat)
    for(const tn of tentacles){
      const {pts,sx,sy,sz,k,len}=tn
      for(let j=0;j<=SEG;j++){
        const f=j/SEG
        pts[j*3]=sx*(1-f*.35)+sin(f*5.2+t*1.15+k)*16*f+sin(t*.6+k*.8)*5*f
        pts[j*3+1]=sy-f*len+sin(f*4.+t*1.3+k*1.4)*10*f
        pts[j*3+2]=sz*(1-f*.25)+cos(f*4.6+t*.95+k)*14*f
      }
      tn.geo.attributes.position.needsUpdate=true
    }
    updateStrings(t,dt)
    for(let i=0;i<AMBIENT;i++){
      const p=ambSeed[i]
      const y=((p.y+55+t*p.sp)%560)-280
      ambPos[i*3]=p.x+sin(t*.28+p.ph)*18
      ambPos[i*3+1]=y
      ambPos[i*3+2]=p.z+cos(t*.22+p.ph)*12
    }
    ambGeo.attributes.position.needsUpdate=true
    for(let i=0;i<POOL;i++){
      const s=sparks[i]
      if(s.age<0){poolAlpha[i]=0;continue}
      s.age+=dt
      if(s.age>=s.life){s.age=-1;poolAlpha[i]=0;continue}
      s.vy-=60*dt;s.vx*=1-1.6*dt;s.vz*=1-1.6*dt
      s.x+=s.vx*dt;s.y+=s.vy*dt;s.z+=s.vz*dt
      const f=s.age/s.life
      poolPos[i*3]=s.x;poolPos[i*3+1]=s.y;poolPos[i*3+2]=s.z
      poolAlpha[i]=s.bright*powFade(1-f)
      poolSize[i]=s.size*(1-f*.35)
    }
    poolGeo.attributes.position.needsUpdate=true
    poolGeo.attributes.alpha.needsUpdate=true
    poolGeo.attributes.size.needsUpdate=true
    sound.space?.(t,zoom,0)
  }
  function powFade(x){return x*x*Math.sqrt(Math.max(0,x))}
  reset()
  return {
    id:'lumina',scene,update,pointerMove,magnify,reset,freeze,setIntent,cancelFlight(){},
    rotate(){return false},
    get intent(){return intent},get busy(){return false},get opening(){return 1},
    get pose(){return {angle:0,zoom,bloom:1}},
    get plucks(){return plucks},pluckWord:'luminaPluck',strings,
    hasPull:false,handRotation:false,tips:['luminaPoint','luminaZoom'],baseHint:'luminaHover'
  }
}
