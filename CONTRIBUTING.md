# 参与维护

反馈前请先搜索已有 Issues。计算偏差请提供版本、地图、回合、阵容、预期值、实际值和推导依据。数据修正请附来源与对应版本。公开分享配置或截图前请移除个人信息。

## 调试源码

在仓库根目录启动本地静态服务器，例如安装 Python 3 后执行以下命令。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

| 页面 | 源码入口 | 主要逻辑 |
| --- | --- | --- |
| [叠层](http://127.0.0.1:8000/index.html?dev) | src/app.mjs | engine.mjs、optimizer.mjs |
| [阿戈尔](http://127.0.0.1:8000/aegir.html?dev) | src/aegirApp.mjs | aegirEngine.mjs、aegirDps.mjs、aegirOptimizer.mjs |
| [数据库](http://127.0.0.1:8000/db.html?dev) | src/dbApp.mjs | dbData.mjs、opStats.mjs |

在地址末尾保留 `?dev` 才会直接加载 ES 模块。双击 HTML 或省略参数将使用预打包脚本。计算器弹出的数据库资料卡仍加载 db-bundle.js，调试资料卡时请直接打开数据库源码入口。

## 提交改动

1. Fork 后创建分支，每个 PR 聚焦一个问题。修改源码、页面或样式，预打包文件由维护者在发布前更新。
2. 验证受影响的预设和空阵容，检查导入导出、两种主题及窄屏布局。涉及计算时附上可复现的前后数值。
3. 提交 PR，说明影响范围与验证方法。原创代码贡献按 Apache-2.0 提交。请勿提交未获授权的图像、字体、密钥或个人配置。

维护者负责审核、回归验证和发布。自动化测试与构建工具不随公开仓库提供。
