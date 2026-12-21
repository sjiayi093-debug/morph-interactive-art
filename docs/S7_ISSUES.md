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

## 决策结果（2026-12-21，本人按建议拍板）

1. 托管：用可设响应头的免费托管（Cloudflare Pages 或 Netlify）。已加 `public/_headers`（CSP、Permissions-Policy 等）。FIXED，部署时验证 PENDING。
2. 摄像头提示语：已改为面向访客的短句，仍披露指标请求被拦截。FIXED。
3. Chrome：不加页面横幅；README 注明推荐桌面 Chrome，不支持时提示已指向鼠标回退。Safari 与 iOS 真机 PENDING。
4. 浮雕贴图 1.9MB：保持不压缩，保画质，浏览器会缓存。
5. 自适应降分辨率：保持现状。
6. 菜单打开时屏蔽字母快捷键与 Lumina 弹奏键；Esc 与方向键不变。FIXED。
7. 手机窄屏：布局规则保持；需本人用自己手机真机验证（部署预览后）。PENDING，本人操作。
8. 无障碍：保持现有范围（按钮标签、画布 aria-label、减弱动效），不扩。

## 审查未见问题（CHECKED）

- 摄像头：`audio:false` 仅视频；关闭、切后台（暂停取帧）、`pagehide` 都会停轨、释放视频和 Worker；Worker 内外联与非 GET 请求被拦截。
- 转场：切换时锁输入、复位手势、重置 pull 绑定，结束时恢复；`inert` 与 `travelling` 样式成对增删；声音随 `journey` 排期，自动开声等待已处理。
- 释放：`bindPull.dispose`、`dive.release`（离屏目标）、Gaia 连线几何体替换前 `dispose`、Lumina 透射纹理尺寸变化时释放、相机 `hot.dispose`。
- 本地存储读写均有 try/catch；语言入口与固定子选项符合规范。
- 未发现密钥、邮箱、账号、外部统计或外链脚本。外部素材仅 Freesound CC0 极光音效与 Natural Earth 公有领域数据，ATTRIBUTIONS 已记录。
- 世界与着色器预热只在启动时一次，不重复加载；`silverPassage` 环境立方体烘焙一次后复用（其临时房间几何体未释放，体积极小，不处理）。
