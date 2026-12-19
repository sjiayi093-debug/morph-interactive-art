# S3.6 · 握拳/张手流畅度修复 & 彻底清除持续低频背景音

2026-12-19。本人反馈：「握拳，花朵闭合；张拳，花朵张开。有点儿特别卡顿」以及「取消总有很长的低频音，很绕人心烦」。本段在 S4–S6 完成后的 `7ba1cdc` 基础上修改，不改玩法、视觉造型、手势判定阈值与默认静音/摄像头行为；无新依赖、无插件、无费用。

## 一、握拳/张手卡顿：根因与修复

| 根因 | 修改 |
| --- | --- |
| 相机约 30 Hz 检测，张手过程中只要有一帧没检出单手（运动模糊/手指互遮很常见），旧逻辑会立刻进入 `visible.length===0` 分支：调用 `HandFormControl.reset()` 清掉正在进行的张手控制，并把意图切到 `AIMING`；`couture.setIntent('AIMING')` 会 `freeze()` 把开合目标 `open` 钉在当前 `bloom`。手回来时因已不是握拳无法重新激活控制，花在开到一半时**冻住/抽动**，必须再次握拳才能继续。闭合过程中短暂丢帧也会清除握拳确认计数。 | `Gestures.frame`：单手在 150 ms 宽限内短暂缺失时**保留** `HandFormControl` 状态、当前意图（BLOOM/READY/ROTATING 等）与开合目标，不再立即 `reset()`/切 `AIMING`/冻结；手回来后续接原进度。真正超过宽限（`expire` 移除手）仍安全重置，保留捏合释放与丢失保护。 |
| `handForm` 单帧手指关键点伸展量有噪声，`HandFormControl` 把每帧抖动直接变成新目标；旧阈值 `.024` 仍让目标在相邻帧跳变。 | `HandFormControl` 对原始伸展量加入轻度低通（系数 0.68，约 30 Hz 下时间常数 40–65 ms），两端 0/1 快速吸附；只有变化超过 `.024` 才更新输出，张手过程单调平滑、不发散。 |
| `couture.pose` 中 `bloom` 使用一阶指数 + 硬速度钳制：速度瞬间从 0 跳到 ±1.65/s，到达时瞬间停住，且目标抖动时速度方向可硬翻转。 | 改为速度也平滑的二阶跟随（速度时间常数 `1/22 s`，位置增益 8、速度上限仍 1.65/s、无过冲、精确停在目标并清零速度）；`reset()` 同时清零速度。 |
| 新特效（银珠/火花/银尘/银丝桥/其他世界）的着色器与顶点缓冲在首次出现时才编译/上传，真实 Chrome 首次凝珠或爆发可能卡一帧。 | `main` 启动时对三个世界所有对象（临时显示隐藏对象）做一次预热渲染，预编译全部着色器并上传缓冲；之后恢复正常可见性并渲染当前世界。 |

### 验证（Chrome 合成输入，真实 `controls.frame` 管线，同时开启声音）

脚本 [method/fist-fix-check.cjs.txt](method/fist-fix-check.cjs.txt)，原始 [fist-fix.json](fist-fix.json)：

- 握拳 30 帧（约 1 s）后 `bloom=0.0000`；
- 张手过程每 7 帧人为注入一次「整帧无人」丢手（共 6 次）：前 3 次仍处于开合控制在途，意图保持 `BLOOM`、控制活跃；后 3 次手已完全张开，意图保持 `READY`，**不再切到 `AIMING` 冻结目标**；
- 最终 `bloom=1.0000`、`bursts=1`（只在越过阈值时爆发一次）、`intent=READY`；
- 213 帧内最大帧间隔 **16.8 ms**，>20 ms 0 帧、>33 ms 0 帧；张手阶段最大单步 **0.0277**（≤1.65/60），方向翻转 0 次；
- 第二段试验真实超时（连续 6 帧无人 → 超 150 ms）：`hands=0`、`intent=IDLE`，之后再喂张开手势不会继续驱动花开合（目标停在最后值约 0.483）；
- 控制台 `errors/warnings` 均空。

自动测试新增/调整：
- `tests/flower.test.js` 新增「S3.5 synthetic: brief single-hand dropout during bloom preserves opening control and target」：单帧丢失保持 BLOOM 与 form.active，恢复后继续单调到 1；真实超时后重置。
- 新增长度 160 帧 60 Hz「bloom acceleration eases at 60 Hz and settles exactly」：关闭/打开单调无过冲、逐帧加速度 <0.015、最终精确等于 0/1；在目标 0.45/0.55 交替的噪声下每帧步长仍 ≤1.65·dt，最终正常回到 1。
- 原有花型确认测试改为验证连续多个中间值单调到 1（低通后发射点由 6 个变为 8 个，方向与语义不变）；丢失重置测试改为使用真实的 `expire` 超时路径。
- 全量 **49 项通过**，见 [unit-final2.txt](unit-final2.txt)。

## 二、彻底取消持续低频背景音

本人第二轮后仍能听到的长低频音来自 **S3.1 起常驻的环境垫音本身**：4 个不停的正弦振荡器（约 146.8 Hz、220 Hz、370 Hz、494 Hz）加一层持续风声噪声、经低通送入总线；上一次只移除了「共鸣放大垫音」，没有移除垫音本身。另有一些提示音含 146.8 Hz 低音，爆发音有 250→118 Hz 下滑。

修改（[src/metalSound.js](../../src/metalSound.js)）：

1. **删除全部常驻声音**：不再创建 4 个持续 pad、风声循环和 bed 总线；`init()` 只建立压缩器/主增益/低通/动作总线/混响返回。`space()` 保留为空函数以兼容旧调用，不产生任何声音。开启声音后空闲时输出为**绝对静音**。
2. **所有提示音移出低频**：`close`、`bloom`、`gather` 等乐句的最低音从 146.8 Hz 提高到 369.99 Hz（F#4）以上；`scatter`、`ribbon`、`charged`、`supernova`、tier、pluck、strike 原本就 ≥293 Hz；`burst()` 的短促破裂音由 250→118 Hz 改为三角波 540→300 Hz、~0.3 s 内停止；拉花释放的尾音时间常数与停止时间从 0.31 s / 1.95 s 缩短到 0.24 s / 1.5 s；混响脉冲从 1.85 s 降到 1.25 s、湿声 0.24→0.16。所有动作声都在有限时间内停止。
3. 默认静音、用户主动开关、关闭立即 `quiet()` 等原有行为不变；不加新音频、不调用外部服务。

### 验证

- 自动测试（[unit-final2.txt](unit-final2.txt)）：开启声音后不创建任何振荡器（空闲完全静音）；`space()` 不创建声音；`close/bloom/scatter/gather/ribbon/charged/supernova` 每个乐句创建的全部振荡器频率最小值 ≥290 Hz；`pluck/burst/tier/strike` 全部 ≥290 Hz；爆发/档位/短句停止时间上限断言保持通过。
- 离线音频渲染（Chrome OfflineAudioContext，48 kHz 立体声 5 s；[method/audio-tail.cjs.txt](method/audio-tail.cjs.txt)、[audio-tail.json](audio-tail.json)）：
  - 开启声音但无操作：峰值 **0**，所有时间窗 RMS **0**（完全静音）；
  - 拨弦：峰值 0.0441，1–1.5 s RMS 0.00030，2 s 后为 0；
  - 银丝桥/满共鸣和弦：1–1.5 s RMS 约 0.00024/0.00021，1.5–2 s ≤0.000005，2 s 后 0；
  - 爆发：0–0.5 s RMS 0.00316，0.5–1 s 0.00008，1–1.5 s 0.000005，之后 0。
  - 主观听感仍需本人实际试听后确认。
- 浏览器复跑：`feature-result.json`、`gesture-result.json`、`worlds-result.json` 全部断言通过，`errors/warnings` 均空；`check-boundary/hands2/extras/scenarios/production` 均通过。
- 构建：主包 640.34 kB（gzip 173.11 kB），保留 Vite 500 kB 提示，见 [build-final2.txt](build-final2.txt)。
- 真实模型样例说明：最后一次复跑时宿主机 load average 约 37（用户 Chrome 等其他进程占用，非本项目遗留进程），该次仅 58.39 FPS、11.89 次/秒并出现 12 次 `trackingLost`，与本次修改前同入口的干净运行（600 帧、60.005 FPS、29.948 次/秒、0 trackingLost，`s4-s6/model-camera.txt`）差异明显，归因为宿主机负载干扰，保留异常观察，待空闲时复测；本次未改推理、相机管线。

## 未做 / 待本人验收

- **PENDING**：本人真人摄像头下握拳→张手是否仍有任何卡顿感；开启声音后低频是否彻底消失、听感是否满意；其余三世界既有 PENDING 项（视觉审美、新世界真人手势、外部体验者测试、长时间运行与实体触屏）。
- 已知边界：单手丢手 150 ms 内保持当前意图与开合目标，超过则安全重置；手型低通增加约 1 帧延迟；动作音全部为中高频短音，关闭声音立即静音；未新增插件/依赖/费用，未发布或推送。
