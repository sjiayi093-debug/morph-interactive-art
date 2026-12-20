const words={
  aim:['Aim · Pinch to pull','瞄准花瓣 · 捏合拉伸'],pull:['Pinch & Pull','捏合并拉伸'],pair:['Pull Two Petals','双手拉伸'],
  zoom:['Spread to Zoom','双手缩放'],pluck:['Stamen Harp','花蕊拨弦'],ribbon:['Liquid Ribbon','掌心银丝桥'],
  circle:['Circle to Rotate','画圈旋转'],
  fist:['Make a Fist','握拳收拢'],bloom:['Open to Bloom','张手绽放'],burst:['Mercury Burst','银珠绽放'],
  charge:['Resonance Full · Sweep!','共鸣已满 · 挥手超新星'],supernova:['Supernova!','超新星！'],
  wave:['Wave to Scatter','挥手散开'],gather:['Reassembling','银花重组'],
  rebirth:['Crystal Rebirth','水晶重组'],twoFists:['Hold both fists','保持双手握拳'],unfold:['Open both hands','同时张开双手'],
  core:['Crystal Core','星球内核'],night:['Crystal Night','深蓝星夜'],day:['Crystal Day','水晶白昼'],holdNight:['Hold to shift light','持续握拳切换昼夜'],
  gravity:['Gravity Field','晶体引力'],
  aurora:['Aurora Touch','指尖极光'],pulse:['Energy Pulse','能量脉冲'],link:['Celestial Link','星际连线'],
  pendingLink:['Tap another point','再轻捏另一点连线'],
  gaiaRotate:['Move an Open Palm · Twist to Tilt','移掌旋转 · 转腕倾斜'],gaiaZoom:['Spread to Zoom','双掌拉开缩放'],
  gaiaDrag:['Drag to Rotate · Scroll to Zoom','拖动旋转 · 滚轮缩放'],
  luminaHover:['Pluck a strand','拨动一根触须'],luminaPluck:['String Note','弦音'],
  luminaPoint:['Point Across the Strings','食指扫过琴弦'],luminaPull:['Pinch & Pull a String','捏合拉弦 · 越远音越高'],luminaStir:['Sweep an Open Palm · Stir the Water','张开手掌划过 · 搅动水流'],luminaPulse:['Open & Close Your Hand · Pulse','手掌一张一合 · 呼吸脉冲'],luminaSteer:['Pinch the Bell · Drag to Swim','捏住伞盖拖动 · 牵引游动'],luminaFeed:['Touch the Glowing Plankton','指尖碰发光浮游生物'],luminaGrow:['The Jellyfish Grows!','水母长大了！'],luminaNight:['Hold a Fist · Deep Sea Night','握拳约一秒 · 深海夜'],luminaTide:['Resonance Full · Open Both Hands','共鸣已满 · 双手张开放出光潮'],luminaTideGo:['Light Tide!','光潮！'],luminaDeep:['Deep Sea Night','深海夜'],luminaDay:['Back to the Surface','回到浅海'],luminaZoom:['Spread to Zoom','双手缩放']
}
export function guide(input,world,pull,reduced){
  const $=s=>document.querySelector(s)
  const hint=$('#hint'),slider=$('#opening'),help=$('#help'),guide=$('#instructions')
  const camera=$('#camera'),dual=$('#dual')
  let until=0,burstUntil=0,last='',base='',lastSlide=-1,plucks=0,bursts=0
  function label(key){
    last=key
    until=performance.now()+1150
  }
  const free=()=>!pull.held&&!world.busy
  const action={
    rotate:d=>world.rotate(d),zoom:d=>world.magnify(d),
    bloom:v=>world.blossom(v),wave:()=>world.scatter(reduced.matches,world.charge>=1)
  }
  function apply(k,v){
    if(!free()||(world.intent==='AIMING'&&world.hasPull!==false&&k!=='bloom'))return
    if(action[k](v)===false)return
    if(k==='rotate'){until=0;return}
    label(k==='bloom'&&v<.13?'fist':k)
    if(k==='wave')until=performance.now()+1960
  }
  const hear=(name,fn)=>input.events.addEventListener(name,e=>fn(e.detail))
  hear('rotationChange',d=>{
    if(d.source==='hand'){if(world.handRotation)apply('rotate',d.roll?d.roll*1.65:d.dy)}
    else apply('rotate',d.dy)
  })
  hear('zoomChange',d=>{
    if(d.source!=='hand')return apply('zoom',d.scale)
    if(free()&&world.intent==='ZOOM'){
      world.magnify(d.scale,true)
      label('zoom')
    }
  })
  hear('bloomChange',d=>apply('bloom',d.value))
  hear('wave',()=>apply('wave'))
  hear('inputReset',d=>{
    if(d.reason==='reset')world.reset()
    else if(['suspended','blur'].includes(d.reason)&&!pull.held){world.cancelFlight?.();world.freeze?.()}
    if(d.reason!=='leave')until=0
  })
  help.onclick=()=>{
    guide.hidden=!guide.hidden
    help.setAttribute('aria-expanded',String(!guide.hidden))
  }
  dual.onclick=()=>{
    if(input.touching)return
    const next=dual.getAttribute('aria-pressed')!=='true'
    input.dualTouch(next)
    dual.setAttribute('aria-pressed',String(next))
    label(next?'pair':'zoom')
  }
  slider.oninput=()=>apply('bloom',slider.valueAsNumber/100)
  for(const b of guide.querySelectorAll('[data-action]'))b.onclick=()=>apply(b.dataset.action,+b.dataset.step)
  const keys={ArrowLeft:['rotate',-.48],ArrowRight:['rotate',.48],'=':['zoom',1.12],
    '+':['zoom',1.12],'-':['zoom',.89],f:['bloom',0],b:['bloom',1],w:['wave']}
  window.addEventListener('keydown',e=>{
    if(e.metaKey||e.ctrlKey||e.altKey||e.target.matches('input'))return
    const key=e.key.toLowerCase()
    if(key==='0'){$('#reset').click();return}
    if(Object.hasOwn(keys,key)){e.preventDefault();apply(...keys[key])}
  })
  const coarse=matchMedia('(pointer: coarse)')
  const rotateKeys=[...guide.querySelectorAll('[data-action="rotate"]')]
  const tips=['pull','pluck','fist','bloom','zoom','circle','ribbon','pair','wave']
  return function update(now){
    if(typeof world.plucks==='number'&&world.plucks!==plucks){plucks=world.plucks;label(world.pluckWord||'pluck')}
    if(typeof world.burstCount==='number'&&world.burstCount!==bursts){bursts=world.burstCount;last='burst';burstUntil=performance.now()+1150}
    const live=camera.dataset.state==='open'||camera.dataset.state==='hidden'
    const zh=document.documentElement.lang!=='en'
    const liveTips=world.tips||tips
    const key=world.hint?world.hint:world.busy?(world.superbusy?'supernova':now<until?'wave':'gather'):
      world.ribbonActive?'ribbon':world.circling?'circle':pull.count===2?'pair':pull.held?'pull':
      now<burstUntil?'burst':now<until?last:(world.hasPull!==false&&world.intent==='AIMING')?'aim':world.charge>=1?'charge':world.opening<.88?'bloom':
      live?liveTips[Math.floor(now/5400)%liveTips.length]:null
    if(!live)base=world.baseHint?words[world.baseHint][+zh]:(coarse.matches?(zh?'轻触并拉伸':'Touch & Pull'):(zh?'拖动花瓣':'Drag a petal'))
    const value=key?words[key][+zh]:base
    if(hint.textContent!==value)hint.textContent=value
    const dir=typeof world.circleDir==='number'?world.circleDir:0
    for(const b of rotateKeys){
      const on=dir!==0&&Math.sign(+b.dataset.step)===dir
      if(b.classList.contains('active')!==on)b.classList.toggle('active',on)
    }
    if(!guide.hidden&&document.activeElement!==slider&&typeof world.opening==='number'){
      const v=Math.round(world.opening*100)
      if(v!==lastSlide||slider.valueAsNumber!==v){slider.value=v;lastSlide=v}
    }
  }
}
