# MORPH · 三个本地手势艺术世界

当前入口包含 Liquid Couture / 液态银花（01）、Gaia / 水晶地球（02，S4 完整升级：Natural Earth 银色浮雕大陆/琉璃海洋、极光、脉冲、连线、昼夜、引力场、星环控制、水晶解构重组、星球内核，详见 [docs/s4/README.md](docs/s4/README.md)）、Lumina / 流光水母（03），底部左右箭头切换。在项目根目录使用 `npm ci` 与 `npm run dev`，打开终端显示的本机地址。默认英文、静音、摄像头关闭；点击 Enable Camera 阅读提示并继续后才会申请视频权限。− 隐藏画面并继续识别，× 完全关闭。鼠标拖动、滚轮、键盘和触屏都可独立体验；摄像头手势说明见游戏内「Gesture guide / 手势帮助」。完整验收步骤与状态见 [docs/HANDOVER.md](docs/HANDOVER.md)，证据见 [docs/s4-s6/README.md](docs/s4-s6/README.md) 与 [docs/s3.5/README.md](docs/s3.5/README.md)。

推荐使用桌面版 Chrome 体验摄像头手势；Safari 16.4+ 理论支持，未实测。不支持时仍可用鼠标、触屏和键盘。部署时用能设响应头的托管，`public/_headers` 已含安全头；子路径部署设 `MORPH_BASE`。

## 历史说明

### MORPH / S2 · 本地手势输入（历史）

在项目根目录使用 npm ci、npm run dev。默认不开摄像头；点击 Enable Camera 阅读提示并继续后才会申请视频权限。− 隐藏并继续识别，× 完全关闭。详见 [验收与实测](docs/HANDOVER.md)。

### MORPH / S1 · Silver Study（历史）

仅用于验证可旋转曲面、镜面反射和界面布局。当前无摄像头、音频或正式艺术世界。右上角菜单可切换语言和重置视角。左右键形按钮用于转动样件，正式世界上线后改为切换场景。

在本目录使用 Node.js 20.19+（20 系列）或 22.12 及以上，执行 npm ci，再执行 npm run dev。浏览器打开终端给出的本地网址。npm run build 检查构建。无需上传或发布。

验收时请查看 docs/HANDOVER.md。S1 仅有英语和简体中文，刷新后默认英文。
