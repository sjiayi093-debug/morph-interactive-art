import {preselection} from './preselection.js'
import {scatter} from './scatter.js'
import * as T from 'three'
import {petals} from './petals.js'
import {silver} from './silver.js'
import {details} from './details.js'
import {surfacePicker} from './surfacePicker.js'
import {mercury} from './mercury.js'
import {ribbon} from './ribbon.js'

const {min,max}=Math
const smooth=(a,b,x)=>T.MathUtils.smoothstep(x,a,b)
function threads(scene) {
  const segments=32,points=new Float32Array(5*segments*6)
  const geo=new T.BufferGeometry()
  const attr=new T.BufferAttribute(points,3).setUsage(T.DynamicDrawUsage)
  geo.setAttribute('position',attr)
  const mat=new T.LineBasicMaterial({color:0xf7f3ff,transparent:true,depthWrite:false})
  const wires=new T.LineSegments(geo,mat)
  wires.frustumCulled=false
  wires.visible=false
  scene.add(wires)
  const base=new T.Vector3(),v=new T.Vector3()
  return function draw(hit,tip,dist) {
    wires.visible=!!hit && dist>68
    if(!wires.visible)return
    const m=hit.object,position=m.geometry.attributes.position
    const spread=smooth(68,330,dist)
    mat.opacity=.84*smooth(68,165,dist)
    let k=0
    for(let i=-2;i<=2;i++) {
      const delta=(i===0?0:Math.sign(i)*(Math.abs(i)===2?.49:.15))*spread
      const index=m.userData.index(hit.uv.x,min(1,max(0,hit.uv.y+delta)))
      base.fromBufferAttribute(position,index)
      v.copy(base)
      for(let j=1;j<=segments;j++){
        v.toArray(points,k)
        const t=j/segments
        v.lerpVectors(base,tip,t)
        v.y-=t*(1-t)*(i*25+10)*spread
        v.z+=t*(1-t)*78
        v.toArray(points,k+3)
        k+=6
      }
    }
    attr.needsUpdate=true
  }
}

export function couture(camera,sound,marker,second) {
  const scene=new T.Scene(),surfaces=petals(silver)
  const pivot=new T.Group(),root=new T.Group()
  root.position.set(-570,570,0)
  pivot.add(root)
  root.add(...surfaces)
  scene.add(pivot)
  const ornaments=details(root),flight=scatter(surfaces,sound)
  const orb=mercury(root),ribbonFx=ribbon(scene)
  let intent='IDLE',preview=null
  let plucks=0,charge=0,chargeTier=0,chargeIdle=0,chargeGlow=0,chargeCue=false
  let echoAge=99,echoStrength=0,echoMax=0,echoFade=0,burstCount=0
  let ribbonActive=false,ribbonMax=0,circling=false,circleId=null,circleBoost=0,circleSettling=false
  const pluckGate=new Map(),ribbonPoints=new Map(),circleState=new Map(),circleRearm=new Map()
  const heartLocal=new T.Vector3(570,-570,0),lean={x:0,y:0,z:0,amount:0}
  const worldA=new T.Vector3(),worldB=new T.Vector3(),worldMid=new T.Vector3(),localMid=new T.Vector3(),probe=new T.Vector3()
  const viewW=()=>globalThis.innerWidth||1280,viewH=()=>globalThis.innerHeight||720
  function addCharge(v){
    if(v<=0||charge>=1)return
    chargeIdle=0
    charge=Math.min(1,charge+v)
    while(chargeTier<3&&charge>=.25*(chargeTier+1)){
      sound.tier?.(chargeTier)
      chargeTier++
    }
    if(charge>=1&&!chargeCue){chargeCue=true;sound.cue?.('charged')}
  }
  function fireEcho(s){echoAge=0;echoMax=s;echoStrength=s}
  function screenToWorld(point,out){
    out.set(point.x*2-1,1-point.y*2,.5).unproject(camera)
    out.z=360
    return out
  }
  function stamenScreen(){
    const tips=[]
    // Use the resting tip positions so a plucked stamen whipping away never
    // drops the fingertip out of its hotspot or reveals petals underneath.
    root.updateWorldMatrix(true,false)
    for(const s of ornaments.stamens){
      probe.copy(s.group.position).add(s.localTip)
      root.localToWorld(probe)
      probe.project(camera)
      tips.push({x:(probe.x+1)*.5,y:(1-probe.y)*.5})
    }
    return tips
  }
  function pluckStamen(point,id=0,now=performance.now()){
    if(!point){pluckGate.delete(id);return false}
    if(flight.active||slots.some(s=>s.held)){pluckGate.delete(id);return false}
    const W=viewW(),H=viewH(),tips=stamenScreen()
    const radius=Math.max(20,Math.min(32,Math.min(W,H)*.03))
    let best=-1,nearest=radius
    for(let i=0;i<tips.length;i++){
      const d=Math.hypot((point.x-tips[i].x)*W,(point.y-tips[i].y)*H)
      if(d<nearest){nearest=d;best=i}
    }
    if(best<0){pluckGate.delete(id);return false}
    if(pluckGate.get(id)===best)return true
    pluckGate.set(id,best)
    ornaments.pluck(best)
    sound.pluck?.(best,(tips[best].x-.5)*1.6,.9)
    addCharge(.11)
    plucks++
    fireEcho(.72)
    return true
  }
  function ribbonDown(id,point){
    if(!point||flight.active||slots.some(s=>s.held))return false
    ribbonPoints.set(id,{x:point.x,y:point.y})
    if(ribbonPoints.size===2&&!ribbonActive){
      const [p1,p2]=[...ribbonPoints.values()]
      ribbonActive=true;ribbonMax=0
      cancelCircles()
      ribbonFx.start(screenToWorld(p1,worldA),screenToWorld(p2,worldB))
      sound.cue?.('ribbon')
      fireEcho(.55)
      addCharge(.08)
    }
    return true
  }
  function ribbonMove(id,point){
    const p=ribbonPoints.get(id)
    if(p&&point){p.x=point.x;p.y=point.y}
  }
  function pluckReset(ids){
    if(ids)for(const id of ids)pluckGate.delete(id)
    else pluckGate.clear()
  }
  function ribbonUp(id){
    if(!ribbonPoints.has(id))return
    ribbonPoints.delete(id)
    if(ribbonActive&&ribbonPoints.size<2){
      ribbonActive=false
      ribbonFx.release()
      if(ribbonMax>150)addCharge(.12)
    }
  }
  // Pure index-finger circle (and mouse/touch drag fallback): tracing one
  // full loop turns the flower one complete turn and settles at the exact
  // front orientation, then releases the pointer for normal aiming/pinching.
  const CIRCLE_LOCK=.4,CIRCLE_GAIN=1,CIRCLE_IDLE=650,CIRCLE_STEP=3.5
  const CIRCLE_FULL=Math.PI*2*.94,CIRCLE_REARM=250,TAU=Math.PI*2
  let circleDir=0
  function endCircles(){
    circling=false;circleId=null;circleDir=0
  }
  function cancelCircles(){
    circleState.clear();circleRearm.clear();endCircles();circleBoost=0;circleSettling=false
  }
  function finishCircle(id,t,now){
    // Land exactly on the nearest front-facing whole turn.
    turn=Math.round(turn/TAU)*TAU
    circleSettling=true;circleBoost=1
    circleState.delete(id)
    endCircles()
    circleRearm.set(id,{still:now,last:{x:t.last.x,y:t.last.y}})
  }
  function feedCircle(id,t,point){
    const W=viewW(),H=viewH(),px=point.x*W,py=point.y*H
    const now=performance.now()
    if(!t.last){t.last={x:px,y:py};t.lastMove=now;return false}
    const dx=px-t.last.x,dy=py-t.last.y,dist=Math.hypot(dx,dy)
    if(dist<CIRCLE_STEP)return false
    if(!t.locked&&dist>170){t.prev=null;t.accum=0;t.last={x:px,y:py};t.lastMove=now;return false}
    const v={x:dx/dist,y:dy/dist}
    if(!t.prev){t.prev=v;t.last={x:px,y:py};t.lastMove=now;return false}
    const cross=t.prev.x*v.y-t.prev.y*v.x,dot=t.prev.x*v.x+t.prev.y*v.y
    const turnDelta=Math.atan2(cross,dot)
    if(Math.abs(turnDelta)>2.2){
      if(!t.locked){t.accum=0;t.prev=v;t.last={x:px,y:py};t.lastMove=now}
      return false
    }
    let applied=false
    if(Math.abs(turnDelta)>=.012){
      if(!t.locked){
        t.accum+=turnDelta
        if(Math.abs(t.accum)>=CIRCLE_LOCK){
          const add=t.accum*CIRCLE_GAIN
          t.locked=true;circling=true;circleId=id;circleBoost=1;circleDir=Math.sign(t.accum)
          t.drawn=add
          rotate(add);t.accum=0;applied=true
        }
      }else{
        const add=turnDelta*CIRCLE_GAIN
        t.drawn=(t.drawn||0)+add
        circleBoost=1;circleDir=Math.sign(turnDelta);rotate(add);applied=true
      }
      if(t.locked&&Math.abs(t.drawn||0)>=CIRCLE_FULL){
        t.last={x:px,y:py}
        finishCircle(id,t,now)
        return true
      }
    }
    t.prev=v;t.last={x:px,y:py};t.lastMove=now
    return applied
  }
  // Mouse / touch fallback: press and drag a circle in empty space.
  function circleDown(id,point){
    if(!point||ribbonActive||slots.some(s=>s.held))return false
    circleRearm.delete(id)
    circleState.set(id,{last:null,prev:null,accum:0,locked:false,lastMove:performance.now()})
    return true
  }
  function circleUp(id){
    circleRearm.delete(id)
    const t=circleState.get(id)
    if(!t)return
    circleState.delete(id)
    if(circleId===id)endCircles()
  }
  function circleReset(ids){
    if(ids){
      for(const id of ids){
        circleRearm.delete(id)
        if(circleState.delete(id)&&circleId===id)endCircles()
      }
    }else cancelCircles()
  }
  function circleMove(id,point){
    if(!point||ribbonActive)return
    // After a completed turn, mouse/touch needs a fresh press (circleDown).
    if(circleRearm.has(id))return
    const t=circleState.get(id)
    if(!t)return
    feedCircle(id,t,point)
  }
  function circleLocked(id){return !!circleState.get(id)?.locked}
  // Index finger: trace a circle in empty space. Petals and stamen hotspots
  // keep priority until the arc locks; once locked the spin owns the pointer.
  function indexCircle(id,point){
    if(!point)return 'none'
    const now=performance.now(),W=viewW(),H=viewH()
    const t=circleState.get(id)
    if(t?.locked){
      if(now-t.lastMove>CIRCLE_IDLE||ribbonActive||slots.some(s=>s.held)||flight.active){
        circleState.delete(id);endCircles();return 'ended'
      }
      feedCircle(id,t,point)
      return 'circle'
    }
    if(ribbonActive||slots.some(s=>s.held)||flight.active){if(t)circleState.delete(id);return 'none'}
    if(slots.some(s=>s.hovered)){if(t)circleState.delete(id);circleRearm.delete(id);return 'petal'}
    // Next round needs a short stop (~250 ms) or a fresh pointing gesture.
    const rearm=circleRearm.get(id)
    if(rearm){
      const px=point.x*W,py=point.y*H
      const moved=Math.hypot(px-rearm.last.x,py-rearm.last.y)>CIRCLE_STEP
      // Moving fingers never count as a pause (even across a slow frame);
      // only ~250 ms of stationary pointing events re-arms the next round.
      if(moved){rearm.last={x:px,y:py};rearm.still=now;return 'blank'}
      if(now-rearm.still<CIRCLE_REARM)return 'blank'
      circleRearm.delete(id)
    }
    const tracker=t??{last:null,prev:null,accum:0,locked:false,lastMove:now}
    circleState.set(id,tracker)
    feedCircle(id,tracker,point)
    return tracker.locked?'circle':'blank'
  }
  function setIntent(next){
    if(next===intent)return
    // Leaving the pointing intent ends any index circle and re-arms the next
    // round; mouse/touch circles release through circleUp. Keep the residual
    // turn target so a drawn turn is never truncated while it settles.
    if(next!=='AIMING'){
      circleState.clear();circleRearm.clear()
      if(circling)endCircles()
    }
    if(!(circling||circleBoost>.02||circleSettling)&&(next==='AIMING' || next==='ZOOM' || next==='READY' || next==='BLOOM'))turn=angle
    if(next==='AIMING')freeze()
    intent=next
  }
  function channel(marker){
    const picker=surfacePicker(camera,surfaces,ornaments.objects)
    const drawThreads=threads(root),selection=preselection(picker,camera)
    const delta=new T.Vector3(),end=new T.Vector3(),screen=new T.Vector3()
    let hit=null,hoverPoint=null,over=null,dirty=false,hoverTime=-1
    function hover(p) {
      if(!p){selection.clear();over=null}
      hoverPoint=p
      dirty=true
    }
    function grab(p) {
      const h=typeof slot.id==='number' && over
        ? picker.lock(p,selection.choose(p,performance.now(),true)) : picker.lock(p)
      if(!h || h.uv.x<.14){picker.unlock();hover(null);return false}
      if(h.object.userData.motion.held){picker.unlock();hover(null);return false}
      for(const other of slots)if(other!==slot)other.detach(h.object)
      endCircles();circleState.clear()
      freeze()
      h.object.worldToLocal(h.point)
      hit=h
      hover(null)
      h.object.userData.grip(h)
      return true
    }
    function move(p) {
      if(!hit || !picker.displacement(p,delta))return
      hit.object.userData.motion.aim(delta)
    }
    function release() {
      if(hit&&hit.object.userData.motion.offset.length()>140)addCharge(.08)
      hit?.object.userData.motion.release()
      picker.unlock()
      hover(null)
    }
    function markerAt(point,held) {
      if(!marker)return
      if(!point) {
        if(!marker.hidden){
          marker.hidden=true
          marker.classList.remove('pinched')
        }
        return
      }
      screen.copy(point).project(camera)
      const x=(screen.x+1)*innerWidth*.5,y=(1-screen.y)*innerHeight*.5
      marker.style.transform='translate3d('+x+'px,'+y+'px,0)'
      if(marker.hidden)marker.hidden=false
      if(marker.classList.contains('pinched')!==held)marker.classList.toggle('pinched',held)
    }
    function refresh(t){
      // Throttle hover-only triangle tests. A pinch still raycasts the current mesh immediately.
      if((dirty && (!hoverPoint || !over || t===0 || t-hoverTime>=.041)) || (hoverPoint && t-hoverTime>.125)) {
        hoverTime=t
        over=hoverPoint?selection.choose(hoverPoint,performance.now()):null
        dirty=false
      }
      const motion=hit?.object.userData.motion
      const distance=motion?.offset.length()||0
      if(hit) {
        end.copy(hit.point).add(motion.offset)
        end.z+=smooth(0,150,distance)*48*Math.cos(angle)**2
        if(motion.held)sound.tension(distance/motion.limit,slot.id)
        else if(distance===0)hit=null
      }
      drawThreads(hit,end,distance)
      markerAt(motion?.held?hit.object.localToWorld(end):over?.point,!!motion?.held)
    }
    const slot={id:null,grab,move,release,hover,refresh,
      detach(mesh){if(hit?.object===mesh)hit=null},
      get held(){return !!hit?.object.userData.motion.held},
      get name(){return hit?.object.name??null},
      get hovered(){return over?.object.name??null},
      get candidate(){return over?.object.userData.motion.held?null:over},
      get distance(){return hit?.object.userData.motion.offset.length()??0}}
    return slot
  }
  const slots=[channel(marker),channel(second)]
  function find(id){return slots.find(s=>s.id===id)}
  function assign(id){
    const slot=find(id)??slots.find(s=>s.id===null)??slots.find(s=>!s.held)
    if(slot)slot.id=id
    return slot
  }
  function hover(p,id){
    if(!p){
      for(const s of slots)if(id==null||s.id===id){s.hover(null);if(!s.held)s.id=null}
    }else if(!flight.active)assign(id??0)?.hover(p)
  }
  function grab(p,id=0){return !flight.active&&!!assign(id)?.grab(p)}
  function move(p,id=0){find(id)?.move(p)}
  function release(id=0){find(id)?.release()}
  function scatterNow(reduced,supernova=false){
    const isSuper=!!supernova&&charge>=1
    if(slots.some(s=>s.held)||bloom<.86||ribbonActive||!flight.start(reduced,isSuper))return false
    hover(null)
    freeze()
    if(isSuper){
      charge=0;chargeTier=0;chargeCue=false;chargeIdle=0
      fireEcho(1.25)
    }
    return true
  }
  let angle=0,zoom=1,bloom=1,bloomVel=0,turn=0,scale=1,open=1
  let reachedClosed=false
  const clamp=T.MathUtils.clamp
  function freeze(){if(!circleSettling)turn=angle;scale=zoom;open=bloom}
  function rotate(d){turn=angle+clamp(turn-angle+d,-.68,.68)}
  let handZoom=false
  function magnify(r,hand=false){
    handZoom=hand
    scale=clamp(scale*r,.65,2.2)
  }
  function blossom(value){
    open=clamp(value,0,1)
    if(open<.12&&!reachedClosed){sound.cue('close');reachedClosed=true;addCharge(.07)}
    if(open>.78&&reachedClosed){sound.cue('bloom');reachedClosed=false;addCharge(.07)}
  }
  function reset(){
    handZoom=false;flight.clear();turn=0;angle=Math.atan2(Math.sin(angle),Math.cos(angle));open=scale=1;bloomVel=0;reachedClosed=false
    orbPrimed=false;prevBloom=1;suppressBurst=true;ribbonPoints.clear();ribbonActive=false;ribbonFx.clear();pluckGate.clear()
    circleSettling=false;circleRearm.clear();cancelCircles()
    charge=chargeGlow=0;chargeTier=0;chargeCue=false;chargeIdle=0;echoAge=99;echoStrength=0;lean.amount=0;lean.x=lean.y=lean.z=0
  }
  let prevBloom=1,orbPrimed=false,suppressBurst=false
  function pose(dt) {
    // Circling may turn a full loop in about a second; allow a faster, still
    // smoothed follow while the circle gesture is active, then settle back.
    const maxSpin=dt*(circleBoost>.02?7.2:3.6)
    const spin=clamp((turn-angle)*(1-Math.exp(-dt*17)),-maxSpin,maxSpin)
    angle+=spin
    if(circleBoost>0)circleBoost*=Math.exp(-dt*3.6)
    if(circleSettling&&Math.abs(turn-angle)<.0015){angle=turn;circleSettling=false;circleBoost=0}
    else if(Math.abs(turn-angle)<.0006)angle=turn
    if(handZoom){
      // Equal relative motion both ways. A short gap eases towards the last
      // measured target. No extrapolation. Limit catch-up after a late sample.
      const step=Math.log(scale/zoom)*(-Math.expm1(-dt/.042))
      zoom*=Math.exp(clamp(step,-dt*1.65,dt*1.65))
    }else zoom+=(scale-zoom)*(1-Math.exp(-dt*15))
    // Smooth acceleration as well as speed: hand-form targets arrive in 30 Hz
    // steps, so the flower eases rather than stepping between speeds.
    const desired=clamp((open-bloom)*8,-1.65,1.65)
    bloomVel+=(desired-bloomVel)*(1-Math.exp(-dt*22))
    const prior=bloom
    if(dt>0)bloom+=bloomVel*dt
    if((open-bloom)*(open-prior)<=0||Math.abs(open-bloom)<.0003&&Math.abs(bloomVel)<.004){
      bloom=open;bloomVel=0
    }
    bloom=clamp(bloom,0,1)
    const center=Math.max(smooth(0,.35,1-zoom),1-bloom,smooth(0,1,1-Math.cos(angle)))
    const cx=(camera.left+camera.right)/2,cy=(camera.top+camera.bottom)/2
    pivot.position.set(570+(cx-570)*center,-570+(cy+570)*center-(1-bloom)*136-46*smooth(0,.35,1-zoom),0)
    pivot.rotation.y=angle
    pivot.scale.setScalar(zoom)
    sound.space(driftTime,zoom,spin/(dt||1))
  }
  let driftTime=0,previous=0,driftRate=1
  function update(t,dt) {
    const aiming=intent==='AIMING'
    if(aiming)driftRate=0
    else driftRate+=((slots[0].held||slots[1].held?0:1)-driftRate)*(1-Math.exp(-8*dt))
    driftTime+=(t-previous)*driftRate
    previous=t
    camera.position.x=3.3*Math.sin(.47*driftTime)
    camera.position.y=4.6*Math.sin(.56*driftTime)
    camera.updateMatrixWorld()
    pose(dt)
    // Resonance charge feeds the silver glow and slowly cools when idle.
    chargeIdle=ribbonActive?0:chargeIdle+dt
    if(chargeIdle>5&&charge<1)charge=Math.max(0,charge-.028*dt)
    chargeGlow+=(charge-chargeGlow)*(1-Math.exp(-dt*6))
    // Closing into a fist condenses the mercury orb; opening bursts it.
    const collapse=1-smooth(0,.38,bloom)
    if(suppressBurst){
      if(bloom>.42)suppressBurst=false
    } else {
      if(collapse>.72)orbPrimed=true
      if(orbPrimed&&prevBloom<.16&&bloom>=.16){
        orbPrimed=false
        if(orb.burst(1)){
          burstCount++
          sound.burst?.()
          addCharge(.1)
          fireEcho(1.05)
        }
      }
    }
    prevBloom=bloom
    orb.update(dt,t,collapse)
    // Expanding silver echo rings from plucks, bursts and ribbons.
    echoAge+=dt
    echoFade=echoAge<.95?echoMax*Math.pow(1-echoAge/.95,1.25):0
    // Two pinching hands without a petal draw a leaning silver ribbon.
    if(ribbonActive&&ribbonPoints.size===2){
      const [p1,p2]=[...ribbonPoints.values()]
      screenToWorld(p1,worldA);screenToWorld(p2,worldB)
      ribbonFx.setTargets(worldA,worldB)
      ribbonMax=Math.max(ribbonMax,Math.hypot(worldA.x-worldB.x,worldA.y-worldB.y))
    }
    ribbonFx.update(dt,t)
    let goal=0
    if(ribbonActive&&ribbonFx.visible){
      ribbonFx.midpoint(worldMid)
      root.updateWorldMatrix(true,false)
      localMid.copy(worldMid)
      root.worldToLocal(localMid)
      const dx=localMid.x-heartLocal.x,dy=localMid.y-heartLocal.y,dz=(localMid.z-heartLocal.z)*.35
      const len=Math.hypot(dx,dy,dz),inv=1/Math.max(1,len/240)
      const k=1-Math.exp(-dt*11)
      lean.x+=(dx*inv-lean.x)*k;lean.y+=(dy*inv-lean.y)*k;lean.z+=(dz*inv-lean.z)*k
      goal=.24
    }
    lean.amount+=(goal-lean.amount)*(1-Math.exp(-dt*8))
    const flying=flight.advance(dt),pulse=flight.pulse,burstPulse=orb.pulse
    const leanFx=lean.amount>.0015?lean:null
    for(const mesh of surfaces) {
      mesh.userData.update(t,dt,bloom,pulse,aiming&&!flight.active,leanFx)
      const u=mesh.material.uniforms
      if(u.charge){
        u.charge.value=chargeGlow
        u.echo.value=echoFade
        u.echoCenter.value.set(pivot.position.x,pivot.position.y)
        u.echoR.value=22+echoAge*620
        u.echoW.value=26+echoAge*62
      }
    }
    ornaments.update(t,bloom,flying,{dt,burst:burstPulse})
    for(const slot of slots)slot.refresh(t)
    const next=slots[0].candidate??slots[1].candidate
    if(preview && preview.object!==next?.object)preview.object.material.uniforms.preview.value.z=0
    preview=next
    if(preview){
      const u=preview.object.material.uniforms.preview.value
      u.set(preview.uv.x,preview.uv.y,1-(1-u.z)*Math.exp(-dt*32))
    }
  }
  return {scene,update,setIntent,get intent(){return intent},rotate,magnify,blossom,reset,freeze,scatter:scatterNow,
    get busy(){return flight.active},get superbusy(){return flight.active&&flight.isSuper},cancelFlight:flight.clear,
    get opening(){return bloom},
    get pose(){return {angle,zoom,bloom,open}},grab,move,release,hover,surfaces,
    pluckStamen,pluckReset,ribbonDown,ribbonMove,ribbonUp,circleDown,circleMove,circleUp,circleReset,indexCircle,circleLocked,
    get charge(){return charge},get charged(){return charge>=.999},get plucks(){return plucks},
    get ribbonActive(){return ribbonActive},get circling(){return circling},get circleDir(){return circling?circleDir:0},get circleSettling(){return circleSettling},get ribbonOpacity(){return ribbonFx.opacity},
    get orbLevel(){return orb.level},get burstAge(){return orb.age},get burstCount(){return burstCount},get echoStrength(){return echoFade},
    get stamenTips(){return stamenScreen()},
    get selected(){return slots[0].name??slots[1].name},
    get locks(){return slots.map(s=>s.held?s.name:null)},
    get distance(){return max(slots[0].distance,slots[1].distance)},
    get hovered(){return slots[0].hovered??slots[1].hovered}}
}
