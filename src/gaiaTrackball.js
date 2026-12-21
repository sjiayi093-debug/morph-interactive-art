import {play} from './metrics.js'
import {Quaternion,Vector3,Euler,MathUtils} from 'three'

const V=()=>new Vector3(),Q=()=>new Quaternion()
const up=V().set(0,1,0)
const home=Q().setFromEuler(new Euler(.19,-2.283,0))
const speedLimit=5.6
const palm=[0,5,9,13,17]

// Project onto the sphere, continuing onto a tangent hyperboloid beyond
// the central disk. The cross product gives an axis in camera coordinates.
function project(out,x,y){
  const d=x*x+y*y
  return out.set(x,y,d<.5?Math.sqrt(1-d):.5/Math.sqrt(d)).normalize()
}
export function trackball(view){
  const target=Q(),step=Q(),delta=Q(),previous=Q()
  const a=V(),b=V(),axis=V(),velocity=V(),rate=V(),motion=V()
  let id=null,x=0,y=0,roll=0,time=0,coast=false,age=0
  let angle=0,tilt=0,hand=false
  function stop(){
    target.copy(view)
    velocity.setScalar(0);rate.setScalar(0)
    id=null;coast=hand=false;age=0
  }
  function reset(){view.copy(home);angle=tilt=0;stop()}
  reset()
  function push(dt){
    const length=axis.length()
    if(!length)return
    const arc=Math.min(length,speedLimit*dt)
    axis.divideScalar(length)
    if(axis.dot(velocity)<-.12){
      // Drop old interpolation debt on a reversal.
      target.copy(view)
      velocity.setScalar(0);rate.setScalar(0)
    }
    target.premultiply(step.setFromAxisAngle(axis,arc)).normalize()
    // Never queue a long turn when recognition or rendering pauses.
    if(target.angleTo(view)>.26)target.rotateTowards(view,target.angleTo(view)-.26)
    velocity.lerp(axis.multiplyScalar(arc/dt),.65)
    age=0
  }
  function arc(x0,y0,x1,y1,twist,gain,dt){
    project(a,x0,y0);project(b,x1,y1)
    axis.crossVectors(a,b)
    const len=axis.length()
    if(len>1e-8)axis.multiplyScalar(gain*Math.atan2(len,a.dot(b))/len)
    axis.z-=twist
    push(dt)
  }
  function sample(h,ms){
    let px=0,py=0
    for(const i of palm){px+=h.points[i].x;py+=h.points[i].y}
    // Raw landmarks are unmirrored. Convert once, in camera-height units.
    px=(.5-px/5)*h.ratio
    py=.5-py/5
    const d=Math.hypot(px-x,py-y),dt=(ms-time)/1000
    const twist=Math.atan2(Math.sin(h.angle-roll),Math.cos(h.angle-roll))
    if(id!==h.id||dt<=0||dt>.135||d>.165||Math.abs(twist)>.54){
      stop();id=h.id;hand=true
      x=px;y=py;roll=h.angle;time=ms
      return
    }
    time=ms
    const translate=d>.0018,turn=Math.abs(twist)>.009
    if(!translate&&!turn){velocity.multiplyScalar(.35);return}
    if(translate)play('rotate',true,'hand')
    if(turn)play('tilt',true,'hand')
    const nx=translate?px:x,ny=translate?py:y
    arc(x*1.72,y*1.72,nx*1.72,ny*1.72,turn?twist*.78:0,2.05,Math.max(.016,dt))
    x=nx;y=ny
    if(turn)roll=h.angle
  }
  function pointer(from,to,w,h,dt){
    arc((from.x-.5)*w,(.5-from.y)*h,(to.x-.5)*w,(.5-to.y)*h,0,1.13,MathUtils.clamp(dt,.006,.07))
  }
  function release(){coast=age<.085&&velocity.length()>.35}
  function rotate(yaw,pitch=0){
    coast=false
    target.premultiply(step.setFromEuler(euler.set(pitch,yaw,0))).normalize()
  }
  const euler=new Euler()
  function advance(dt,idle){
    if(dt<=0)return 0
    age+=dt
    if(coast){
      const decay=Math.exp(-dt*9),speed=velocity.length()
      if(speed<.025)coast=false
      else{
        axis.copy(velocity).divideScalar(speed)
        target.premultiply(step.setFromAxisAngle(axis,speed*(1-decay)/9))
        velocity.multiplyScalar(decay)
      }
    }
    previous.copy(view)
    const distance=view.angleTo(target)
    if(hand&&distance>1e-6){
      // Critically damped interpolation in the tangent space of the current
      // quaternion. Retain angular velocity between irregular camera samples.
      delta.copy(target).multiply(step.copy(view).invert())
      axis.set(delta.x,delta.y,delta.z).normalize().multiplyScalar(distance*Math.sign(delta.w))
      const omega=32+9*MathUtils.smoothstep(distance,.012,.16)
      const decay=Math.exp(-dt*omega)
      motion.copy(axis).multiplyScalar(1-(1+dt*omega)*decay).addScaledVector(rate,dt*decay)
      rate.multiplyScalar((1-dt*omega)*decay).addScaledVector(axis,omega*omega*dt*decay)
      const arc=motion.length()
      if(arc>=distance||motion.dot(axis)<0){
        view.rotateTowards(target,speedLimit*dt)
        rate.setScalar(0)
      }else if(arc>0){
        step.setFromAxisAngle(motion.divideScalar(arc),Math.min(speedLimit*dt,arc))
        view.premultiply(step).normalize()
      }
    }else if(distance>1e-6){
      view.slerp(target,Math.min(-Math.expm1(-dt/.027),speedLimit*dt/distance))
    }else{
      view.copy(target)
      rate.setScalar(0)
    }
    delta.copy(view).multiply(previous.invert())
    // Diagnostics and audio only. Orientation never goes through Euler angles.
    const spin=2*(delta.y-delta.z)*Math.sign(delta.w)
    angle+=spin;tilt+=2*delta.x*Math.sign(delta.w)
    if(idle){
      step.setFromAxisAngle(up,idle)
      view.multiply(step);target.multiply(step)
    }
    return spin/dt
  }
  return {stop,reset,sample,pointer,release,rotate,advance,get active(){return id!==null},
    get angle(){return angle},get tilt(){return tilt}}
}
