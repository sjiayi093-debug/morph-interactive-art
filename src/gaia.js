import {play} from './metrics.js'
import {trackball} from './gaiaTrackball.js'
import {nucleus} from './gaiaCrystal.js'
import {holds} from './gaiaHolds.js'
import {celestial} from './gaiaPaths.js'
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
  const ball=trackball(orbit.quaternion)
  const layers=sphereLayers(orbit)
  const space=sky(scene,pivot,silver(.05,.27,0))
  const annotations=new T.Group()
  orbit.add(annotations)
  const paths=celestial(annotations,layers.uniforms,sound)
  const core=nucleus(orbit)
  let phase=0,cooldown=0,resolved=false,inside=0
  const ease=(x,a,b)=>T.MathUtils.smoothstep(x,a,b)
  function rebirth(){
    if(owner||busy||cooldown>0)return false
    freeze()
    gate.reset()
    play('rebirth')
    phase=0;busy=true;resolved=false;cooldown=7
    sound.crystal?.('gatherCore')
    return true
  }
  function evolve(t,dt,travel){
    cooldown=Math.max(0,cooldown-dt)
    if(busy){
      phase+=dt
      if(phase>=2.85&&!resolved){sound.crystal?.('resolve');resolved=true}
      if(phase>=4.65){phase=0;busy=false;pause()}
    }
    const split=ease(phase,.62,2.16)-ease(phase,2.56,4.62)
    const gather=ease(phase,0,.53)-ease(phase,.53,1.36)
    inside=(1-travel)*ease(zoom,1.8,2.39)*(1-ease(phase,0,.64)+ease(phase,4.06,4.65))
    layers.uniforms.fracture.value=split
    layers.uniforms.collapse.value=gather
    layers.uniforms.inside.value=inside
    annotations.visible=split<.08
    core(t,Math.max(inside,split))
  }
  const local=new T.Vector3(),inverse=new T.Quaternion()
  const gate=holds()
  let night=0,nightTarget=0,hovered='',hoverUntil=0
  const radius=()=>clamp(25/pivot.scale.x,15,52)
  function toggleNight(){
    if(busy||owner||gate.dual)return
    play('day_night')
    nightTarget=1-nightTarget
    signal(nightTarget?'night':'day',1.65)
    sound.crystal?.(nightTarget?'night':'day')
  }
  function sample(hands,time){
    if(busy||owner){gate.reset();return}
    const event=gate.sample(hands,time)
    if(event==='night')toggleNight()
    if(event==='rebirth')rebirth()
    const h=hands[0]
    if(!busy&&intent==='ROTATING'&&hands.length===1&&!gate.dual&&h.points&&
       !h.missing&&!h.pinched&&!h.aiming&&!h.count&&h.form?.amount>.70){
      ball.sample(h,time)
      pause()
    }else if(ball.active)ball.stop()
  }
  let now=0,owner=null,hint='',until=0
  function signal(key,hold=1.3){hint=key;until=now+hold}
  function screen(p){
    const x=(p.x-.5)*(camera.right-camera.left)/pivot.scale.x
    const y=(.5-p.y)*(camera.top-camera.bottom)/pivot.scale.x-15/zoom
    return local.set(x,y,0)
  }
  function surface(p){
    const v=screen(p),rr=377**2-v.lengthSq()
    if(rr<0)return null
    v.z=Math.sqrt(rr)
    return v.normalize().applyQuaternion(inverse.copy(orbit.quaternion).invert())
  }
  // Aurora audio for a pointing finger or a gliding mouse: pointer speed and pan
  // drive the looped bell layer; every way of leaving the surface fades it out.
  let auroraSound=null
  function stopAuroraSound(){
    if(auroraSound===null)return
    auroraSound=null
    sound.aurora?.(0)
  }
  function auroraSlide(d){
    const p=d.point,t=performance.now()/1000
    if(auroraSound&&auroraSound.id===d.id){
      const dt=t-auroraSound.t,dx=p.x-auroraSound.x,dy=p.y-auroraSound.y,dist=Math.hypot(dx,dy)
      if(dt>0.004&&dt<0.24){
        const speed=dist/dt
        if(dist>=.0011&&speed>=.02)sound.aurora?.(Math.max(.1,Math.min(1.25,speed*.75)),Math.max(-.9,Math.min(.9,p.x*1.8-.9)))
        else sound.aurora?.(0)
      }else if(dt>=.24)sound.aurora?.(0)
    }
    auroraSound={id:d.id,x:p.x,y:p.y,t}
  }
  function point(d){
    if(busy||owner||intent==='ZOOM'||d.source==='touch'){stopAuroraSound();return}
    if(d.source==='hand'&&(!d.hand?.form?.pointing||d.hand.pinched)){stopAuroraSound();return}
    if(d.source==='hand')freeze()
    const previous=hovered
    hovered=space.aim(screen(d.point),radius())
    hoverUntil=now+.24
    if(hovered){
      stopAuroraSound()
      if(hovered==='gravity'&&previous!==hovered)sound.crystal?.('gravity',d.point.x-.5)
      if(hovered==='gravity')play('gravity',true,d.source)
      signal(hovered,.48)
      return
    }
    const hit=surface(d.point)
    if(hit){
      pause()
      paths.localUp.set(0,1,0).applyQuaternion(inverse)
      if(paths.trail.add(hit,now))play('aurora',true,d.source)
      signal('aurora',.45)
      if(d.source==='hand'||d.source==='mouse')auroraSlide(d)
      else stopAuroraSound()
    }else stopAuroraSound()
  }
  function press(d){
    if(busy||owner||intent==='ZOOM')return
    stopAuroraSound()
    freeze()
    const hit=surface(d.point)
    owner={stamp:performance.now(),id:d.id,source:d.source,at:now,start:d.point,last:d.point,hit:hit?.clone(),moved:false}
  }
  function move(d){
    if(!owner||owner.id!==d.id||busy)return
    const p=d.point,o=owner
    if(Math.hypot(p.x-o.start.x,p.y-o.start.y)>(o.source==='hand'?.054:.009))o.moved=true
    if(o.moved && o.source!=='hand'){
      const t=performance.now(),r=377*pivot.scale.x
      if(o.last.x!==p.x||o.last.y!==p.y)play('rotate',true,o.source)
      ball.pointer(o.last,p,(camera.right-camera.left)/r,(camera.top-camera.bottom)/r,(t-o.stamp)/1000)
      o.stamp=t
    }
    o.last=p
  }
  function release(d){
    if(!owner||owner.id!==d.id)return
    const o=owner
    owner=null
    if(d.interrupted)freeze()
    else if(o.moved&&o.source!=='hand')ball.release()
    if(!busy&&!d.interrupted&&!o.moved&&o.hit&&now-o.at<.46){
      const result=paths.tap(o.hit,now,(o.start.x-.5)*1.5,o.source!=='hand')
      play('pulse',false,o.source)
      if(result==='link')play('link',false,o.source)
      signal(result)
    }
  }
  function cancel(){stopAuroraSound();owner=null;gate.reset();space.aim(null);hovered='';paths.trail.end();freeze()}
  let intent='IDLE',busy=false
  let zoom=1,scale=1,handZoom=false
  let quiet=1.5,rate=0,prev=0
  function pause(){quiet=0;rate=0}
  function rotate(d){
    if(busy||owner||gate.dual||intent==='ZOOM'||intent==='AIMING')return false
    pause()
    if(d)play('rotate',true)
    ball.rotate(clamp(d,-.9,.9))
  }
  function drag(dx,dy=0){
    if(busy)return
    pause()
    ball.rotate(dx*4.4,dy*3.4)
  }
  function magnify(r,hand=false){
    if(busy||owner||gate.dual||!Number.isFinite(r)||r<=0)return false
    pause()
    handZoom=hand
    const next=clamp(scale*r,.65,2.8)
    if(Math.abs(next-scale)>.002)play('zoom',true)
    if(scale<=1.8&&next>1.8)play('core',true)
    scale=next
    ball.stop()
  }
  function reset(){
    busy=false;phase=cooldown=0
    cancel();space.reset();nightTarget=night=0;paths.clear();until=0
    ball.reset()
    scale=zoom=1
    intent='IDLE'
    pause()
  }
  function freeze(){ball.stop();scale=zoom;pause()}
  function setIntent(next){
    if(next===intent)return
    if(next!=='AIMING')stopAuroraSound()
    if(intent==='AIMING')paths.trail.end()
    // A flickering palm must not cut off a zoom that is still catching up.
    if(intent==='ZOOM'){ball.stop();pause()}else freeze()
    intent=next
  }
  function pose(dt,elapsed){
    if(owner||intent==='AIMING'||intent==='ZOOM'||intent==='ROTATING'||busy)pause()
    else quiet+=dt
    rate+=((quiet>.9?1:0)-rate)*(1-exp(-dt*2.3))
    const spin=ball.advance(dt,Math.min(dt,elapsed)*rate*.024)
    if(handZoom){
      const step=Math.log(scale/zoom)*(-Math.expm1(-dt/.042))
      zoom*=Math.exp(clamp(step,-dt*4.5,dt*4.5))
    }else zoom+=(scale-zoom)*(1-exp(-dt*14))
    const width=camera.right-camera.left,height=camera.top-camera.bottom
    const fit=min(height/941,width/985)
    pivot.position.set(camera.position.x+(camera.left+camera.right)/2,
      camera.position.y+(camera.top+camera.bottom)/2+15*fit,0)
    pivot.scale.setScalar(zoom*fit)
    return spin
  }
  function update(t,dt,travel=0){
    if(!busy)now+=dt
    if(auroraSound&&performance.now()/1000-auroraSound.t>.16)stopAuroraSound()
    layers.uniforms.clock.value=now
    paths.update(now)
    const spin=pose(dt,t-prev)
    prev=t
    layers.uniforms.t.value=t
    night+=(nightTarget-night)*(1-exp(-dt*3.1))
    layers.uniforms.night.value=night
    if(hovered&&now>hoverUntil&&!owner){space.aim(null);hovered=''}
    space.update(t,dt)
    evolve(t,dt,travel)
    sound.space?.(t,zoom,spin)
  }
  return {
    id:'gaia',scene,layers,update,paths,space,gate,sample,toggleNight,rebirth,
    get phase(){return phase},get inside(){return inside},get fracture(){return layers.uniforms.fracture.value},get night(){return night},press,point,move,release,cancel,surface,orbit,pivot,
    get hint(){return busy?'rebirth':gate.armed?'unfold':gate.dual?'twoFists':gate.single?'holdNight':now<until?hint:paths.pending?'pendingLink':inside>.45?'core':null},rotate,drag,magnify,reset,freeze,setIntent,cancelFlight(){},
    get intent(){return intent},get busy(){return busy},get opening(){return 1},
    get pose(){return {angle:ball.angle,zoom,bloom:1,tilt:ball.tilt}},
    hasPull:false,handRotation:true,tips:['gaiaRotate','gaiaZoom'],baseHint:'gaiaDrag'
  }
}
