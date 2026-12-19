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
  scene.add(...surfaces)
  const ornaments=details(scene),picker=surfacePicker(camera,surfaces,ornaments.objects)
  const drawThreads=threads(scene)
  const delta=new T.Vector3(),end=new T.Vector3(),screen=new T.Vector3()
  let hit=null,hoverPoint=null,over=null,dirty=false,hoverTime=-1
  function hover(p) {
    hoverPoint=p
    dirty=true
  }
  function grab(p) {
    const h=picker.lock(p)
    if(!h || h.uv.x<.14){picker.unlock();hover(null);return false}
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
  let driftTime=0,previous=0,driftRate=1
  function update(t,dt) {
    driftRate+=((hit?.object.userData.motion.held?0:1)-driftRate)*(1-Math.exp(-8*dt))
    driftTime+=(t-previous)*driftRate
    previous=t
    camera.position.x=3.3*Math.sin(.47*driftTime)
    camera.position.y=4.6*Math.sin(.56*driftTime)
    camera.updateMatrixWorld()
    for(const mesh of surfaces) mesh.userData.update(t,dt)
    ornaments.update(t)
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
    markerAt(motion?.held?end:over?.point,!!motion?.held)
  }
  return {scene,update,grab,move,release,hover,surfaces,
    get selected(){return hit?.object.name??null},
    get distance(){return hit?.object.userData.motion.offset.length()??0},
    get hovered(){return over?.object.name??null}}
}
