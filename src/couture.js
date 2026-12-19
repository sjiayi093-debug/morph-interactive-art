import {preselection} from './preselection.js'
import {scatter} from './scatter.js'
import * as T from 'three'
import {petals} from './petals.js'
import {silver} from './silver.js'
import {details} from './details.js'
import {surfacePicker} from './surfacePicker.js'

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
  let intent='IDLE',preview=null
  function setIntent(next){
    if(next===intent)return
    if(next==='AIMING' || next==='ZOOM' || next==='READY' || next==='BLOOM')turn=angle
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
  function scatterNow(reduced){
    if(slots.some(s=>s.held)||bloom<.86||!flight.start(reduced))return false
    hover(null)
    freeze()
    return true
  }
  let angle=0,zoom=1,bloom=1,turn=0,scale=1,open=1
  let reachedClosed=false
  const clamp=T.MathUtils.clamp
  function freeze(){turn=angle;scale=zoom;open=bloom}
  function rotate(d){turn=angle+clamp(turn-angle+d,-.68,.68)}
  let handZoom=false
  function magnify(r,hand=false){
    handZoom=hand
    scale=clamp(scale*r,.65,2.2)
  }
  function blossom(value){
    open=clamp(value,0,1)
    if(open<.12&&!reachedClosed){sound.cue('close');reachedClosed=true}
    if(open>.78&&reachedClosed){sound.cue('bloom');reachedClosed=false}
  }
  function reset(){handZoom=false;flight.clear();turn=0;angle=Math.atan2(Math.sin(angle),Math.cos(angle));open=scale=1;reachedClosed=false}
  function pose(dt) {
    const spin=clamp((turn-angle)*(1-Math.exp(-dt*17)),-dt*3.6,dt*3.6)
    angle+=spin
    if(handZoom){
      // Equal relative motion both ways. A short gap eases towards the last
      // measured target. No extrapolation. Limit catch-up after a late sample.
      const step=Math.log(scale/zoom)*(-Math.expm1(-dt/.042))
      zoom*=Math.exp(clamp(step,-dt*1.65,dt*1.65))
    }else zoom+=(scale-zoom)*(1-Math.exp(-dt*15))
    bloom+=clamp((open-bloom)*(1-Math.exp(-dt*8)),-1.65*dt,1.65*dt)
    if(Math.abs(bloom-open)<.0002)bloom=open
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
    const flying=flight.advance(dt),pulse=flight.pulse
    for(const mesh of surfaces) mesh.userData.update(t,dt,bloom,pulse,aiming&&!flight.active)
    ornaments.update(t,bloom,flying)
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
    get busy(){return flight.active},cancelFlight:flight.clear,
    get opening(){return bloom},
    get pose(){return {angle,zoom,bloom,open}},grab,move,release,hover,surfaces,
    get selected(){return slots[0].name??slots[1].name},
    get locks(){return slots.map(s=>s.held?s.name:null)},
    get distance(){return max(slots[0].distance,slots[1].distance)},
    get hovered(){return slots[0].hovered??slots[1].hovered}}
}
