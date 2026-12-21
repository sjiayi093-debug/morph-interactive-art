// Safari and Firefox lack AudioParam.cancelAndHoldAtTime; pin the current value there instead.
function hold(param,t) {
  if(typeof param.cancelAndHoldAtTime==='function'){param.cancelAndHoldAtTime(t);return}
  const v=param.value
  param.cancelScheduledValues(t)
  param.setValueAtTime(v,t)
}
// D-major pentatonic voicing. One opt-in graph with separate room and action buses.
// Keep the S3 factory name so older saved tests and controls can still import it.
export function metalSound(createContext=()=>new (window.AudioContext||window.webkitAudioContext)()) {
  let ctx,master,actions,enabled=false,paused=false,pending=false
  const active=new Map(),voices=new Set()
  const notes=[146.83,220,293.66,329.63,369.99,440,493.88,587.33,659.25,739.99,880,987.77,1174.66]
  const now=()=>ctx.currentTime
  function soften(param,v,sec=.035) {
    hold(param,now())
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
  // Gaia aurora: one seamless 40 s loop cut from the CC0 Freesound sound
  // "Aurora - Generative Bell Soundscape" (#855554, bassimat). It swells in
  // while the finger or mouse glides across the globe and breathes out after.
  const auroraFile='aurora_bells.m4a'
  const AURORA_LEVEL=.16 // overall loudness of the glide layer; lower = quieter
  let samples=null,sampleLoad=null,auroraVoice=null,auroraOffset=0
  function loadSamples(){
    if(samples)return Promise.resolve(samples)
    if(sampleLoad)return sampleLoad
    if(!ctx||typeof fetch!=='function'||typeof ctx.decodeAudioData!=='function'){samples={bells:null};return Promise.resolve(samples)}
    const url=(import.meta.env?.BASE_URL||'/')+'audio/gaia/'+auroraFile
    sampleLoad=(async()=>{
      let bells=null
      try{
        const r=await fetch(url)
        if(!r.ok)throw Error('http')
        const data=await r.arrayBuffer()
        try{
          const decoded=ctx.decodeAudioData(data)
          bells=decoded&&typeof decoded.then==='function'?await decoded:await new Promise((ok,no)=>ctx.decodeAudioData(data,ok,no))
        }catch{bells=await new Promise((ok,no)=>ctx.decodeAudioData(data,ok,no)).catch(()=>null)}
      }catch{bells=null}
      samples={bells}
      return samples
    })()
    return sampleLoad
  }
  function init(){
    ctx=createContext()
    const limiter=ctx.createDynamicsCompressor()
    limiter.threshold.value=-19
    limiter.ratio.value=5
    limiter.attack.value=.006
    limiter.release.value=.23
    // Everything passes a 130 Hz high-pass: no sub/low rumble can reach the speakers.
    const low=ctx.createBiquadFilter()
    low.type='highpass';low.frequency.value=130;low.Q.value=.7
    low.connect(limiter)
    limiter.connect(ctx.destination)
    master=output(low,0)
    const filter=ctx.createBiquadFilter()
    filter.type='lowpass'
    filter.frequency.value=2450
    filter.Q.value=.4
    filter.connect(master)
    actions=output(filter,.86)
    // No room reverb: dry sound only, so nothing rings on after a note.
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
  // Fade the glide layer out. A gentle release by default; fast on mute/reset.
  function stopAurora(fast=false){
    const v=auroraVoice
    if(!v||!ctx)return
    auroraVoice=null
    const t=now()
    try{
      if(v.src.buffer&&v.src.buffer.duration)auroraOffset=(v.offset+(t-v.t0))%v.src.buffer.duration
      hold(v.g.gain,t)
      v.g.gain.setTargetAtTime(0,t,fast?.015:.45)
      v.stopAt=t+(fast?.12:2.6)
      v.src.stop(v.stopAt)
    }catch{}
  }
  function startAurora(pan){
    const t=now(),g=ctx.createGain(),p=ctx.createStereoPanner(),f=ctx.createBiquadFilter()
    f.type='lowpass';f.frequency.value=1500;f.Q.value=.3
    g.gain.value=0
    if(p.pan)p.pan.value=pan
    let src,offset=0
    const buf=samples?.bells
    if(buf){
      src=ctx.createBufferSource()
      src.buffer=buf
      src.loop=true
      // Small margins skip any AAC priming silence at the loop seam.
      const d=buf.duration||40
      src.loopStart=Math.min(.06,d*.01);src.loopEnd=Math.max(src.loopStart+1,d-.06)
      offset=auroraOffset>=src.loopStart&&auroraOffset<src.loopEnd?auroraOffset:src.loopStart
      src.connect(f)
      src.start(t,offset)
    }else{
      // Fallback when the file cannot load: a quiet, soft open-fifth pad.
      src=ctx.createOscillator()
      src.type='sine'
      src.frequency.value=293.66
      const fifth=ctx.createOscillator(),fg=ctx.createGain()
      fifth.type='sine';fifth.frequency.value=440;fg.gain.value=.5
      fifth.connect(fg).connect(f)
      src.connect(f)
      src.start(t);fifth.start(t)
      const stop=src.stop.bind(src)
      src.stop=at=>{stop(at);try{fifth.stop(at)}catch{}}
      src.onended=()=>{try{fifth.disconnect();fg.disconnect()}catch{}}
    }
    f.connect(g).connect(p).connect(actions)
    const v={src,g,p,f,t0:t,offset,stopAt:0}
    const end=src.onended
    src.onended=()=>{end?.();try{src.disconnect();f.disconnect();g.disconnect();p.disconnect()}catch{}}
    return v
  }
  // Gaia aurora glide. Speed is the pointer's normalized screen travel per
  // second; it sets how much the bells swell and how bright they are.
  function aurora(speed=0,pan=0){
    if(!live()||!(speed>0)){stopAurora();return}
    const s=Math.max(.1,Math.min(1.25,speed)),t=now()
    pan=Math.max(-.6,Math.min(.6,pan*.6))
    if(!auroraVoice)auroraVoice=startAurora(pan)
    const v=auroraVoice,level=AURORA_LEVEL*(samples?.bells?1:.35)*(.55+.45*Math.min(1,s))
    try{
      hold(v.g.gain,t)
      v.g.gain.setTargetAtTime(level,t,.32)
      hold(v.f.frequency,t)
      v.f.frequency.setTargetAtTime(1500+1100*Math.min(1,s),t,.4)
      if(v.p.pan){hold(v.p.pan,t);v.p.pan.setTargetAtTime(pan,t,.5)}
    }catch{}
  }
  function quiet(){
    stopAurora(true)
    active.clear()
    for(const v of voices){
      soften(v.g,0,.012)
      v.osc.stop(now()+.1)
    }
  }
  async function toggle(){
    if(pending)return enabled
    if(!ctx){init();loadSamples()}
    pending=true
    try{
      if(!enabled && ctx.state!=='running'){
        await Promise.race([
          Promise.resolve(ctx.resume?.()).catch(()=>{}),
          new Promise(r=>setTimeout(r,600))
        ])
      }
      enabled=!enabled && ctx.state==='running'
      if(enabled)loadSamples()
      if(!enabled)quiet()
      soften(master.gain,enabled?.31:0,enabled?.12:.012)
      return enabled
    }finally{pending=false}
  }
  function unlock(){
    if(enabled&&ctx&&ctx.state!=='running')Promise.resolve(ctx.resume?.()).catch(()=>{})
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
      hold(g,t)
      if(!interrupted){
        g.linearRampToValueAtTime([.125,.036,.06,.016][i],t+.033+i*.018)
        g.setTargetAtTime(0,t+.044+i*.018,.24-.036*i)
      }else g.setTargetAtTime(0,t,.025)
      osc.stop(t+(interrupted?.18:1.5))
    }
  }
  // Stamen harp: five ascending pentatonic voices, each with a bright overtone.
  const pluckNotes=[2,4,5,7,9]
  function pluck(index=0,pan=0,strength=1,lift=0){
    if(!live()||voices.size>22)return
    const t=now(),hz=notes[pluckNotes[Math.max(0,Math.min(4,Math.round(index)))]]*2**(Math.max(0,Math.min(12,lift||0))/12)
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
  // Sparse, overlapping swells. They share the master mute and limiter.
  const swells=new Set()
  function endDepth(){
    for(const v of swells){
      if(voices.has(v)){soften(v.g,0,.055);v.osc.stop(now()+.31)}
    }
    swells.clear()
  }
  function depth(night){
    for(const v of swells)if(!voices.has(v))swells.delete(v)
    return // disabled: sustained swells read as a constant hum
    if(!live()||voices.size>14)return
    // Deep-sea swells sit an octave up: no low hum is left once the harp stops.
    for(const [i,hz] of [293.66,440,440,659.25].entries()){
      const gain=(i<2?night:1-night)*(i<2?.024:.019)
      if(gain<.002)continue
      const at=now()+.23*i,v=tone(hz,(i%2?1:-1)*.42,actions,at)
      v.g.setValueAtTime(0,at)
      swells.add(v)
      v.g.linearRampToValueAtTime(gain,at+1.65)
      v.g.setTargetAtTime(0,at+1.7,.91)
      v.osc.stop(at+5)
    }
  }
  function space(){}
  // Gaia resonances share the opt-in limiter, panner and room of the existing graph.
  const chords={pulse:[2,5,7],link:[5,9],night:[6,4,1],day:[2,5,7],
    gatherCore:[4,2,1,0],resolve:[0,2,4,7,9],gravity:[7,10]}
  // high=true lifts any note under 290 Hz an octave (Lumina: no low hum after the harp).
  function crystal(kind,pan=0,high=false){
    if(!live()||!chords[kind])return
    for(const [i,n] of chords[kind].entries()){
      if(voices.size>=18)break
      const at=now()+i*(kind==='link'?.19:kind==='pulse'?.035:.11)
      const hz=high&&notes[n]<290?notes[n]*2:notes[n]
      const v=tone(hz,Math.max(-.85,Math.min(.85,pan*(i?-1:1))),actions,at)
      v.g.setValueAtTime(0,at)
      v.g.linearRampToValueAtTime((kind==='gravity'?.038:.101)/(1+.35*i),at+.042)
      v.g.setTargetAtTime(0,at+.05,.34)
      v.osc.stop(at+2.2)
    }
  }
  // Finite gestures on the existing high-pass / limiter bus. Schedule the score
  // against the passage clock, including when the first action unlocks audio.
  function journey(sea,reverse,elapsed=0){
    if(!live()||elapsed>=4.8)return
    const start=now(),direction=reverse?-1:1
    const pad=sea?[293.66,440,659.25]:[293.66,369.99,554.37]
    const harp=sea?[880,659.25,493.88,587.33]:[554.37,739.99,880,1108.73]
    if(reverse)harp.reverse()
    function note(time,hz,level,attack,decay,pan){
      if(voices.size>=23||time<elapsed-.18)return
      const at=start+Math.max(0,time-elapsed)
      const v=tone(hz,pan*direction,actions,at)
      v.g.setValueAtTime(0,at)
      v.g.linearRampToValueAtTime(level,at+attack)
      v.g.setTargetAtTime(0,at+attack,decay)
      v.osc.stop(at+attack+6*decay)
    }
    pad.forEach((hz,i)=>{
      const onset=.14+i*.18
      note(onset,hz,.038-i*.005,1.44,.60,(i-1)*.34)
      note(onset,hz*2.003,.009,1.54,.50,(1-i)*.46)
    })
    harp.forEach((hz,i)=>{
      const at=(reverse?.47:2.67)+[0,.23,.51,.91][i]
      note(at,hz,.048-i*.005,.035,.33,(i-1.5)*.32)
      note(at+.016,hz*2.01,.009,.024,.15,(i-1.5)*.22)
    })
    if(elapsed>1.8||voices.size>=24)return
    const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),amp=ctx.createGain()
    const at=start+(sea?2.45:reverse?3:2)-elapsed
    src.buffer=noise(4.8,false)
    filter.type='bandpass';filter.Q.value=sea?.72:1.18
    filter.frequency.setValueAtTime(reverse?390:965,start)
    filter.frequency.exponentialRampToValueAtTime(sea?610:1310,at)
    filter.frequency.exponentialRampToValueAtTime(reverse?965:320,at+1.45)
    amp.gain.setValueAtTime(0,start)
    amp.gain.linearRampToValueAtTime(.035,at-.15)
    amp.gain.linearRampToValueAtTime(sea?.135:.072,at)
    amp.gain.setTargetAtTime(0,at+.04,sea?.42:.33)
    src.connect(filter).connect(amp).connect(actions)
    const v={osc:src,g:amp.gain}
    voices.add(v)
    src.onended=()=>{voices.delete(v);src.disconnect();filter.disconnect();amp.disconnect()}
    src.start(start)
  }
  function silence(){
    if(!ctx)return
    quiet()
    soften(master.gain,0,.015)
    paused=true
  }
  function resume(){
    paused=false
    // Safari may leave the context suspended or interrupted after the tab was in the background.
    if(enabled&&ctx.state!=='running')Promise.resolve(ctx.resume?.()).catch(()=>{})
    if(enabled)soften(master.gain,.31,.17)
  }
  return {journey,endDepth,depth,toggle,unlock,aurora,crystal,strike,release,tension,space,cue,pluck,burst,tier,silence,resume,get enabled(){return enabled}}
}
