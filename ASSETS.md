# 资源与数据来源

## 随附资源

- `assets/people`、`equipment`、`strategies`、`covenants` 等目录使用根据名称生成的 SVG 文字标识。战场缩略图由 `src/maps.mjs` 的格子数据绘制。颜色用于辅助辨认，部署规则以棋盘为准。
- `docs/images` 包含项目横幅和公开版运行截图。截图内的游戏数据与文字沿用各自的权利条件。
- 源码仓库未附带游戏原画、头像、官方图标、原始地图截图或第三方字体文件。界面使用设备已有字体。

## v1.1.0 离线包

Release 中的 offline.zip 单独附带 382 张图片。干员头像来自 [StrongholdAssistant](https://github.com/LBEILC/StrongholdAssistant) 和 PRTS，装备、盟约、策略、战场与海嗣图片来自 ArkWei 项目素材目录。游戏美术归鹰角网络及相应权利人所有，不适用 Apache-2.0。详见离线包内的 ASSETS.md。

## 数据及许可边界

《明日方舟》的游戏名称、角色、技能描述及游戏原始内容归鹰角网络及相应权利人所有。本项目不对这些内容授予独立使用许可。

[PRTS 玩家社区](https://prts.wiki/w/卫戍协议·规程)及各条目历史中的贡献者提供了规程资料。整理时做了字段提取、格式转换、分类与索引。来自 PRTS 且适用其许可的文字及其改编部分按 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 共享，须署名、非商业使用、相同方式共享。游戏引文等例外详见 [PRTS 版权说明](https://prts.wiki/w/PRTS:版权信息)。

| 文件 | 数据依据 |
| --- | --- |
| src/data.mjs | [规程与盟约](https://prts.wiki/w/卫戍协议·规程/PRTS盟约记录/盟约报告)，版本 455679 |
| src/dbData.mjs、src/opStats.mjs | [干员](https://prts.wiki/w/卫戍协议·规程/PRTS盟约记录/干员数据库)、[装备](https://prts.wiki/w/卫戍协议·规程/PRTS盟约记录/装备数据库)、[策略](https://prts.wiki/w/卫戍协议·规程/PRTS盟约记录/策略报告) 与游戏数值表，具体修订号及数据地址见 DB_META |
| src/maps.mjs | [战场一览](https://prts.wiki/w/卫戍协议·规程/战场一览) 与 [B 站阵容编辑器](https://www.bilibili.com/toy/weishu-lineup/index.html) |
| src/aegirDps.mjs | 克莱门莎三技能参数、装备数值和出手帧间隔，参照 V92 离线版（2026-12-10）校验 |

以上内容也可能包含在预打包的 JS 中。商用部署前请替换受限制的内容或另行取得所需授权。新增资源时请提供来源、授权依据和修改说明。权利人可通过 [Issues](https://github.com/xiaozhi309/arkwei/issues) 指出具体文件及问题。
