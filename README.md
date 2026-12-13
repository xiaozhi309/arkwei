![构想预演 ArkWei · 卫戍协议规程](docs/images/banner.svg)

<p align="center">
  <a href="https://arkwei.yinkuns7.top/">在线使用</a>　 · 　
  <a href="https://github.com/xiaozhi309/arkwei/releases/latest">下载离线版</a>　 · 　
  <a href="https://github.com/xiaozhi309/arkwei/issues/new/choose">反馈问题</a>　 · 　
  <a href="CONTRIBUTING.md">参与维护</a>
</p>

**构想预演** 是玩家自制的《明日方舟》卫戍协议工具集，适用于规程序列Ⅰ（V3_1_1）。你可以在棋盘上调整干员、朝向和装备，比较每次改动对盟约叠层和输出的影响。

## 离线使用

1. 下载 [ArkWei-v1.1.0-offline.zip](https://github.com/xiaozhi309/arkwei/releases/download/v1.1.0/ArkWei-v1.1.0-offline.zip) 并完整解压。这个离线包包含 382 张图片。GitHub 自动生成的 Source code 压缩包使用文字图标和地形示意图。
2. 双击 `index.html`，用近期版本的 Chrome 或 Edge 打开。请把网页、脚本和 assets 文件夹放在一起。
3. 选择一个阵容预设试算。换设备前，点击「导出配置」保存文件，在另一台设备上「导入配置」。

计算在浏览器内完成，无需登录。离线版生成的分享链接指向在线工具，链接包含阵容配置。打开分享链接、参考资料和 GitHub 反馈页需要联网。

以下截图均来自 v1.1.0 完整素材离线包。

## 叠层计算器

从「双华法琳」预设开始，改变一名干员的朝向，观察右侧本回合新增层数和来源。需要寻找更高上限时，可以固定关键干员，再运行站位寻优。结果取决于输入的技能触发次数，未模拟敌人路线和生存压力。

![叠层计算器与本回合明细](docs/images/index.png)

## 阿戈尔计算器

选中克莱门莎，查看吞噬、鼓舞和攻速对最终面板的影响。分别按攻击力和木桩 DPS 寻优，可以对比两个目标下的摆位。木桩模型按三技能、35 秒、零防御和零抗性计算，概率伤害取期望。

![阿戈尔站位和木桩结果](docs/images/aegir.png)

## 规程数据库

按名称、盟约、职业或品质筛选干员，核对装备进阶效果和策略条件。当前收录 212 名干员、116 件装备、26 个盟约和 61 项策略。

![规程藏品馆](docs/images/db.png)

## 手机操作

点顶部工具名称切换页面。小屏设备可用「放大」查看棋盘，通过底部操作栏打开配置与结果。阿戈尔计算器可以在「进阶参数」中设置助力层数。

## 社区维护

由 [xiaozhi309](https://github.com/xiaozhi309) 维护并发布版本。欢迎带着可复现的阵容来校正算法、补充数据或提交改进。开发调试方法见 [贡献指南](CONTRIBUTING.md)，版本变化见 [更新记录](CHANGELOG.md)。

## 授权与来源

原创程序代码以 [Apache-2.0](LICENSE) 发布，允许商用。游戏内容、PRTS 文字和其他第三方材料另有权利与许可条件。**代码许可不覆盖整套数据的商业使用**。详情见 [资源说明](ASSETS.md) 和 [鸣谢](NOTICE)。

本项目为非官方玩家工具，与游戏官方无隶属关系。计算结果供阵容规划参考。
