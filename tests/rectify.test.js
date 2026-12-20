import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {OrthographicCamera} from 'three'
import {Gestures} from '../src/gestures.js'
import {couture} from '../src/couture.js'
import {guide} from '../src/help.js'

function sample(x=.5,y=.45,amount=1,pinch=false,angle=0) {
  const p=Array.from({length:21},()=>({x:1-x,y:y+.12,z:0}))
  for(let j=0;j<4;j++){
    const m=5+j*4
    for(let i=0;i<4;i++){
      const f=i/3
      p[m+i]={x:1-x+.038*(j-1),y:y-(i===1?.042:i===2?.087*amount:i===3?.2*amount-.058:0),
        z:-f*(1-amount)*.036}
    }
  }
  p[4]=pinch?{...p[8]}:{x:1-x-(amount<.4?.024:.136),y:y+.015,z:0}
  p[0].x+=Math.sin(angle)*.12
  p[0].y=y+.12*Math.cos(angle)
  return p
}

function rig(options={expressive:true,handRotation:false}){
  let now=0
  const log=[]
  const g=new Gestures((type,d)=>log.push({type,...d}),options)
  const feed=(...landmarks)=>g.frame({landmarks},now+=1000/29.4,640,480)
  const events=type=>log.filter(e=>e.type===type)
  return {g,feed,log,events}
}

const open=(d,y=.45)=>[sample(.5-d,y),sample(.5+d,y)]

test('S3.4: first-world handRotation off removes hand rotation but keeps aim, pull, zoom, wave and the S4 gate',()=>{
  const {g,feed,events}=rig()
  for(let i=0;i<14;i++)feed(sample(.45,.5,1,false,.14*Math.sin(i*.7)))
  assert.equal(events('rotationChange').length,0)
  assert.ok(!events('intentChange').some(e=>e.mode==='ROTATING'))
  assert.equal(g.intent,'READY')
  // Deliberate wrist swings never drive the view either, whatever the form.
  for(let i=0;i<12;i++)feed(sample(.45,.5,1,false,i*.22))
  assert.equal(events('rotationChange').length,0)
  assert.ok(!events('intentChange').some(e=>e.mode==='ROTATING'))
  // Open-palm pan never drives the view either.
  for(let i=0;i<12;i++)feed(sample(.3+i*.02,.5,1,false,.1*Math.sin(i)))
  assert.equal(events('rotationChange').length,0)
  assert.equal(events('zoomChange').length,0)
  // Pinch preparation and pointing still aim; a pull still starts and ends.
  for(let i=0;i<6;i++){
    const palm=sample(.45,.5,1,false,.2*Math.sin(i))
    palm[4]={...palm[8],x:palm[8].x-.061}
    feed(palm)
    assert.equal(g.intent,'AIMING')
  }
  assert.equal(events('rotationChange').length,0)
  for(let i=0;i<4;i++)feed(sample(.5,.45,1,true))
  assert.equal(events('pinchStart').length,1)
  for(let i=0;i<4;i++)feed(sample(.5,.45,1,false))
  assert.equal(events('pinchEnd').length,1)
  // Two open hands still zoom and one open hand still spreads to wave.
  for(let i=0;i<10;i++)feed(...open(.26+i*.002))
  assert.equal(g.intent,'ZOOM')
  assert.ok(events('zoomChange').length>0)
  assert.equal(events('rotationChange').length,0)
  // Default (S4 and the shared widget tests) keeps the wrist gate intact.
  const s4=rig({expressive:true})
  for(let i=0;i<10;i++)s4.feed(sample(.45,.5,1,false,i*.05))
  assert.equal(s4.g.intent,'ROTATING')
  assert.ok(s4.events('rotationChange').length>0)
})

test('S3.4: short one-hand dropout keeps zoom span and resumes without a jump',()=>{
  for(const direction of [-1,1]){
    const {g,feed,events}=rig()
    let d=direction>0?.27:.20
    const step=.002
    const first=2*d*(640/480)
    for(let i=0;i<4;i++)feed(...open(d))
    assert.equal(g.intent,'ZOOM')
    const n0=events('zoomChange').length
    for(let i=0;i<14;i++){
      d+=step*direction
      if(i>=5 && i<=6) feed(sample(.5-d)) // one hand briefly lost
      else feed(...open(d))
      assert.equal(g.intent,'ZOOM',`direction ${direction} frame ${i}`)
    }
    const zoom=events('zoomChange')
    assert.ok(zoom.length>=8)
    assert.equal(events('trackingLost').length,0)
    assert.ok(!events('intentChange').some(e=>e.mode==='AIMING'))
    assert.ok(zoom.every(e=>Math.abs(e.scale-1)<.16 && direction*(e.scale-1)>0))
    const total=zoom.slice(n0).reduce((v,e)=>v*e.scale,1)
    const expected=Math.pow((2*d*(640/480))/first,.72)
    assert.ok(Math.abs(total-expected)<.002,`${total} vs ${expected}`)
    // Reverse while another hand is briefly lost: no overshoot past the start.
    for(let i=0;i<14;i++){
      d-=step*direction
      if(i===8) feed(sample(.5-d))
      else feed(...open(d))
      assert.equal(g.intent,'ZOOM')
    }
    const back=events('zoomChange').reduce((v,e)=>v*e.scale,1)
    assert.ok(Math.abs(back-1)<.002,String(back))
  }
})

test('S3.4: loss beyond the grace window re-baselines safely with no jump',()=>{
  const {g,events}=rig()
  let t=0
  const feedAt=(time,...hands)=>g.frame({landmarks:hands},time,640,480)
  for(let i=0;i<5;i++){t+=34;feedAt(t,...open(.27))}
  assert.equal(g.intent,'ZOOM')
  const before=events('zoomChange').length
  // Only the right hand survives for 180 ms; the tracker expires the left one.
  const survivor=sample(.5-.27)
  let last=null
  for(let i=0;i<6;i++){t+=34;last=feedAt(t,survivor)}
  assert.equal(last.length,1)
  assert.ok(events('trackingLost').length>=1)
  assert.notEqual(g.intent,'ZOOM')
  assert.equal(g.baseline,null)
  // The returning hand arrives at a noticeably wider span: the reacquire frame
  // must not turn that jump into a zoom step.
  const n=events('zoomChange').length
  feedAt(t+=34,...open(.20))
  assert.equal(events('zoomChange').length,n)
  assert.equal(g.intent,'ZOOM')
  for(let i=0;i<3;i++)feedAt(t+=34,...open(.20-.006*(i+1)))
  const fresh=events('zoomChange').slice(n)
  assert.ok(fresh.length>=1 && fresh.every(e=>e.scale>.9 && e.scale<1.1))
})

test('S3.4: hand zoom smoothing is symmetric, rate limited and quick to reverse',()=>{
  const camera=new OrthographicCamera(0,1672,0,-941,1,4000)
  camera.position.z=1800
  const make=()=>couture(camera,{space(){},cue(){}},{hidden:true},{hidden:true})
  const dt=1000/60/1000
  // Symmetric multiplicative ramp down to 0.7 and back to 1.0 at 60 Hz.
  const w=make(),N=90,A=.7
  w.setIntent('ZOOM')
  const lagOut=[],lagIn=[],display=[]
  let prev=1
  for(let i=0;i<=2*N+120;i++){
    const target=i<=N?Math.pow(A,i/N):i<=2*N?Math.pow(A,1-(i-N)/N):1
    w.magnify(target/prev,true)
    prev=target
    w.update(i*dt,dt)
    const z=w.pose.zoom
    display.push(z)
    if(i>=20&&i<=N)lagOut.push(Math.log(target/z))
    if(i>=N+20&&i<=2*N)lagIn.push(Math.log(target/z))
  }
  const maxAbs=a=>Math.max(...a.map(Math.abs))
  const mean=a=>a.reduce((s,v)=>s+v,0)/a.length
  assert.ok(mean(lagOut)<0 && mean(lagIn)>0) // displayed trails the target both ways
  assert.ok(Math.abs(mean(lagOut)+mean(lagIn))<.004,`${mean(lagOut)} ${mean(lagIn)}`)
  assert.ok(maxAbs(lagOut)<.03 && maxAbs(lagIn)<.03)
  assert.ok(Math.abs(display.at(-1)-1)<.0005)
  assert.ok(display.every(z=>z<=1.0001&&z>=A-.0001))
  // A large single-frame demand cannot jump; a late frame is capped too.
  for(const [target,cap] of [[.65,1.65*dt],[1/.65,1.65*dt]]){
    const s=make()
    s.setIntent('ZOOM')
    s.magnify(target,true)
    s.update(0,dt)
    const step=Math.log(s.pose.zoom)
    assert.ok(Math.abs(step)<=cap+1e-6,`${step} > ${cap}`)
    for(let i=1;i<40;i++)s.update(i*dt,dt)
    assert.ok(Math.abs(s.pose.zoom-target)<.002,String(s.pose.zoom))
  }
  const late=make()
  late.setIntent('ZOOM')
  late.magnify(.65,true)
  late.update(0,.064)
  assert.ok(Math.log(late.pose.zoom)>=-.064*1.65-1e-9)
  assert.ok(Math.log(late.pose.zoom)<-.1 && Math.log(late.pose.zoom)>-.12)
})

test('S3.4: guide applies hand zoom once with log smoothing and ignores hand rotation',()=>{
  const nodes=new Map()
  const node=()=>({style:{},textContent:'',hidden:false,dataset:{},classList:{toggle(){}},
    setAttribute(){},getAttribute(){return null},addEventListener(){},querySelectorAll(){return []}})
  globalThis.window=new EventTarget()
  globalThis.document={querySelector(s){if(!nodes.has(s))nodes.set(s,node());return nodes.get(s)},
    documentElement:{lang:'en'}}
  globalThis.matchMedia=()=>({matches:false})
  globalThis.innerWidth=1000
  globalThis.innerHeight=800
  const input={events:new EventTarget(),touching:false,dualTouch(){}}
  const calls=[]
  const world={intent:'ZOOM',busy:false,opening:1,
    rotate(v){calls.push(['rotate',v])},magnify(v,h){calls.push(['magnify',v,!!h])},
    blossom(){},scatter(){return true},setIntent(){},reset(){},cancelFlight(){},freeze(){}}
  const pull={held:false,count:0}
  guide(input,world,pull,{matches:false})
  const send=(type,detail)=>input.events.dispatchEvent(new CustomEvent(type,{detail}))
  send('zoomChange',{source:'hand',scale:.97})
  assert.deepEqual(calls.at(-1),['magnify',.97,true])
  send('zoomChange',{source:'wheel',scale:1.1})
  assert.deepEqual(calls.at(-1),['magnify',1.1,false])
  const n=calls.length
  world.intent='AIMING'
  send('zoomChange',{source:'hand',scale:.95})
  send('rotationChange',{source:'hand',roll:.2})
  send('rotationChange',{source:'pointer',dy:.2})
  assert.equal(calls.length,n)
  world.intent='ZOOM'
  send('rotationChange',{source:'button',dy:.3})
  assert.deepEqual(calls.at(-1),['rotate',.3])
})

test('S3.4: first-world UI strings no longer advertise gesture rotation',async()=>{
  const {renderGuide}=await import('../src/gestureGuide.js')
  const render=(w,zh)=>{const el={innerHTML:''};renderGuide(el,w,zh);return el.innerHTML}
  const couture=render(0,false)+render(0,true)
  assert.ok(couture.length>0)
  assert.ok(!/wrist|转腕|Shift-drag/i.test(couture))
  assert.ok(couture.includes('Spread to zoom'))
  // Gaia keeps wrist rotation as its own world gesture, and every world shows all three groups in both languages.
  assert.ok(/Twist your wrist/i.test(render(1,false)))
  for(const w of [0,1,2])for(const zh of [false,true]){
    const html=render(w,zh)
    assert.equal((html.match(/<h3>/g)||[]).length,3)
    assert.ok(html.includes('<svg'))
    // Gesture list holds gestures only; mouse and keyboard rows live in their own folds.
    assert.ok(!html.includes('<kbd>')&&!html.includes('Mouse:')&&!html.includes('鼠标：'))
    const {renderMouse,renderKeys}=await import('../src/gestureGuide.js')
    const m={innerHTML:''},k={innerHTML:''}
    renderMouse(m,w,zh);renderKeys(k,w,zh)
    assert.ok(m.innerHTML.includes('<kbd>'))
    assert.ok((k.innerHTML.match(/<kbd>/g)||[]).length>=5)
  }
  const keys=(w)=>{const k={innerHTML:''};import('../src/gestureGuide.js').then(m=>m.renderKeys(k,w,false));return k}
  const {renderKeys:rk}=await import('../src/gestureGuide.js')
  const k2={innerHTML:''},k1={innerHTML:''};rk(k2,2,false);rk(k1,1,false)
  assert.ok(k2.innerHTML.includes('<kbd>G</kbd>'))
  assert.ok(!k1.innerHTML.includes('<kbd>W</kbd>'))
  const help=fs.readFileSync(new URL('../src/help.js',import.meta.url),'utf8')
  assert.ok(!/rotate:\s*\[/.test(help))
  const main=fs.readFileSync(new URL('../src/main.js',import.meta.url),'utf8')
  assert.ok(/controls\(canvas,\{[^}]*handRotation:false/.test(main))
})
