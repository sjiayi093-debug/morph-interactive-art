import {play,fail,currentSource} from './metrics.js'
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
  let ribbonActive=false,ribbonMax=0,circleLive=false,circleIdle=0,circleIdleFrames=0,circleDir=0,circleBoost=0,circleSettling=false,circleOwner=null
  const pluckGate=new Map(),ribbonPoints=new Map(),circleState=new Map()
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
    const radius=Math.max(26,Math.min(42,Math.min(W,H)*.045))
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
    play('stamen')
    fireEcho(.72)
    return true
  }
  function ribbonDown(id,point){
    if(!point||flight.active||slots.some(s=>s.held))return false
    ribbonPoints.set(id,{x:point.x,y:point.y})
    if(ribbonPoints.size===2&&!ribbonActive){
      const [p1,p2]=[...ribbonPoints.values()]
      ribbonActive=true;ribbonMax=0
      play('ribbon')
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
  // Single-hand loose live circle (plus mouse/touch fallback): tracing even a
  // small, oval or imperfect loop with index + middle finger turns the
  // flower live (clockwise -> right, counter-clockwise -> left). However far it
  // was turned, stopping always settles onto the front facing the stamens (k*2π).
  const TAU=Math.PI*2,CIRCLE_GAIN=1
  const HAND_MIN_ARC=1.1,POINTER_MIN_ARC=.16,CIRCLE_DECAY=760,HAND_DECAY=2400,CIRCLE_STOP=.36
  // Fingertip travel within HAND_WINDOW ms, as a share of the short screen side.
  const HAND_WINDOW=460,HAND_STILL=.024,HAND_START=.042
  function cancelCircles(){
    circleState.clear();circleLive=false;circleIdle=0;circleIdleFrames=0;circleSettling=false;circleBoost=0;circleDir=0;circleOwner=null
  }
  function liveRotate(delta,dir,now,id){
    if(!delta)return false
    if(circleSettling){circleSettling=false;turn=angle}
    circleLive=true;circleIdle=0;circleIdleFrames=0;circleBoost=1;circleDir=dir;circleOwner=id
    rotate(delta,true)
    return true
  }
  function endLiveCircle(){
    if(!circleLive)return
    let owed=0
    for(const t of circleState.values())if(t.live&&Math.abs(t.debt)>1e-4){
      const d=clamp(t.debt,-TAU,TAU);turn+=d;owed+=Math.abs(d)
    }
    const dir=circleDir
    circleLive=false;circleDir=0;circleOwner=null
    // Trim only extreme lag spikes while keeping full-circle momentum.
    const room=1.15+owed,raw=angle+clamp(turn-angle,-room,room)
    // Always rest on a front face; from around the back, carry on the way it was turning.
    turn=Math.round(raw/TAU+dir*.1)*TAU
    if(Math.abs(turn-angle)>.0012){circleSettling=true;circleBoost=1}
    else{angle=turn;circleSettling=false;circleBoost=0}
    for(const t of circleState.values()){t.live=false;t.arc=0;t.rawArc=0;t.debt=0;t.reverse=0;t.peak=0;t.last=t.prev=t.rawPrev=t.smooth=null}
  }
  function makeCircleTrack(type,now){
    return {type,recent:[],last:null,prev:null,rawPrev:null,smooth:null,arc:0,rawArc:0,peak:0,debt:0,reverse:0,live:false,everLive:false,plucked:false,liveSign:0,time:now,lastTurn:now,lastMove:now}
  }
  function checkCircleAbort(t){
    if(t&&t.type==='hand'&&!t.everLive&&!t.plucked&&t.peak>=HAND_MIN_ARC*.5&&t.peak<HAND_MIN_ARC){
      fail('circle_abort')
    }
  }
  function feedCircle(id,t,point){
    if(t.type==='hand'&&(ribbonActive||slots.some(s=>s.held)||flight.active))return false
    if(circleLive&&circleOwner!==null&&circleOwner!==id)return false
    const W=viewW(),H=viewH(),px=point.x*W,py=point.y*H
    // Hand headings need a longer chord: tiny steps turn landmark jitter into spin.
    const minStep=t.type==='hand'?Math.max(6,Math.min(W,H)*.016):Math.max(1.4,Math.min(W,H)*.0024)
    const maxStep=Math.max(170,Math.min(W,H)*.32)
    const now=performance.now()
    const rawDt=Math.max(0,now-t.time)
    if(!t.live){
      if(rawDt>950){checkCircleAbort(t);t.arc=0;t.rawArc=0;t.peak=0;t.prev=t.rawPrev=t.smooth=null}
      else{
        t.arc*=Math.exp(-Math.min(80,rawDt)/(t.type==='hand'?HAND_DECAY:CIRCLE_DECAY))
        t.rawArc*=Math.exp(-Math.min(80,rawDt)/(CIRCLE_DECAY*4))
      }
    }
    t.time=now
    // Direction alone cannot tell a circle from a resting, trembling finger, so
    // also require the fingertip to really travel within the recent window.
    let reach=Infinity,still=0,roomy=true
    if(t.type==='hand'){
      const size=Math.min(W,H)
      still=size*HAND_STILL
      t.recent.push({x:px,y:py,time:now})
      while(now-t.recent[0].time>HAND_WINDOW)t.recent.shift()
      let x0=px,x1=px,y0=py,y1=py
      for(const q of t.recent){x0=min(x0,q.x);x1=max(x1,q.x);y0=min(y0,q.y);y1=max(y1,q.y)}
      reach=Math.hypot(x1-x0,y1-y0)
      roomy=reach>=size*HAND_START
      const settled=now-t.recent[0].time>HAND_WINDOW*.7
      if(t.live&&settled&&reach<still){endLiveCircle();return false}
      if(!t.live&&(circleSettling||(settled&&reach<still))){
        t.arc=0;t.rawArc=0;t.peak=0;t.prev=t.rawPrev=t.smooth=null
        t.last={x:px,y:py};t.lastMove=now
        return false
      }
    }
    if(!t.last){t.last={x:px,y:py};t.lastMove=now;return false}
    const dx=px-t.last.x,dy=py-t.last.y,dist=Math.hypot(dx,dy)
    if(dist<minStep)return false
    if(dist>maxStep){
      t.prev=null;t.rawPrev=null;t.smooth=null;t.arc=0;t.rawArc=0;t.debt=0;t.reverse=0
      t.last={x:px,y:py};t.lastMove=now
      return false
    }
    // The straight side of an oval barely turns; a travelling finger is still circling.
    if(t.live&&reach>=still){circleIdle=0;circleIdleFrames=0}
    const raw={x:dx/dist,y:dy/dist}
    // Back-and-forth linear strumming reverses nearly 180 deg; reset unlatched arc
    // while keeping oval end-caps valid once circling or turning < ~152 deg.
    if(!t.live&&t.rawPrev&&t.rawPrev.x*raw.x+t.rawPrev.y*raw.y<-.88){
      t.arc=0;t.rawArc=0;t.peak=0;t.prev=raw;t.rawPrev=raw;t.smooth=raw;t.last={x:px,y:py};t.lastMove=now
      return false
    }
    if(!t.live&&t.rawPrev){
      const rTurn=Math.atan2(t.rawPrev.x*raw.y-t.rawPrev.y*raw.x,t.rawPrev.x*raw.x+t.rawPrev.y*raw.y)
      if(Math.abs(rTurn)<=2.78)t.rawArc+=clamp(rTurn,-1.45,1.45)*(!t.prev?1.5:1)*CIRCLE_GAIN
    }
    t.rawPrev=raw
    let v=raw
    if(t.smooth){
      const sx=t.smooth.x*.28+raw.x*.72,sy=t.smooth.y*.28+raw.y*.72
      const sl=Math.hypot(sx,sy)||1
      v={x:sx/sl,y:sy/sl}
    }
    t.smooth=v
    if(!t.prev){t.prev=v;t.last={x:px,y:py};t.lastMove=now;return false}
    const cross=t.prev.x*v.y-t.prev.y*v.x,dot=t.prev.x*v.x+t.prev.y*v.y
    const turnDelta=Math.atan2(cross,dot)
    t.prev=v;t.last={x:px,y:py};t.lastMove=now
    if(Math.abs(turnDelta)>2.78){
      if(!t.live)t.arc=0
      return false
    }
    let applied=false
    const minTurn=t.live?.002:.004
    if(Math.abs(turnDelta)>=minTurn){
      const stepTurn=clamp(turnDelta,-1.45,1.45)*CIRCLE_GAIN
      const turnSign=Math.sign(stepTurn)
      const threshold=t.type==='pointer'?POINTER_MIN_ARC:HAND_MIN_ARC
      if(!t.live){
        t.arc+=stepTurn
        t.peak=Math.max(t.peak,Math.abs(t.arc))
        t.lastTurn=now
        const arcSign=Math.sign(t.arc)
        if(Math.abs(t.arc)>=threshold&&arcSign===turnSign&&roomy){
          t.live=true
          t.everLive=true
          t.peak=0
          t.liveSign=arcSign
          // Smoothly pay back the full pre-activation swept arc over the loop so one
          // human hand circle yields a true 360 deg flower rotation without stopping on the back.
          const entryArc=Math.sign(t.rawArc)===arcSign&&Math.abs(t.rawArc)>Math.abs(t.arc)?clamp(t.rawArc,-TAU,TAU):t.arc
          t.debt=entryArc-stepTurn
          let delta=stepTurn
          const take=Math.sign(t.debt)*Math.min(Math.abs(t.debt),Math.abs(stepTurn)*.65)
          t.debt-=take
          delta+=take
          applied=liveRotate(delta,arcSign,now,id)
        }
      }else{
        t.lastTurn=now
        if(turnSign===t.liveSign){
          t.reverse*=.5
          let delta=stepTurn
          if(Math.abs(t.debt)>1e-4){
            const take=Math.sign(t.debt)*Math.min(Math.abs(t.debt),Math.abs(stepTurn)*.62)
            t.debt-=take
            delta+=take
          }
          applied=liveRotate(delta,t.liveSign,now,id)
        }else{
          // Wobbles on an irregular or oval loop briefly bend the wrong way; absorb
          // small dips without dropping live rotation, but switch cleanly on a real reversal.
          t.reverse+=stepTurn
          if(Math.abs(t.reverse)>=(t.type==='pointer'?threshold:.56)*.82){
            t.liveSign=turnSign
            t.debt=t.reverse-stepTurn
            t.reverse=0
            applied=liveRotate(stepTurn,turnSign,now,id)
          }else{
            circleIdle=0;circleIdleFrames=0
          }
        }
      }
    }
    return applied
  }
  // Mouse / touch fallback: press and drag a circle in empty space.
  function circleDown(id,point){
    if(!point||ribbonActive||slots.some(s=>s.held))return false
    circleState.set(id,makeCircleTrack('pointer',performance.now()))
    return true
  }
  function circleUp(id,plucked=false){
    const t=circleState.get(id)
    if(!t)return
    if(plucked)t.plucked=true
    else checkCircleAbort(t)
    circleState.delete(id)
    if(circleLive&&(circleOwner===null||circleOwner===id))endLiveCircle()
  }
  function circleReset(ids){
    if(ids){
      for(const id of ids)circleState.delete(id)
      if(circleLive&&(circleOwner===null||ids.includes(circleOwner)))endLiveCircle()
    }else cancelCircles()
  }
  function circleMove(id,point){
    if(!point||ribbonActive)return
    let t=circleState.get(id)
    if(!t){t=makeCircleTrack('pointer',performance.now());circleState.set(id,t)}
    feedCircle(id,t,point)
  }
  function circleLocked(){return false}
  // Index + middle finger: loose circle anywhere rotates the flower live.
  function indexCircle(id,point){
    if(!point)return 'none'
    if(ribbonActive||slots.some(s=>s.held)||flight.active){circleState.delete(id);return 'none'}
    const now=performance.now()
    let t=circleState.get(id)
    if(!t||t.type!=='hand'){t=makeCircleTrack('hand',now);circleState.set(id,t)}
    feedCircle(id,t,point)
    return 'blank'
  }
  // True while live circle rotation owns the pointer, pausing petal hover and stamen plucks.
  function circleEngaged(){
    return circleLive
  }
  function circleRecent(){
    return circleLive
  }
  function setIntent(next){
    if(next===intent)return
    // Leaving the pointing intent ends any index circle and re-arms the next
    // round; mouse/touch circles release through circleUp. Keep the residual
    // turn target so a drawn turn is never truncated while it settles.
    if(next!=='AIMING'){
      circleState.clear()
      if(circleLive)endLiveCircle()
    }
    if(!(circleSettling||circleBoost>.02)&&(next==='AIMING' || next==='ZOOM' || next==='READY' || next==='BLOOM'))turn=angle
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
      if(circleLive)endLiveCircle()
      circleSettling=false
      circleState.clear()
      freeze()
      h.object.worldToLocal(h.point)
      hit=h
      hover(null)
      h.object.userData.grip(h)
      play('petal_pull')
      if(slots.every(s=>s.held))play('dual_pull')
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
    play(isSuper?'supernova':'scatter')
    hover(null)
    freeze()
    if(isSuper){
      charge=0;chargeTier=0;chargeCue=false;chargeIdle=0
      fireEcho(1.25)
    }
    return true
  }
  let angle=0,spinVel=0,zoom=1,bloom=1,bloomVel=0,turn=0,scale=1,open=1
  let reachedClosed=false
  const clamp=T.MathUtils.clamp
  function freeze(){if(!circleSettling)turn=angle;scale=zoom;open=bloom}
  function rotate(d,live=false){
    if(d)play('rotate',true)
    if(live)turn+=clamp(d,-1.6,1.6)
    else{circleSettling=false;turn=angle+clamp(turn-angle+d,-.68,.68)}
  }
  let handZoom=false
  function magnify(r,hand=false){
    handZoom=hand
    const next=clamp(scale*r,.65,2.2)
    if(Math.abs(next-scale)>.002)play('zoom',true)
    scale=next
  }
  let bloomSource
  function blossom(value){
    bloomSource=currentSource()
    open=clamp(value,0,1)
    if(open<.12&&!reachedClosed){play('close');sound.cue('close');reachedClosed=true;addCharge(.07)}
    if(open>.78&&reachedClosed){play('bloom');sound.cue('bloom');reachedClosed=false;addCharge(.07)}
  }
  function reset(){
    handZoom=false;flight.clear();turn=0;spinVel=0;angle=Math.atan2(Math.sin(angle),Math.cos(angle));open=scale=1;bloomVel=0;reachedClosed=false
    orbPrimed=false;prevBloom=1;suppressBurst=true;ribbonPoints.clear();ribbonActive=false;ribbonFx.clear();pluckGate.clear()
    circleSettling=false;circleLive=false;cancelCircles()
    charge=chargeGlow=0;chargeTier=0;chargeCue=false;chargeIdle=0;echoAge=99;echoStrength=0;lean.amount=0;lean.x=lean.y=lean.z=0
  }
  let prevBloom=1,orbPrimed=false,suppressBurst=false
  function pose(dt) {
    // Circling may turn a full loop in about a second; allow a faster, still
    // smoothed follow while the circle gesture is active, then settle back.
    let spin
    if(circleLive||circleSettling){
      // Critically damped: speed itself is continuous, so 30 Hz hand steps and
      // oval ends no longer lurch, and release glides onto the front.
      const w=circleLive?11:7,limit=circleLive?9.5:6.5,e=Math.exp(-w*dt)
      const gap=clamp(angle-turn,-2*limit/w,2*limit/w),to=angle-gap,k=(spinVel+w*gap)*dt
      const next=to+(gap+k)*e
      spinVel=clamp((spinVel-w*k)*e,-limit,limit)
      spin=clamp(next-angle,-limit*dt,limit*dt)
    }else{
      const maxSpin=dt*(circleBoost>.02?14:3.6)
      spin=clamp((turn-angle)*(1-Math.exp(-dt*18)),-maxSpin,maxSpin)
      spinVel=spin/(dt||1)
    }
    angle+=spin
    if(circleBoost>0)circleBoost*=Math.exp(-dt*3.6)
    if(circleSettling&&Math.abs(turn-angle)<.0015&&Math.abs(spinVel)<.05){spinVel=0;angle=turn;circleSettling=false;circleBoost=0;circleDir=0}
    else if(!circleLive&&!circleSettling&&Math.abs(turn-angle)<.0006)angle=turn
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
          play('burst',false,bloomSource)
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
    if(circleLive){
      circleIdle+=dt;circleIdleFrames++
      if(circleIdleFrames>=2&&circleIdle>CIRCLE_STOP)endLiveCircle()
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
    get pose(){return {angle,zoom,bloom,open}},grab,move,release,hover,surfaces,ornaments,
    unfold(){orbPrimed=false;suppressBurst=true;open=1},
    pluckStamen,pluckReset,ribbonDown,ribbonMove,ribbonUp,circleDown,circleMove,circleUp,circleReset,indexCircle,circleLocked,circleEngaged,circleRecent,
    get charge(){return charge},get charged(){return charge>=.999},get plucks(){return plucks},
    get ribbonActive(){return ribbonActive},get circling(){return circleLive},get circleDir(){return circleLive?circleDir:0},get circleSettling(){return circleSettling},get ribbonOpacity(){return ribbonFx.opacity},
    get orbLevel(){return orb.level},get burstAge(){return orb.age},get burstCount(){return burstCount},get echoStrength(){return echoFade},
    get stamenTips(){return stamenScreen()},
    get selected(){return slots[0].name??slots[1].name},
    get locks(){return slots.map(s=>s.held?s.name:null)},
    get distance(){return max(slots[0].distance,slots[1].distance)},
    get hovered(){return slots[0].hovered??slots[1].hovered}}
}
