# 精工 · Precision / Development

## 本地构建 · Local build

使用 Node.js 24 LTS 和 pnpm 11。下列命令在仓库根目录执行。无需登录 NextTodo 或提供任何密钥。

Run in the repository root with Node.js 24 LTS and pnpm 11. No NextTodo login or secrets are needed.

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm generate
pnpm test
pnpm build
pnpm check
```

`dist/plugin.zip` 是安装包。`pnpm check` 调用官方 SDK 的 `check --strict`。发布时把版本号与 `package.json` 对齐，给同一次提交打 `vX.Y.Z` 标签，把安装包作为名为 `plugin.zip` 的 Release 附件上传。不要把整个仓库压缩成安装包。

The output is `dist/plugin.zip`. `pnpm check` runs the SDK's strict check. Tag the tested commit `vX.Y.Z` to match `package.json` and upload `plugin.zip` as a GitHub Release asset, not a source archive.

## 修改主题 · Editing the theme

- [theme.mjs](tools/theme.mjs) — 单主题 `precision`，阅读模式沿用旧 `completed` 键，`both` 对应标准，`strike` 对应增强。One theme with six settings. Keep the legacy `completed` IDs for Standard (`both`) and Enhanced (`strike`). The first choice uses the base theme. Keep the total at or below 256 combinations.
- [icons.mjs](tools/icons.mjs) — 24 个单路径图标。Each icon has a 24-unit view box and uses `currentColor`. The `from` icon requires plugin API 1.4.
- [sound.mjs](tools/sound.mjs) — 生成约 105 毫秒的双段按键声。Synthesizes the optional click as mono, 16-bit PCM at 44.1 kHz.
- [generate.mjs](tools/generate.mjs) — 从 `package.json` 读取版本。Regenerates `plugin.json`, `icons/*.svg` and `sounds/done.wav`. Commit these outputs alongside their sources. Do not edit generated files by hand.
- [precision.test.mjs](tools/precision.test.mjs) — 检查生成物、音频、图标、六组选项的 192 种组合，以及三种色觉模拟下的节点明度顺序。Tests assets, 192 option merges, both reading modes in light and dark, and graph fill order under simulated protanopia, deuteranopia and tritanopia. Fill ratios are design targets, not WCAG text thresholds. Token tests do not cover host opacity or the entire app.

## 发布前预览 · Preview before release

1. 从文件安装最终包，在「设置 → 外观」选择精工。Install the final ZIP from a file in a clean local profile and select Precision in Appearance.
2. 在有依赖的示例清单中勾选一项，检查已完成、等待、可做三类节点。Use sample tasks, complete a prerequisite and check done, waiting and ready nodes in the graph.
3. 切换两种阅读模式、四种强调色和明暗模式，检查列表与详情、曲线与通栏分隔线；切回第一项确认默认值。Try both reading modes, all accents, light and dark, curves and full-width dividers. Check empty and long lists in Chinese and English on desktop and narrow layouts; restore defaults.
4. 截图仅用虚构事项，不包含个人数据。Capture only sample data. The preview images in `screenshots/` are documentation, not theme backgrounds.

[NextTodo 插件文档 · Plugin guide](https://juniexd.github.io/NextTodo/guide/plugins#主题)
