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

export function couture(camera,sound,marker) {
  const scene=new T.Scene(),surfaces=petals(silver)
  const pivot=new T.Group(),root=new T.Group()
  root.position.set(-570,570,0)
  pivot.add(root)
  root.add(...surfaces)
  scene.add(pivot)
  const ornaments=details(root),picker=surfacePicker(camera,surfaces,ornaments.objects)
  const drawThreads=threads(root)
  const delta=new T.Vector3(),end=new T.Vector3(),screen=new T.Vector3()
  let hit=null,hoverPoint=null,over=null,dirty=false,hoverTime=-1
  function hover(p) {
    hoverPoint=p
    dirty=true
  }
  function grab(p) {
    const h=picker.lock(p)
    if(!h || h.uv.x<.14){picker.unlock();hover(null);return false}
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
  let angle=0,zoom=1,bloom=1,turn=0,scale=1,open=1
  let reachedClosed=false
  const clamp=T.MathUtils.clamp
  function freeze(){turn=angle;scale=zoom;open=bloom}
  function rotate(d){turn=angle+clamp(turn-angle+d,-.68,.68)}
  function magnify(r){scale=clamp(scale*r,.65,2.2)}
  function blossom(value){
    open=clamp(value,0,1)
    if(open<.12&&!reachedClosed){sound.cue('close');reachedClosed=true}
    if(open>.78&&reachedClosed){sound.cue('bloom');reachedClosed=false}
  }
  function reset(){turn=0;angle=Math.atan2(Math.sin(angle),Math.cos(angle));open=scale=1;reachedClosed=false}
  function pose(dt) {
    const spin=clamp((turn-angle)*(1-Math.exp(-dt*17)),-dt*3.6,dt*3.6)
    angle+=spin
    zoom+=(scale-zoom)*(1-Math.exp(-dt*15))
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
    driftRate+=((hit?.object.userData.motion.held?0:1)-driftRate)*(1-Math.exp(-8*dt))
    driftTime+=(t-previous)*driftRate
    previous=t
    camera.position.x=3.3*Math.sin(.47*driftTime)
    camera.position.y=4.6*Math.sin(.56*driftTime)
    camera.updateMatrixWorld()
    pose(dt)
    for(const mesh of surfaces) mesh.userData.update(t,dt,bloom)
    ornaments.update(t,bloom)
    if(dirty || (hoverPoint && t-hoverTime>.125)) {
      hoverTime=t
      over=hoverPoint?picker.pick(hoverPoint):null
      if(over && over.uv.x<.14)over=null
      dirty=false
    }
    const motion=hit?.object.userData.motion
    const distance=motion?.offset.length()||0
    if(hit) {
      end.copy(hit.point).add(motion.offset)
      end.z+=smooth(0,150,distance)*48
      if(motion.held)sound.tension(distance/motion.limit)
      else if(distance===0)hit=null
    }
    drawThreads(hit,end,distance)
    markerAt(motion?.held?hit.object.localToWorld(end):over?.point,!!motion?.held)
  }
  return {scene,update,rotate,magnify,blossom,reset,freeze,
    get pose(){return {angle,zoom,bloom,open}},grab,move,release,hover,surfaces,
    get selected(){return hit?.object.name??null},
    get distance(){return hit?.object.userData.motion.offset.length()??0},
    get hovered(){return over?.object.name??null}}
}
