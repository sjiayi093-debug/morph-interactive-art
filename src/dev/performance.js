import {Meter} from './meter.js'
import './performance.css'

// Opt-in via ?perf=1 or ?perf=zh on the Vite dev server only.
export function installPanel(locale) {
  const zh=locale==='zh' || document.documentElement.lang==='zh-CN'
  const tr=(en,cn)=>zh?cn:en
  const panel=document.createElement('section')
  panel.id='performance'
  panel.setAttribute('aria-label',tr('Local performance test','本机流畅度检测'))
  panel.innerHTML=`<div><b>${tr('Performance','流畅度检测')}</b><button type="button" id="dismiss" aria-label="${tr('Close','关闭')}">×</button></div>
    <p></p><output></output><div><button id="runPerf" type="button"></button>
    <button type="button" hidden id="savePerf">${tr('Save summary','保存摘要')}</button></div>`
  document.body.append(panel)
  const hint=panel.querySelector('p'),out=panel.querySelector('output')
  const run=panel.querySelector('#runPerf'),save=panel.querySelector('#savePerf')
  const intro=tr('Set the camera as desired. Warm up for 5 s, then repeat one movement for 20 s. Stay on this tab.','先按需开启相机。预热 5 秒后，重复一个动作 20 秒，保持页面在前台。')
  const label=tr('Start test','开始检测')
  let interval,timer,summary
  hint.textContent=intro
  run.textContent=label
  function stop(cancelled) {
    clearInterval(interval)
    clearTimeout(timer)
    const meter=window.__morphPerf
    window.__morphPerf=null
    const stats=meter?.end()
    run.textContent=label
    run.disabled=false
    if(cancelled || !stats || stats.visibility.some(change=>change[1]!=='visible')) {
      hint.textContent=tr('Interrupted. Please retry in the foreground.','采样中断，请在前台重新检测。')
      return
    }
    summary={...stats,backend:meter.backend||null,cameraState:document.getElementById('camera').dataset.state}
    const {fps,dt,over33,over50,inference,hz,pipeline,toRender,longTasks,camera,counts}=summary
    const rows=[
      tr('Render','画面')+'   '+(fps?.toFixed(1)??'—')+' FPS',
      tr('Frame ms · median / P95 / max','帧间隔 ms · 中位 / P95 / 最大'),
      dt?[dt.p50,dt.p95,dt.max].join(' / '):'—',
      '>33 ms   '+over33[0]+' ('+over33[1]+'%)',
      '>50 ms   '+over50[0]+' ('+over50[1]+'%)',
      tr('Long tasks','主线程长任务')+'   '+(longTasks?.length??'—')
    ]
    const {attempts,acquired,interrupted}=stats.pulls
    rows.push(tr('Attempts / hits / interrupted','尝试 / 抓到 / 中断')+'   '+attempts+' / '+acquired+' / '+interrupted)
    if(camera) rows.push(
      camera[0]+'×'+camera[1]+' · '+camera[3].toFixed(1)+' '+tr('frames/s','帧/秒'),
      (summary.backend??'AI')+' · '+hz.toFixed(1)+' '+tr('results/s','次/秒'),
      tr('Inference median','单次推理中位')+'   '+(inference?.p50??'—')+' ms',
      tr('Result → render','结果 → 渲染')+'   '+(toRender?.p50??'—')+' ms',
      tr('Frame → render','取帧 → 渲染')+'   '+(pipeline?.p50??'—')+' ms',
      tr('Discarded / lost','过期丢弃 / 追踪丢失')+'   '+stats.discarded+' / '+stats.lost,
      tr('0 / 1 / 2 hands','无手 / 单手 / 双手')+'   '+counts.join(' / ')
    )
    hint.textContent=tr('Local summary · no images saved','本机摘要 · 不含影像')
    out.textContent=rows.join('\n')
    save.hidden=false
    run.textContent=tr('Test again','重新检测')
  }
  function countdown(seconds,text,done) {
    const deadline=performance.now()+seconds*1000
    function update() {
      const next=text+' · '+Math.max(1,Math.ceil((deadline-performance.now())/1000))+' s'
      if(hint.textContent!==next)hint.textContent=next
    }
    update()
    interval=setInterval(update,250)
    timer=setTimeout(()=>{clearInterval(interval);done()},seconds*1000)
  }
  run.onclick=()=>{
    if(['waiting','loading','ask'].includes(document.getElementById('camera').dataset.state)) {
      hint.textContent=tr('Finish camera setup or cancel it first.','请先完成摄像头开启或取消操作。')
      return
    }
    out.textContent=''
    save.hidden=true
    run.disabled=true
    run.textContent=tr('Measuring…','检测中…')
    countdown(5,tr('Warm up','预热中'),()=>{
      window.__morphPerf=new Meter()
      window.__morphPerf.start()
      countdown(20,tr('Repeat one motion','持续同一动作'),()=>stop(false))
    })
  }
  save.onclick=()=>{
    const link=document.createElement('a')
    link.href=URL.createObjectURL(new Blob([JSON.stringify(summary,null,2)],{type:'application/json'}))
    link.download='MORPH-S3-'+Date.now()+'.json'
    link.click()
    setTimeout(()=>URL.revokeObjectURL(link.href),1000)
  }
  function background() { if(run.disabled && document.hidden) stop(true) }
  document.addEventListener('visibilitychange',background)
  panel.querySelector('#dismiss').onclick=()=>{
    if(run.disabled) stop(true)
    document.removeEventListener('visibilitychange',background)
    panel.remove()
  }
}
