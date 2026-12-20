import test from 'node:test'
import assert from 'node:assert/strict'
import {OrthographicCamera} from 'three'
import {lumina} from '../src/lumina.js'

function rig(){
  const c=new OrthographicCamera(0,1672,0,-941,1,4000)
  c.position.z=1800
  c.updateMatrixWorld()
  const w=lumina(c,{})
  let t=0
  const step=n=>{for(let i=0;i<n;i++)w.update(t+=.04,.04)}
  function at(x,y){
    const p=w.toWorld(x,y)
    return {x:p.x/1672,y:-p.y/941}
  }
  step(1)
  return {w,step,at}
}

test('S5.5 synthetic: hover gathers, moving through strings delivers without plucking',()=>{
  const {w,step,at}=rig()
  Object.assign(w.food[0],{x:208,y:-87})
  const p=at(208,-87)
  w.pointerMove(p,null,1,'mouse')
  step(6)
  assert.equal(w.gathering,false)
  step(6)
  assert.ok(w.gathering)
  w.pointerMove(at(-5,62),p,1,'mouse')
  step(32)
  assert.ok(w.eaten>0)
  assert.equal(w.gathering,false)
  assert.equal(w.plucks,0)
})

test('S5.6 synthetic: every meal grows the jellyfish, capped at 8 meals (136%)',()=>{
  const {w,step,at}=rig()
  assert.equal(w.growth,1)
  let last=1
  for(const count of [1,2,3,8,11]){
    for(let attempt=0;w.eaten<count&&attempt<6;attempt++){
      for(let i=0;i<w.food.length;i++){
        w.food[i].x=i<count-w.eaten?-150:240
        w.food[i].y=-170
      }
      w.pointerMove(at(-150,-170),at(-151,-170),'m')
      step(17)
    }
    step(90)
    const want=1+.045*Math.min(8,w.eaten)
    assert.ok(Math.abs(w.growth-want)<.003,`after ${w.eaten} meals growth ${w.growth}, want ${want}`)
    if(w.eaten<=8)assert.ok(w.growth>last,`grew after meal ${w.eaten}`)
    last=w.growth
  }
  assert.ok(Math.abs(w.growth-1.36)<.003)
})

test('S5.6 synthetic: a still fingertip anywhere empty gathers within 0.3-0.5 s, never on the bell',()=>{
  const {w,step,at}=rig()
  const far=at(380,-230)
  for(const f of w.food)assert.ok(Math.hypot(f.x-380,f.y+230)>96||f.state)
  w.pointerMove(far,null,1,'hand')
  step(7) // 0.28 s
  assert.equal(w.gathering,false)
  step(4) // 0.44 s
  assert.ok(w.gathering,'gathers from an empty spot')
  w.pointerMove(at(-5,62),far,1,'hand')
  step(30)
  assert.ok(w.eaten>0,'delivered to the bell')
  const b=rig()
  b.w.pointerMove(b.at(-5,60),null,1,'hand')
  b.step(20)
  assert.equal(b.w.gathering,false,'resting on the bell does not gather')
})

test('S5.5 synthetic: varied notes accelerate charge, active zoom prevents tide',()=>{
  const {w,step}=rig()
  w.playKey('1')
  const first=w.charge
  w.playKey('2')
  assert.ok(w.charge>2*first)
  for(let i=0;i<12;i++){step(4);w.playKey(String(i%5+1))}
  assert.ok(w.charged)
  const palms=[{form:{spread:true}},{form:{spread:true}}]
  w.sample(palms,0);w.magnify(1.07,true);w.sample(palms,450)
  assert.equal(w.tides,0)
  step(13);w.sample(palms,900);w.sample(palms,1300);w.sample(palms,1850)
  assert.equal(w.tides,1)
  assert.equal(w.charge,0)
})

test('S5.7 synthetic: steering can carry the jellyfish across the whole scene, not a hidden box',()=>{
  const {w,step,at}=rig()
  for(const [dx,dy] of [[-1,0],[1,0],[0,1],[0,-1]]){
    const bell=at(-5,62),to={x:bell.x+dx*.08,y:bell.y+dy*.08}
    w.pinchDown({id:1,point:bell,source:'mouse'})
    w.pinchMove({id:1,point:to,source:'mouse'})
    step(25*14)
    w.pinchUp({id:1})
    const p=w.pos
    assert.ok(Number.isFinite(p.x)&&Number.isFinite(p.y))
    if(dx<0)assert.ok(p.x<430,`left reaches beyond old box: ${p.x}`)
    if(dx>0)assert.ok(p.x>1010,`right reaches beyond old box: ${p.x}`)
    step(25*40)
  }
})

test('S5.8 synthetic: hand gather shows the spirit spiral; mouse gather does not',()=>{
  const hand=rig(),far=hand.at(380,-230)
  hand.w.pointerMove(far,null,1,'hand')
  hand.step(12)
  assert.ok(hand.w.gathering)
  hand.step(6)
  assert.ok(hand.w.spiritGlow>.5,`glow ${hand.w.spiritGlow}`)
  const mouse=rig()
  mouse.w.food[0].x=208;mouse.w.food[0].y=-87
  mouse.w.pointerMove(mouse.at(208,-87),null,1,'mouse')
  mouse.step(14)
  assert.ok(mouse.w.gathering)
  assert.equal(mouse.w.spiritGlow,0)
})
