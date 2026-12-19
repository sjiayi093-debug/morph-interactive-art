import * as T from 'three'
import {study} from './study.js'
import {controls} from './input.js'
import {setupCamera} from './camera.js'
let updateCamera
const $=s=>document.querySelector(s)
const canvas=$('#scene'),panel=$('aside')
function translate(zh){
  document.documentElement.lang=zh?'zh-CN':'en'
  document.querySelectorAll('[data-en]').forEach(el=>el.textContent=zh?el.dataset.zh:el.dataset.en)
  updateCamera?.()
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
  const camera=new T.PerspectiveCamera(37,1,.1,100)
  const world=study(),input=controls(canvas)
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
  // A sphere centred on the rotation pivot encloses the study in every pose.
  const vertices=world.object.geometry.getAttribute('position')
  const vertex=new T.Vector3()
  let radius=0
  for(let i=0;i<vertices.count;i++){
    radius=Math.max(radius,vertex.fromBufferAttribute(vertices,i).length())
  }
  function resize(){
    camera.aspect=innerWidth/innerHeight
    const halfHeight=innerHeight/2
    const monitor=$('#camera')
    const rect=monitor.getBoundingClientRect()
    const corner=monitor.dataset.state==='open' ? Math.hypot(
      Math.max(0,innerWidth/2-rect.right),Math.max(0,halfHeight-rect.bottom)
    ) : Infinity
    const clearance=Math.max(1,Math.min(
      corner,
      halfHeight-$('strong').getBoundingClientRect().bottom,
      $('#hint').getBoundingClientRect().top-halfHeight
    )-8)
    const focalLength=halfHeight/Math.tan(T.MathUtils.degToRad(camera.fov/2))
    const fitDistance=radius*Math.hypot(1,focalLength/clearance)
    camera.position.z=Math.max(7.95/Math.min(1,camera.aspect*1.24),fitDistance)
    camera.far=Math.max(100,camera.position.z+radius+1)
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.5))
    renderer.setSize(innerWidth,innerHeight,false)
  }
  resize()
  window.addEventListener('resize',resize)
  new ResizeObserver(resize).observe($('#camera'))
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let t=0,previous=0
  $('#report').textContent='WebGL 2 · Three r'+T.REVISION
  renderer.setAnimationLoop(now=>{
    if(!reduced.matches)t+=Math.min(now-previous,50)*.00028
    input.advance(now-previous,monitorView.previewing())
    monitorView.draw()
    previous=now
    world.object.rotation.set(.42+shown.x+.14*Math.sin(t),-.21+shown.y+.35*Math.sin(t*.73),-.45+t*.19+shown.roll)
    world.object.scale.setScalar(shown.scale)
    renderer.render(world.scene,camera)
    if(import.meta.env.DEV) window.__morphPerf?.draw(now,shown)
  })
}
