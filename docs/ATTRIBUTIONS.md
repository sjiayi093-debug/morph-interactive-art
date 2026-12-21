# S7.2 · 可选 GA4 统计 · 2026-12-21

可选接入 Google Analytics 4 标准版及 Google tag。仅同意后从 Google 异步加载，不打包分发第三方标签，不新增依赖。第三方服务遵循 [Google Analytics 服务条款](https://marketingplatform.google.com/about/analytics/terms/us/) 与 [Google 隐私政策](https://policies.google.com/privacy)。实际站点适用条款、披露及留存设置待所有者确认。[指标口径、配置与隐私边界](S7.2-GA4.md)。仅记录，未测试、未部署、未推送。

---

# S1
- https://github.com/mrdoob/three.js · three 0.187.0 · MIT · 渲染与 ParametricGeometry，未改库源码。
- https://github.com/vitejs/vite · vite 8.4.4 · MIT · 仅开发构建。
- 其余依赖见 package-lock.json。未使用外部图像、模型、音频。发布前复核分发许可并随分发保留适用声明。

# S2 · 2026-12-19

- Google MediaPipe Tasks Vision [npm 1.5.0](https://www.npmjs.com/package/@mediapipe/tasks-vision/v/1.5.0)。当日 npm 官方 latest 为 1.5.0，未用 nightly。软件包标注 Apache-2.0，原版 [LICENSE](../public/hand/LICENSE.txt) 和 [NOTICE](../public/hand/NOTICE.txt) 随项目保留，后者包括隐私和第三方声明。未修改依赖源码。
- [官方 Web 指南](https://developers.google.com/edge/mediapipe/solutions/vision/hand_landmarker?tab=Web) 与 [Web 环境要求](https://developers.google.com/edge/mediapipe/solutions/setup_web)。本项目依赖支持 WebGL 2、WASM、模块 Worker、OffscreenCanvas、createImageBitmap、视频权限的安全上下文或 localhost。当前只实测 Mac Chrome，其他浏览器兼容性待验。
- [官方指南指向的模型卡](https://huggingface.co/litert-community/MediaPipe-HandLandmarker-Full/blob/74806d5014cdd5bd6ce94a80a0e4e93ae4cf2f9b/README.md) 标注 Apache-2.0。[固定版本的 Full FP16 模型](https://huggingface.co/litert-community/MediaPipe-HandLandmarker-Full/resolve/74806d5014cdd5bd6ce94a80a0e4e93ae4cf2f9b/hand_landmarker.task) 包含手掌检测与 21 点模型。7,819,105 字节。SHA-256 为 `fbc2a30080c3c557093b5ddfc334698132eb341044ccee322ccf8bcf3607cde1`，与固定版本仓库 LFS 数据相符。
- JS 加载器 vision_wasm_module_internal.js 及 vision_wasm_module_internal.wasm 均来自同一 npm 包。WASM 为 13,793,942 字节，SHA-256 为 `9551169cf8ba633aef26ce709ec4fc9084540b119706440f66ce8f967418cf1a`，与加载器提供的哈希一致。构建后模型和 WASM 已逐字节比对。站点运行时从本机读取。
- [MediaPipe 隐私说明](https://github.com/google-ai-edge/mediapipe#privacy-notice) 涉及使用及性能指标。本轮观察到 SDK 向 odml.pa.googleapis.com/v1/log 发起日志请求的尝试，已在本地拦截。无原始影像上传证据，不承诺所有程序完全无通信。
- [MediaPipe 官方测试用例](https://github.com/google-ai-edge/mediapipe/blob/master/mediapipe/tasks/python/test/vision/hand_landmarker_test.py) 所用 [thumb_up](https://storage.googleapis.com/mediapipe-assets/thumb_up.jpg) 和 [right_hands](https://storage.googleapis.com/mediapipe-assets/right_hands.jpg) 仅由测试进程在内存中用于真实模型验证，未存入项目或产品。未将模型许可套用于测试照片。测试截图只含默认页面或 Chrome 虚拟图形。没有新增外部艺术素材、字体或音频。

## S3 准备阶段 · 2026-12-19

交互金属音用浏览器 Web Audio API 本地合成，无外部采样、音频或新增依赖。离线音频验证只保存数值。命中测试使用 Three.js 自建平面。尚未获取 Brief 第 2 页，未引入外部美术资产。

## S3 液态银花 · 2026-12-19

- 本人提供的 MORPH-S3-Liquid-Couture.png 是 Brief 第 2 页视觉方向参考，原始尺寸 1672 × 941。只用于查看构图和实机对照，未把原图复制入产品或仓库。未主张原图所有权、作者身份或再分发授权。
- 花瓣、花蕊、液滴、银丝、法线与反射着色器、本地合成动作音、操作图标在本项目中程序化实现。沿用锁文件中的 Three.js、Vite、MediaPipe 与既有模型，许可说明见上文。无新增模型、字体文件、音乐、HDRI 或第三方美术素材。
- Chrome 独立测试沿用上述 MediaPipe 公开 thumb_up 样例在内存中生成测试流，未把该图用作艺术作品或截图。截图均为实际浏览器渲染、相机关闭状态。自动化使用已有的本机测试运行库，未向网站增加运行时依赖。

## S3.1–S3.3 · 2026-12-19

银花曲面变形、花苞、花托、运动轨迹和反射均在本地程序中生成。新声音通过 Web Audio 振荡器、包络、滤波、压缩及程序生成的混响响应合成，没有引入采样、歌曲或其他媒体许可。既有 Three.js、Vite、MediaPipe 和模型文件与许可记录不变。公开 thumb_up 样例仅在测试进程内存中使用。留存的 WebM 只记录无相机的艺术画布。未录制或提交真人摄像头画面。

## S3.5 打磨与 S4–S6 · 2026-12-19

- 花蕊拨弦、银珠/单程液滴/银尘、共鸣、银丝桥、Gaia 冰晶星球（二十面体壳/棱线/内层着色器/环/星尘）与 Lumina 水母（车削伞盖着色器/触手/五弦/光点）均为本项目程序化实现，无外部贴图、模型、音频采样或新增依赖。
- 去彩虹仅修改本地 `silver` 着色器色彩项；未引入任何第三方库或插件；公开 MediaPipe 测试图仍只在测试进程内存中用于验证，不写入产品或仓库。既有 Three.js 0.187.0、Vite 8.4.4、@mediapipe/tasks-vision 1.5.0 许可不变。

## S3.6 修复 · 2026-12-19

- 握拳/张手流畅度修复与彻底移除持续低频环境音均为本项目代码与原生 Web Audio 修改，未新增依赖、插件、采样或素材。工具、依赖、访问网站及历史 GPT/Codex 讨论记录索引统一见 [TOOLS.md](TOOLS.md)。

## S4 Gaia 完整升级 · 2026-12-19

- 本人提供的 `MORPH-S4-Gaia.png`（`~/Downloads/MORPH-S4-Gaia.png`）为视觉方向参考，只用于查看造型、材质、光影与构图并做实机对照；未复制进产品或仓库，未主张再分发授权。
- 大陆轮廓与浮雕使用 **Natural Earth** 1:50m land 公有领域数据（[Natural Earth](https://www.naturalearthdata.com/)；数据仓库 `https://github.com/nvkelso/natural-earth-vector` 的 `geojson/ne_50m_land.geojson`；[Terms of Use](https://www.naturalearthdata.com/about/terms-of-use/)：public domain，无需署名，本处仍记录来源）。由本地脚本 `tools/gaia-land.mjs` 仅离线读取 GeoJSON 数值坐标，生成 `public/gaia-relief.png`（3072×1536，仅含高度/坡度/轮廓的数值位移通道 R/G/B，不是卫星图、不存 albedo/颜色）；原始 GeoJSON 不随项目分发。运行时只加载该自生成数值贴图。
- 水晶球体、三角碎片解构着色器、内部云纹/光丝、内核晶体（`gaiaCrystal.js`）、星环/节点/引力晶体、极光丝带/能量脉冲/星际连线（`gaiaPaths.js`）、昼夜着色器（`gaiaOcean.js`/`gaiaSky.js`）、握拳/双手握拳判定（`gaiaHolds.js`）及 Gaia 水晶和声均在本项目内程序化实现；无新增 npm 依赖、图像素材、模型、音频采样或付费服务。截图 `docs/s4/*` 均为本项目 Chrome 实际渲染画面，未使用参考图冒充。

## S4 Gaia 极光音效 · 2026-12-20

- `public/audio/gaia/aurora_bells.m4a`：截取自 Freesound 声音 #855554「Aurora – Generative Bell Soundscape by Campana」，上传者 bassimat，许可 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)（页面 https://freesound.org/s/855554/ ，2026-12-20 核对）。所用为站点公开 hq 预览 MP3，经本地截取 5–45 秒、交叉淡化成循环、归一化并编码为 AAC。哈希见 `docs/s4/aurora-sound/bells-v2/sha256.txt`。CC0 无需署名，此处仍记录来源。
- 已弃用的 VCSL（Versilian Community Sample Library，CC0）竖琴与钟琴采样仅留档于 `docs/s4/aurora-sound/harp-v1-retired/`，不再随产品分发。
- 其余 8 段试听候选（Freesound #460416、854861、697041、342599、636873、242773、867567、256251，均核对为 CC0）只下载到会话临时目录试听，未进入仓库。
