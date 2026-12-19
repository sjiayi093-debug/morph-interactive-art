import {guide} from './help.js'
import * as T from 'three'
import {couture} from './couture.js'
import {bindPull} from './bindPull.js'
import {metalSound} from './metalSound.js'
import {controls} from './input.js'
import {setupCamera} from './camera.js'
const audio=metalSound(),sound=document.querySelector('.sound')
function audioLabel(){
  const zh=document.documentElement.lang!=='en'
  const text=audio.enabled?(zh?'声音开':'Sound on'):(zh?'声音关':'Sound off')
  sound.querySelector('span').textContent=text
  sound.setAttribute('aria-pressed',String(audio.enabled))
  sound.setAttribute('aria-label',text)
}
sound.onclick=async()=>{
  try { await audio.toggle();audioLabel() }
  catch { sound.title='Sound unavailable / 声音不可用' }
}
let updateCamera
const $=s=>document.querySelector(s)
const canvas=$('#scene'),panel=$('aside')
function translate(zh){
  document.documentElement.lang=zh?'zh-CN':'en'
  document.querySelectorAll('[data-en]').forEach(el=>el.textContent=zh?el.dataset.zh:el.dataset.en)
  updateCamera?.()
  audioLabel()
  $('#language').textContent=zh?'English':'简体中文'
}
translate(false)
$('#language').onclick=()=>translate(document.documentElement.lang==='en')
function toggle(open){
  panel.hidden=!open
  $('#menu').setAttribute('aria-expanded',String(open))
}
$('#menu').onclick=()=>toggle(panel.hidden)
window.onkeydown=e=>{if(e.key==='Escape')toggle(false)}
$('#full').hidden=!document.fullscreenEnabled
$('#full').onclick=async()=>{
  try{
    if(document.fullscreenElement)await document.exitFullscreen()
    else await document.documentElement.requestFullscreen()
  }catch{$('main').textContent='Fullscreen unavailable / 无法全屏'}
}
const gl=canvas.getContext('webgl2',{alpha:true,antialias:true})
if(!gl){
  $('main').textContent='WebGL 2 unavailable / 请检查浏览器图形加速'
}else{
  const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true})
  const camera=new T.OrthographicCamera(0,1672,0,-941,1,4000)
  camera.position.z=1800
  const world=couture(camera,audio,$('#tip1'),$('#tip2')),input=controls(canvas,{pullOnly:true,expressive:true,handRotation:false})
  const pull=bindPull(input.events,world,audio,import.meta.env.DEV?()=>window.__morphPerf:null)
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){pull.reset();audio.silence()}
    else audio.resume()
  })
  window.addEventListener('pagehide',()=>{pull.reset();audio.silence()})
  window.addEventListener('pageshow',audio.resume)
  const shown=input.shown
  const monitorView=setupCamera(input)
  updateCamera=monitorView.view
  if(import.meta.env.DEV) {
    const locale=new URLSearchParams(location.search).get('perf')
    if(locale) {
      input.events.addEventListener('trackingLost',()=>{
        if(window.__morphPerf) window.__morphPerf.lost++
      })
      import('./dev/performance.js').then(m=>m.installPanel(locale))
    }
  }
  function resize(){
    const aspect=innerWidth/innerHeight
    const width=aspect<1?Math.max(890,1320*aspect):Math.min(1810,Math.max(1390,941*aspect))
    const cx=aspect<1?630+Math.max(0,aspect-.65)*365:Math.min(836,570+width*.159)
    const cy=aspect<1?478:470.5
    camera.left=cx-width/2
    camera.right=cx+width/2
    camera.top=-cy+width/(aspect*2)
    camera.bottom=-cy-width/(aspect*2)
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.5))
    renderer.setSize(innerWidth,innerHeight,false)
  }
  resize()
  window.addEventListener('resize',resize)
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const updateGuide=guide(input,world,pull,reduced)
  let t=0,previous=0
  if(import.meta.env.DEV && new URLSearchParams(location.search).has('inspect')){
    window.__couture={world,pull,renderer,input,camera,audio}
  }
  renderer.setAnimationLoop(now=>{
    const dt=Math.min(64,Math.max(0,now-previous))
    previous=now
    if(!reduced.matches)t+=dt/1000
    input.advance(dt,monitorView.previewing())
    monitorView.draw()
    world.update(t,dt/1000)
    updateGuide(now)
    renderer.render(world.scene,camera)
    if(import.meta.env.DEV&&window.__morphPerf){
      const view=world.pose
      shown.roll=view.angle
      shown.scale=view.zoom
      shown.y=world.distance
    }
    if(import.meta.env.DEV)window.__morphPerf?.draw(now,shown)
  })
}
