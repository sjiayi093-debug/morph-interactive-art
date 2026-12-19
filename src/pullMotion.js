import {Vector3} from 'three'

// The surface stores a displacement from its animated rest position.
// A closed-form damped oscillator stays stable across different render rates.
export function pullMotion(limit=2.5) {
  const offset=new Vector3(),velocity=new Vector3(),target=new Vector3()
  let held=false
  function aim(delta) {
    const length=delta.length()
    const knee=limit*.78
    const span=limit-knee
    target.copy(delta)
    if(length>knee) target.multiplyScalar((knee+span*Math.tanh((length-knee)/span))/length)
  }
  function advance(seconds) {
    if(!held && offset.lengthSq()+velocity.lengthSq()===0) return false
    const dt=Math.min(.08,Math.max(0,seconds))
    const decay=held?52:8.5
    const frequency=held?12:10.5
    const k=Math.exp(-decay*dt),c=Math.cos(frequency*dt),s=Math.sin(frequency*dt)/frequency
    const a=k*(c+decay*s),b=k*s,d=k*(c-decay*s)
    const e=-(frequency*frequency+decay*decay)*b
    for(let i=0;i<3;i++){
      const dx=offset.getComponent(i)-target.getComponent(i)
      const v=velocity.getComponent(i)
      offset.setComponent(i,target.getComponent(i)+a*dx+b*v)
      velocity.setComponent(i,e*dx+d*v)
    }
    if(!held && offset.lengthSq()<1e-7 && velocity.lengthSq()<1e-5) {
      offset.setScalar(0)
      velocity.setScalar(0)
    }
    return true
  }
  return {offset,advance,aim,limit,
    get held(){return held},
    restart(){offset.setScalar(0);velocity.setScalar(0);target.setScalar(0);held=false},
    grab(){held=true;target.copy(offset);velocity.setScalar(0)},
    release(){
      if(!held) return
      held=false
      target.setScalar(0)
      velocity.clampLength(0,Math.min(4,offset.length()*3))
    }
  }
}
