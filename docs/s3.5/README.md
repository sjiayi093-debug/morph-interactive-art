# S3.5 · 玩法扩展：花蕊拨弦 / 银珠爆发 / 共鸣超新星 / 掌心银丝桥

2026-12-19。本人在对话中确认「前四个做了」，在 Liquid Couture（第一世界）上新增此前提出的前四个玩法；未开始第五个「双手漩涡」，未进入 S4。保留 S3.4 已完成的取消手势旋转与缩放修复，未改动缩放平滑、瞄准/抓取判定、`WristGate`（仍留 S4）和既有声音开关默认静音。

## 四项玩法

| 玩法 | 触发方式 | 画面与声音 | 主要代码 |
| --- | --- | --- | --- |
| 1. 花蕊拨弦 | 伸食指（或鼠标指针）移到五束花蕊尖端热点；离开后再次进入可再拨。扫过不同花蕊连续拨弦 | 对应五声音阶上行五音 D4–F#5，每音带二/三次泛音；花蕊被拨动后弹性回弹，花瓣出现向外扩散的银色声波环，悬浮液滴受惊跳起。底部提示「Stamen Harp / 花蕊拨弦」 | `src/details.js`、`src/silver.js`（echo）、`src/metalSound.js`（`pluck`）、`src/couture.js`（`pluckStamen`）、`src/bindPull.js` |
| 2. 拳头凝珠 → 张掌爆发 | 握拳把花开度收拢到接近 0（或键盘 F / 帮助滑块拉到底）→ 凝成银珠；再张手（或 B / 滑块）越过阈值时爆发 | 花苞中心凝出一颗带呼吸形变的液态银珠与 3 颗环绕小银珠；张手瞬间银珠膨胀后收缩，26 颗火花液滴向外抛射再回旋归位，悬浮液滴同步四散，低音涌动 + 上行闪光音，提示「Mercury Burst / 银珠绽放」 | `src/mercury.js`、`src/details.js`、`src/couture.js`、`src/metalSound.js`（`burst`） |
| 3. 共鸣连击 → 超新星 | 拨弦、拉花释放、握拳/张手、拉出银丝桥都会累积共鸣；满值后提示「Resonance Full · Sweep! / 共鸣已满 · 挥手超新星」，此时下一次横挥（或 W / 帮助散开）触发超新星 | 共鸣越高，花瓣暖银内光与虹彩膜越明显（`charge` 制服），和声垫与滤波随共鸣抬升；满值给一次提示音；超新星散开幅度 ×1.55、持续约 5.3 秒并慢速回旋重聚，重聚时带自发光脉冲，触发「Supernova! / 超新星！」 | `src/silver.js`（charge）、`src/scatter.js`、`src/metalSound.js`（`setResonance`、`charged`/`supernova`）、`src/couture.js`、`src/help.js` |
| 4. 掌心银丝桥 | 双手（或双指独立触控）在**没有花瓣的空白处**各做一次拇指食指轻捏并向两侧拉开；松开任意一手即收回 | 两手之间拉出一条带垂坠、扭转和波动边缘的液态银带，5 颗银珠沿带滑动；花瓣整体略向银带中点牵引倾斜，松手后银带收窄淡出；起手有轻柔和弦 | `src/ribbon.js`、`src/petals.js`（`lean`）、`src/couture.js`（`ribbonDown/Move/Up`）、`src/bindPull.js`、`src/metalSound.js`（`ribbon`） |

### 交互细节与边界

- 花蕊热点用**静止尖端位置**投影计算（半径 `max(20, min(32, 0.03 × min(视口)))` CSS 像素），避免花蕊被拨开后甩出指尖导致误切回花瓣预选或回弹时重复触发；同一指针停留同一热点不重复发声，离开热点或切换花蕊才再次触发。花蕊仍是花瓣拾取的遮挡体（`surfacePicker` blockers），所以抓花瓣不受影响。
- 银珠只在花闭拢到接近花苞时形成（`collapse = 1 − smooth(0, .38, bloom)`），只有凝出足够后才在张手越过 `bloom≈0.16` 时爆发一次；重置视角不会误爆；旧 `blossom` 的 close/bloom 音与 `scatter` 的正常散开节奏未改。
- 共鸣：拨弦 +0.11、释放拉出超过 140 单位的花瓣 +0.08、闭合/绽放越过阈值各 +0.07、银珠爆发 +0.10、银丝桥形成 +0.08、银丝桥拉开超过 150 单位后松开 +0.12；满值后保留直到超新星消耗或重置；未满且超过 5 秒无互动时按 0.028/秒缓慢回落，银丝桥持续牵拉时不计空闲。满值提示音只响一次。
- 银丝桥优先于花瓣抓取只在「捏在空白处」成立：任一手指捏在花瓣上仍先抓花瓣；超新星/散开进行中、任一手已抓住花瓣时不允许起桥；追踪丢失、鼠标接管、失焦、重置都会松开并淡出。银带在正交相机下按屏幕两端反投影到前景深度（`z=360`），随视口/缩放/旋转实时重投影；投影失败或重合端点已测试不会产生 NaN。
- 鼠标/键盘同样可体验新玩法：鼠标停在花蕊尖端轻扫即可拨弦；F/B 或帮助滑块可看银珠凝聚与爆发；共鸣满后 W 可触发超新星。银丝桥需要两个独立捏合点（双手摄像头或「双指独立拉伸」触屏）。
- 界面：手势帮助中英文补充花蕊拨弦、银丝桥、银珠凝聚/爆发与满共鸣超新星说明；live 轮播加入「Stamen Harp」「Liquid Ribbon」等提示；未新增主界面按钮。

## 验证证据

### 自动测试与构建

- `node --test tests/*.test.js`：**44 项全过**（原 37 项 + 新增 `tests/play.test.js` 7 项），见 [unit-after.txt](unit-after.txt)。新增覆盖：五束花蕊逐次拨弦与离开重置、银珠凝聚/单次爆发/重置不误爆、银丝桥形成/花瓣牵引变形/淡出复位/重合端点无 NaN、共鸣只提示一次/超新星时长与消耗/冷却与未充能退化、`bindPull` 指针/双手捏合路由、新音色函数在开关前后的静默与调用。
- `npm run build` 通过，主包 609.52 kB（gzip 162.81 kB），保留 Vite 500 kB 提示，见 [build.txt](build.txt)。

### 真实 Chrome 合成输入（1440×810，DPR 1，ANGLE Metal Apple M4；`?inspect` 仅开发）

脚本 [method/feature-check.cjs.txt](method/feature-check.cjs.txt)、[method/gesture-evidence.cjs.txt](method/gesture-evidence.cjs.txt)；原始结果 [feature-result.json](feature-result.json)、[gesture-result.json](gesture-result.json)。未调用 `getUserMedia`（计数 0）。

| 项目 | 结果 |
| --- | --- |
| 鼠标移动到花蕊 2 号（右侧接近） | `plucks` 1→停留不重复；提示 `Stamen Harp`；光标光点隐藏；共鸣 0.11 |
| F / B 键 | 闭拳后 `orb=1.00`、`bursts=0`；按 B 后 200 ms 内 `bursts=1`、提示 `Mercury Burst`；打开完成后 `orb<0.01`、`bloom>0.95` |
| 鼠标逐束拨完 5 个热点 | 第 7 次拨弦后 `charge=1`；离开后提示 `Resonance Full · Sweep!`；渐变共鸣发光截图 |
| 满共鸣按 W | `superbusy=true`、`charge=0`、提示 `Supernova!`；累计约 **5.40 s** 后散开结束且所有花瓣位置/四元数精确复位 |
| 双手空白处捏合（合成 21 点经 `controls.frame`→Gestures→bindPull） | 约 1.3 s 时 `ribbonActive=true`、`opacity=1.00`、提示 `Liquid Ribbon`；松开后 0.85 s 内 `ribbonActive=false`、`opacity=0`、共鸣升到 0.20 |
| 合成拳头→张手（经手型识别而非按键） | 握拳 34 帧后 `bloom≈0.001`、`orb≈1.00`；慢张手 34 帧后 `bloom≈0.99`、`bursts=1`、`orb≈0.001`、提示依次经 `Make a Fist` → `Mercury Burst` |
| 合成食指逐一点过 5 个花蕊热点两轮（真实 `input.frame` 路径） | `plucks=10`、`charge=1`，提示均为 `Stamen Harp` |
| 合成开掌横扫（真实 `input.frame` 路径，满共鸣） | 提示 `Supernova!`、`superbusy=true`、`charge=0` |
| 声音开关 | `Sound on` → 拨弦/爆发无报错 → `Sound off`；`warnings/errors` 均空 |

截图（Chrome 实际画面，按 62% JPEG 压缩）：[拨弦](s35-harp.jpg) · [银珠凝聚](s35-orb.jpg) · [银珠爆发瞬间](s35-burst.jpg) · [共鸣满](s35-resonance.jpg) · [超新星散开中](s35-supernova.jpg) · [掌心银丝桥](s35-ribbon.jpg) · [英文帮助](s35-help-en.jpg) · [简中帮助移动尺寸](s35-help-zh.jpg)。

### 性能（Chrome 159 无头，1440×810，DPR 2，画布 2160×1215，`src/dev/meter.js`）

脚本 [method/bench.cjs.txt](method/bench.cjs.txt)，原始 [bench.json](bench.json)。

| 场景（采样时长） | FPS | 帧间隔 P50 / P95 / 最大 (ms) | >33 ms / >50 ms | 长任务 |
| --- | ---: | --- | ---: | ---: |
| 无输入空闲（8 s） | 60.016 | 16.7 / 17.8 / 21.1 | 0 / 0 | 0 |
| 双手银丝桥持续牵拉 + 花瓣倾斜（8 s） | 59.989 | 16.6 / 17.5 / 18.7 | 0 / 0 | 0 |
| 连续拨弦 52 次 + 声波环 + 液滴跳动（8 s） | 60.006 | 16.6 / 17.7 / 18.4 | 0 / 0 | 0 |
| 反复握拳凝珠 / 张手爆发 3 次（8 s） | 60.001 | 16.7 / 17.7 / 18.9 | 0 / 0 | 0 |
| 满共鸣超新星散开 + 慢速重聚（5.4 s） | 60.000 | 16.7 / 17.5 / 18.6 | 0 / 0 | 0 |

以上只代表该机短时采样，未测长时间运行、发热与物理摄像头下的真人手势。

### 回归与真实模型样例

- 既有浏览器回归：`check-boundary.txt`（预选边缘回滞三档缩放）、`check-hands2.txt`（双片独立拉、单失踪、散开复位）、`check-extras.txt`（Shift 拖动旋转、滚轮、键盘、触屏缩放/双指独立拉、声音、滑块、重置）、`check-scenarios.txt`（食指瞄准预选、单片拉伸、缩放后重新获取、开掌不旋转）、`check-production.txt`（正式包无 dev 全局/面板，抓取、花苞、绽放、散开、中文帮助可用）均通过，控制台无错误。
- 真实 MediaPipe 公开双手样例流复跑（`model-sample.txt/json`）：596 帧、双手 596、意图 ZOOM 596、缩放最小 0.6500 / 最大 1.0859、60.004 FPS、P95 17.8 ms、识别 29.784 次/秒、旋转事件 0、控制台错误 0；隐藏后双手仍在，关闭后轨道 ended、视频引用清空。本轮记录到 1 次 `trackingLost`：测试中相邻两次推理结果间隔 168 ms（超过 165 ms 预览过期计时）所致，缩放与之后的检测正常，保留记录。live 提示轮播中出现新增的 `Stamen Harp` 提示属预期。

## 未做 / 待本人验收

- **PENDING**：本人真人摄像头下新玩法的识别准确率与误触（尤其双手在空白处捏合起桥是否顺手、食指经过花蕊热点时的拨弦手感、握拳到张手爆发节奏、满共鸣后横挥触发超新星）；听感（拨弦音高、爆发、超新星和弦与共鸣垫）需本人实际试听，未由本人录制或替代确认。
- 已知限制：花蕊热点按静止位置判定，若先旋转/缩放到较小花瓣再精确对准，热点随投影同步但手臂遮挡或手很小时可能难命中；银丝桥需避开真实花瓣才能起桥；超新星时长为约 5.3 s（比普通散开 3.55 s 长），冷却 6.2 s；满共鸣不因等待自动掉落，重置或触发超新星后清零。第 5 个「双手漩涡」未开发；S4 未进入。
- 未推送、未发布、未新增费用或外部素材；模型样例图片来自此前已使用的公开 MediaPipe 测试图，不写入仓库。
