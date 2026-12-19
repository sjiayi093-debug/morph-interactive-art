// One sustained bank of inharmonic partials per successful grab.
// All pitches are synthesized locally. Only a deliberate button press creates audio.
export function metalSound(createContext=()=>new AudioContext()) {
  let ctx, bus, voice, tail, enabled=false
  function envelope(param,value,time,seconds) {
    param.cancelAndHoldAtTime(time)
    param.setTargetAtTime(value,time,seconds)
  }
  function stop(v,fade) {
    if(!v) return
    const t=ctx.currentTime
    for(const {osc,amp} of v) {
      envelope(amp.gain,0,t,fade/6)
      osc.stop(t+fade)
    }
  }
  function release() {
    if(!voice) return
    stop(tail,.04)
    tail=voice
    voice=null
    const t=ctx.currentTime
    for(const {osc,amp,weight,hz} of tail) {
      envelope(osc.frequency,hz,t,.15)
      envelope(amp.gain,weight*.22,t,.014)
      amp.gain.setTargetAtTime(0,t+.055,.22)
      osc.stop(t+1.55)
    }
  }
  async function toggle() {
    if(!ctx) {
      ctx=createContext()
      bus=ctx.createGain()
      bus.gain.value=0
      bus.connect(ctx.destination)
    }
    if(enabled) {
      enabled=false
      stop(voice,.06)
      stop(tail,.06)
      voice=tail=null
      envelope(bus.gain,0,ctx.currentTime,.008)
    } else {
      if(ctx.state!=='running') await ctx.resume()
      enabled=ctx.state==='running'
      if(enabled) envelope(bus.gain,.125,ctx.currentTime,.012)
    }
    return enabled
  }
  function strike() {
    if(!enabled || voice) return
    stop(tail,.06)
    tail=null
    last=-1
    const now=ctx.currentTime
    voice=[[369.99,.46,-.13],[556,.22,.16],[1018,.135,-.28],[1501,.06,.32]].map(([hz,weight,pan])=>{
      const osc=ctx.createOscillator(),amp=ctx.createGain(),space=ctx.createStereoPanner()
      space.pan.value=pan
      osc.frequency.value=hz
      osc.connect(amp).connect(space).connect(bus)
      amp.gain.setValueAtTime(0,now)
      amp.gain.linearRampToValueAtTime(weight,now+.009)
      amp.gain.setTargetAtTime(weight*.125,now+.012,hz>900?.055:.115)
      osc.onended=()=>{
        osc.disconnect()
        amp.disconnect()
        space.disconnect()
        if(tail?.[0].osc===osc) tail=null
      }
      osc.start(now)
      return {osc,amp,weight,hz}
    })
  }
  let last=-1
  function tension(amount) {
    if(!voice) return
    const x=Math.max(0,Math.min(1,amount))
    if(Math.abs(last-x)<.002) return
    last=x
    for(const {osc,hz} of voice) {
      osc.frequency.setTargetAtTime(hz*(1+.23*x),ctx.currentTime,.035)
    }
  }
  function silence() {
    stop(voice,.045)
    stop(tail,.045)
    voice=tail=null
  }
  return {toggle,strike,release,tension,silence,get enabled(){return enabled}}
}
