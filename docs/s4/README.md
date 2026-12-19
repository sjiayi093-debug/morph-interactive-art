# S4 · Gaia｜水晶地球 完整升级（S4.1–S4.5）

2026-12-19。按本人 S4 完整升级需求（视觉艺术方向 + 基础交互 + 八项新增玩法 + 统一手势管理 + 声音 + UI 引导 + 自动评审与交付）实施。S4.1–S4.4 由 Codex 执行并提交检查点；S4.4 尾部（使用额度中断）与 S4.5 由 Claude 继续完成并验证。未进入 S5 新开发、未发布/推送/上传、新增现金 0 元、无新增依赖/插件。第一世界 Liquid Couture（`2a2e37c`）完整保留。

## 一、完成情况

### S4.1 基础水晶地球、材质、旋转与缩放（`b8fe3c3`）
- 视觉：以本人参考图 `~/Downloads/MORPH-S4-Gaia.png` 为方向（仅查看、未入库）程序化重建：Natural Earth 1:50m 位移贴图驱动的银色浮雕大陆（R 轮廓、G/B 双尺度浮雕）、深蓝透明海洋与内部流速/云纹光丝、冰蓝玻璃层与菲涅尔/焦散/高光、边缘虹彩折射、星环与沿轨道光点、少量漂浮水晶与克制星尘；默认构图展示亚洲及太平洋。详见 `gaia-v1.png`、`gaia-v2.png`、`gaia-v2-later.png`、`gaia-old.png`（升级前对照）。
- 交互：单手张开转腕旋转（复用 S2 WristGate）、双掌缩放、鼠标拖动（含上下倾斜）、滚轮、触屏/键盘、重置；旋转 ±4π 限幅、倾斜 ±0.62、缩放 0.65–2.8。
- 代码：`src/gaia.js`、`src/gaiaOcean.js`、`src/gaiaSky.js`、`public/gaia-relief.png`、`tools/gaia-land.mjs`。

### S4.2 指尖极光、能量脉冲、星际连线（`bc9d803`）
- **Aurora Touch 指尖极光**：食指或鼠标划过球面 → 在球体局部坐标生成冰蓝/淡紫极光丝带（非屏幕平面拖尾），随地球旋转与背面遮挡，自然流动渐隐；`paths.trail`。
- **Energy Pulse 能量脉冲**：短捏/点击球面 → 命中点沿球面扩散能量波，增强经过区域反射与内部光丝，配通透水晶共鸣；`paths.tap`。
- **Celestial Link 星际连线**：第一次短捏记录球面起点并脉冲，约 8 秒内第二次短捏生成三维银蓝弧线；光点沿线流动，端点固定在球体局部坐标、随球旋转并在背面受球体遮挡；最多 5 条，支持面板 `Clear links`/`清除连线` 与自然消散；`src/gaiaPaths.js`。截图 `paths.png`、`behind.png`。

### S4.3 昼夜切换、引力场、星环控制（`6c96f43`）
- **Day & Night 昼夜**：单手明确握拳保持约 0.8 秒平滑切换白昼/深蓝星夜；持续握拳只触发一次，松开后重新武装；夜态为深银大陆、蓝紫海洋、发光大陆轮廓与星点脉络。`toggleNight` 同面板按钮 `Day / Night` 等效。截图 `night.png`。
- **Gravity Field 引力场**：食指或鼠标靠近外围漂浮晶体（11 枚中的轨道晶体）→ 弹簧物理吸引、跟随、环绕指尖；离开后平滑回原轨迹；不抢占球面极光/星环节点优先级。
- **Orbit Control 星环控制**：星环上的发光节点可抓取（靠近放大高亮）；捏住/拖动改变星环倾角；抓取期间锁定地球旋转与缩放；松手保持轨道状态；鼠标/触屏可等效拖动。
- **握拳状态机**：`src/gaiaHolds.js` 单拳 0.8 s、双拳 1.2 s + 同时张开；双拳候选优先于单拳昼夜，两者互不串触。

### S4.4 水晶解构重组、星球内核（`cc55f53`）
- **Crystal Rebirth 水晶解构重组**：双手明确握拳保持约 1.2 秒后同时张开（或面板 `Crystal Rebirth`/`解构重组` 按钮）→ 能量向内汇聚 → 球体/银色大陆沿曲面三角碎片解构（`cutGlobe` 16×8 曲面三角网格 + 顶点着色器旋转/外移，同顶点驱动大陆与海洋）→ 中央发光水晶内核显现、碎片绕内核旋转 → 约 2.6–4.6 s 沿三维轨迹重新聚合；全程约 **4.65 秒**，冷却 7 秒；期间锁定旋转/缩放/脉冲/连线并忽略新握拳；重组后精确恢复球体、星环朝向、连线局部端点、视角与倍率。
- **Crystal Core 星球内核**：随倍率连续显现，不切模型、不穿透：初始/0.65–1.2× 完整星球、1.2–1.8× 大陆海洋细节、1.8–2.39× 表层透明度渐增（globe 与玻璃层同步）、2.3–2.8× 内核与内部晶体结构（`gaiaCrystal.js`：发光内核、62 枚八面体晶簇 + 3 道轨道光环）；缩小连续平滑恢复。面板 `Core / Surface`/`内核 / 表层` 按钮在 1× 与 2.45× 间切换。
- 验证：`unit4.txt` 57 项测试全过；`s44-result.json`、`s44-explode.jpg`、`s44-core.jpg`、`s44-reformed.jpg`、`s44.txt`（Chrome：解构 phase 2.27 fracture 1.0；重组后 links=1、pose/ring 完全一致；Core zoom 2.45 inside 1.0；Surface zoom 1 inside 0；errors/warnings 空）。

### S4.5 手势冲突整改、性能及回归测试
- **统一状态机与冲突处理**（`gaia.js`/`gaiaHolds.js`/`gaiaPaths.js`/`main.js`，均已在代码中生效）：
  - 单手张开主动转腕 = 旋转；单独伸食指（pointing）锁定/冻结地球旋转与惯性，进入精准交互（极光/引力场）。
  - 双掌张开 = 缩放，进入 ZOOM 后禁止单手旋转、极光、脉冲与误抓；恢复单手时 `freeze()` 重新建立基准，无跳变。
  - 双拳候选（1.2 s）优先于单拳；进入解构准备/重组后双手张开只触发解构，**不触发缩放**；重组期间状态锁拒绝旋转/缩放/连线/再次解构；冷却 7 s。
  - 星环节点优先于球面命中（`nearNode`）；抓取锁定直到释放，期间旋转/缩放被禁；不产生误连线。
  - 短捏球面区分脉冲与 8 s 连线起点；拖动超过阈值不误触点击/脉冲；中断/丢手/重置安全取消 pending。
  - 握拳/松开有单次触发与重新武装；追踪丢失/失焦/切换世界重置输入与状态。
- **Chrome 合成冲突实测**（`method/s45-qa.cjs.txt`、`s45-result.json`，1440×810）：
  - 星环拖动 Δring 明显倾斜、zoom/angle 锁定且未新增连线；球面连线随地球旋转端点局部坐标不变；面板清除连线后 count=0。
  - 单手掌转腕 angle 0→0.43；食指指向移动期间 angle 保持 0.43（冻结），同时生成 14 段极光轨迹；追踪丢失后靠近漂浮晶体 `space.attracted=true`、提示 gravity。
  - 双掌拉开 zoom 1→1.255、`intent=ZOOM`、angle 保持 0.43（旋转锁定）；恢复单掌后基准无跳变（0.431→0.431），随后转腕 0.431→0.753。
  - 双拳 36 帧（约 1.3 s）`gate.armed=true`、提示 `Open both hands`；同时张开 → `busy=true`、phase 0.3、**zoom 保持 1（未触发缩放）**、提示 `Crystal Rebirth`；重组期间 `magnify`/`rotate` 返回 false，zoom/angle/links 不变；约 4.9 s 后 `busy=false`、phase 0、fracture 0、zoom 1、冷却阻止立即二次触发；`cooldownSecondTry=false`。
  - 单拳持续约 0.9 s 开始切夜，继续握拳只切一次并稳定到 night 0.939；张开重新武装后再次握拳切回（0.811 下降中），提示 `Crystal Night`。
  - 重组中切换到 Lumina 再返回 Gaia：`busy=false`、phase 0、fracture 0、zoom 1；console errors/warnings 均为空。
- **性能实测**（`method/bench-gaia-s45.cjs.txt`、`bench-s45.json`，1440×810 DPR2 独立无头 Chrome；宿主机 load≈6.7，非空闲基准；测量窗口 8 s，重组模式 4.5 s）：
  - Gaia 空闲：**60.005 FPS**，P50 16.7 ms、P95 17.5 ms、最大 21.0 ms，>33 ms 0 帧、>50 ms 0 帧；
  - Gaia 持续拖动+缩放：**60.003 FPS**，P95 17.5 ms、最大 18.3 ms；
  - Gaia 解构重组进行中：**60.007 FPS**，P95 17.6 ms、最大 18.8 ms；
  - Gaia 内核放大（2.45×）+ 拖动：**60.002 FPS**，P95 17.6 ms、最大 21.8 ms；
  - 三世界连续切换（`bench-worlds`）：**60.001 FPS**，P95 18.2 ms、最大 23.6 ms（本次升级后无首次进入 35 ms 长帧复现；此前记录保留在 `docs/s4-s6`）。
- **资源/连续切换**（`method/s45-cycles.cjs.txt`、`s45-cycles.json`）：24 轮三世界往返共 72 次切换（含 4 次在 Gaia 重组中途切换）：`renderer.info.memory` geometries 72→72、textures 0→1、programs 15→15；回到 Gaia 后 busy=false、phase 0、zoom 1、inside 0；console errors/warnings 空；无累积几何/纹理增长。
- **回归**：全量 **57 项 Node 测试通过**（`unit4.txt`）；构建 **664.33 kB / gzip 182.56 kB**（`build4.txt`，保留 Vite 500 kB 提示）；Couture feature/gesture/circle/anywhere、边界/双拉/散开/场景、三世界 worlds-check、正式包 production 检查全部通过（本轮复跑；旧脚本位于 `/tmp/morph-s35`、`/tmp/morph-s34-work/checks` 与 docs 对应 method 记录）。

## 二、视觉与参考图对照（如实）

- 已实际查看参考图 `MORPH-S4-Gaia.png` 并以其为方向：悬浮球形构图、亚洲—太平洋朝向、银色液态浮雕大陆、深蓝琉璃海洋、冰蓝边缘与虹彩、内部流动光丝、细星环与发光节点、少量悬浮晶体与克制星空均已实现（见 `gaia-v2.png`、`s44-core.jpg` 与参考图）。
- 差异：参考图为高写实 CG 渲染；本实现为 Three.js 程序化着色器近似，大陆更偏银白缎面金属、海洋更偏深蓝流体，折射/焦散为近似，非逐像素复刻。未使用参考图或任何卫星图冒充 3D 画面；所有截图均为本机 Chrome 实机渲染。

## 三、声音与 UI

- 声音：沿用默认静音/用户主动开关与 S3.6 无低频底噪规则；`metalSound.crystal()` 新增 Gaia 五声音阶水晶和声（pulse/link/night/day/gatherCore/resolve/ring/gravity），限幅总复音 ≤18、短尾音；旋转/缩放沿用既有动作音。空闲时无持续振荡器（S3.6 断言保持）。
- UI：左下 `02 / 03` 与 Gaia / 水晶地球、淡紫冰蓝强调色（`#a6e6ff`）；底部动态提示（Turn Your Wrist / Spread to Zoom / Drag to Rotate / Aurora Touch / Energy Pulse / Celestial Link / Crystal Night / Gravity Field / Drag the orbit / Hold both fists / Open both hands / Crystal Rebirth / Crystal Core 等中英双语）；帮助面板按世界显示 Gaia 全部玩法与按钮（`Crystal Rebirth`、`Core / Surface`、`Day / Night`、`Clear links`、`↶ ↷`、`− +`、滑块/开合）。世界切换释放旧输入、重置目标、保持声音与摄像头偏好（由 `main.js` 统一管理）。

## 四、文件与证据索引

- 代码：`src/gaia.js`、`src/gaiaOcean.js`、`src/gaiaSky.js`、`src/gaiaPaths.js`（S4.2）、`src/gaiaHolds.js`（S4.3）、`src/gaiaCrystal.js`（S4.4）、`src/help.js`、`src/main.js`、`src/metalSound.js`、`index.html`、`src/styles.css`、`public/gaia-relief.png`、`tools/gaia-land.mjs`；测试 `tests/gaia.test.js`、`tests/worlds.test.js`。
- 证据文件：`unit1.txt`/`unit2.txt`/`unit3.txt`/`unit4.txt`、`build1.txt`–`build4.txt`、`gaia-v1.png`/`gaia-v2.png`/`gaia-v2-later.png`/`gaia-old.png`、`night.png`、`paths.png`、`behind.png`、`s43.txt`、`s44.txt`、`s44-result.json`、`s44-explode.jpg`、`s44-core.jpg`、`s44-reformed.jpg`、`s45-result.json`、`s45-cycles.json`、`bench-s45.json`、`s45.txt`、`method/*.txt`。
- 许可与来源：`docs/ATTRIBUTIONS.md` S4 节（Natural Earth 公有领域数据、参考图仅查看未入库、其余程序化）。

## 五、已知限制与 PENDING（未以自检代替真人体验）

- **PENDING**：本人真人摄像头下 Gaia 全部手势（转腕、双掌缩放、食指极光/引力、短捏脉冲/连线、握拳昼夜、双拳重组、星环抓取）的识别率、误触、手感与视觉审美确认；长时间运行/发热、实体触屏、不同光照与手型。
- 视觉为程序化近似，较参考图写实度有差距（见上）；默认构图与缩放区间按当前 1440×810 及其他比例自适应，极端窄屏/超宽屏未逐一实测。
- Gaia 连线弧线为球面外三维弧，背面遮挡基于球体深度；最多 5 条；8 秒起点窗口；重组冷却 7 秒；核显现从 1.8× 开始、2.39× 完全显现。
- 真实模型推理未改、未重跑；S4 性能为无头 Chrome 合成/手动输入测量，宿主机负载 6–10 下取得，非空闲机器基准。
- 未进入 S5；S3/S3.7 已验收成果保持不变。

## 六、本人验收步骤（建议）

1. 打开 `http://127.0.0.1:5173/`，右上角菜单切「简体中文」（可选），点 `→` 进入 02 Gaia。
2. 鼠标：拖动旋转/倾斜、滚轮缩放、`0` 重置；单击球面两点在 8 秒内连成弧线；面板依次点 `切换昼夜`、`解构重组`、`内核 / 表层`、`清除连线`，观察动画、提示与遮挡。
3. 开摄像头（Enable Camera）：单掌转腕旋转；双掌拉开缩放（旋转应锁住）；单指划球面极光、靠近外围晶体引力；短捏球面脉冲/再捏连线；握拳约 0.8 秒昼夜（持续握拳只切一次）；双拳约 1.2 秒后同时张开触发重组（张开时不应同时缩放，约 4–5 秒完成、期间拖动/滚轮/捏合不应改变视角或连线）；放大超过约 2.3 倍看内核，缩小平滑恢复；抓星环节点拖动调倾角（期间不应旋转/缩放/连线）。
4. 切换 `→` 到 Lumina 再 `←` 回 Gaia，确认 Gaia 回到初始构图、无残留锁定；控制台无错误。
5. 请只反馈文字现象（哪个手势、什么表现），无需照片/录像。
