import test from 'node:test'
import assert from 'node:assert/strict'
import {OrthographicCamera,Vector3,Group} from 'three'
import {couture} from '../src/couture.js'
import {ribbon} from '../src/ribbon.js'
import {bindPull} from '../src/bindPull.js'
import {metalSound} from '../src/metalSound.js'
import {mercury} from '../src/mercury.js'

function rig(){
  const camera=new OrthographicCamera(0,1672,0,-941,1,4000)
  camera.position.z=1800
  const log=[]
  const sound={
    space(){},cue(k){log.push(['cue',k])},pluck(i,pan,s){log.push(['pluck',i,pan,s])},
    burst(){log.push(['burst'])},strike(){},release(){},tension(){},setResonance(x){log.push(['res',x])}
  }
  const w=couture(camera,sound,{hidden:true},{hidden:true})
  w.update(0,1/60)
  const advance=(n=1,dt=1/60,t=0)=>{for(let i=0;i<n;i++)w.update(t,dt)}
  return {w,camera,log,advance}
}

test('S3.5 synthetic: five stamen tips pluck once per entry and build resonance',()=>{
  const {w,log,advance}=rig()
  const tips=w.stamenTips
  assert.equal(tips.length,5)
  assert.ok(tips.every(p=>p.x>0&&p.x<1&&p.y>0&&p.y<1))
  // Pluck one tip twice without leaving: one note only.
  assert.equal(w.pluckStamen(tips[2],'h1',1000),true)
  assert.equal(w.pluckStamen(tips[2],'h1',1040),true)
  assert.equal(w.plucks,1)
  assert.equal(log.filter(e=>e[0]==='pluck').length,1)
  assert.equal(log.filter(e=>e[0]==='pluck')[0][1],2)
  assert.ok(Math.abs(w.charge-.11)<1e-9)
  advance(1)
  assert.ok(w.echoStrength>.5)
  // Leaving clears the gate; returning plucks again, even with the same id.
  assert.equal(w.pluckStamen({x:.02,y:.02},'h1',1100),false)
  assert.equal(w.pluckStamen(w.stamenTips[2],'h1',1140),true)
  assert.equal(w.plucks,2)
  // Strumming across all five tips in order emits five indexed notes.
  const before=w.plucks
  for(let i=0;i<5;i++)assert.equal(w.pluckStamen(w.stamenTips[i],'h2',1200+i*40),true)
  assert.equal(w.plucks,before+5)
  const notes=log.filter(e=>e[0]==='pluck').slice(-5).map(e=>e[1])
  assert.deepEqual(notes,[0,1,2,3,4])
  assert.ok(w.charge>.55&&w.charge<1)
  // Points over a petal but away from every stamen do not pluck.
  const petals=w.stamenTips
  assert.equal(w.pluckStamen({x:(petals[0].x+petals[4].x)/2+.25,y:.5},'h3',1600),false)
})

test('S3.5 synthetic: closing condenses a mercury orb and opening bursts it once',()=>{
  const {w,log,advance}=rig()
  assert.ok(w.orbLevel<.01)
  assert.equal(w.burstCount,0)
  w.blossom(0)
  advance(30,.06,1)
  assert.equal(w.pose.bloom,0)
  assert.ok(w.orbLevel>.95)
  assert.equal(w.burstCount,0)
  const charge0=w.charge
  w.blossom(1)
  advance(12,.06,1.8)
  assert.equal(w.burstCount,1)
  assert.equal(log.filter(e=>e[0]==='burst').length,1)
  assert.ok(w.charge>charge0)
  assert.ok(w.burstAge>=0&&w.burstAge<2)
  assert.ok(w.orbLevel<.2)
  assert.ok(w.echoStrength>0)
  // Opening further never re-bursts, and the orb stays gone.
  advance(40,.06,2.5)
  assert.equal(w.burstCount,1)
  assert.ok(w.orbLevel<.01)
  assert.equal(w.burstAge,-1)
  // Reset from a closed orb suppresses the burst.
  w.blossom(0);advance(30,.06,6)
  assert.ok(w.orbLevel>.95)
  const n=w.burstCount
  w.reset();advance(30,.06,8)
  assert.equal(w.burstCount,n)
  assert.ok(w.orbLevel<.06)
})

test('S3.5 synthetic: two empty pinches draw a leaning ribbon that fades and adds charge',()=>{
  const {w,log,advance}=rig()
  // Freeze scene time at 0 so the only vertex change is the ribbon lean.
  advance(2,1/60,0)
  const attr=w.surfaces[0].geometry.attributes.position.array
  const rest=attr.slice()
  assert.equal(w.ribbonDown('a',{x:.2,y:.3}),true)
  assert.equal(w.ribbonActive,false)
  assert.ok(w.charge<1e-9)
  assert.equal(w.ribbonDown('b',{x:.8,y:.6}),true)
  assert.equal(w.ribbonActive,true)
  assert.ok(log.some(e=>e[0]==='cue'&&e[1]==='ribbon'))
  assert.ok(Math.abs(w.charge-.08)<1e-9)
  w.ribbonMove('a',{x:.24,y:.24})
  advance(14,1/60,0)
  assert.ok(w.ribbonOpacity>.95)
  let moved=0
  for(let i=0;i<rest.length;i++)moved=Math.max(moved,Math.abs(attr[i]-rest[i]))
  assert.ok(moved>1,'petals lean toward the ribbon')
  assert.ok(attr.every(Number.isFinite))
  const before=w.charge
  w.ribbonUp('a')
  assert.equal(w.ribbonActive,false)
  advance(45,1/60,0)
  assert.equal(w.ribbonOpacity,0)
  assert.ok(w.charge>=before) // long ribbon grants bonus resonance
  // Once faded, the petals return to their untouched pose.
  let residual=0
  for(let i=0;i<rest.length;i++)residual=Math.max(residual,Math.abs(attr[i]-rest[i]))
  assert.ok(residual<.08,`residual ${residual}`)
  // Releasing the remaining pinch is harmless.
  w.ribbonUp('b')
})

test('S3.5 synthetic: ribbon geometry stays finite and dissolves after release',()=>{
  const scene={add(){}}
  const fx=ribbon(scene)
  const p1=new Vector3(-400,-100,360),p2=new Vector3(420,140,360)
  assert.equal(fx.start(p1,p2),true)
  assert.equal(fx.start(p1,p2),false)
  for(let i=0;i<40;i++)fx.update(1/60,i/60)
  const pos=fx.geometry.attributes.position.array
  assert.ok(pos.every(Number.isFinite))
  assert.ok(fx.opacity>.98)
  assert.ok(fx.length>700)
  assert.equal(fx.mesh.visible,true)
  fx.release()
  for(let i=0;i<45;i++)fx.update(1/60,1+i/60)
  assert.equal(fx.visible,false)
  assert.equal(fx.opacity,0)
  // Coincident hands must not produce NaNs.
  assert.equal(fx.start(p1,p1),true)
  for(let i=0;i<4;i++)fx.update(1/60,i/60)
  assert.ok(fx.geometry.attributes.position.array.every(Number.isFinite))
  fx.clear()
})

test('S3.5 synthetic: full resonance cues once and turns the next sweep into a supernova',()=>{
  const {w,log,advance}=rig()
  const tip=w.stamenTips[1]
  for(let i=0;i<10;i++)w.pluckStamen(tip,`charge-${i}`,2000+i*20)
  assert.equal(w.charged,true)
  assert.equal(w.charge,1)
  assert.equal(log.filter(e=>e[0]==='cue'&&e[1]==='charged').length,1)
  // Extra plucks while full do not re-cue.
  w.pluckStamen(tip,'extra',3000)
  assert.equal(log.filter(e=>e[0]==='cue'&&e[1]==='charged').length,1)
  // A normal scatter without the supernova flag keeps the charge.
  assert.equal(w.scatter(false,false),true)
  assert.equal(w.charge,1)
  advance(90,.06,1)
  assert.equal(w.busy,false)
  // Charged sweep: longer, larger flight, charge spent and cue played.
  assert.equal(w.scatter(false,true),true)
  assert.equal(w.superbusy,true)
  assert.equal(w.charge,0)
  assert.ok(log.some(e=>e[0]==='cue'&&e[1]==='supernova'))
  advance(68,.06,10) // 4.08 s: normal scatter would be over
  assert.equal(w.busy,true)
  assert.equal(w.superbusy,true)
  advance(22,.06,10)
  assert.equal(w.busy,false)
  assert.equal(w.superbusy,false)
  assert.ok(w.surfaces.every(m=>m.position.length()===0&&m.quaternion.w===1))
  // Cooldown is respected, then an uncharged supernova flag degrades to normal scatter.
  assert.equal(w.scatter(false,true),false)
  advance(90,.06,12)
  assert.equal(w.scatter(false,true),true)
  assert.equal(w.superbusy,false)
  assert.equal(w.charge,0)
})

test('S3.5 synthetic: bindPull routes empty pinches to the ribbon and pointing fingers to the harp',()=>{
  const events=new EventTarget()
  const log=[]
  const world={
    busy:false,intent:'IDLE',
    hover(p,id){log.push(['hover',p?p.x:null,id])},
    grab(){return false},move(){},release(){},
    pluckStamen(p,id){log.push(['pluck',p.x,id]);return p.x<.25},
    pluckReset(ids){log.push(['pluckReset',ids??null])},
    ribbonDown(id,p){log.push(['ribbonDown',id,p.x]);return true},
    ribbonMove(id,p){log.push(['ribbonMove',id,p.x])},
    ribbonUp(id){log.push(['ribbonUp',id])}
  }
  const sound={strike(){},release(){}}
  const pull=bindPull(events,world,sound)
  const send=(type,detail)=>events.dispatchEvent(new CustomEvent(type,{detail}))
  // Mouse hover over a stamen plucks and suppresses petal preselection.
  send('pointerMove',{source:'mouse',id:'p1',point:{x:.1,y:.5}})
  send('pointerMove',{source:'mouse',id:'p1',point:{x:.6,y:.5}})
  // Open palm pointer never plucks; aiming hand does.
  send('pointerMove',{source:'hand',id:1,hand:{aiming:false},point:{x:.1,y:.5}})
  send('pointerMove',{source:'hand',id:1,hand:{aiming:true,one:true},point:{x:.1,y:.5}})
  // First and second empty pinches start the ribbon; moves and release route.
  send('pinchStart',{source:'hand',id:2,point:{x:.08,y:.2}})
  send('pinchMove',{source:'hand',id:2,point:{x:.09,y:.21}})
  send('pinchStart',{source:'hand',id:3,point:{x:.92,y:.2}})
  send('pinchEnd',{source:'hand',id:2,point:{x:.09,y:.21}})
  send('inputReset',{reason:'leave'})
  const seq=log.map(e=>e[0])
  // Mouse over stamen: pluck then suppress hover with null; moving off plucks nothing and hovers.
  assert.deepEqual(log[0],['pluck',.1,'p1'])
  assert.deepEqual(log[1],['hover',null,'p1'])
  assert.equal(log[2][0],'pluck')
  assert.deepEqual(log[3],['hover',.6,'p1'])
  // Open hand pointer skips the harp; aiming hand plucks.
  assert.deepEqual(log[4],['hover',null,1])
  assert.deepEqual(log[5],['pluck',.1,1])
  // Empty pinches route to ribbonDown/ribbonMove; release and reset route up.
  const ribbonCalls=log.filter(e=>['ribbonDown','ribbonMove','ribbonUp'].includes(e[0])).map(e=>e[0])
  assert.deepEqual(ribbonCalls,['ribbonDown','ribbonMove','ribbonDown','ribbonUp','ribbonUp'])
  assert.ok(seq.includes('pluckReset'))
  assert.equal(pull.held,false)
})

test('S3.5 synthetic: new sound cues stay silent until opt-in and decay quickly without a low drone',async()=>{
  const make=()=>{
    const state={starts:0,stops:[],oscs:[]}
    const param=()=>({value:0,exponentialRampToValueAtTime(){},setTargetAtTime(){},setValueAtTime(){},linearRampToValueAtTime(){},cancelAndHoldAtTime(){}})
    const node=()=>({threshold:param(),ratio:param(),attack:param(),release:param(),Q:param(),gain:param(),frequency:param(),pan:param(),detune:param(),connect(next){return next},start(){state.starts++},stop(t){state.stops.push(t)}})
    const sound=metalSound(()=>({currentTime:0,state:'running',sampleRate:480,
      createGain:()=>node(),createOscillator:()=>{const n=node();state.oscs.push(n);return n},createStereoPanner:()=>node(),createBiquadFilter:()=>node(),
      createConvolver:()=>node(),createDynamicsCompressor:()=>node(),createBufferSource:()=>node(),
      createBuffer:(_,n)=>({getChannelData:()=>new Float32Array(n)})}))
    return {sound,state}
  }
  {
    const {sound,state}=make()
    sound.pluck(0)
    sound.burst()
    sound.tier(0)
    assert.equal(state.starts,0)
    assert.equal(await sound.toggle(),true)
    assert.equal(state.starts,0,'enabling sound starts no continuous voice')
    assert.equal(state.oscs.length,0,'no ambient pads or wind oscillator exist')
    const base=state.starts
    sound.pluck(0,-.3,.9)
    assert.ok(state.starts-base>=3,'pluck uses fundamental and overtones')
    assert.ok(state.stops.every(t=>t<=1.8),'pluck voices release')
    const afterPluck=state.starts,stopsAfterPluck=state.stops.length
    sound.burst()
    assert.ok(state.starts-afterPluck>=6,'burst adds pop and sparkles')
    const burstStops=state.stops.slice(stopsAfterPluck)
    assert.ok(Math.max(...burstStops)<=.5,'burst stops within half a second')
    const afterBurst=state.starts,stopsAfterBurst=state.stops.length
    sound.tier(0);sound.tier(1);sound.tier(2)
    assert.ok(state.starts-afterBurst>=6,'tier adds a short chime')
    assert.ok(Math.max(...state.stops.slice(stopsAfterBurst))<=.55,'tier chime is short')
    sound.pluck(99) // clamps to a valid voice
    assert.equal(await sound.toggle(),false)
    const muted=state.starts
    sound.pluck(2);sound.burst();sound.tier(0);sound.cue('supernova')
    assert.equal(state.starts,muted)
  }
  for(const kind of ['ribbon','charged','supernova']){
    const {sound,state}=make()
    assert.equal(await sound.toggle(),true)
    sound.cue(kind)
    assert.ok(state.starts>=4,kind)
    assert.ok(Math.max(...state.stops)<=(kind==='supernova'?3.6:1.4),kind+' releases')
  }
  // Idle stays truly silent: no pads, no wind, and space() adds nothing.
  {
    const {sound,state}=make()
    assert.equal(await sound.toggle(),true)
    sound.space(1,1,0)
    assert.equal(state.oscs.length,0,'space creates no sustained voice')
  }
  // No cue or action voice sits in the low register (everything >= ~293 Hz).
  for(const kind of ['close','bloom','scatter','gather','ribbon','charged','supernova']){
    const {sound,state}=make()
    assert.equal(await sound.toggle(),true)
    sound.cue(kind)
    const freqs=state.oscs.map(o=>o.frequency.value)
    assert.ok(freqs.length>0&&Math.min(...freqs)>=290,`${kind} min ${Math.min(...freqs)}`)
  }
  {
    const {sound,state}=make()
    assert.equal(await sound.toggle(),true)
    sound.pluck(0);sound.burst();sound.tier(0);sound.strike(0,0)
    const freqs=state.oscs.map(o=>o.frequency.value)
    assert.ok(Math.min(...freqs)>=290,`action min ${Math.min(...freqs)}`)
  }
})

test('S3.5 synthetic: mercury burst droplets travel one way, stretch and vanish without retracting',()=>{
  const root=new Group()
  const fx=mercury(root)
  fx.update(1/60,0,0)
  assert.equal(fx.group.visible,false)
  assert.equal(fx.burst(),true)
  assert.equal(fx.burst(),false)
  const drops=fx.drops.map(d=>d.m)
  assert.equal(drops.length,16)
  assert.equal(drops.filter(d=>d.name==='mercuryDrop').length,16)
  let t=0
  const xs=new Map()
  let visibleMax=0
  for(let i=0;i<116;i++){
    t+=1/60
    fx.update(1/60,t,0)
    const visible=drops.filter(d=>d.visible)
    visibleMax=Math.max(visibleMax,visible.length)
    assert.ok(drops.every(d=>[d.position.x,d.position.y,d.position.z,d.scale.x,d.scale.y,d.scale.z].every(Number.isFinite)))
    if(i===20)for(const d of visible)xs.set(d,d.position.x)
    if(i===40){
      // Horizontal travel keeps moving outward under drag; nothing comes back.
      for(const d of visible){
        if(xs.has(d))assert.ok(Math.abs(d.position.x)>=Math.abs(xs.get(d))-.001,'drop moves outward')
      }
    }
    if(i===50){
      // Stretched along velocity rather than spherical.
      assert.ok(visible.some(d=>Math.abs(d.scale.y/Math.max(1e-6,d.scale.x)-1)>.15))
    }
  }
  assert.ok(visibleMax>=10,'most droplets visible in flight')
  assert.equal(drops.some(d=>d.visible),false,'all droplets gone by end of burst, none left looping')
  assert.equal(fx.mist.visible,false)
  assert.equal(fx.age,-1)
  const alpha=fx.mist.geometry.attributes.alpha.array
  assert.ok(alpha.every(a=>Number.isFinite(a)))
})
