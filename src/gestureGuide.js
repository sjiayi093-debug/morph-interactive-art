// Visual gesture tutorial: thin white line icons with slow looping demonstrations.
const GL={
  palm:`<path d="M14 27V14.2a2.2 2.2 0 0 1 4.4 0V27M19.5 27V10.2a2.2 2.2 0 0 1 4.4 0V27M25 27V9.2a2.2 2.2 0 0 1 4.4 0V27M30.5 27V12.2a2.2 2.2 0 0 1 4.4 0V27M14 27v3c0 8 5 13 11 13s9.9-3 9.9-8V27M14 31 9 25a2.2 2.2 0 0 1 3.4-2.8L16 27"/>`,
  fist:`<path d="M13 27.5a2.75 2.75 0 0 1 5.5 0 2.75 2.75 0 0 1 5.5 0 2.75 2.75 0 0 1 5.5 0 2.75 2.75 0 0 1 5.5 0V35c0 6-4 10-10 10h-1.5c-5.5 0-9-4-9-9.5zM13 35c-3 0-4.5-3-2.5-5l3-2"/>`,
  point:`<path d="M13 28V11.2a2.2 2.2 0 0 1 4.4 0V28M17.4 28a2.4 2.4 0 0 1 4.8 0 2.4 2.4 0 0 1 4.8 0 2.4 2.4 0 0 1 4.8 0M13 28v8c0 5 4 9 9 9h3c5 0 6.8-4 6.8-8V28M13 34c-3 0-4.5-3-2.5-5l2.5-1.5"/>`,
  two:`<path d="M13 28V11.2a2.2 2.2 0 0 1 4.4 0V28M18.6 28V9.6a2.2 2.2 0 0 1 4.4 0V28M23 28a2.4 2.4 0 0 1 4.8 0 2.4 2.4 0 0 1 4.8 0M13 28v8c0 5 4 9 9 9h3c5 0 7.6-4 7.6-8V28M13 34c-3 0-4.5-3-2.5-5l2.5-1.5"/>`,
  pinch:`<path d="M15 43C10.5 33 13 21 25 17.5M34 43c2.5-9-.5-19-9-22.5M23 43c-1.5-5-1-8 1-10"/><circle cx="25" cy="18.8" r="1.7"/>`,
}
const K=1.28
const at=(c,s,p)=>c-24*s*K+p*s*K
const H=(k,cx,cy,s0,anim='',extra='')=>{const s=s0*K;return `<g transform="translate(${cx-24*s} ${cy-24*s}) scale(${s})"><g class="m ${anim}">${GL[k]}${extra}</g></g>`}
const dash=(d,c='')=>`<path class="dash ${c}" d="${d}"/>`
const rip=(x,y,r=5,d=0)=>`<circle class="ripple" style="animation-delay:${d}s" cx="${x}" cy="${y}" r="${r}"/>`
const harp=()=>[16,24,32,40,48].map(x=>`<path class="faint" d="M${x} 8V50"/>`).join('')
const ICON={
  slide:()=>H('palm',32,29,.82,'m-slide')+dash('M10 50H54'),
  twist:()=>H('palm',32,31,.8,'m-twist')+dash('M12 18a24 24 0 0 1 40 0'),
  spread:()=>H('palm',17,30,.5,'m-l')+H('palm',47,30,.5,'m-r')+dash('M26 10H38'),
  circle:()=>`<circle class="dash spin" cx="32" cy="19" r="10.5"/>`+H('two',32,40,.58,'m-nod'),
  point:()=>H('point',32,31,.82,'m-nod')+rip(at(32,.82,15),at(31,.82,11),3.4),
  pinchpull:()=>H('pinch',26,31,.8,'m-pull')+dash('M32 28 52 42'),
  pair:()=>H('pinch',17,31,.55,'m-pl')+H('pinch',47,31,.55,'m-pr')+dash('M26 12H38'),
  sweep:()=>harp()+H('point',32,32,.7,'m-sweep'),
  tap:()=>H('pinch',32,32,.82,'m-tap')+rip(at(32,.82,25),at(32,.82,18.8),4),
  twotap:()=>rip(20,22,5)+rip(44,38,5,1.2)+dash('M25 25 39 35')+`<circle cx="20" cy="22" r="1.4"/><circle cx="44" cy="38" r="1.4"/>`,
  hold:()=>H('fist',32,30,.74)+`<circle class="ring" cx="32" cy="29" r="22"/>`,
  fistopen:()=>H('fist',32,30,.8,'m-a')+H('palm',32,30,.8,'m-b')+rip(32,28,6,.6),
  breath:()=>H('fist',32,30,.8,'m-a')+H('palm',32,30,.8,'m-b')+rip(32,28,8,1.2)+rip(32,28,8,2),
  wave:()=>H('palm',32,29,.82,'m-slide fast')+dash('M12 51q10-5 20 0t20 0'),
  // Fist with the thumb stretched out sideways: left thumb = previous world, right thumb = next.
  thumbside:()=>H('fist',17,31,.5,'m-nod','<path d="M13 34H2M2 34l4-4M2 34l4 4"/>')+H('fist',47,31,.5,'m-nod','<path d="M35 34h11M46 34l-4-4M46 34l-4 4"/>'),
  twofists:()=>H('fist',17,31,.5,'m-a')+H('fist',47,31,.5,'m-a')+H('palm',17,31,.5,'m-b')+H('palm',47,31,.5,'m-b')+`<circle class="ring" cx="32" cy="29" r="22"/>`,
  drag:()=>`<g class="m m-drag"><ellipse class="faint" cx="30" cy="27" rx="16" ry="9"/>${H('pinch',30,35,.62)}</g>`,
  stir:()=>H('palm',32,28,.78,'m-slide')+dash('M8 50q6-5 12 0t12 0 12 0 12 0','flow'),
  feed:()=>H('point',32,34,.7,'m-nod')+`<circle class="food f1" cx="14" cy="14" r="2"/><circle class="food f2" cx="50" cy="16" r="2"/><circle class="food f3" cx="48" cy="40" r="2"/>`,
  tide:()=>H('palm',16,31,.5,'m-l')+H('palm',48,31,.5,'m-r')+`<circle class="ripple big" cx="32" cy="28" r="9"/><circle class="ripple big" style="animation-delay:1.1s" cx="32" cy="28" r="9"/>`,
  near:()=>H('point',22,34,.62,'m-nod')+`<path class="m m-crystal" d="M46 12l5 6-5 8-5-8z"/>`,
  aurora:()=>H('point',32,32,.62,'m-nod')+dash('M6 50c8-9 14 5 22-3s14 5 28-5','flow')
}
const T=(en,zh)=>({en,zh})
const G=[T('View','视角控制'),T('Interactions','交互效果'),T('Special triggers','特殊触发')]
const E=(g,icon,en,zh,den,dzh,aen,azh)=>({g,icon,name:T(en,zh),desc:T(den,dzh),alt:aen?T(aen,azh):null})
const WORLDS=[[
  E(0,'circle','Circle to rotate','两指画圈旋转','Extend index and middle finger (together or apart) and trace a loose circle—clockwise turns right, counter-clockwise turns left; when you stop, the flower always returns to the stamen front.','伸出食指和中指（并拢、分开都可以）画圈：顺时针右转、逆时针左转；停手后不管转了多少，都自动回到花蕊正面。','Mouse / touch: drag a circle or ↶ ↷ buttons · Keys: J / L','鼠标 / 触屏：空白处画圈或 ↶ ↷ 按钮 · 键盘：J / L'),
  E(0,'spread','Spread to zoom','双手缩放','Pull two open hands apart or together.','双手张开拉开或合拢。','Scroll or pinch the screen · Keys: + −','滚轮或双指捏合 · 键盘：+ −'),
  E(1,'pinchpull','Pinch & pull','捏合拉伸','Point one index finger at a petal to highlight it, pinch, pull, then let go.','只伸食指瞄准花瓣，捏住拉伸再松手。','Mouse: drag a petal · Touch: press and pull','鼠标：拖动花瓣 · 触屏：按住拉伸'),
  E(1,'pair','Pull two petals','双手各拉一瓣','Pinch a different petal with each hand and pull together.','两只手各捏一片花瓣，同时拉伸。','Touch: turn on Two-finger pull','触屏：打开「双指独立拉伸」'),
  E(1,'sweep','Stamen harp','花蕊拨弦','Sweep one index finger across the five stamen tips like a harp.','只伸食指扫过五根花蕊，像拨竖琴。','Mouse: hover across them','鼠标：悬停扫过'),
  E(1,'twotap','Liquid ribbon','掌心银丝桥','Two empty pinches draw a silver ribbon between them.','两次空捏，在两点间拉出银丝桥。','Mouse / touch: tap two empty spots','鼠标 / 触屏：连点两处空白'),
  E(2,'fistopen','Mercury burst','银珠绽放','Make a fist to condense a mercury orb, then open slowly to bloom.','握拳收拢成银珠，再慢慢张开让花绽放。','Keys: F close · B bloom · Bloom slider','键盘：F 收拢 · B 绽放 · 开合滑块'),
  E(2,'wave','Wave to scatter','挥掌散开','Make a short sideways sweep to scatter. At full resonance it becomes a supernova.','短距离横挥单掌，花瓣散开后重组；共鸣满时变成超新星。','Key: W · Scatter button','键盘：W · 散开重组按钮')
],[
  E(0,'slide','Move an open palm','移掌旋转','Move one open palm in any direction to turn the globe.','张开单掌向任意方向移动，地球随之转动。','Mouse / touch: drag · Keys: J / L','鼠标 / 触屏：拖动 · 键盘：J / L'),
  E(0,'twist','Twist to tilt','转腕倾斜','Twist your wrist to tilt the globe.','转动手腕，调整地球倾斜。','Mouse: drag up or down','鼠标：上下拖动'),
  E(0,'spread','Spread to zoom','双掌缩放','Spread two hands to zoom in. Past 1.8× you can enter the core.','双掌拉开放大，放大到 1.8 倍以上可进入内核。','Scroll or pinch · Keys: + − · Core / Surface button','滚轮或双指 · 键盘：+ − · 「内核 / 表层」按钮'),
  E(1,'aurora','Aurora touch','指尖极光','Trace the surface with one finger to leave an aurora.','伸食指在球面划过，留下极光。','Mouse: hover across the globe','鼠标：在球面上移动'),
  E(1,'tap','Energy pulse','能量脉冲','A short pinch sends a pulse across the surface.','短捏一下，从该点扩散能量脉冲。','Mouse / touch: tap','鼠标 / 触屏：轻点'),
  E(1,'twotap','Celestial link','星际连线','Pinch two points within 8 seconds to link them.','8 秒内短捏两个点，连成一条光丝。','Tap two points · Clear links button','轻点两处 · 「清除连线」按钮'),
  E(1,'near','Gravity field','晶体引力','Point near a floating crystal to attract it.','食指靠近外围漂浮的晶体，它会被吸引。','Mouse: move close to it','鼠标：靠近晶体'),
  E(2,'hold','Day & night','昼夜切换','Hold one fist for about 0.8 s to shift the light.','单手握拳约 0.8 秒，光线在昼夜间切换。','Day / Night button','「切换昼夜」按钮'),
  E(2,'twofists','Crystal rebirth','水晶重组','Hold both fists for 1.2 s, then open both hands together.','双拳保持 1.2 秒，再同时张开，水晶解构重组。','Crystal Rebirth button','「解构重组」按钮')
],[
  E(0,'drag','Guide the swim','引导游动','Pinch the bell and move to set a bearing. Release to glide.','捏住伞盖后向目标方向移动，水母收缩推进，松开滑行。','Mouse or touch · hold the bell and move','鼠标或触屏按住伞盖移动'),
  E(0,'spread','Spread to zoom','双手缩放','Spread two hands to zoom.','双手拉开或合拢缩放。','Scroll or pinch · Keys: + −','滚轮或双指 · 键盘：+ −'),
  E(1,'sweep','Pluck a strand','拨触须','Sweep a finger across the five bright strands; the light runs back into the bell.','食指扫过五根亮触须，每根一个音，光波传回伞体。','Sweep across · Keys 1–5','鼠标或触屏划过 · 数字键 1–5'),
  E(1,'pinchpull','Pull a string','拉弦','Pinch a strand, pull sideways and release; further means higher.','捏住一根触须向侧面拉开再松手，拉得越远音越高。','Press a bright strand and pull sideways','鼠标或触屏按住亮弦侧拉'),
  E(1,'stir','Stir the water','水流','Sweep an open palm through the water to bend the tentacles.','张开手掌划过水面，触须被带动，留下发光水痕。','Mouse: move through the water','鼠标：在水中移动'),
  E(1,'feed','Feed on plankton','喂食成长','Brush green lights to feed. Every meal makes the jellyfish a little bigger, up to about 136%.','扫过绿光直接喂食，每吃一次身体就明显长大一点，最大约 136%。','Sweep the lights with mouse or touch','鼠标或触屏扫过光点'),
  E(1,'feed','Gather spirits','指尖聚灵','Hold a still fingertip on any empty spot for about 0.4 s; the lights rush in, then guide them to the luminous heart.','食指停在任意空白处约 0.4 秒，绿光迅速聚拢，再引到伞心喂食。','Hover or hold near a light · G to gather, G again to feed','鼠标悬停或触屏长按后移动 · G 聚灵，再按 G 喂食'),
  E(1,'sweep','Living resonance','生物共鸣','Play different strands in sequence to build resonance faster.','连续拨动不同亮弦，光波回传，交替演奏能更快蓄满共鸣。','Sweep across strands · Keys 1–5','鼠标或触屏连续划弦 · 数字键 1–5'),
  E(1,'breath','Breathing pulse','呼吸脉冲','Open and close your hand like a bell to jet forward; keep the rhythm for combos.','手掌快速一张一合，伞盖收缩喷出水波向前游；节奏连上有连击。','Key: B','键盘：B'),
  E(2,'hold','Deep-sea night','深海夜','Hold one fist for about a second; do it again to return.','单手握拳约 1 秒进入深海夜，再握一次回到浅海。','Key: F','键盘：F'),
  E(2,'tide','Light tide','光潮','At full resonance stop zooming and hold both palms open.','满共鸣后停止缩放，保持双掌张开释放光潮。','Key: W','键盘：W')
]]
// Mouse / touch help and keyboard help: only what each world really supports without a camera.
const KB=(keys,en,zh)=>({keys,t:T(en,zh)})
const MS=[[
  KB(['Drag'],'Pull a petal; release to let it spring back','拖动花瓣拉伸，松开回弹'),
  KB(['Hover'],'Sweep across the stamen tips to play the harp','悬停扫过花蕊尖拨弦'),
  KB(['Click ×2'],'Two empty spots draw a silver ribbon','连点两处空白，拉出银丝桥'),
  KB(['Scroll'],'Zoom in or out (touch: pinch)','缩放（触屏：双指捏合）'),
  KB(['Buttons'],'↶ ↷ turn · Bloom slider · Scatter · Two-finger pull (touch)','↶ ↷ 旋转 · 开合滑块 · 散开重组 · 双指独立拉伸（触屏）')
],[
  KB(['Drag'],'Turn the globe; up and down tilts it','转动地球，上下拖动调整倾斜'),
  KB(['Hover'],'Leave an aurora; move near a crystal to attract it','划过留下极光，靠近晶体会被吸引'),
  KB(['Click'],'Send an energy pulse; click two points to link them','轻点发出脉冲，连点两处连线'),
  KB(['Scroll'],'Zoom (touch: pinch); past 1.8× you enter the core','缩放（触屏：双指捏合），超过 1.8 倍进入内核'),
  KB(['Buttons'],'↶ ↷ turn · Core / Surface · Day / Night · Rebirth · Clear links','↶ ↷ 旋转 · 内核 / 表层 · 切换昼夜 · 解构重组 · 清除连线')
],[
  KB(['Hold bell'],'Hold the bell and move to steer; release to glide','按住伞盖移动引导游动，松开滑行'),
  KB(['Sweep'],'Cross the bright strands to play; press one and pull sideways for a higher note','划过亮触须弹奏，按住侧拉音更高'),
  KB(['Hover'],'Move through the water to stir; rest on an empty spot about 0.4 s to gather the lights','在水中移动带出水流；停在空白处约 0.4 秒聚拢绿光'),
  KB(['Scroll'],'Zoom (touch: pinch)','缩放（触屏：双指捏合）'),
  KB(['Buttons'],'Breathing pulse · Change depth · Light tide','呼吸脉冲 · 切换深浅海 · 光潮')
]]
const KS=[[
  KB(['J','L'],'Turn the flower','旋转花朵'),
  KB(['+','−'],'Zoom','缩放'),
  KB(['F','B'],'Close into a mercury orb · bloom','收拢成银珠 · 绽放'),
  KB(['W'],'Scatter and reform','散开重组'),
  KB(['0'],'Reset view','重置视角')
],[
  KB(['J','L'],'Turn the globe','旋转地球'),
  KB(['+','−'],'Zoom','缩放'),
  KB(['0'],'Reset view','重置视角')
],[
  KB(['1','–','5'],'Play the five strands','弹奏五根触须'),
  KB(['G'],'Gather lights · press again to feed','聚灵，再按一次喂食'),
  KB(['B'],'Breathing pulse','呼吸脉冲'),
  KB(['F'],'Deep-sea night / shallow day','深海夜 / 浅海'),
  KB(['W'],'Light tide at full resonance','满共鸣时释放光潮'),
  KB(['+','−'],'Zoom','缩放'),
  KB(['0'],'Reset view','重置视角')
]]
for(const [i,rows] of WORLDS.entries()){
  const keys=i===0?['→']:i===2?['←']:['←','→']
  const en=['Next world','Previous / next world','Previous world'][i]
  const zh=['下一世界','上一世界 / 下一世界','上一世界'][i]
  rows.push(E(0,'thumbside',
    ['Switch world · thumb right → next','Switch world · thumb left / right','Switch world · thumb left ← previous'][i],
    ['切换世界 · 拇指向右 → 下一世界','切换世界 · 拇指向左 / 向右','切换世界 · 拇指向左 ← 上一世界'][i],
    ['Make a fist with one hand and stretch the thumb out to the right. Hold for a moment to go to the next world.',
     'Make a fist with one hand and stretch the thumb out sideways, then hold: right goes to the next world, left to the previous one.',
     'Make a fist with one hand and stretch the thumb out to the left. Hold for a moment to go back to the previous world.'][i],
    ['单手握拳，拇指向右侧伸出，稳住片刻，进入下一世界。',
     '单手握拳，拇指向侧面伸出并稳住片刻：向右进入下一世界，向左回到上一世界。',
     '单手握拳，拇指向左侧伸出，稳住片刻，回到上一世界。'][i]))
  MS[i].push(KB(keys,en+' · bottom right',zh+' · 右下角'))
  KS[i].push(KB(keys,en,zh))
}
const KEYZH={Drag:'拖动',Hover:'悬停',Click:'点击','Click ×2':'连点两下',Scroll:'滚轮','Hold bell':'按住伞盖',Sweep:'划过',Buttons:'按钮'}
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')
export function renderGuide(el,world,zh){
  if(!el)return
  const i=+!!zh,list=WORLDS[world]||[]
  el.innerHTML=G.map((g,gi)=>{
    const rows=list.filter(e=>e.g===gi)
    if(!rows.length)return ''
    return `<h3>${esc(g[zh?'zh':'en'])}</h3>`+rows.map(e=>`<div class="gi"><svg viewBox="0 0 64 56" aria-hidden="true">${ICON[e.icon]()}</svg><div><b>${esc(e.name[zh?'zh':'en'])}</b><span>${esc(e.desc[zh?'zh':'en'])}</span></div></div>`).join('')
  }).join('')
  void i
}
function list(rows,zh){
  const L=zh?'zh':'en'
  const key=k=>k==='–'?'<i>–</i>':`<kbd>${esc(zh&&KEYZH[k]||k)}</kbd>`
  return '<dl class="km">'+rows.map(r=>`<dt>${r.keys.map(key).join('')}</dt><dd>${esc(r.t[L])}</dd>`).join('')+'</dl>'
}
export function renderMouse(el,world,zh){if(el)el.innerHTML=list(MS[world]||[],zh)}
export function renderKeys(el,world,zh){if(el)el.innerHTML=list(KS[world]||[],zh)}
