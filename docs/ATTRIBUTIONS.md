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
