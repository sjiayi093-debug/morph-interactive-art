# S5.5 转场视觉精修 · 2026-12-20

本人反馈银花转地球仍然生硬，地球转水母缺乏实际潜入海洋的感觉。收到确认后在 c8ceed5 上进行本轮修改，代码 b8ba8ea。只改三处转场渲染文件，复用原场景、五秒时钟、输入互斥、界面和声音。

## 一次快速验证

23:12:47–23:13:30 KST，合计 43 秒。Chrome 159.0.8154.108 独立无头窗口，1672 × 941，DPR 1.5，WebGL 2，摄像头关闭。每方向各一次，计时包含触发及自动化开销。截图名中的数字是请求截帧的百分之一秒，截图实际捕获略晚。

| 方向 | 输入来源 | 切换耗时 | 抵达后实测 |
| --- | --- | ---: | --- |
| 银花 → 地球 | 合成 21 点单掌向左 | 5126 ms | L 旋转 PASS |
| 地球 → 水母 | 键盘 → | 5138 ms | 3 拨弦 PASS |
| 水母 → 地球 | 合成 21 点单掌向右 | 5010 ms | L 旋转 PASS |
| 地球 → 银花 | 点击左箭头 | 5052 ms | = 放大 PASS |

- PASS · [Node 自动测试](finish-tests.txt) 76/76，[构建](finish-build.txt) 成功。Vite 仍提示主 JS 743.31 kB 超过 500 kB，gzip 214.65 kB。
- PASS · [浏览器数据](finish-results.json) 28 项断言通过。包括转场锁、MORPH 保留、控件恢复、首尾边界、中英文帮助、静音及声源结束。未捕获控制台和 WebGL 错误。抵达后纹理计数均为 1，这一项不代表长期稳定性测试。
- PENDING · 本人对融合自然度、入水纵深、运动连续性及听感的评价，真实摄像头下的手势及帧率，窄屏与触屏。本次仅用合成手势，不进行 A/B 或长采样。未新增素材、依赖或费用。

## 本轮实际渲染观察

- [花瓣舒展](finish-route0-90.jpg) · [汇合](finish-route0-138.jpg) · [边缘延展](finish-route0-190.jpg) · [银膜收拢](finish-route0-239.jpg) · [海岸显形](finish-route0-294.jpg) · [形成球面](finish-route0-344.jpg) · [水晶地球](finish-route0-419.jpg)。花心先连成一面，外缘在合拢前仍能辨出各片轮廓。
- [转向](finish-route1-103.jpg) · [俯冲](finish-route1-143.jpg) · [远海](finish-route1-180.jpg) · [贴海](finish-route1-210.jpg) · [波峰](finish-route1-237.jpg) · [入水](finish-route1-260.jpg) · [水下折光](finish-route1-287.jpg) · [水母靠近](finish-route1-315.jpg) · [舒展](finish-route1-364.jpg) · [抵达](finish-route1-409.jpg)。能看到近处波峰遮住远处海平面，水下可见海面反射、光束和远处的水母。
- [水母游远](finish-route2-162.jpg) · [上浮](finish-route2-218.jpg) · [出水](finish-route2-266.jpg) · [远离海面](finish-route2-324.jpg) · [地球解卷](finish-route3-159.jpg) · [大陆回流](finish-route3-234.jpg) · [花瓣分离](finish-route3-346.jpg)。反向沿同一空间路径返回。
