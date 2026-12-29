# 精工 · Precision

[English](README.en.md) · [下载插件](https://github.com/Oahgnoh/nexttodo-precision/releases/latest/download/plugin.zip)

给经常在长清单和关系图之间切换的人。底色是冷灰，事项放在细线分隔的列表中。强调色标出当前选择和可做的事项，暖色留给等待和提醒。没有背景插画、玻璃效果或卡片投影。

![精工浅色列表](screenshots/light.png)

## 怎么用

1. 在 NextTodo 的「设置 → 插件 → 添加插件」选择从 GitHub 安装，填入 `Oahgnoh/nexttodo-precision`。也可从 [Releases](https://github.com/Oahgnoh/nexttodo-precision/releases/latest) 下载 **plugin.zip**，选择从文件安装。不要下载 GitHub 自动生成的源码包。
2. 启用插件，进入「设置 → 外观」选择「精工」。浅色与深色跟随应用设置。
3. 打开「主题选项」调节外观。想要短促的机械确认声，在「完成音效」里选「主题音效」。不选不会替换当前声音。

![精工深色列表](screenshots/dark.png)

网页版本机模式仅支持从文件安装。如果找不到 GitHub 入口，请使用上面的下载链接。

## 设置

五组选项彼此独立，每组第一项是默认值，共 216 种组合。选项保存在本机。

| 选项 | 可选值 |
| --- | --- |
| 强调色 | 钴蓝、石墨、松针、鸢尾 |
| 事项间距 | 紧凑、标准、舒展 |
| 已完成事项 | 划线并淡化、仅划线、仅淡化 |
| 勾选框 | 小圆角方形、直角方形 |
| 完成动效 | 即时完成、轻微弹跳、墨迹划线 |

![手机宽度下的钴蓝、石墨、松针和鸢尾](screenshots/accents.png)

**复盘清单**时，试试「石墨 + 标准 + 仅划线」，完成项仍有足够的字重和对比度。**在手机上逐条勾选**时，可以用「松针 + 舒展 + 轻微弹跳」。

## 常见问题

**关系图里的颜色代表什么？**

![精工关系图](screenshots/graph.png)

切到有前置关系的文件夹，沿直角折线找下一项。强调色浅底表示可做，暖色表示等待，灰色表示已完成。切换强调色时，可做节点、连接线、选区和统计图一起换色。事项顺序、解锁条件和布局仍由 NextTodo 决定。

**需要哪些权限？**

纯主题，使用 NextTodo 插件 API 1.4，支持手机和电脑。24 枚线性图标、14 种文件夹颜色和一段约 0.1 秒的合成音效均随包提供。没有运行时脚本，不请求网络或事项权限。切换主题不会修改事项。

想自己调整色值或制作安装包，请看[开发说明](https://github.com/Oahgnoh/nexttodo-precision/blob/main/DEVELOPMENT.md)。
