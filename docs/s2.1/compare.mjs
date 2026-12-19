import fs from 'node:fs'
const modes=['off','mouse','empty','single','wrist','dual','folded','cpu']
const r=(v)=>v==null?null:+v.toFixed(3)
function metrics(item){
 const {summary:s,raw:a,delegates,mode}=item
 const values=mode==='dual'?a.zoom:mode==='mouse'?a.drag:a.turn
 let held=0,peak=0,run=0,prev=0,delta=0,path=0,stops=0
 const steps=[],jerk=[]
 for(let i=0;i<values.length;i++){
   const x=values[i]
   if(Math.abs(x)<.5) {
     run+=a.intervals[i];held++
     peak=Math.max(run,peak)
   } else { if(run>=50)stops++;run=0 }
   delta+=(x-prev)**2
   steps.push(Math.abs(x));jerk.push(Math.abs(x-prev));path+=Math.abs(x);prev=x
 }
 const q=(a,p=.95)=>r(a.sort((x,y)=>x-y)[Math.max(0,Math.ceil(a.length*p)-1)])
 return {mode,state:item.state,backend:delegates.at(-1),fps:s.fps,ms:[s.dt.p50,s.dt.p95,s.dt.max],over33:s.over33,over50:s.over50,
   long:s.longTasks?.length,hz:s.hz,infer:[s.inference?.p50,s.inference?.p95,s.inference?.max],toRender:s.toRender?.p50,
   lag:[s.pipeline?.p50,s.pipeline?.p95],hands:s.counts,duplicates:s.duplicates,video:s.camera,loss:s.lost,draw:s.skeleton,
   motion:{nearStill:r(100*held/values.length),longest:r(peak),stops,step95:q(steps),stepMax:q(steps,1),change95:q(jerk),rmsChange:r(Math.sqrt(delta/values.length)),path:r(path),tipHeld:s.tip?.heldPct}}
}

const labels=['关闭相机','模拟鼠标拖动','无手画面','单手平移','单手转腕','双手缩放','隐藏预览转腕','CPU 转腕']
const lines=[]
const line=s=>lines.push(s)
const read=(tag,m)=>JSON.parse(fs.readFileSync(new URL('./'+tag+'/'+tag+'-'+m+'.json',import.meta.url)))
const both=m=>['baseline','after'].map(tag=>metrics(read(tag,m)))
const v=n=>n==null?'—':Number(n).toFixed(2)
const pct=a=>a[0]+' ('+a[1].toFixed(2)+'%)'
const delta=(a,b)=>b==null?'—':Math.abs(b-a)<.005?'0.00':(b>a?'+':'')+v(b-a)
const tri=arr=>arr.map(v).join(' / ')
line('# S2.1 · 同条件性能对照')
line('')
line('两轮均在本机 Chrome 无头模式下运行。每组预热 5 秒、采样 20 秒。GPU 为默认识别后端，最后一组强制 CPU。鼠标组使用合成指针，识别组使用 640×480 的内存样例流和真实模型。无真人摄像头数据。')
line('')
line('## 比较与目标')
line('')
line('| 条件 | 指标 | 优化前 | 优化后 | 变化 | 目标判读 |')
line('|---|---|---:|---:|---:|---|')
for(const [i,m] of modes.entries()){
 const [a,b]=both(m)
 const row=(name,x,y,status)=>line('| '+[labels[i],name,v(x),v(y),delta(x,y),status].join(' | ')+' |')
 row('渲染提交 FPS',a.fps,b.fps,b.fps>=50?'达到 50+':'未达到')
 row('帧间隔 P95 (ms)',a.ms[1],b.ms[1],b.ms[1]<=25?'达到 ≤25':'未达到')
 row('>50 ms 帧数',a.over50[0],b.over50[0],!b.over50[0]?'本次为零':'存在长帧')
 if(i>=2)row('推理次数/秒',a.hz,b.hz,b.hz>=20&&b.hz<30.5?'约 20–30':'偏离参考')
 if(i>=3)row('取帧到渲染中位 (ms)',a.lag[0],b.lag[0],b.lag[0]!=null&&b.lag[0]<100?'达到 <100':'未达到')
 if(i===3)row('指尖位置未变帧 (%)',a.motion.tipHeld,b.motion.tipHeld,'观察指标，变化为百分点')
 if(i>=4){
   row('近静止帧 (%)',a.motion.nearStill,b.motion.nearStill,'观察指标，变化为百分点')
   row('步长变化绝对值 P95',a.motion.change95,b.motion.change95,'越小越均匀，见下方定义')
   row('累计运动量',a.motion.path,b.motion.path,'检查是否牺牲动作幅度')
 }
}
line('')
line('## 每组原始统计')
line('')
line('时长单位均为毫秒，三项依次为中位数 / P95 / 最大值。长任务来自主线程 PerformanceObserver。')
line('')
line('| 场景 | 版本 | FPS | 帧间隔 | >33 ms | >50 ms | 长任务数 | 输入帧/秒 | 推理次数/秒 | 单次推理 | 结果到渲染中位 | 取帧到渲染中位 / P95 | 丢失事件 | 重复渲染 / 重复推理 |')
line('|---|---|---:|---|---|---|---:|---:|---:|---|---:|---|---:|---|')
for(const [i,m] of modes.entries()) {
 for(const [j,s] of both(m).entries()) {
   const dir=j?'after':'baseline'
   line('| '+[labels[i],'['+(j?'后':'前')+']('+dir+'/'+dir+'-'+m+'.json)',v(s.fps),tri(s.ms),pct(s.over33),pct(s.over50),s.long??'—',v(s.video?.[3]),v(s.video?s.hz:null),tri(s.infer),v(s.toRender),s.lag.map(v).join(' / '),s.loss,s.duplicates.join(' / ')].join(' | ')+' |')
 }
}
line('')
line('## 指标读法')
line('')
line('- 渲染时间戳取自 Three.js 完成每次 renderer.render 调用之后，表示浏览器提交画面的节奏。无法从这里推断显示器实际扫描时间。重复渲染按同一动画帧时间戳统计，重复推理按连续相同的媒体时间戳统计。')
line('- 在 Worker 内用 performance.now 计时同步 detectForVideo。结果到渲染以收到带手部关键点的结果至下一次渲染提交计。取帧到渲染还包含视频帧回调到结果的耗时，连续结果取最新一个。两者都不含物理摄像头曝光、显示扫描和动作完全收敛的时间。无手时无手势反馈延迟。为便于同条件对照，外部采样也计入了返回后被丢弃的超时结果，峰值仅代表处理链路耗时。开发面板单列丢弃数，不把丢弃结果当作有效反馈。')
line('- 只分析手势对样件的附加角度与缩放，剔除样件自转。原始 turn 是每帧角度增量 ×1000，zoom 是每帧倍率差 ×1000。绝对值小于 0.5 记为近静止，即不足 0.0005 弧度或 0.0005 倍率。步长变化指相邻帧的有符号增量之差的绝对值，单位同上。累计运动量为同一单位的绝对增量总和。')
line('- 指尖位置未变帧按相邻两帧光点可见且 CSS transform 相同统计。周期动作在换向处自然减速，近静止帧并不等于掉帧。比较观察单次短测，不能代替真人流畅度或长期稳定性。')
line('- 轨道报告帧率为 30。输入帧率按 requestVideoFrameCallback 计数，受时间窗口边界影响。原始文件仅记录相对时间、数值增量、计数和测试环境，不含手部坐标、图像和视频。')
console.log(lines.join('\n'))
