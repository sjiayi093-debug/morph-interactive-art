export function guide(input,world,pull,reduced){
  const $=s=>document.querySelector(s)
  const slider=$('#opening'),guide=$('#mouseHelp')
  const camera=$('#camera'),dual=$('#dual')
  let lastSlide=-1
  const free=()=>!pull.held&&!world.busy
  const action={
    rotate:d=>world.rotate(d),zoom:d=>world.magnify(d),
    bloom:v=>world.blossom(v),wave:()=>world.scatter(reduced.matches,world.charge>=1)
  }
  function apply(k,v){
    if(!free()||(world.intent==='AIMING'&&world.hasPull!==false&&k!=='bloom'))return
    if(action[k](v)===false)return
    if(k==='rotate')return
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
    }
  })
  hear('bloomChange',d=>apply('bloom',d.value))
  // Only a sideways thumb changes worlds. Commit an open-palm wave immediately.
  hear('wave',()=>{if(world.id==='couture')apply('wave')})
  hear('inputReset',d=>{
    if(d.reason==='reset')world.reset()
    else if(['suspended','blur'].includes(d.reason)&&!pull.held){world.cancelFlight?.();world.freeze?.()}
  })
  // Three sibling folds (gesture / mouse / keyboard), each opens on its own; all start closed.
  for(const [btn,sec] of [['#help','#gestureHelp'],['#helpMouse','#mouseHelp'],['#helpKeys','#keyHelp']]){
    const b=$(btn),section=$(sec)
    b.onclick=()=>{
      section.hidden=!section.hidden
      b.setAttribute('aria-expanded',String(!section.hidden))
    }
  }
  dual.onclick=()=>{
    if(input.touching)return
    const next=dual.getAttribute('aria-pressed')!=='true'
    input.dualTouch(next)
    dual.setAttribute('aria-pressed',String(next))
  }
  slider.oninput=()=>apply('bloom',slider.valueAsNumber/100)
  for(const b of guide.querySelectorAll('[data-action]'))b.onclick=()=>apply(b.dataset.action,+b.dataset.step)
  const keys={j:['rotate',-.48],l:['rotate',.48],'=':['zoom',1.12],
    '+':['zoom',1.12],'-':['zoom',.89],f:['bloom',0],b:['bloom',1],w:['wave']}
  window.addEventListener('keydown',e=>{
    if(world.travelling||!$('aside').hidden||e.metaKey||e.ctrlKey||e.altKey||e.target.matches('input'))return
    const key=e.key.toLowerCase()
    if(key==='0'){$('#reset').click();return}
    if(Object.hasOwn(keys,key)){e.preventDefault();apply(...keys[key])}
  })
  const rotateKeys=[...guide.querySelectorAll('[data-action="rotate"]')]
  return function update(now){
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
