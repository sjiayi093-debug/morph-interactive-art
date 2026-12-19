// D-major pentatonic voicing. One opt-in graph with separate room and action buses.
// Keep the S3 factory name so older saved tests and controls can still import it.
export function metalSound(createContext=()=>new AudioContext()) {
  let ctx,master,actions,enabled=false,paused=false,pending=false
  const active=new Map(),voices=new Set()
  const notes=[146.83,220,293.66,329.63,369.99,440,493.88,587.33,659.25,739.99,880,987.77,1174.66]
  const now=()=>ctx.currentTime
  function soften(param,v,sec=.035) {
    param.cancelAndHoldAtTime(now())
    param.setTargetAtTime(v,now(),sec)
  }
  function output(node,volume){
    const g=ctx.createGain()
    g.gain.value=volume
    g.connect(node)
    return g
  }
  function noise(seconds,decay){
    const n=Math.floor(ctx.sampleRate*seconds),b=ctx.createBuffer(2,n,ctx.sampleRate)
    for(let ch=0;ch<2;ch++) {
      const a=b.getChannelData(ch)
      for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(decay?(1-i/n)**3:1)
    }
    return b
  }
  function init(){
    ctx=createContext()
    const limiter=ctx.createDynamicsCompressor()
    limiter.threshold.value=-19
    limiter.ratio.value=5
    limiter.attack.value=.006
    limiter.release.value=.23
    limiter.connect(ctx.destination)
    master=output(limiter,0)
    const filter=ctx.createBiquadFilter()
    filter.type='lowpass'
    filter.frequency.value=2450
    filter.Q.value=.4
    filter.connect(master)
    actions=output(filter,.86)
    const room=ctx.createConvolver()
    room.buffer=noise(1.25,true)
    room.connect(output(master,.16))
    filter.connect(room)
    // No continuous oscillators or wind bed: sound is completely silent
    // between deliberate actions so no low-frequency drone can linger.
  }
  function tone(hz,pan,bus=actions,at=now()){
    const osc=ctx.createOscillator(),amp=ctx.createGain(),p=ctx.createStereoPanner()
    osc.type='sine'
    osc.frequency.value=hz
    p.pan.value=pan
    amp.gain.value=0
    osc.connect(amp).connect(p).connect(bus)
    const v={osc,g:amp.gain,hz}
    voices.add(v)
    osc.onended=()=>{voices.delete(v);osc.disconnect();amp.disconnect();p.disconnect()}
    osc.start(at)
    return v
  }
  function quiet(){
    active.clear()
    for(const v of voices){
      soften(v.g,0,.012)
      v.osc.stop(now()+.1)
    }
  }
  async function toggle(){
    if(pending)return enabled
    if(!ctx)init()
    pending=true
    try{
      if(!enabled && ctx.state!=='running')await ctx.resume()
      enabled=!enabled && ctx.state==='running'
      if(!enabled)quiet()
      soften(master.gain,enabled?.31:0,enabled?.12:.012)
      return enabled
    }finally{pending=false}
  }
  const live=()=>enabled && !paused
  function strike(id=0,pan=0){
    if(!live() || active.has(id) || voices.size>24)return
    const t=now()
    const root=active.size?5:2
    const bank=[root,root+2,root+5,root+7].map((index,i)=>{
      const v=tone(notes[index],Math.max(-.92,Math.min(.92,pan+(i-1.5)*.075)))
      const f=v.osc.frequency
      if(i>=2){
        f.setValueAtTime(v.hz*(i===2?.81:.92),t)
        f.exponentialRampToValueAtTime(v.hz,t+.075)
      }
      v.g.setValueAtTime(0,t)
      v.g.linearRampToValueAtTime([.16,.055,.21,.044][i],t+(i===2?.014:.028))
      v.g.setTargetAtTime(i<2?.023:0,t+.037,i===2?.075:.17)
      return v
    })
    active.set(id,{bank,last:-1})
  }
  function tension(x,id=0){
    const v=active.get(id)
    if(!live()||!v)return
    x=Math.max(0,Math.min(1,x))
    if(Math.abs(x-v.last)<.008)return
    v.last=x
    // The pluck stays in tune. Only the two sustained strings change colour.
    for(let i=0;i<2;i++){
      const {osc,hz,g}=v.bank[i]
      osc.frequency.setTargetAtTime(hz*(1+x*(i?.008:.004)),now(),.1)
      g.setTargetAtTime(.023+x*(i?.075:.045),now()+.058,.115)
    }
  }
  function release(id=0,interrupted=false){
    const v=active.get(id)
    if(!v)return
    active.delete(id)
    const t=now()
    for(const [i,{osc,g,hz}] of v.bank.entries()){
      soften(osc.frequency,hz,.08)
      g.cancelAndHoldAtTime(t)
      if(!interrupted){
        g.linearRampToValueAtTime([.125,.036,.06,.016][i],t+.033+i*.018)
        g.setTargetAtTime(0,t+.044+i*.018,.24-.036*i)
      }else g.setTargetAtTime(0,t,.025)
      osc.stop(t+(interrupted?.18:1.5))
    }
  }
  // Stamen harp: five ascending pentatonic voices, each with a bright overtone.
  const pluckNotes=[2,4,5,7,9]
  function pluck(index=0,pan=0,strength=1){
    if(!live()||voices.size>22)return
    const t=now(),hz=notes[pluckNotes[Math.max(0,Math.min(4,Math.round(index)))]]
    const s=Math.max(.3,Math.min(1,strength||1))
    for(const [mul,gain,decay,kind] of [[1,.15*s,.72,'sine'],[2,.048*s,.4,'triangle'],[3,.02*s,.24,'sine']]){
      if(voices.size>25)break
      const v=tone(hz*mul,Math.max(-.9,Math.min(.9,pan+(mul-1)*.09*Math.sign(pan||1))),actions,t)
      v.osc.type=kind
      v.g.setValueAtTime(0,t)
      v.g.linearRampToValueAtTime(gain,t+.009)
      v.g.setTargetAtTime(0,t+.014,decay*.34)
      v.osc.stop(t+decay*2.3+.1)
    }
  }
  // Fist condenses the mercury orb; opening bursts it with a quick pop and
  // dry silver sparkles that die away within half a second (no low drone).
  function burst(){
    if(!live()||voices.size>18)return
    const t=now()
    const pop=tone(520,-.06,actions,t)
    pop.osc.type='triangle'
    pop.osc.frequency.setValueAtTime(540,t)
    pop.osc.frequency.exponentialRampToValueAtTime(300,t+.11)
    pop.g.setValueAtTime(0,t)
    pop.g.linearRampToValueAtTime(.085,t+.006)
    pop.g.setTargetAtTime(0,t+.024,.045)
    pop.osc.stop(t+.34)
    const spray=[4,5,7,9,12,9,7,12]
    for(const [i,n] of spray.entries()){
      if(voices.size>24)break
      const at=t+.008+i*.017,v=tone(notes[n],.45*Math.sin(i*1.9),actions,at)
      v.g.setValueAtTime(0,at)
      v.g.linearRampToValueAtTime(.04,at+.007)
      v.g.setTargetAtTime(0,at+.012,.06)
      v.osc.stop(at+.36)
    }
  }
  // Short tier chime for resonance progress; no sustained pad or filter boost.
  const tierNotes=[4,5,7]
  function tier(i=0,pan=0){
    if(!live()||voices.size>23)return
    const t=now(),hz=notes[tierNotes[Math.max(0,Math.min(tierNotes.length-1,Math.round(i)))]]
    const v=tone(hz,Math.max(-.7,Math.min(.7,pan)),actions,t)
    v.g.setValueAtTime(0,t)
    v.g.linearRampToValueAtTime(.05,t+.012)
    v.g.setTargetAtTime(0,t+.018,.075)
    v.osc.stop(t+.5)
    const w=tone(hz*2,pan*.4,actions,t)
    w.g.setValueAtTime(0,t)
    w.g.linearRampToValueAtTime(.016,t+.008)
    w.g.setTargetAtTime(0,t+.013,.055)
    w.osc.stop(t+.38)
  }
  // Every phrase stays in the mid/high register (>= F#4, 369.99 Hz) so no cue
  // can leave a low-frequency hum behind.
  const phrases={close:[7,5,4,5],bloom:[4,5,7,9,12,9],scatter:[7,10,8,12,9,11],gather:[9,7,5,4],
    ribbon:[5,9,7,12],charged:[5,9,7,12],supernova:[4,5,7,9,12,9,7,12,9,7]}
  function cue(kind){
    if(!live())return
    const dust=kind==='scatter',short=kind==='ribbon'||kind==='charged'
    const delay=dust?.061:kind==='gather'?.058:short?.085:.155
    for(const [i,n] of phrases[kind].entries()){
      if(voices.size>=22)break
      const at=now()+i*delay,v=tone(notes[n],.52*Math.sin(i*2),actions,at)
      v.g.setValueAtTime(0,at)
      v.g.linearRampToValueAtTime(dust?.046:short?.07:.109,at+(dust?.027:short?.05:.095))
      v.g.setTargetAtTime(0,at+(dust?.031:short?.06:.105),dust?.16:short?.2:.36)
      v.osc.stop(at+(short?1.05:2.15))
    }
  }
  // Kept for existing world callers; there is no continuous ambience any more.
  function space(){}
  // Gaia resonances share the opt-in limiter, panner and room of the existing graph.
  const chords={pulse:[2,5,7],link:[5,9],night:[6,4,1],day:[2,5,7],
    gatherCore:[4,2,1,0],resolve:[0,2,4,7,9],ring:[4,7],gravity:[7,10]}
  function crystal(kind,pan=0){
    if(!live()||!chords[kind])return
    for(const [i,n] of chords[kind].entries()){
      if(voices.size>=18)break
      const at=now()+i*(kind==='link'?.19:kind==='pulse'?.035:.11)
      const v=tone(notes[n],Math.max(-.85,Math.min(.85,pan*(i?-1:1))),actions,at)
      v.g.setValueAtTime(0,at)
      v.g.linearRampToValueAtTime((kind==='gravity'?.038:.101)/(1+.35*i),at+.042)
      v.g.setTargetAtTime(0,at+.05,.34)
      v.osc.stop(at+2.2)
    }
  }
  function silence(){
    if(!ctx)return
    quiet()
    soften(master.gain,0,.015)
    paused=true
  }
  function resume(){
    paused=false
    if(enabled)soften(master.gain,.31,.17)
  }
  return {toggle,crystal,strike,release,tension,space,cue,pluck,burst,tier,silence,resume,get enabled(){return enabled}}
}
