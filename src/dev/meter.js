// Numeric timing samples only. No video frames or absolute hand coordinates.
const round=n=>Math.round(n*1000)/1000
function stats(series) {
  if(!series.length) return null
  const sorted=[...series].sort((a,b)=>a-b)
  const q=p=>round(sorted[Math.ceil(sorted.length*p)-1])
  return {n:series.length,p50:q(.5),p95:q(.95),max:q(1)}
}
function motion(d) {
  if(!d.length) return null
  const diff=d.slice(1).map((n,i)=>Math.abs(n-d[i]))
  return {samples:d.length,heldPct:round(100*d.filter(x=>x===0).length/d.length),
    travel:round(d.reduce((a,v)=>a+Math.abs(v),0)),step:stats(d.map(Math.abs)),stepChange:stats(diff)}
}
export class Meter {
  constructor(){
    this.active=false
    this.discarded=0
    this.grabs=new Map()
    this.pulls={attempts:0,acquired:0,interrupted:0,holdMs:[]}
    this.frames=[];this.intervals=[];this.video=[];this.inference=[];this.turn=[];this.zoom=[];this.drag=[];this.cursor=[]
    this.toRender=[];this.pipeline=[];this.results=[];this.longTasks=[];this.changes=[];this.lost=0;this.skeleton=0
    this.prev=null;this.lastVideo=-1;this.repeats=0;this.lastRAF=-1;this.duplicateDraws=0
  }
  start(){
    if(PerformanceObserver.supportedEntryTypes.includes('longtask')) {
      this.observer=new PerformanceObserver(list=>this.observe(list.getEntries()))
      this.observer.observe({type:'longtask'})
    }
    this.visibility=()=>this.changes.push([round(performance.now()-this.startTime),document.visibilityState])
    document.addEventListener('visibilitychange',this.visibility)
    this.startTime=performance.now()
    this.active=true
    this.visibility()
  }
  observe(entries){
    for(const entry of entries) if(entry.startTime>=this.startTime)this.longTasks.push([round(entry.startTime-this.startTime),round(entry.duration)])
  }
  grab(acquired,id=0){
    this.pulls.attempts++
    if(!acquired)return
    this.pulls.acquired++
    this.grabs.set(id,performance.now())
  }
  release(interrupted,id=0){
    if(!this.grabs.has(id))return
    if(interrupted)this.pulls.interrupted++
    this.pulls.holdMs.push(round(performance.now()-this.grabs.get(id)))
    this.grabs.delete(id)
  }
  sent(mediaTime){
    if(!this.active)return
    if(mediaTime===this.lastVideo)this.repeats++
    this.lastVideo=mediaTime
  }
  result(data,current){
    if(!this.active)return
    const now=performance.now()
    this.inference.push(round(data.inferMs))
    this.results.push([round(now-this.startTime),data.landmarks.length])
    if(!current) {this.discarded++;return}
    if(data.landmarks.length) {this.pendingAt=now;this.sourceAt=data.time}
  }
  draw(stamp,pose){
    if(!this.active)return
    const now=performance.now()
    if(stamp===this.lastRAF)this.duplicateDraws++
    this.lastRAF=stamp
    if(this.pendingAt!=null){
      this.toRender.push(round(now-this.pendingAt))
      this.pipeline.push(round(now-this.sourceAt))
      this.pendingAt=null
    }
    const tip=document.getElementById('tip1')
    const transform=tip.hidden?null:tip.style.transform
    if(this.prev!=null) {
      this.intervals.push(round(now-this.prev))
      this.turn.push(Math.abs(pose.roll-this.roll)<1e-5?0:round((pose.roll-this.roll)*1000))
      this.zoom.push(Math.abs(pose.scale-this.scale)<1e-5?0:round((pose.scale-this.scale)*1000))
      this.drag.push(Math.abs(pose.y-this.y)<1e-5?0:round((pose.y-this.y)*1000))
      if(transform&&this.transform) this.cursor.push(transform===this.transform?0:1)
    }
    this.transform=transform;this.prev=now;this.roll=pose.roll;this.scale=pose.scale;this.y=pose.y
    this.frames.push(round(now-this.startTime))
  }
  end(){
    this.active=false
    this.duration=performance.now()-this.startTime
    document.removeEventListener('visibilitychange',this.visibility)
    if(this.observer){this.observe(this.observer.takeRecords());this.observer.disconnect()}
    const d=this.intervals
    const over=limit=>{const n=d.filter(t=>t>limit).length;return [n,round(100*n/Math.max(d.length,1))]}
    const rate=n=>round(n*1000/this.duration)
    const video=document.getElementById('feed')
    const settings=video.srcObject?.getVideoTracks()[0]?.getSettings()
    const f=this.frames
    return {pulls:this.pulls,ms:round(this.duration),size:[innerWidth,innerHeight,devicePixelRatio],frameCount:f.length,
      fps:f.length>1?round(1000*d.length/(f.at(-1)-f[0])):null,dt:stats(d),over33:over(33),over50:over(50),
      longTasks:this.observer?this.longTasks:null,visibility:this.changes,duplicates:[this.duplicateDraws,this.repeats],
      camera:settings?[video.videoWidth,video.videoHeight,settings.frameRate,rate(this.video.length)]:null,
      inference:stats(this.inference),hz:rate(this.inference.length),toRender:stats(this.toRender),pipeline:stats(this.pipeline),
      discarded:this.discarded,lost:this.lost,turn:motion(this.turn),zoom:motion(this.zoom),drag:motion(this.drag),tip:motion(this.cursor),
      counts:[0,1,2].map(n=>this.results.filter(r=>r[1]===n).length),skeleton:this.skeleton}
  }
}
