# 工具、依赖、网站与讨论记录清单

2026-12-19。回答「做整个项目用到的插件工具等网站都有记录吗？以前讨论的 GPT 讨论的」。本文件汇总项目实际使用的软件、依赖、访问过的网站、插件/Skill 使用情况，以及历史讨论记录所在位置。许可与素材来源详见 [ATTRIBUTIONS.md](ATTRIBUTIONS.md)。

## 1. 运行项目实际使用的库（package.json / package-lock.json）

| 名称 | 版本 | 用途 | 许可/来源 |
| --- | --- | --- | --- |
| `three` | 0.187.0 | WebGL 2 三维渲染、几何与自定义着色器（三世界程序化画面） | MIT · https://github.com/mrdoob/three.js |
| `vite` | 8.4.4（devDependency） | 本地开发服务器与生产构建 | MIT · https://github.com/vitejs/vite |
| `@mediapipe/tasks-vision` | 1.5.0 | 浏览器端 Hand Landmarker 真实手部识别（独立 Worker） | Apache-2.0 · npm 包与官方文档；LICENSE/NOTICE 在 `public/hand/` |

- 传递依赖全部在现有 `package-lock.json` 中锁定（S1 用 `npm ci` 安装 17 个包）；之后各阶段**没有新增任何依赖、插件、全局安装或 npm 包**。
- 本地模型文件：`public/hand/hand_landmarker.task`（Full FP16，7,819,105 字节，SHA-256 `fbc2a300…607cde1`）与随包 WASM/加载器，来源与校验见 `ATTRIBUTIONS.md`。
- 没有使用任何外部字体文件、图片、音乐、HDRI、第三方粒子库、UI 框架或付费 API。

## 2. 开发、测试与记录工具（本机）

| 工具 | 版本/位置 | 用途 |
| --- | --- | --- |
| macOS / MacBook Air M4 16 GB | macOS 15.3 | 开发与实测环境 |
| Google Chrome | 159.0.8154.108（独立无头窗口与本人 Chrome 预览） | 页面实测、截图、性能与音频验证 |
| Node.js / npm | 最近会话 Shell 为 Node v24.22.3 / npm 11.19.1；S1/S2 文档当时记录为 Node 26.13.0 / npm 11.20.0（未重装全局 Node，版本差异来自不同 Shell/PATH） | 运行测试、构建、Vite |
| Git | 2.56.0 | 仅本地提交；无远程地址，未推送 |
| Playwright | 复用 Codex 本机运行库 `~/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright` | 自动化 Chrome 测试、截图、合成关键点输入；不是项目依赖，未安装进项目 |
| OfflineAudioContext / Web Audio API | Chrome 内置 | 合成全部声音并离线渲染尾音数值验证 |
| `/usr/bin/sips` | macOS 自带 | 将实机 PNG 截图压缩成 JPEG 存入 `docs/` |
| `curl` | macOS 自带 | 测试进程在内存中读取公开 MediaPipe 样例图片；未写入产品 |
| zsh / Python 3 | 系统自带 | 本地脚本与文档整理 |

没有调用任何 Claude Code Skill/插件或 Codex 插件来修改代码；没有安装浏览器扩展、IDE 插件或全局 CLI。未使用 OpenAI/Anthropic/其他收费 API。

## 3. 访问过的网站与网络行为

项目自身运行：
- Vite 开发服务器只监听 `http://127.0.0.1:5173`（临时测试端口 5174 / 预览 4199 仅本机）；生产构建读取本机资源。
- MediaPipe SDK 曾尝试访问 `https://odml.pa.googleapis.com/v1/log` 发送使用指标，已被本地 CSP 与 Worker 内 fetch 限制拦截；详细观察见 `docs/s2-mac`、`docs/s3/README.md`。没有观察到原始画面或音频上传。

开发/测试阶段查阅或使用的公开地址（均记录在 `ATTRIBUTIONS.md` / 测试记录中）：
- https://github.com/mrdoob/three.js 、https://github.com/vitejs/vite
- https://www.npmjs.com/package/@mediapipe/tasks-vision/v/1.5.0
- https://developers.google.com/edge/mediapipe/solutions/vision/hand_landmarker?tab=Web 、https://developers.google.com/edge/mediapipe/solutions/setup_web
- https://huggingface.co/litert-community/MediaPipe-HandLandmarker-Full（模型卡与固定 commit 的模型下载地址）
- https://www.naturalearthdata.com/ 、https://www.naturalearthdata.com/about/terms-of-use/ 、https://github.com/nvkelso/natural-earth-vector （S4 Gaia 大陆轮廓/浮雕数值数据，公有领域；离线生成 `public/gaia-relief.png`，原始 GeoJSON 不入库）
- https://github.com/google-ai-edge/mediapipe#privacy-notice 、https://github.com/google-ai-edge/mediapipe/blob/master/mediapipe/tasks/python/test/vision/hand_landmarker_test.py
- https://storage.googleapis.com/mediapipe-assets/thumb_up.jpg 、https://storage.googleapis.com/mediapipe-assets/right_hands.jpg （只在测试进程中用 `curl` 读入内存，验证真实模型；不存入仓库或产品）
- 用户提供的视觉参考图：`~/Downloads/MORPH-S3-Liquid-Couture.png`（Brief 第 2 页，S3 使用，未复制进仓库；Gaia/Lumina 没有收到参考图，按 PROJECT_PLAN 文字与 Brief 中预留的冰蓝/淡紫强调色程序化原创实现）。除此之外未找到其他 Brief 页面或参考图。

没有向任何网站上传项目文件、截图、真人影像或个人信息；没有发布、部署或远程推送。

## 4. 历史讨论（含此前 GPT / Codex）在哪里

- **Codex（GPT）历史会话原始日志**：保存在本机 `~/.codex/sessions/2026/12/19/`（当日共 6 个 `rollout-*.jsonl`，其中主会话 `rollout-2026-12-19T06-42-08-...jsonl` 包含 S1–S3.5 第一轮的完整对话、命令与测试输出）。这些是仓库外的本机日志，包含用户输入与私人上下文，**未复制进项目仓库**，也未上传。
- **Claude Code 会话原始日志**：本机 `~/.claude/projects/-Users-<用户名>-Documents-AI-PM-Projects-morph-interactive-art/*.jsonl`，记录本轮继续 S3.4、S3.5 玩法与打磨、S4–S6 三世界及 S3.6 修复的完整对话/工具记录；同样只在本地，未入仓库。
- **仓库内的文字记录**（可直接在项目查看）：
  - 需求/反馈与决策：`docs/DECISION_LOG.md`（含各阶段用户反馈原文要点、取舍与失败）
  - 进度与工时：`docs/PROGRESS.md`
  - 验收步骤与状态：`docs/HANDOVER.md`
  - 测试报告与复测/失败：`docs/TEST_REPORT.md`
  - 分阶段原始证据：`docs/s1-mac`、`docs/s2-mac`、`docs/s2.1`、`docs/s3`、`docs/s3-upgrade`、`docs/s3.4`、`docs/s3.5`、`docs/s4-s6`、`docs/s3.6`
  - 素材与许可：`docs/ATTRIBUTIONS.md`
- 说明：仓库记录的是每轮讨论的结论、方案、改动和证据，不是逐句聊天记录；逐字原文只在上面的本机 Codex/Claude 会话日志中。如需把以前 GPT 讨论整理成一份可读的时间线摘录放入仓库，可另行执行（不会自动复制可能含隐私的完整原始日志）。

## 5. 版本与费用

- 本地 Git 提交（仅 main、无远程）：S1 基线与各阶段提交见 `git log`；最近为 `7ba1cdc`（S4–S6）及本次 S3.6 提交。
- 新增现金费用 0 元；无付费模型、付费 API、付费素材、域名或托管。
