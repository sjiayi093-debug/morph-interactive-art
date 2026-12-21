# S7.1 问题记录 · 2026-12-21

状态约定：FIXED = 已改代码，运行验证 PENDING（按规则子步骤不测试）；DECIDE = 涉及体验或环境取舍，等本人决策；CHECKED = 审查未见问题。

## 已修复（FIXED）

| # | 问题 | 改动 |
|---|---|---|
| 1 | Safari/Firefox 无 `AudioParam.cancelAndHoldAtTime`，声音开关、静音、拨弦、极光等会抛 TypeError，Safari 可能无声 | `src/metalSound.js` 新增 `hold()`，有原生就用原生，没有则固定当前值，7 处调用已替换。声音参数与曲目未改 |
| 2 | Safari 切后台后 AudioContext 常被挂起，回前台不恢复 | `resume()` 在已开声音且状态非 running 时补一次 `ctx.resume()` |
| 3 | 模型和浮雕贴图路径写死 `/`，部署到子路径（如 GitHub Pages 的 /仓库名/）会 404 | `vite.config.js` 增加 `MORPH_BASE` 环境变量（默认 `/`，行为不变）；`gaiaOcean.js`、`camera.js`、`hand.worker.js` 改用 `BASE_URL`，模型地址由主线程传给 Worker |
| 4 | Safari 需要 `-webkit-` 前缀：`user-select`、`backdrop-filter`（菜单、箭头按钮毛玻璃）；缺 `100vh` 回退 | `src/styles.css` 补前缀与回退，视觉不变 |
| 5 | 全屏失败提示一直留在屏幕中央 | `main.js` 3 秒后清除 |
| 6 | 分发包不含 three.js 的 MIT 许可文本（构建会去掉注释） | 复制 `docs/THREE-LICENSE.txt` 到 `public/THREE-LICENSE.txt`，随站点分发；MediaPipe 的 LICENSE/NOTICE 已在 `public/hand/` |

注：`dist/` 已被 .gitignore，部署前需重新构建，非代码缺陷。

## 待本人决策（DECIDE）

1. **托管与安全头**：现有 CSP 和 Permissions-Policy 只在 dev/preview 生效。GitHub Pages 等静态托管无法设响应头，摄像头保护只剩 Worker 内的外联拦截。选项：A 用能设头的托管（Cloudflare Pages/Netlify 免费档）；B 在 index.html 加 `<meta>` CSP（不能限制 Permissions-Policy）。建议 A。
2. **MediaPipe 遥测提示语**：开摄像头前的说明已披露指标上报会被拦截，措辞偏技术。是否简化为面向访客的话，属文案取舍。
3. **Safari 摄像头手势**：依赖 OffscreenCanvas 与模块 Worker（Safari 16.4+）。更老版本只提示不可用并退回鼠标。是否在页面上声明"推荐 Chrome"待定。Safari 与 iOS 真机均未实测，PENDING。
4. **首屏体积**：`gaia-relief.png` 1.9 MB 在进入页面时加载；手部模型 7.8 MB 与 WASM 13.8 MB 仅在开摄像头后加载。是否压缩或延迟加载浮雕需权衡画质。
5. **自适应分辨率**：摄像头开启且 Gaia 拖慢手部模型时，会降分辨率，仍慢则降到 30 FPS。属已验收的体验取舍，未改，只记录。
6. **键盘冲突**：菜单打开时，字母键（F/B/W/J/L）与 Lumina 弹奏键仍会触发动作；Lumina 中 B/W 同时是弹奏键与呼吸/光潮快捷键。需决定是否菜单打开时屏蔽。
7. **窄屏**：手机宽度下摄像头预览与声音按钮互斥显示，布局规则已验收，手机真机未测，PENDING。
8. **无障碍与减弱动效**：已支持 `prefers-reduced-motion`；屏幕阅读器仅对菜单和按钮有标签，画布无文字替代。是否补充属范围取舍。

## 审查未见问题（CHECKED）

- 摄像头：`audio:false` 仅视频；关闭、切后台（暂停取帧）、`pagehide` 都会停轨、释放视频和 Worker；Worker 内外联与非 GET 请求被拦截。
- 转场：切换时锁输入、复位手势、重置 pull 绑定，结束时恢复；`inert` 与 `travelling` 样式成对增删；声音随 `journey` 排期，自动开声等待已处理。
- 释放：`bindPull.dispose`、`dive.release`（离屏目标）、Gaia 连线几何体替换前 `dispose`、Lumina 透射纹理尺寸变化时释放、相机 `hot.dispose`。
- 本地存储读写均有 try/catch；语言入口与固定子选项符合规范。
- 未发现密钥、邮箱、账号、外部统计或外链脚本。外部素材仅 Freesound CC0 极光音效与 Natural Earth 公有领域数据，ATTRIBUTIONS 已记录。
- 世界与着色器预热只在启动时一次，不重复加载；`silverPassage` 环境立方体烘焙一次后复用（其临时房间几何体未释放，体积极小，不处理）。
