import * as T from 'three'
import {sphereLayers} from './gaiaOcean.js'
import {sky} from './gaiaSky.js'
import {silver} from './silver.js'

const {sin,cos,exp,PI,min,max,abs}=Math
const clamp=T.MathUtils.clamp

export function gaia(camera,sound){
  const scene=new T.Scene(),pivot=new T.Group(),orbit=new T.Group()
  scene.add(pivot)
  pivot.add(orbit)
  const layers=sphereLayers(orbit)
  const space=sky(scene,pivot,silver(.05,.27,0))
  let intent='IDLE',busy=false
  let angle=0,turn=0,tilt=0,tiltTarget=0,zoom=1,scale=1,handZoom=false
  let idle=0,quiet=1.5,rate=0,prev=0
  function pause(){quiet=0;rate=0}
  function rotate(d){
    if(busy||intent==='ZOOM'||intent==='AIMING')return false
    pause()
    turn=angle+clamp(turn-angle+d,-.9,.9)
  }
  function drag(dx,dy=0){
    if(busy)return
    pause()
    turn+=dx*4.4
    tiltTarget=clamp(tiltTarget+dy*2.0,-1.42,1.42)
  }
  function magnify(r,hand=false){
    if(busy||!Number.isFinite(r)||r<=0)return false
    pause()
    handZoom=hand
    scale=clamp(scale*r,.65,2.8)
    turn=angle;tiltTarget=tilt
  }
  function reset(){
    turn=angle=tilt=tiltTarget=idle=0
    scale=zoom=1
    intent='IDLE'
    pause()
  }
  function freeze(){turn=angle;scale=zoom;tiltTarget=tilt;pause()}
  function setIntent(next){
    if(next==='AIMING'||next==='ZOOM'||intent==='ZOOM'||intent==='ROTATING')freeze()
    intent=next
  }
  function pose(dt,elapsed){
    if(intent==='AIMING'||intent==='ZOOM'||intent==='ROTATING'||busy)pause()
    else quiet+=dt
    rate+=((quiet>.9?1:0)-rate)*(1-exp(-dt*2.3))
    idle+=elapsed*rate*.024
    const spin=clamp((turn-angle)*(1-exp(-dt*15)),-dt*4.2,dt*4.2)
    angle+=spin
    tilt+=(tiltTarget-tilt)*(1-exp(-dt*14))
    if(handZoom){
      const step=Math.log(scale/zoom)*(-Math.expm1(-dt/.042))
      zoom*=Math.exp(clamp(step,-dt*1.65,dt*1.65))
    }else zoom+=(scale-zoom)*(1-exp(-dt*14))
    const width=camera.right-camera.left,height=camera.top-camera.bottom
    const fit=min(height/941,width/985)
    pivot.position.set(camera.position.x+(camera.left+camera.right)/2,
      camera.position.y+(camera.top+camera.bottom)/2+15*fit,0)
    pivot.scale.setScalar(zoom*fit)
    orbit.rotation.set(.19+tilt,-2.283+angle+idle,0,'XYZ')
    return spin/(dt||1)
  }
  function update(t,dt){
    const spin=pose(dt,t-prev)
    prev=t
    layers.uniforms.t.value=t
    space.update(t)
    sound.space?.(t,zoom,spin)
  }
  return {
    id:'gaia',scene,update,rotate,drag,magnify,reset,freeze,setIntent,cancelFlight(){},
    get intent(){return intent},get busy(){return busy},get opening(){return 1},
    get pose(){return {angle,zoom,bloom:1,tilt}},
    hasPull:false,handRotation:true,tips:['gaiaRotate','gaiaZoom'],baseHint:'gaiaDrag'
  }
}
