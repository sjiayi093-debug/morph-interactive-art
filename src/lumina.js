import {play} from './metrics.js'
import * as T from 'three'
import {bloom} from './luminaBloom.js'
import {mantle} from './luminaBell.js'
import {deepWater,motes,medulla} from './luminaWater.js'
import {drapery,follow,STRANDS} from './luminaSilk.js'

const {sin,cos,exp,PI,min,max,abs,hypot}=Math
const clamp=(x,a,b)=>min(b,max(a,x))
const SEG=36
const BASE=2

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
  float crossUV=vUv.y*2.-1.;
  float d=abs(crossUV);
  float a=vUv.x;
  float wave=(a-uWave)*10.;
  float travel=exp(-wave*wave)*uGlow;
  float phase=a*30.-uTime*1.1+uColor.g*17.;
  float glint=pow(.5+.5*sin(phase+.68*sin(.52*phase+uColor.r)),4.);
  // Keep the luminous core at the exact centre of the picked strip.
  float width=(1.17-.29*a)+.11*glint+.075*sin(phase*.66);
  float core=exp2(-d*d*251./(width*width));
  float halo=exp2(-d*d*5.3);
  float fade=smoothstep(.036,.143,a)*(1.-smoothstep(.75,1.,a));
  float flow=sin(a*62.+uColor.r*18.-uTime*1.36);
  float fringe=exp2(-pow(abs(crossUV-.41*flow)*4.,2.));
  float sheath=exp2(-d*d*2.6)*glint;
  float hue=.5+.5*sin(a*28.+uTime*.2);
  vec3 c=mix(uColor,vec3(.71,.91,1.),.21+core*.37);
  c+=vec3(.26,.37,.51)*fringe*glint;
  vec3 shimmer=mix(vec3(.57,.4,.98),vec3(.23,.72,1.),hue);
  float filament=exp2(-pow(abs(crossUV-.33*flow)*12.,2.));
  vec3 extra=shimmer*(fringe*.21*glint+.145*sheath+.039*halo+filament*.19*glint)*smoothstep(0.,.26,1.-d);
  float light=core*(.715+.215*glint)+halo*(.035+.139*glint+travel*.85);
  gl_FragColor=vec4((c*light+extra)*fade*(1.+uGlow*.54+travel),1.);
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
  group.position.set(640,-468,0)
  scene.add(group)
  let gmul=1,ZK=BASE
  const home={x:640,y:-468}
  const body=new T.Group()
  body.rotation.order='ZXY'
  group.add(body)
  const uniforms={}
  for(const key of ['uTime','uBeat','uWave','uNight','uGrow','uTide','uTideR','charge']){
    uniforms[key]={value:0}
  }
  const radiance=bloom(group,uniforms)
  const bell=mantle(body,uniforms)
  const core=medulla(body,uniforms,seeded(310))
  deepWater(scene,uniforms)
  const silk=drapery(group,body,bell,uniforms,seeded(77),core)
  const {tentacles}=silk

  // Five luminous strands: the brightest tentacles. Crossing one with a pointing finger or
  // the mouse plucks a pentatonic note; the light wave then runs back up to the bell.
  const colors=[0x9986d8,0x77caff,0xb8a5fc,0xc3afff,0x8bddff]
  const strings=[]
  for(let i=0;i<5;i++){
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
      premultipliedAlpha:true,
      transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide
    })
    mat.forceSinglePass=true
    const mesh=new T.Mesh(geo,mat)
    mesh.frustumCulled=false
    mesh.renderOrder=6
    group.add(mesh)
    strings.push({i,geo,mat,mesh,ph:i*1.3,
      kx:0,ky:0,sx:0,sy:0,svx:0,svy:0,px:0,py:1,strum:-1,glow:0,hitT:.5,held:false,pull:0,pullT:.5,rel:0,world:new Float32Array((SEG+1)*2)})
  }
  const idleAmplitude=.6,restLength=.92,stretchAmplitude=.70
  // Rest poses in seconds of the original wave. For each string maximize
  // projected root-to-tip distance in steady flow over the 400π s cycle
  // (root.y = 38, drift = STRANDS.baseX/baseY). Never advance the live clock.
  const extendedPose=[757.53152,272.59294,1044.30831,559.41941,574.07366]
  // Minimum projected reaches of the five steady-flow tip waves in b6f9031
  // over the same cycle, before any steering, stirring or pulling.
  const minReach=[577.53138939,545.48066106,523.92678667,514.2432114,517.12815816]
  const extensionRange=.6524626752 // 0.92 × 0.92 × 0.98 × 0.92 × 0.95 × 0.90 above minReach.
  const restWave=new T.Vector3()
  function stringWave(s,t,time,out){
    const lag=time*.78-t*5.3+s.ph
    return out.set(17*sin(lag)*t,
      (21*cos(lag*1.25)+10*sin(lag-8*t)+5*sin(time*1.49-.6-t*5))*t
        +sin(t*PI)*3.8*sin(lag*1.2-15*t),
      sin(t*4-time*.66+s.i)*27*t)
  }
  // Fixed root-to-tip axis of each extended pose in the viewing plane.
  const strandPoses=strings.map(s=>{
    const i=s.i,x0=(i-2)*26,x3=446+i*34,y3=-325+i*87
    const tip=stringWave(s,1,extendedPose[i],restWave)
    const axis=new T.Vector2(x3-x0+STRANDS.baseX+tip.x,y3+STRANDS.baseY+tip.y)
    const reach=restLength*axis.length()
    return {x0,x3,y3,axis:axis.normalize(),reach,tip:tip.clone(),trim:0}
  })
  function updateExtension(s,time){
    const pose=strandPoses[s.i],{axis,reach,tip}=pose
    const wave=stringWave(s,1,time,restWave).sub(tip).multiplyScalar(idleAmplitude)
    const along=reach+stretchAmplitude*(wave.x*axis.x+wave.y*axis.y)
    const across=wave.y*axis.x-wave.x*axis.y
    const length=hypot(along,across)
    const target=length-(1-extensionRange)*max(0,length-minReach[s.i])
    // Preserve lateral sway exactly. Only the axial component changes.
    pose.trim=along-Math.sqrt(max(0,target*target-across*across))
  }
  function stringCenter(s,t,time,out){
    const vib=s.strum>=0?exp(-s.strum*4.4)*(sin(s.strum*44.+t*PI*2.2)*22*sin(PI*min(1,t*1.3))+s.rel*sin(PI*min(1,t*1.3))*cos(s.strum*44.)):0
    const pt=s.pullT,tent=s.held?(t<pt?t/pt:(1-t)/(1-pt)):0
    const i=s.i,v=1-t,b=3*v*v*t,c=3*v*t*t,d=t*t*t
    const x1=-138+i*57,y1=-201+i*21,x2=54+i*53,y2=-351+i*41
    const {x0,x3,y3,axis,trim}=strandPoses[i]
    stringWave(s,t,extendedPose[i],restWave)
    stringWave(s,t,time,out).sub(restWave).multiplyScalar(idleAmplitude)
    // Reduce just the axial oscillation. Leave sideways and depth motion intact.
    const k=t**2.8,offset=vib+tent*s.pull
    const axial=(out.x*axis.x+out.y*axis.y)*(stretchAmplitude-1)-trim*k
    const {root}=silk
    // Shorten the resting shape about its own anchor, including steady current.
    // Add swimming drag, stirring and direct pulls at their original strength.
    const x=x0*(v*v-1)+x1*b+x2*c+x3*d+restWave.x+STRANDS.baseX*k
    const y=y1*b+y2*c+y3*d+restWave.y+STRANDS.baseY*k
    return out.set(
      root.x+x0+restLength*x+out.x+axis.x*axial+s.px*offset+(s.kx+s.sx-STRANDS.baseX)*k,
      root.y+(38-root.y)*t+restLength*y+out.y+axis.y*axial+s.py*offset+(s.ky+s.sy-STRANDS.baseY)*k,
      root.z+42+restLength*restWave.z+out.z)
  }
  // Fingertip marker on a held strand: bright dot and a dashed halo ring.
  const markPos=new Float32Array(6),markAlpha=new Float32Array(2),markSize=new Float32Array(2)
  const markGeo=new T.BufferGeometry()
  markGeo.setAttribute('position',new T.BufferAttribute(markPos,3).setUsage(T.DynamicDrawUsage))
  markGeo.setAttribute('alpha',new T.BufferAttribute(markAlpha,1).setUsage(T.DynamicDrawUsage))
  markGeo.setAttribute('size',new T.BufferAttribute(markSize,1).setUsage(T.DynamicDrawUsage))
  const markMat=new T.ShaderMaterial({uniforms:{uPixelRatio:{value:min(globalThis.devicePixelRatio||1,1.5)},uTime:{value:0}},
    vertexShader:mistVert+'',
    fragmentShader:`varying float vA;uniform float uTime;
      void main(){vec2 p=gl_PointCoord-.5;float r=length(p);
        float dot_=exp(-r*r*70.)*step(vA,1.5);
        float ang=atan(p.y,p.x)+uTime*.8;
        float ring=smoothstep(.04,.0,abs(r-.44))*step(.5,fract(ang*3.1831))*step(1.5,vA);
        float a=(dot_+ring*.6)*min(1.,vA);
        if(a<.01)discard;
        gl_FragColor=vec4(vec3(.72,.95,1.)*a,a);}`,
    transparent:true,depthWrite:false,blending:T.AdditiveBlending})
  const marker=new T.Points(markGeo,markMat)
  marker.frustumCulled=false;marker.renderOrder=9;marker.visible=false
  group.add(marker)
  function updateMarker(time){
    const s=strings.find(x=>x.held)
    marker.visible=!!s
    if(!s)return
    stringCenter(s,s.pullT,time,pa)
    for(let k=0;k<2;k++){markPos[k*3]=pa.x;markPos[k*3+1]=pa.y;markPos[k*3+2]=pa.z+20}
    markAlpha[0]=.9;markSize[0]=24          // glowing point
    markAlpha[1]=2.4;markSize[1]=74         // dashed ring (alpha>1.5 selects ring)
    markMat.uniforms.uTime.value=time
    markGeo.attributes.position.needsUpdate=markGeo.attributes.alpha.needsUpdate=markGeo.attributes.size.needsUpdate=true
  }
  const waveDur=s=>.12+.5*s.hitT
  const pa=new T.Vector3(),pb=new T.Vector3(),pc=new T.Vector3(),tan=new T.Vector3(),side=new T.Vector3(),zAxis=new T.Vector3(0,0,1)
  function updateStrings(time,dt){
    for(const s of strings)updateExtension(s,time)
    updateMarker(time)
    for(const s of strings){
      s.kx*=exp(-dt*1.4);s.ky*=exp(-dt*1.4)
      if(s.held)s.glow=.45+min(.5,abs(s.pull)/200)
      else if(s.strum>=0){
        s.strum+=dt
        s.glow=exp(-s.strum*3.4)
        if(s.strum>1.5){s.strum=-1;s.glow=0;s.rel=0}
      }
      const mat=s.mat.uniforms
      mat.uTime.value=time
      mat.uGlow.value=s.glow
      mat.uWave.value=s.held?s.pullT:s.strum>=0?s.hitT*(1-min(1,s.strum/waveDur(s))):1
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
        const w=(15.6+4*s.glow)*(1-.36*t)*(.44+.56*min(1,t*8))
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
  const ambient=motes(ambGeo,AMBIENT,seeded(822))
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
  let echoes=0,pulls=0,stirs=0,tides=0,nights=0,pulses=0,eaten=0,stage=0
  const cursor={x:0,y:0,until:-1},arrivals=[],flow={x:0,y:0,dx:0,dy:0,until:-1}
  let phrase=[],echoQ=[],dustLive=false,flowOn=false,grab=null,steer=null
  let pulseOpen=true,closedAt=null,sq=0,sqT=0,reb=0,combo=0,lastPulse=-1e9,pulseCool=-1e9,nightAt=-1e9,nightCool=-1e9,growAnim=0
  const vel={x:0,y:0}
  let idleAge=0,swim=0,turn=0,effort=0,growthWave=-1,zoomTime=-1e9,collectionTone=-1e9
  let focus=null,gather=null,dwellAfter=0,chain=0,lastNote=-1,lastAt=-9
  let depthNote=0,storedZoom=0
  function dropFocus(){
    focus=gather=null
    for(const f of food){f.follow=false;f.brushed=null}
  }
  function hover(point,source){
    if(steer||grab||tideT>=0||time<dwellAfter)return
    if(focus&&source!==focus.source)dropFocus()
    if(!focus||source!==focus.source||hypot(point.x-focus.x0,point.y-focus.y0)>.016){
      focus={point,source,since:time,x0:point.x,y0:point.y}
    }
    focus.point=point
  }
  function gatherStep(dt){
    if(!focus)return
    toLocal(focus.point,pl)
    if(!gather&&time-focus.since>GATHER_WAIT){
      // A still fingertip on any empty spot calls every free light;
      // the bell itself stays free for steering and pulses.
      const anywhere=focus.source==='hand'
      if(anywhere&&bell.contains(pl.x,pl.y))return
      let count=0
      for(const f of food)if(!f.state&&(anywhere||hypot(pl.x-f.x,pl.y-f.y)<96)){
        f.follow=true;count++
      }
      if(!count)return
      play('gather',false,focus.source)
      gather={x:pl.x,y:pl.y,at:time,hand:focus.source==='hand'}
      sound.crystal?.('gravity',0,true)
    }
    if(!gather)return
    const e=1-exp(-dt*21)
    gather.x+=(pl.x-gather.x)*e;gather.y+=(pl.y-gather.y)*e
    for(const f of food){
      if(f.state)continue
      if(hypot(gather.x-f.x,gather.y-f.y)<69)f.follow=true
      if(!f.follow)continue
      const a=f.ph+time*1.95
      f.x+=(gather.x+17*cos(a)-f.x)*e
      f.y+=(gather.y+14*sin(a)-f.y)*e
    }
    if(time-gather.at>.36&&hypot(gather.x-bellAt.x,gather.y-bellAt.y)<82){
      for(const f of food)if(f.follow)eat(f)
      dropFocus();dwellAfter=time+.64
    }
  }
  let res=0,night=0,nightTarget=0,tideT=-1,tideGlow=0,fistAt=null,fistArmed=true,openAt=null,label='',labelUntil=0
  const palmPrev=new Map()
  const addRes=v=>{
    if(tideT>=0||res>=1)return
    res=min(1,res+v)
    if(res>=1){
      sound.cue?.('charged')
      const take=phrase.slice(-8);let at=time+.92
      echoQ=take.map((n,k)=>{if(k)at+=clamp(n.at-take[k-1].at,.14,.5);return {i:n.i,crossT:n.crossT,at,strength:.5}})
      phrase=[]
    }
  }
  const say=(k,sec=1.6)=>{label=k;labelUntil=time+sec}
  // Night-time darkening and bioluminescent plankton.
  const nightMat=new T.MeshBasicMaterial({color:0x02030c,transparent:true,opacity:0,depthWrite:false})
  const nightPlane=new T.Mesh(new T.PlaneGeometry(6000,4000),nightMat)
  nightPlane.position.set(836,-470,-260);nightPlane.renderOrder=-10;nightPlane.visible=false
  scene.add(nightPlane)
  // Sea snow: slow drifting specks, always present (day and night), kept dim.
  const SNOW=300,snowPos=new Float32Array(SNOW*3),snowSeed=[]
  for(let i=0;i<SNOW;i++)snowSeed.push({x:(rand()-.5)*1500,y:(rand()-.5)*900,z:(rand()-.5)*220,ph:rand()*6,sp:.25+rand()*.45})
  const snowGeo=new T.BufferGeometry()
  snowGeo.setAttribute('position',new T.BufferAttribute(snowPos,3).setUsage(T.DynamicDrawUsage))
  const snow=motes(snowGeo,SNOW,seeded(311))
  snow.frustumCulled=false;snow.material.uniforms.strength.value=.38;snow.renderOrder=-5
  group.add(snow)
  // Out-of-focus foreground specks add depth in front of the animal.
  const BOKEH=7,bkPos=new Float32Array(BOKEH*3),bkAlpha=new Float32Array(BOKEH).fill(.07),bkSize=new Float32Array(BOKEH),bkSeed=[]
  for(let i=0;i<BOKEH;i++){bkSeed.push({x:(rand()-.5)*1300,y:(rand()-.5)*800,ph:rand()*6,sp:.3+rand()*.4});bkSize[i]=38+rand()*52}
  const bkGeo=new T.BufferGeometry()
  bkGeo.setAttribute('position',new T.BufferAttribute(bkPos,3).setUsage(T.DynamicDrawUsage))
  bkGeo.setAttribute('alpha',new T.BufferAttribute(bkAlpha,1))
  bkGeo.setAttribute('size',new T.BufferAttribute(bkSize,1))
  const bokeh=new T.Points(bkGeo,new T.ShaderMaterial({uniforms:{uPixelRatio:{value:min(globalThis.devicePixelRatio||1,1.5)}},
    vertexShader:mistVert,fragmentShader:mistFrag.replace('vec3(.88,.8,1.)','vec3(.5,.62,1.)'),
    transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
  bokeh.frustumCulled=false;bokeh.renderOrder=10
  group.add(bokeh)
  const PLANK=90,plankPos=new Float32Array(PLANK*3),plankSeed=[]
  for(let i=0;i<PLANK;i++)plankSeed.push({x:(rand()-.5)*900,y:(rand()-.5)*600-40,z:(rand()-.5)*160,ph:rand()*6,sp:.4+rand()*.5})
  const plankGeo=new T.BufferGeometry()
  plankGeo.setAttribute('position',new T.BufferAttribute(plankPos,3).setUsage(T.DynamicDrawUsage))
  const plankton=motes(plankGeo,PLANK,seeded(864))
  plankton.frustumCulled=false;plankton.visible=false
  group.add(plankton)
  // Glowing plankton drifts in from the right; touching it feeds the jellyfish and makes it grow.
  // Each meal grows the animal a little; growth stops at MAX_MEALS (about 136%).
const FOOD=9,MAX_MEALS=8,GROW_STEP=.045,GATHER_WAIT=.4,bellAt={x:-5,y:62}
  const foodPos=new Float32Array(FOOD*3),foodAlpha=new Float32Array(FOOD),foodSize=new Float32Array(FOOD)
  const foodGeo=new T.BufferGeometry()
  foodGeo.setAttribute('position',new T.BufferAttribute(foodPos,3).setUsage(T.DynamicDrawUsage))
  foodGeo.setAttribute('alpha',new T.BufferAttribute(foodAlpha,1).setUsage(T.DynamicDrawUsage))
  foodGeo.setAttribute('size',new T.BufferAttribute(foodSize,1).setUsage(T.DynamicDrawUsage))
  const foodMat=new T.ShaderMaterial({uniforms:{uPixelRatio:{value:min(globalThis.devicePixelRatio||1,1.5)}},
    vertexShader:mistVert,fragmentShader:mistFrag.replace('vec3(.88,.8,1.)','vec3(.66,1.,.84)'),
    transparent:true,depthWrite:false,blending:T.AdditiveBlending})
  const foodPts=new T.Points(foodGeo,foodMat)
  foodPts.frustumCulled=false;foodPts.renderOrder=8
  group.add(foodPts)
  // Gesture-only gather effect: a soft spiral of spirit motes converging on the fingertip.
  const SPIRIT=72,spPos=new Float32Array((SPIRIT+1)*3),spAlpha=new Float32Array(SPIRIT+1),spSize=new Float32Array(SPIRIT+1),spSeed=[]
  for(let i=0;i<SPIRIT;i++)spSeed.push({a:rand()*6.283,r:80+rand()*110,ph:rand(),sp:.9+rand()*.7,s:5+rand()*5,dir:rand()<.5?-1:1})
  const spGeo=new T.BufferGeometry()
  spGeo.setAttribute('position',new T.BufferAttribute(spPos,3).setUsage(T.DynamicDrawUsage))
  spGeo.setAttribute('alpha',new T.BufferAttribute(spAlpha,1).setUsage(T.DynamicDrawUsage))
  spGeo.setAttribute('size',new T.BufferAttribute(spSize,1).setUsage(T.DynamicDrawUsage))
  const spirit=new T.Points(spGeo,foodMat)
  spirit.frustumCulled=false;spirit.renderOrder=9;spirit.visible=false
  group.add(spirit)
  let spGlow=0,spX=0,spY=0
  function spiritStep(dt,t){
    const on=!!(gather&&gather.hand)
    if(on){spX=gather.x;spY=gather.y}
    spGlow+=((on?1:0)-spGlow)*(1-exp(-dt*(on?9:4.5)))
    spirit.visible=spGlow>.01
    if(!spirit.visible)return
    for(let i=0;i<SPIRIT;i++){
      const q=spSeed[i],u=(t*.55*q.sp+q.ph)%1,r=q.r*(1-u)**1.7+4
      const a=q.a+q.dir*u*3.1
      spPos[i*3]=spX+r*cos(a);spPos[i*3+1]=spY+r*sin(a)*.82;spPos[i*3+2]=62
      spAlpha[i]=min(1,sin(u*PI)*1.25)*spGlow*.85
      spSize[i]=q.s*(.55+.7*u)
    }
    // Fingertip core: a gentle breathing glow, capped so it never blows out.
    spPos[SPIRIT*3]=spX;spPos[SPIRIT*3+1]=spY;spPos[SPIRIT*3+2]=64
    spAlpha[SPIRIT]=spGlow*(.5+.12*sin(t*7));spSize[SPIRIT]=40+6*sin(t*5)
    spGeo.attributes.position.needsUpdate=spGeo.attributes.alpha.needsUpdate=spGeo.attributes.size.needsUpdate=true
  }
  const food=[]
  function respawn(f,first){
    f.x=first?-250+rand()*700:330+rand()*220;f.y=-190+rand()*340;f.vx=-(10+rand()*16);f.vy=(rand()-.5)*8
    f.ph=rand()*6;f.state=0;f.t=0
  }
  for(let i=0;i<FOOD;i++){const f={x:0,y:0,vx:0,vy:0,ph:0,state:0,t:0,sx:0,sy:0};respawn(f,true);food.push(f)}
  function eat(f){
    if(f.state)return false
    if(tideT<0)play('feed',false,focus?.source)
    f.follow=false;f.brushed=null;f.state=1;f.t=0;f.sx=f.x;f.sy=f.y
    if(time-collectionTone>.15){
      collectionTone=time
      sound.pluck?.((eaten+food.indexOf(f))%5,clamp(f.x/400,-.6,.6),.32,5)
    }
    emit(f.x,f.y,60,4)
    return true
  }
  function eatAt(px,py,r){
    for(const f of food)if(!f.state&&hypot(f.x-px,f.y-py)<r)eat(f)
  }
  function arrive(f){
    eaten++;beat=max(beat,.5);waveT=0
    emit(bellAt.x,bellAt.y,70,5)
    addRes(.04)
    respawn(f,false)
    if(stage<MAX_MEALS){
      stage++;growthWave=0;beat=max(beat,.8);if(tideT<0)say('luminaGrow',1.4)
      ring(200+stage*5,18)
    }
  }
  // Light wave: leaves the plucked point, runs up the string, then lights the bell.
  function pluckString(i,crossT=0.5,pan=null,o={}){
    const s=strings[i]
    if(!s)return
    s.strum=0;s.glow=1;s.hitT=clamp(crossT,.05,1);s.rel=o.rel||0
    if(o.echo)echoes++
    else{
      plucks++
      if(!o.rel)play('pluck')
      phrase.push({i,at:time,crossT})
      if(phrase.length>8)phrase.shift()
      chain=i!==lastNote&&time-lastAt<1.7?min(5,chain+1):1
      if(chain===2)play('resonance')
      lastAt=time;lastNote=i
      addRes(.04+.033*(chain-1))
    }
    beat=max(beat,.25)
    arrivals.push({at:time+waveDur(s),k:o.echo?.55:1})
    sound.pluck?.(i,pan??(i-2)*.32,o.strength??(o.echo?.5:.92),o.lift||0)
    stringCenter(s,crossT,time,pa)
    emit(pa.x,pa.y,pa.z,o.echo?5:12)
    if(!o.echo&&dustLive)for(let k=0;k<7;k++)rain(cursor.x+(rand()-.5)*60,cursor.y+(rand()-.5)*30,30)
  }
  function rain(x,y,z){
    const s=sparks[sp];sp=(sp+1)%POOL
    s.age=0;s.life=.7+rand()*.5;s.x=x;s.y=y;s.z=z
    s.vx=(rand()-.5)*30;s.vy=-(24+rand()*55);s.vz=(rand()-.5)*20
    s.size=2+rand()*3;s.bright=.5+rand()*.4
  }
  function ring(r=215,n=30){
    for(let k=0;k<n;k++){
      const s=sparks[sp];sp=(sp+1)%POOL
      const a=k/n*PI*2
      s.age=0;s.life=.9+rand()*.4
      bell.attach(Math.floor(a*bell.slices/(PI*2)),pa)
      s.x=pa.x*r/222;s.y=pa.y;s.z=pa.z
      s.vx=cos(a)*(100+rand()*40);s.vy=-18-rand()*45;s.vz=sin(a)*55
      s.size=3.2+rand()*3.4;s.bright=.7+rand()*.3
    }
  }
  // Stir: a palm or finger moving through the water drags nearby tentacles and leaves a glowing wake.
  function stirImpulse(px,py,dx,dy,radius=46){
    if(radius&&(dx||dy))eatAt(px,py,radius)
    const sp2=hypot(dx,dy)
    if(sp2<1.2)return
    const R=230
    for(const tn of tentacles){
      const d=hypot(tn.mx-px,tn.my-py)
      if(d<R){const w=(1-d/R)**2*2.2;tn.kx=clamp(tn.kx+dx*w,-150,150);tn.ky=clamp(tn.ky+dy*w,-150,150)}
    }
    for(const st of strings){
      const jm=(SEG*.6|0)*2,d=hypot(st.world[jm]-px,st.world[jm+1]-py)
      if(d<R){const w=(1-d/R)**2*1.6;st.kx=clamp(st.kx+dx*w,-120,120);st.ky=clamp(st.ky+dy*w,-120,120)}
    }
    flow.x=px;flow.y=py;flow.dx=clamp(flow.dx*.6+dx,-12,12);flow.dy=clamp(flow.dy*.6+dy,-12,12);flow.until=time+.4
    for(let k=0;k<min(3,1+(sp2/8|0));k++){
      const s=sparks[sp];sp=(sp+1)%POOL
      s.age=0;s.life=.8+rand()*.5;s.x=px+(rand()-.5)*16;s.y=py+(rand()-.5)*16;s.z=40
      s.vx=dx*4+(rand()-.5)*14;s.vy=dy*4+(rand()-.5)*14;s.vz=0
      s.size=2+rand()*3.4;s.bright=.6+rand()*.4
    }
    stirs++
    play('current',true)
    addRes(min(.0012,sp2*.00008))
  }
  const lp=new T.Vector3()
  function toLocal(pt,out){
    camera.updateMatrixWorld()
    unproject(pt,lp)
    const k=ZK
    out.x=(lp.x-group.position.x)/k;out.y=(lp.y-group.position.y)/k
    return out
  }
  function toggleNight(){
    if(grab||steer||tideT>=0||time<nightCool)return false
    nightCool=time+1.2;nightAt=time
    play('depth')
    nightTarget=1-nightTarget;nights++;depthNote=.65
    sound.crystal?.(nightTarget?'night':'day',0,true)
    say(nightTarget?'luminaDeep':'luminaDay',2)
    addRes(.12)
    return true
  }
  // Light tide: the full-resonance finale.
  function tide(){
    if(res<1||tideT>=0||steer||grab)return false
    play('tide')
    dropFocus();tideT=0;res=0;chain=0;lastAt=-9;tides++;beat=1
    sound.crystal?.('resolve',0,true)
    const base=phrase.length>=2?phrase.slice(-5).map(n=>n.i):[0,1,2,3,4]
    echoQ=base.map((i,k)=>({i,crossT:.5,at:time+.05+k*.11,strength:.8}))
    ring(215,30)
    for(const f of food)eat(f)
    return true
  }
  // Breathing pulse: open and close the hand like the bell; each release jets the jellyfish forward.
  function pulse(){
    if(steer||grab||time<pulseCool||tideT>=0)return false
    pulseCool=time+.25
    const gap=time-lastPulse
    combo=gap<1.3?min(6,combo+1):1
    play('breath')
    lastPulse=time;pulses++
    const p=1+.25*combo
    reb=1;beat=max(beat,.5)
    ring(205+combo*14,22)
    vel.x=clamp(vel.x-27*p,-250,250);vel.y=clamp(vel.y+66*p,-250,250)
    sound.pluck?.((combo-1)%5,0,.5+.07*combo,0)
    if(combo>=4)sound.crystal?.('pulse',0,true)
    addRes(.03+.01*combo)
    return true
  }
  const pal={x:0,y:0},pl={x:0,y:0}
  function sample(hands,ms){
    if(!hands.length)palmPrev.clear()
    // Two open hands while resonance is full release the tide.
    if(focus?.source==='hand'&&(hands.length!==1||!hands[0].aiming||hands[0].missing))dropFocus()
    if(hands.length===2){
      pulseOpen=true;closedAt=fistAt=null;sqT=0;palmPrev.clear()
      if(!steer&&!grab&&res>=1&&time-zoomTime>.36&&hands.every(h=>!h.missing&&!h.pinched&&h.form?.spread)){
        openAt??=ms
        if(ms-openAt>=350){openAt=null;tide()}
      }else openAt=null
      return
    }
    openAt=null
    // Open palm drifting through the water stirs it (and brushes up plankton).
    for(const h of hands){
      if(h.missing||h.pinched||h.aiming||h.form?.curled||!h.center||!(h.form?.amount>.55)){palmPrev.delete(h.id);continue}
      pal.x=1-h.center.x;pal.y=h.center.y
      toLocal(pal,pl)
      const prev=palmPrev.get(h.id)
      if(prev)stirImpulse(pl.x,pl.y,pl.x-prev.x,pl.y-prev.y)
      palmPrev.set(h.id,{x:pl.x,y:pl.y})
    }
    const h=hands[0]
    if(hands.length!==1||!h||h.missing||h.pinched||h.aiming||grab||steer){
      fistAt=null;pulseOpen=true;closedAt=null;sqT=0
      return
    }
    const a=h.form?.amount??1
    // Close then open quickly = one breath.
    if(pulseOpen&&a<.38){pulseOpen=false;closedAt=ms}
    else if(!pulseOpen&&a>.62){
      pulseOpen=true
      const dur=ms-closedAt;closedAt=null
      if(dur>60&&dur<700&&time-nightAt>1.2)pulse()
    }
    sqT=(!pulseOpen&&closedAt!==null&&ms-closedAt<900)?1:0
    // A single held fist toggles deep-sea night.
    if(h.form?.curled&&a<.30){
      fistAt??=ms
      if(fistArmed&&ms-fistAt>=800){fistArmed=false;toggleNight()}
    }else{
      fistAt=null
      if(a>.55)fistArmed=true
    }
  }
  const wa=new T.Vector3(),wb=new T.Vector3()
  function pointerMove(point,previous,id,source){
    if(point&&source&&time-zoomTime>=.16)hover(point,source)
    if(gather||tideT>=0||time-zoomTime<.16)return 0
    if(point){
      camera.updateMatrixWorld()
      unproject(point,wb)
      cursor.x=(wb.x-group.position.x)/(ZK);cursor.y=(wb.y-group.position.y)/(ZK);cursor.until=time+.7
    }
    if(!point||!previous||grab||steer)return 0
    unproject(previous,wa);unproject(point,wb)
    {const k=ZK;stirImpulse((wb.x-group.position.x)/k,(wb.y-group.position.y)/k,(wb.x-wa.x)/k,(wb.y-wa.y)/k,source?0:46)}
    let hits=0
    for(const s of strings){
      if(s.strum>=0&&s.strum<.11)continue
      for(let j=3;j<SEG;j++){
        // string points are group-local; transform to world XY (translation + uniform zoom)
        const ax=group.position.x+s.world[j*2]*ZK,ay=group.position.y+s.world[j*2+1]*ZK
        const bx=group.position.x+s.world[j*2+2]*ZK,by=group.position.y+s.world[j*2+3]*ZK
        if(segIntersect(wa.x,wa.y,wb.x,wb.y,ax,ay,bx,by)){
          const crossT=(j+.5)/SEG
          pluckString(s.i,crossT,(s.i-2)*.3)
          hits++
          break
        }
      }
    }
    // Delay brushing until the tip leaves, giving a deliberate hover priority.
    if(source&&!hits)for(const f of food){
      if(f.state)continue
      const d=hypot(f.x-cursor.x,f.y-cursor.y)
      if(d<22)f.brushed=source
      else if(d>32&&f.brushed===source){f.brushed=null;eat(f)}
    }
    if(hits)dropFocus()
    return hits
  }
  function nearest(x,y){
    let best={i:-1,d:Infinity}
    const lx=(x-group.position.x)/ZK,ly=(y-group.position.y)/ZK
    for(const s of strings)for(let j=3;j<SEG;j++){
      const p=s.world,k=2*j,dx=p[k+2]-p[k],dy=p[k+3]-p[k+1]
      const len=hypot(dx,dy)
      if(len<.001)continue
      const u=clamp(((lx-p[k])*dx+(ly-p[k+1])*dy)/(len*len),0,1)
      const d=hypot(p[k]+u*dx-lx,p[k+1]+u*dy-ly)
      if(d<best.d)best={i:s.i,t:(j+u)/SEG,d,nx:-dy/len,ny:dx/len}
    }
    return best
  }
  function inBell(wx,wy){
    return bell.contains((wx-group.position.x)/ZK,(wy-group.position.y)/ZK)
  }
  // The displacement from the original pinch defines a bearing, not a target position.
  function steerStart(d){
    if(steer||grab||!d.point)return false
    camera.updateMatrixWorld()
    unproject(d.point,wa)
    if(!inBell(wa.x,wa.y))return false
    dropFocus()
    steer={id:d.id,ox:wa.x,oy:wa.y,tx:0,ty:0}
    return true
  }
  function steerMove(d){
    if(!steer||d.id!==steer.id)return false
    if(d.point){
      camera.updateMatrixWorld()
      unproject(d.point,wa)
      steer.tx=wa.x-steer.ox;steer.ty=wa.y-steer.oy
      if(!steer.guided&&hypot(steer.tx,steer.ty)>7){steer.guided=true;play('swim',false,d.source)}
    }
    return true
  }
  function steerEnd(d){
    if(!steer||(d&&d.id!==steer.id))return false
    steer=null
    return true
  }
  function pinchDown(d){
    if(grab||steer||!d.point||tideT>=0)return false
    if(gather&&d.source!=='hand')return false
    dropFocus()
    camera.updateMatrixWorld()
    unproject(d.point,wa)
    const k=ZK
    const h=nearest(wa.x,wa.y)
    if(h.i<0||h.d>(d.source==='hand'?46:10))return steerStart(d)
    if(h.t<.22&&steerStart(d))return true
    const s=strings[h.i]
    // Freeze the local normal at the pinch point until release.
    s.px=h.nx;s.py=h.ny
    grab={id:d.id,i:h.i,p0:((wa.x-group.position.x)*s.px+(wa.y-group.position.y)*s.py)/k}
    s.held=true;s.pull=0;s.pullT=clamp(h.t,.12,.88);s.hitT=h.t;s.strum=-1
    return true
  }
  function pinchMove(d){
    if(steer&&d.id===steer.id){steerMove(d);return}
    if(!grab||d.id!==grab.id||!d.point)return
    camera.updateMatrixWorld()
    unproject(d.point,wa)
    const g=strings[grab.i],k=ZK
    g.pull=clamp(((wa.x-group.position.x)*g.px+(wa.y-group.position.y)*g.py)/k-grab.p0,-110,110)
  }
  function pinchUp(d){
    if(!d||d.interrupted){
      dropFocus()
      if(grab){const s=strings[grab.i];s.held=false;s.pull=0;grab=null}
      steer=null
      return
    }
    if(steer&&d.id===steer.id){steerEnd(d);return}
    if(grab&&d.id===grab.id){
      const s=strings[grab.i],dist=abs(s.pull),at=s.pullT,pull=s.pull
      s.held=false;s.pull=0
      grab=null
      if(dist>=14){
        pulls++
        play('string_pull',false,d.source)
        addRes(.1)
        pluckString(s.i,at,null,{lift:min(7,dist/110*7),strength:.6+.4*dist/110,rel:pull*.8})
        return
      }
      s.glow=0
    }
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
    if(grab||steer||tideT>=0)return false
    storedZoom+=Math.log(r)
    if(abs(storedZoom)>.024){zoomTime=time;storedZoom=0;openAt=null}
    dropFocus()
    handZoom=hand
    // Framing stops at 1.42 overall; do not store unseen zoom that must be unwound first.
    const next=clamp(scale*r,.78,min(1.36,1.42/gmul))
    if(abs(next-scale)>.002)play('zoom',true)
    scale=next
  }
  function reset(){
    dropFocus();idleAge=swim=turn=effort=chain=storedZoom=dwellAfter=0
    depthNote=0;lastAt=zoomTime=collectionTone=-1e9;growthWave=-1
    zoom=scale=1;beat=0;waveT=0
    grab=null;steer=null;fistAt=null;fistArmed=true;openAt=null;palmPrev.clear()
    vel.x=vel.y=0;group.position.x=home.x;group.position.y=home.y
    pulseOpen=true;closedAt=null;sq=sqT=reb=0;combo=0;eaten=0;stage=0;gmul=1;growAnim=0
    for(const f of food)respawn(f,true)
    phrase=[];echoQ=[];arrivals.length=0;cursor.until=-1;flow.until=-1
    res=0;night=nightTarget=0;tideT=-1;tideGlow=0;label=''
    silk.reset();spGlow=0
    uniforms.uTide.value=0
    for(const tn of tentacles){tn.kx=tn.ky=0}
    for(const st of strings){st.kx=st.ky=st.sx=st.sy=st.svx=st.svy=0}
    for(const s of strings){s.strum=-1;s.glow=0;s.held=false;s.pull=0;s.rel=0}
    ambOx.fill(0);ambOy.fill(0)
    for(const s of sparks)s.age=-1
    poolAlpha.fill(0)
  }
  function freeze(){scale=zoom}
  function setIntent(next){intent=next}
  function update(t,dt,arrival=1,rise=0){
    time=t
    dustLive=t<cursor.until
    flowOn=t<flow.until
    flow.dx*=exp(-dt*3);flow.dy*=exp(-dt*3)
    night+=(nightTarget-night)*(1-exp(-dt*1.3))
    for(let k=arrivals.length-1;k>=0;k--){
      if(t>=arrivals[k].at){beat=max(beat,arrivals[k].k);waveT=0;arrivals.splice(k,1)}
    }
    while(echoQ.length&&t>=echoQ[0].at){const n=echoQ.shift();pluckString(n.i,n.crossT,null,{echo:true,strength:n.strength})}
    if(tideT>=0){
      tideT+=dt
      tideGlow=exp(-tideT*1.1)
      uniforms.uTide.value=tideGlow
      uniforms.uTideR.value=min(1.7,tideT/1.9)
      if(tideT>.4&&tideT-dt<=.4)ring(260,28)
      if(tideT>.8&&tideT-dt<=.8)ring(310,26)
      if(tideT>3.2){tideT=-1;tideGlow=0;uniforms.uTide.value=0}
    }
    uniforms.uNight.value=night
    nightMat.opacity=.5*night;nightPlane.visible=night>.01
    plankton.material.uniforms.strength.value=night;plankton.visible=night>.01
    if(night>.01)for(let i=0;i<PLANK;i++){
      const p=plankSeed[i]
      plankPos[i*3]=p.x+sin(t*.3+p.ph)*26
      plankPos[i*3+1]=((p.y+280+t*p.sp*8)%600)-280
      plankPos[i*3+2]=p.z
    }
    if(plankton.visible)plankGeo.attributes.position.needsUpdate=true
    for(let i=0;i<SNOW;i++){
      const p=snowSeed[i]
      snowPos[i*3]=p.x+sin(t*.17+p.ph)*20
      snowPos[i*3+1]=((p.y+450-t*p.sp*6)%900+900)%900-450
      snowPos[i*3+2]=p.z
    }
    snowGeo.attributes.position.needsUpdate=true
    for(let i=0;i<BOKEH;i++){
      const p=bkSeed[i]
      bkPos[i*3]=p.x+sin(t*.12*p.sp+p.ph)*40
      bkPos[i*3+1]=((p.y+400-t*p.sp*5)%800+800)%800-400
      bkPos[i*3+2]=150
    }
    bkGeo.attributes.position.needsUpdate=true
    ambient.material.uniforms.strength.value=.55+.35*night
    uniforms.charge.value=res
    // Steer / glide.
    {
      const gx=group.position.x,gy=group.position.y
      const dx=steer?.tx||0,dy=steer?.ty||0,len=hypot(dx,dy)
      const power=clamp((len-7)/104,0,1)
      effort+=(power-effort)*(1-exp(-dt*6))
      swim+=dt*(1.2+effort*1.5)
      const stroke=.39+.61*max(0,cos(swim))**2
      const thrust=effort*stroke*1100/max(1,len)
      const drag=exp(-dt*(steer?3.7:1.91))
      idleAge+=dt
      const drift=clamp((idleAge-.12)*.64,0,1)
      const center=(camera.left+camera.right)*.5
      const frameShift=(center-home.x)*clamp((gmul-1)/.3,0,1)
      const hx=home.x+frameShift+drift*11*sin(.56*t)
      const hy=home.y-(gmul-1)*385+drift*10*sin(.81*t)
      const spring=steer ? .19 : 1.03
      vel.x=(vel.x+dt*(dx*thrust+(hx-gx)*spring))*drag
      vel.y=(vel.y+dt*(dy*thrust+(hy-gy)*spring))*drag
      const limit=min(1,200/max(1,hypot(vel.x,vel.y)))
      vel.x*=limit;vel.y*=limit
      // Only the visible scene bounds limit the swim (no hidden box).
      group.position.x=clamp(gx+vel.x*dt,camera.left+30,camera.right-30)
      group.position.y=clamp(gy+vel.y*dt,camera.bottom+30,camera.top-30)
      turn+=(-vel.x*.00083-turn)*(1-exp(-dt*4.6))
      if(steer)addRes(.014*dt*effort)
      // Strings follow through with the same spring as the filaments (see follow in luminaSilk).
      for(const [n,st] of strings.entries())follow(st,dt,vel.x/ZK,vel.y/ZK,7+n*1.3)
    }
    // Breath squash and rebound.
    sq+=(sqT-sq)*(1-exp(-dt*14));reb*=exp(-dt*5)
    {
      const c=sq*.14-reb*.06*cos(t*18),v=sq*.12-reb*.05*cos(t*18)
      const lift=sin(swim)*(1+effort*.95)+.25*sin(t*2.76+.6)
      const spread=(1-c-.033*lift)*(1-.32*(1-arrival))
      body.scale.set(1.22*spread,1.16*(1+v+.043*lift),1.17*spread)
      // Close-up pose only. Growth already moves the framing pivot toward
      // centre. Keep the mantle, tissue and attachment points together.
      const close=clamp((min(1.42,zoom*gmul)-gmul)/.36,0,1)
      const centre=(camera.left+camera.right)*.5
      // The broad right shoulder extends farther than the left one.
      // Balance this overhang as the animal fills the available width.
      const mature=clamp((gmul-1)/.36,0,1)
      const lean=close*(centre-home.x)*clamp(1.3-1.2*mature,0,1)/ZK
        -24*mature-19*close*(1-mature)
      body.position.set(3*sin(t*.54)+lean,11+4.2*sin(t*1.49-.62)+3.1*sin(t*.63)-54*close,0)
      body.rotation.set(-.145+.021*sin(t*.77),.11*sin(t*.42),.231+turn+.018*sin(t*.52))
      bell.shape(t,close)
      // Filament tips stay inside the frame (STRANDS.maxX of the width), in group space.
      silk.setLimit((camera.left+(camera.right-camera.left)*STRANDS.maxX-group.position.x)/group.scale.x)
      silk.update(t,dt,vel.x/ZK-180*(1-arrival),vel.y/ZK+100*(1-arrival)+360*rise*(1-rise*.4))
      bellAt.x=silk.root.x;bellAt.y=silk.root.y+15
    }
    gatherStep(dt)
    // Plankton drift, flight into the bell, growth.
    for(let i=0;i<FOOD;i++){
      const f=food[i]
      if(f.state===0){
        if(!f.follow){
          f.x+=f.vx*dt+sin(t*.8+f.ph)*6*dt;f.y+=f.vy*dt+cos(t*.6+f.ph)*5*dt
        }
        if(!f.follow&&(f.x< -340||f.y< -250||f.y>235))respawn(f,false)
        const lit=f.follow&&gather?.hand?spGlow:0
        foodAlpha[i]=(.7+.3*sin(t*3+f.ph))*(1+.4*night)*(1+.55*lit)
        foodSize[i]=(13+3*sin(t*2.4+f.ph))*(1+.3*lit)
      }else{
        f.t+=dt
        const u=min(1,f.t/.6),e=u*u*(3-2*u)
        f.x=f.sx+(bellAt.x-f.sx)*e;f.y=f.sy+(bellAt.y-f.sy)*e+sin(u*PI)*30
        foodAlpha[i]=1-u*.5;foodSize[i]=15*(1-u*.6)
        if(u>=1)arrive(f)
      }
      foodPos[i*3]=f.x;foodPos[i*3+1]=f.y;foodPos[i*3+2]=60
    }
    spiritStep(dt,t)
    foodGeo.attributes.position.needsUpdate=true;foodGeo.attributes.alpha.needsUpdate=true;foodGeo.attributes.size.needsUpdate=true
    // Track growth with the framing pivot so the projected edge does not
    // outrun the slow return-to-home spring as the animal matures.
    const sizeStep=(1+GROW_STEP*stage-gmul)*(1-exp(-dt*1.6))
    group.position.x+=sizeStep*((camera.left+camera.right)*.5-home.x)/.3
    group.position.y-=sizeStep*385
    gmul+=sizeStep
    growAnim+=(stage/MAX_MEALS-growAnim)*(1-exp(-dt*1.6))
    uniforms.uGrow.value=growAnim
    zoom+=(scale-zoom)*(1-exp(-dt*(handZoom?22:12)))
    beat*=exp(-dt*2.8)
    waveT=min(1,waveT+dt*.9)
    const fit=min(1,(camera.right-camera.left)/1660,(camera.top-camera.bottom)/927)
    ZK=BASE*fit*min(1.42,zoom*gmul)
    if(growthWave>=0)growthWave+=dt*.79
    radiance(t,dt,silk.root,tideT,growthWave,gather)
    depthNote-=dt
    // No periodic depth swell: it was a constant drone under the harp.
    if(depthNote<=0)depthNote=4.1
    group.scale.setScalar(ZK)
    uniforms.uTime.value=t
    uniforms.uBeat.value=beat+.56*Math.sin(Math.PI*arrival)**2
    uniforms.uWave.value=waveT
    updateStrings(t,dt)
    for(let i=0;i<AMBIENT;i++){
      const p=ambSeed[i]
      const y=((p.y+55+t*p.sp)%560)-280
      const bx=p.x+sin(t*.28+p.ph)*18
      let tx=0,ty=0
      if(flowOn){
        const dx=flow.x-bx,dy=flow.y-y,d=hypot(dx,dy)
        if(d<220){const k=1-d/220;tx=flow.dx*k*18;ty=flow.dy*k*18}
      }
      const e=1-exp(-dt*(flowOn?6:2.2))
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
    id:'lumina',scene,group,update,pointerMove,magnify,reset,freeze,setIntent,cancelFlight(){},
    playKey(key){
      if(grab||steer||tideT>=0)return
      if(/^[1-5]$/.test(key)){
        const i=Number(key)-1
        if(strings[i].strum<0||strings[i].strum>.11)pluckString(i)
      }else if(key==='g'){
        if(gather){
          for(const f of food)if(f.follow)eat(f)
          dropFocus()
        }else{
          const f=food.find(p=>!p.state&&p.x<340)
          if(f){
            const x=group.position.x+f.x*ZK,y=group.position.y+f.y*ZK
            hover({x:(x-camera.left)/(camera.right-camera.left),y:(camera.top-y)/(camera.top-camera.bottom)},'keys')
          }
        }
      }
    },
    dropFocus,get gathering(){return !!gather},get spiritGlow(){return spGlow},get growth(){return gmul},
    sample,pinchDown,pinchMove,pinchUp,steerStart,steerMove,steerEnd,tide,toggleNight,pulse,
    blossom(v){return v<.13?toggleNight():v>.9?pulse():false},scatter(reduced,full){return full?tide():false},
    rotate(){return false},
    get intent(){return intent},get busy(){return false},get tideActive(){return tideT>=0},get opening(){return 1},
    get pose(){return {angle:0,zoom,bloom:1}},
    toWorld(lx,ly){return {x:group.position.x+lx*ZK,y:group.position.y+ly*ZK}},
    get plucks(){return plucks},get echoes(){return echoes},get pulls(){return pulls},get stirs(){return stirs},get tides(){return tides},get nights(){return nights},get night(){return night},
    get pulses(){return pulses},get combo(){return combo},get eaten(){return eaten},get stage(){return stage},get steering(){return !!steer},food,
    get pos(){return {x:group.position.x,y:group.position.y}},get charge(){return res},get charged(){return res>=1},
    get hint(){return tideT>=0?'luminaTideGo':time<labelUntil&&!(res>=1&&label==='luminaGrow')?label:res>=1?'luminaTide':null},pluckWord:'luminaPluck',strings,
    hasPull:false,handRotation:false,tips:['luminaPoint','luminaStir','luminaPulse','luminaSteer','luminaFeed','luminaNight','luminaPull','luminaZoom'],baseHint:'luminaHover'
  }
}
