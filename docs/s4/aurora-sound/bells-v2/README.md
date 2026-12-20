# Gaia 极光循环铃声 · 自检证据

- `unit.txt`：65 项 Node 单测，全部通过。
- `audio-result.json`：无头 Chrome 直接驱动 `metalSound`，结果为单个 40 s 循环、0 个振荡器、慢划和快划均可闻、峰值 < 0.2（实测约 0.013）、约 2.7 s 内淡出至 0、关闭声音后不再起音。
- `e2e-result.json`：Gaia 页面中合成手指划过球面时起音 1 次，峰值约 0.009，丢手后归零；真实鼠标划动有声，静止 3 s 后归零；脉冲合成音未受影响。
- `build.txt`：生产构建通过，`dist/audio/gaia/aurora_bells.m4a` 已打包。
- `method/`：测量脚本与循环制作脚本。
- 以上全部为自检证据。本人真机试听与外部用户试听均为 PENDING。
