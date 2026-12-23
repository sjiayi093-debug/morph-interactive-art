import test from 'node:test'
import assert from 'node:assert/strict'
import {OrthographicCamera} from 'three'
import {gaia} from '../src/gaia.js'
import {metalSound} from '../src/metalSound.js'

const wait=ms=>new Promise(r=>setTimeout(r,ms))

test('S4 aurora sound: a moving pointing finger or gliding mouse on the globe drives the bell layer, every exit fades it',async()=>{
  const calls=[]
  const g=gaia(new OrthographicCamera(0,1672,0,-941,1,4000),{crystal(){},aurora:(s,p)=>calls.push([s,+((p||0)).toFixed(3)])})
  g.update(0,.016)
  const d=(x,y,extra={})=>({id:1,source:'hand',hand:{form:{pointing:true}},point:{x,y},...extra})
  // Mouse glide across the globe drives the same aurora layer; touch stays silent.
  g.point(d(.66,.57,{source:'mouse',id:'m'}));await wait(18);g.point(d(.67,.575,{source:'mouse',id:'m'}))
  assert.ok(calls.some(([s])=>s>0),'mouse glide triggers aurora audio')
  calls.length=0;await wait(200);g.update(.1,.016)
  assert.ok(calls.some(([s])=>s===0),'mouse resting fades the layer')
  calls.length=0
  g.point(d(.66,.57,{source:'touch',id:'t'}));await wait(18);g.point(d(.67,.575,{source:'touch',id:'t'}))
  assert.ok(!calls.some(([s])=>s>0),'touch hover stays silent')
  calls.length=0
  // Finger sliding across the globe: positive speed calls with horizontal pan.
  const P=(dx=0,dy=0)=>d(.66+dx,.57+dy)
  assert.ok(g.surface({x:.66,y:.57})&&g.surface({x:.69,y:.585}),'test points lie on the globe')
  g.point(P())
  for(let i=1;i<=6;i++){await wait(18);g.point(P(i*.005,i*.0025))}
  assert.ok(calls.some(([s])=>s>0),'finger slide triggers aurora audio')
  assert.ok(calls.filter(([s])=>s>0).every(([s,p])=>Number.isFinite(s)&&Number.isFinite(p)&&p>=-.9&&p<=.9))
  // Holding still fades the layer.
  calls.length=0;g.point(P(.03,.015));await wait(8);g.point(P(.03,.015))
  assert.ok(calls.some(([s])=>s===0),'stationary finger fades the glide')
  // Leaving the sphere / hovering gravity / pinching / zooming all fade it.
  for(const [label,act] of [
    ['off sphere',()=>g.point(d(.02,.02))],
    ['pinched',()=>g.point({...P(),hand:{pinched:true,form:{pointing:true}}})],
    ['not pointing',()=>g.point({...P(),hand:{form:{pointing:false}}})],
    ['zoom intent',()=>g.setIntent('ZOOM')]
  ]){
    calls.length=0
    g.setIntent('AIMING');g.point(P());await wait(18);g.point(P(.02,.01))
    assert.ok(calls.some(([s])=>s>0),label+' should first be sliding')
    calls.length=0
    act()
    assert.ok(calls.some(([s])=>s===0),label+' must fade the aurora sound')
  }
  // No events at all (hand lost during grace): update stops the sound.
  g.setIntent('AIMING');g.point(P());await wait(18);g.point(P(.02,.01))
  await wait(200);calls.length=0;g.update(.3,.016)
  assert.deepEqual(calls,[[0,0]],'update fades when finger events stop')
  // Cancel/reset also fades.
  g.setIntent('AIMING');g.point(P());await wait(18);g.point(P(.02,.01));calls.length=0
  g.cancel();assert.ok(calls.some(([s])=>s===0),'cancel fades')
})

test('S4 aurora sound: real sample buffers are used when available, with a synthesized fallback',async()=>{
  const makeState=()=>({starts:0,stops:[],oscs:0,sources:0,fetches:[]})
  const param=()=>({value:0,exponentialRampToValueAtTime(){},setTargetAtTime(){},setValueAtTime(){},linearRampToValueAtTime(){},cancelAndHoldAtTime(){}})
  const makeCtx=(state,samples)=>{
    const ctx={currentTime:0,state:'running',sampleRate:48000,
      resume:async()=>{ctx.state='running'}}
    const node=()=>({threshold:param(),ratio:param(),attack:param(),release:param(),Q:param(),gain:param(),frequency:param(),pan:param(),detune:param(),playbackRate:{value:1},buffer:null,
      connect(next){return next},disconnect(){},start(){state.starts++},stop(t){state.stops.push(t)}})
    ctx.createGain=()=>node()
    ctx.createStereoPanner=()=>node()
    ctx.createBiquadFilter=()=>node()
    ctx.createConvolver=()=>node()
    ctx.createDynamicsCompressor=()=>node()
    ctx.createOscillator=()=>{state.oscs++;return node()}
    ctx.createBufferSource=()=>{state.sources++;return node()}
    ctx.createBuffer=(_,n)=>({getChannelData:()=>new Float32Array(n)})
    if(samples)ctx.decodeAudioData=async()=>({duration:1.5})
    return ctx
  }
  // With decoded samples: uses buffer sources, no oscillators.
  {
    const state=makeState(),oldFetch=globalThis.fetch
    globalThis.fetch=async u=>{state.fetches.push(String(u));return {ok:true,arrayBuffer:async()=>new ArrayBuffer(8)}}
    try{
      const sound=metalSound(()=>makeCtx(state,true))
      assert.equal(await sound.toggle(),true)
      assert.deepEqual(state.fetches.map(u=>u.split('/').pop()),['aurora_bells.m4a'],'loads the single local bell loop')
      await wait(0) // decoding is async; a real glide comes well after it
      assert.equal(state.oscs,0,'no oscillator created for aurora when samples loaded')
      sound.aurora(.55,-.2)
      assert.equal(state.sources,1,'one looping bell source starts')
      sound.aurora(.9,.3);sound.aurora(.4,0)
      assert.equal(state.sources,1,'continued gliding reuses the same loop, no stacking')
      assert.equal(state.oscs,0)
      state.stops.length=0
      sound.aurora(0)
      assert.ok(state.stops.length>0,'stop fades and stops the loop')
      sound.aurora(.5,0)
      assert.equal(state.sources,2,'a new glide after stopping starts a fresh loop')
      assert.equal(await sound.toggle(),false)
    }finally{globalThis.fetch=oldFetch}
  }
  // Without sample decoding support: soft synthesized fallback, still bounded and muted when off.
  {
    const state=makeState()
    const sound=metalSound(()=>makeCtx(state,false))
    assert.equal(await sound.toggle(),true)
    sound.aurora(.5,0)
    assert.ok(state.oscs>=1,'fallback tone plays if samples are unavailable')
    const before=state.oscs
    assert.equal(await sound.toggle(),false)
    sound.aurora(.5,0)
    assert.equal(state.oscs,before,'aurora is silent when sound is off')
  }
})
