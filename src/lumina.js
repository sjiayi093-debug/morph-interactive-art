import * as T from 'three'

const {sin,cos,exp,PI,min,max,abs,hypot}=Math
const clamp=(x,a,b)=>min(b,max(a,x))
const SEG=36
const BASE=2,BODY_Y=.6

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
  float ribs=pow(.5+.5*sin(ang*72.+sin(vP.y*.03+uTime*.8)*.9),2.);
  float rad=length(vP.xz);
  float veins=pow(abs(sin(ang*11.+sin(rad*.045+vP.y*.02)*3.2+uTime*.15)),10.)*smoothstep(260.,20.,rad)*smoothstep(0.,160.,vP.y);
  float h=clamp(vP.y/262.,0.,1.);
  float rim=smoothstep(92.,-10.,vP.y);
  float inner=exp(-dot(vP.xz,vP.xz)/(150.*150.))*smoothstep(-20.,170.,vP.y);
  vec3 base=vec3(.20,.26,.9);
  vec3 lilac=vec3(.83,.73,1.0);
  vec3 aqua=vec3(.56,.82,1.0);
  vec3 col=mix(base,lilac,pow(h,1.5)*.4)+aqua*fres*.45;
  col+=lilac*ribs*(.07+.08*h)+aqua*rim*rim*.28;
  col+=lilac*inner*(.35+.55*uBeat)+vec3(.78,.5,1.)*(veins*1.3+inner*.5)*(.9+.6*uBeat);
  float wave=exp(-pow((h-uWave)*7.,2.))*uBeat;
  col+=vec3(.96,.92,1.)*wave*.55;
  col+=lilac*uBeat*.16*(.4+.6*ribs);
  float alpha=.06+.30*fres+.12*rim*rim+.10*ribs+.14*inner+.06*veins+uBeat*.08;
  gl_FragColor=vec4(col*.85,clamp(alpha,.0,.8));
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
  group.position.set(640,-410,0)
  scene.add(group)
  // Bell, glow and rim share one tilted body so the dome leans like the reference.
  const body=new T.Group()
  body.rotation.z=.2
  body.scale.set(1,BODY_Y,1)
  group.add(body)

  // Translucent bell dome.
  const profile=[[0,262],[48,256],[98,236],[150,200],[194,150],[222,92],[234,38],[226,4],[206,-10],[194,10]]
    .map(([r,y])=>new T.Vector2(r,y))
  const bellGeo=new T.LatheGeometry(new T.SplineCurve(profile).getPoints(90),96)
  const bellMat=new T.ShaderMaterial({
    uniforms:{uTime:{value:0},uBeat:{value:0},uWave:{value:0}},
    vertexShader:bellVert,fragmentShader:bellFrag,
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide
  })
  const bell=new T.Mesh(bellGeo,bellMat)
  bell.renderOrder=3
  body.add(bell)
  // Inner glow and soft core.
  const coreMat=new T.MeshBasicMaterial({color:0xb9a2ff,transparent:true,opacity:.05,blending:T.AdditiveBlending,depthWrite:false})
  const core=new T.Mesh(new T.SphereGeometry(66,30,16),coreMat)
  core.position.set(0,116,0)
  core.renderOrder=1
  body.add(core)
  const subCore=new T.Mesh(new T.SphereGeometry(32,20,12),new T.MeshBasicMaterial({color:0xe6dcff,transparent:true,opacity:.07,blending:T.AdditiveBlending,depthWrite:false}))
  subCore.position.set(0,128,0)
  subCore.renderOrder=2
  body.add(subCore)
  const rimRing=new T.Mesh(new T.TorusGeometry(222,2.2,6,120),new T.MeshBasicMaterial({color:0xb9a8ff,transparent:true,opacity:.16,blending:T.AdditiveBlending,depthWrite:false}))
  rimRing.rotation.x=PI/2
  rimRing.position.y=8
  body.add(rimRing)

  // Many fine tentacles sweep down and curve to the right under the bell, as in the reference.
  const curve=(th,b,t,L,out)=>{
    if(abs(b)<1e-4){out.x=cos(th)*L*t;out.y=sin(th)*L*t;return}
    out.x=L*(sin(th+b*t)-sin(th))/b
    out.y=-L*(cos(th+b*t)-cos(th))/b
  }
  const tentVert=`attribute float tw;varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`
  const tentFrag=`uniform vec3 uColor;uniform float uAlpha;varying vec2 vUv;
void main(){float e=1.-abs(vUv.y*2.-1.);float fade=smoothstep(0.,.08,vUv.x)*(1.-smoothstep(.55,1.,vUv.x)*.7);
  gl_FragColor=vec4(uColor*(.8+e),uAlpha*pow(e,1.4)*fade);}`
  function strip(){
    const count=(SEG+1)*2
    const positions=new Float32Array(count*3),uvs=new Float32Array(count*2),indices=[]
    for(let j=0;j<=SEG;j++){
      const t=j/SEG
      uvs[(j*2)*2]=t;uvs[(j*2)*2+1]=0
      uvs[(j*2+1)*2]=t;uvs[(j*2+1)*2+1]=1
      if(j<SEG){const a=j*2;indices.push(a,a+2,a+1,a+1,a+2,a+3)}
    }
    const geo=new T.BufferGeometry()
    geo.setIndex(indices)
    geo.setAttribute('position',new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage))
    geo.setAttribute('uv',new T.BufferAttribute(uvs,2))
    return geo
  }
  const tentacles=[],trand=seeded(77),cv={x:0,y:0}
  for(let k=0;k<60;k++){
    const sx=-90+trand()*250,sy=-20-trand()*34,sz=(trand()-.5)*90
    const th=-1.35+trand()*1.25
    const geo=strip()
    const mat=new T.ShaderMaterial({uniforms:{uColor:{value:new T.Color(k%3?0x9c8cff:0x78c4ff)},uAlpha:{value:.22+trand()*.4}},
      vertexShader:tentVert,fragmentShader:tentFrag,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide})
    const mesh=new T.Mesh(geo,mat)
    mesh.frustumCulled=false;mesh.renderOrder=5
    group.add(mesh)
    tentacles.push({geo,sx,sy,sz,k,th,b:(-.15-th)+(trand()-.5)*.6,len:300+trand()*420,wid:1.6+trand()*1.6,amp:8+trand()*18,fr:2.1+trand()*2.4,ph:trand()*6})
  }
  // Frilled oral arms: a few wide, folded ribbons hanging from under the bell.
  const armVert=`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`
  const armFrag=`uniform float uTime;varying vec2 vUv;
void main(){
  float e=1.-abs(vUv.y*2.-1.);
  float folds=.5+.5*sin(vUv.x*34.+uTime*.55+vUv.y*7.);
  float a=(.10+.4*pow(e,.8))*(.45+.55*folds)*(1.-vUv.x*.5)*smoothstep(0.,.16,vUv.x);
  vec3 col=mix(vec3(.5,.4,1.),vec3(.9,.82,1.),e*folds);
  gl_FragColor=vec4(col*1.1,a);
}`
  const arms=[]
  for(let k=0;k<5;k++){
    const count=(SEG+1)*2
    const positions=new Float32Array(count*3),uvs=new Float32Array(count*2),indices=[]
    for(let j=0;j<=SEG;j++){
      const t=j/SEG
      uvs[(j*2)*2]=t;uvs[(j*2)*2+1]=0
      uvs[(j*2+1)*2]=t;uvs[(j*2+1)*2+1]=1
      if(j<SEG){const a=j*2;indices.push(a,a+2,a+1,a+1,a+2,a+3)}
    }
    const geo=new T.BufferGeometry()
    geo.setIndex(indices)
    geo.setAttribute('position',new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage))
    geo.setAttribute('uv',new T.BufferAttribute(uvs,2))
    const mat=new T.ShaderMaterial({uniforms:{uTime:{value:0}},vertexShader:armVert,fragmentShader:armFrag,
      transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide})
    const mesh=new T.Mesh(geo,mat)
    mesh.frustumCulled=false
    mesh.renderOrder=4
    group.add(mesh)
    arms.push({geo,mat,k,x0:-70+k*46,len:200+k*22,wid:46+(k%3)*16})
  }

  // Five luminous strands: the brightest tentacles. Crossing one with a pointing finger or
  // the mouse plucks a pentatonic note; the light wave then runs back up to the bell.
  const colors=[0xa9e6ff,0xb8d8ff,0xd3baff,0xe4bcff,0xffd6f2]
  const strings=[]
  for(let i=0;i<5;i++){
    const th=-1.25+i*.17,dx=-sin(th),dy=cos(th)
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
    strings.push({i,geo,mat,mesh,sx:-20+i*34,sy:-40-i*6,sz:44,th,b:-.14-th,len:560+i*12,amp:16+i*3,ph:i*1.3,
      px:0,py:1,strum:-1,glow:0,hitT:.5,held:false,pull:0,pullT:.5,rel:0,world:new Float32Array((SEG+1)*2)})
  }
  function stringCenter(s,t,time,out){
    const vib=s.strum>=0?exp(-s.strum*4.4)*(sin(s.strum*44.+t*PI*2.2)*22*sin(PI*min(1,t*1.3))+s.rel*sin(PI*min(1,t*1.3))*cos(s.strum*44.)):0
    const pt=s.pullT,tent=s.held?(t<pt?t/pt:(1-t)/(1-pt)):0
    const off=sin(t*3.1+time*.9+s.ph)*s.amp*t+sin(t*5.3-time*1.3+s.i)*5*t+vib+tent*s.pull
    curve(s.th,s.b,t,s.len,cv)
    const nx=-sin(s.th+s.b*t),ny=cos(s.th+s.b*t)
    s.px=nx;s.py=ny
    out.set(s.sx+cv.x+nx*off,s.sy+cv.y+ny*off,s.sz+30*t+cos(t*3.4+time*.8+s.i)*7*t)
    return out
  }
  const waveDur=s=>.12+.5*s.hitT
  const pa=new T.Vector3(),pb=new T.Vector3(),pc=new T.Vector3(),tan=new T.Vector3(),side=new T.Vector3(),zAxis=new T.Vector3(0,0,1)
  function updateStrings(time,dt){
    for(const s of strings){
      if(s.held)s.glow=.45+min(.5,abs(s.pull)/200)
      else if(s.strum>=0){
        s.strum+=dt
        s.glow=exp(-s.strum*3.4)
        if(s.strum>1.5){s.strum=-1;s.glow=0;s.rel=0}
      }
      const mat=s.mat.uniforms
      mat.uTime.value=time
      mat.uGlow.value=s.glow
      mat.uWave.value=s.held?1:s.strum>=0?s.hitT*(1-min(1,s.strum/waveDur(s))):1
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
        const w=(3.2+2.6*s.glow)*(1-.55*t)*(.35+.65*min(1,t*7))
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
  const ambPos=new Float32Array(AMBIENT*3),ambSeed=[],ambOx=new Float32Array(AMBIENT),ambOy=new Float32Array(AMBIENT)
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

  const baseY=group.position.y
  let intent='IDLE',zoom=1,scale=1,handZoom=false,beat=0,waveT=0,plucks=0,time=0
  let echoes=0,pushes=0,pulls=0
  const cursor={x:0,y:0,until:-1},arrivals=[]
  let phrase=[],echoQ=[],lastPluck=-1e9,scatter=0,dustLive=false
  let pushT=-1,ringDone=true,pushCool=-1e9,fistAt=null,fistArmed=true,grab=null
  // Light wave: leaves the plucked point, runs up the string, then lights the bell.
  function pluckString(i,crossT=0.5,pan=null,o={}){
    const s=strings[i]
    if(!s)return
    s.strum=0;s.glow=1;s.hitT=clamp(crossT,.05,1);s.rel=o.rel||0
    if(o.echo)echoes++
    else{
      plucks++;lastPluck=time
      phrase.push({i,at:time,crossT})
      if(phrase.length>8)phrase.shift()
    }
    beat=max(beat,.25)
    arrivals.push({at:time+waveDur(s),k:o.echo?.55:1})
    sound.pluck?.(i,pan??(i-2)*.32,o.strength??(o.echo?.5:.92),o.lift||0)
    stringCenter(s,crossT,time,pa)
    emit(pa.x,pa.y,pa.z,o.echo?5:12)
    if(!o.echo&&dustLive){
      scatter=.6
      for(let k=0;k<7;k++)rain(cursor.x+(rand()-.5)*60,cursor.y+(rand()-.5)*30,30)
    }
  }
  function rain(x,y,z){
    const s=sparks[sp];sp=(sp+1)%POOL
    s.age=0;s.life=.7+rand()*.5;s.x=x;s.y=y;s.z=z
    s.vx=(rand()-.5)*30;s.vy=-(24+rand()*55);s.vz=(rand()-.5)*20
    s.size=2+rand()*3;s.bright=.5+rand()*.4
  }
  function ring(){
    for(let k=0;k<30;k++){
      const s=sparks[sp];sp=(sp+1)%POOL
      const a=k/30*PI*2
      s.age=0;s.life=.9+rand()*.4
      s.x=cos(a)*215;s.y=4+sin(a)*10;s.z=18+sin(a)*140
      s.vx=cos(a)*(100+rand()*40);s.vy=-18-rand()*45;s.vz=sin(a)*55
      s.size=3.2+rand()*3.4;s.bright=.7+rand()*.3
    }
  }
  // Fist: the bell contracts, a ring of light jets out, the jellyfish glides up and settles back.
  function push(){
    if(pushT>=0||time<pushCool||grab)return false
    pushT=0;ringDone=false;pushCool=time+3;pushes++
    sound.crystal?.('pulse')
    return true
  }
  function sample(hands,ms){
    const h=hands[0]
    if(hands.length!==1||!h||h.missing||h.pinched||grab){fistAt=null;return}
    if(h.form?.curled&&h.form.amount<.30){
      fistAt??=ms
      if(fistArmed&&ms-fistAt>=300){fistArmed=false;push()}
    }else{
      fistAt=null
      if(h.form?.amount>.55)fistArmed=true
    }
  }
  const wa=new T.Vector3(),wb=new T.Vector3()
  function pointerMove(point,previous,id){
    if(point){
      camera.updateMatrixWorld()
      unproject(point,wb)
      cursor.x=(wb.x-group.position.x)/(zoom*BASE);cursor.y=(wb.y-group.position.y)/(zoom*BASE);cursor.until=time+.7
    }
    if(!point||!previous||grab)return 0
    unproject(previous,wa);unproject(point,wb)
    let hits=0
    for(const s of strings){
      if(s.strum>=0&&s.strum<.11)continue
      for(let j=0;j<SEG;j++){
        // string points are group-local; transform to world XY (translation + uniform zoom)
        const ax=group.position.x+s.world[j*2]*zoom*BASE,ay=group.position.y+s.world[j*2+1]*zoom*BASE
        const bx=group.position.x+s.world[j*2+2]*zoom*BASE,by=group.position.y+s.world[j*2+3]*zoom*BASE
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
  function nearest(x,y){
    let best={i:-1,t:.5,d:1e9}
    for(const s of strings)for(let j=0;j<=SEG;j++){
      const d=hypot(group.position.x+s.world[j*2]*zoom*BASE-x,group.position.y+s.world[j*2+1]*zoom*BASE-y)
      if(d<best.d)best={i:s.i,t:j/SEG,d}
    }
    return best
  }
  function pinchDown(d){
    if(d.source!=='hand'||grab||pushT>=0||!d.point)return false
    camera.updateMatrixWorld()
    unproject(d.point,wa)
    const h=nearest(wa.x,wa.y)
    if(h.i<0||h.d>56*zoom*BASE)return false
    const s=strings[h.i]
    const k=zoom*BASE
    grab={id:d.id,i:h.i,p0:((wa.x-group.position.x)*s.px+(wa.y-group.position.y)*s.py)/k}
    s.held=true;s.pull=0;s.pullT=clamp(h.t,.12,.88);s.hitT=h.t;s.strum=-1
    return true
  }
  function pinchMove(d){
    if(!grab||d.id!==grab.id||!d.point)return
    camera.updateMatrixWorld()
    unproject(d.point,wa)
    const g=strings[grab.i],k=zoom*BASE
    g.pull=clamp(((wa.x-group.position.x)*g.px+(wa.y-group.position.y)*g.py)/k-grab.p0,-110,110)
  }
  function pinchUp(d){
    if(!grab||(d&&d.id!==grab.id))return
    const s=strings[grab.i],dist=abs(s.pull),at=s.pullT,pull=s.pull
    s.held=false;s.pull=0
    grab=null
    if(dist<14){s.glow=0;return}
    pulls++
    pluckString(s.i,at,null,{lift:min(7,dist/110*7),strength:.6+.4*dist/110,rel:pull*.8})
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
    grab=null;pushT=-1;ringDone=true;fistAt=null;fistArmed=true
    phrase=[];echoQ=[];arrivals.length=0;scatter=0;cursor.until=-1
    group.position.y=baseY;body.scale.set(1,BODY_Y,1)
    for(const s of strings){s.strum=-1;s.glow=0;s.held=false;s.pull=0;s.rel=0}
    ambOx.fill(0);ambOy.fill(0)
    for(const s of sparks)s.age=-1
    poolAlpha.fill(0)
  }
  function freeze(){scale=zoom}
  function setIntent(next){intent=next}
  function update(t,dt){
    time=t
    dustLive=t<cursor.until
    scatter=max(0,scatter-dt)
    for(let k=arrivals.length-1;k>=0;k--){
      if(t>=arrivals[k].at){beat=max(beat,arrivals[k].k);waveT=0;arrivals.splice(k,1)}
    }
    // Melody echo: after about two idle seconds the bell replays the last few notes.
    if(!echoQ.length&&!grab&&phrase.length>=2&&t-lastPluck>2){
      const take=phrase.slice(-8);let at=t
      echoQ=take.map((n,k)=>{if(k)at+=clamp(n.at-take[k-1].at,.14,.5);return {i:n.i,crossT:n.crossT,at}})
      phrase=[]
    }
    while(echoQ.length&&t>=echoQ[0].at){const n=echoQ.shift();pluckString(n.i,n.crossT,null,{echo:true})}
    if(pushT>=0){
      pushT+=dt
      const p=pushT,c=p<.3?sin(p/.3*PI/2):exp(-(p-.3)*3.2)*cos((p-.3)*9)
      body.scale.set(1-.16*c,BODY_Y*(1+.14*c),1-.16*c)
      if(p>=.3&&!ringDone){ringDone=true;ring();beat=1}
      const q=clamp((p-.25)/2.3,0,1)
      group.position.y=baseY+36*sin(q*PI)
      if(p>2.7){pushT=-1;group.position.y=baseY;body.scale.set(1,BODY_Y,1)}
    }
    zoom+=(scale-zoom)*(1-exp(-dt*(handZoom?10:12)))
    beat*=exp(-dt*2.8)
    waveT=min(1,waveT+dt*.9)
    group.scale.setScalar(zoom*BASE)
    bell.rotation.y=sin(t*.2)*.08
    body.rotation.z=.2+sin(t*.35)*.025
    bellMat.uniforms.uTime.value=t
    bellMat.uniforms.uBeat.value=beat
    bellMat.uniforms.uWave.value=waveT
    coreMat.opacity=.05+.02*sin(t*1.3)+.14*beat
    core.scale.setScalar(1+.05*sin(t*1.7)+.10*beat)
    subCore.scale.setScalar(1+.06*sin(t*2.3+1)+.15*beat)
    rimRing.rotation.z=t*.1
    rimRing.scale.setScalar(1+.01*sin(t*1.4)+.03*beat)
    for(const tn of tentacles){
      const {sx,sy,sz,th,b,len,amp,fr,ph,wid}=tn
      const pts=tn.geo.attributes.position.array
      for(let j=0;j<=SEG;j++){
        const f=j/SEG
        curve(th+sin(t*.35+ph)*.05,b,f,len,cv)
        const wob=sin(f*fr+t*.7+ph)*amp*f
        const nx=-sin(th+b*f),ny=cos(th+b*f),h=wid*(1-.5*f)*.5
        const x=sx+cv.x+nx*wob,y=sy+cv.y+ny*wob,z=sz+cos(f*3+t*.6+ph)*12*f,k=j*6
        pts[k]=x-nx*h;pts[k+1]=y-ny*h;pts[k+2]=z
        pts[k+3]=x+nx*h;pts[k+4]=y+ny*h;pts[k+5]=z
      }
      tn.geo.attributes.position.needsUpdate=true
    }
    for(const a of arms){
      const pos=a.geo.attributes.position.array
      a.mat.uniforms.uTime.value=t
      for(let j=0;j<=SEG;j++){
        const f=j/SEG
        const cx=a.x0+sin(f*4+t*.8+a.k)*20*f+f*70
        const cy=-8-f*a.len+sin(f*7+t*1.1+a.k*2)*6*f
        const cz=20+cos(f*3+t*.7+a.k)*18*f
        const h=a.wid*(.45+.55*sin(PI*min(1,f*1.15)))*(1-.3*f)*(1+.25*sin(f*14+t*1.4+a.k))*.5
        const k=j*6
        pos[k]=cx-h;pos[k+1]=cy;pos[k+2]=cz
        pos[k+3]=cx+h;pos[k+4]=cy;pos[k+5]=cz
      }
      a.geo.attributes.position.needsUpdate=true
    }
    updateStrings(t,dt)
    for(let i=0;i<AMBIENT;i++){
      const p=ambSeed[i]
      const y=((p.y+55+t*p.sp)%560)-280
      const bx=p.x+sin(t*.28+p.ph)*18
      let tx=0,ty=0
      if(dustLive){
        const dx=cursor.x-bx,dy=cursor.y-y,d=hypot(dx,dy)
        if(d<170){const k=1-d/170,m=scatter>0?-.9:.6;tx=dx*k*m;ty=dy*k*m}
      }
      const e=1-exp(-dt*(dustLive?6:2.2))
      ambOx[i]+=(tx-ambOx[i])*e;ambOy[i]+=(ty-ambOy[i])*e
      ambPos[i*3]=bx+ambOx[i]
      ambPos[i*3+1]=y+ambOy[i]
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
    sample,pinchDown,pinchMove,pinchUp,push,blossom(v){return v<.13?push():false},
    rotate(){return false},
    get intent(){return intent},get busy(){return false},get opening(){return 1},
    get pose(){return {angle:0,zoom,bloom:1}},
    toWorld(lx,ly){return {x:group.position.x+lx*zoom*BASE,y:group.position.y+ly*zoom*BASE}},
    get plucks(){return plucks},get echoes(){return echoes},get pushes(){return pushes},get pulls(){return pulls},get pushing(){return pushT>=0},pluckWord:'luminaPluck',strings,
    hasPull:false,handRotation:false,tips:['luminaPoint','luminaPull','luminaFist','luminaZoom'],baseHint:'luminaHover'
  }
}
