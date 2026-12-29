# Precision · 精工

[简体中文](README.md) · [Download plugin](https://github.com/Oahgnoh/nexttodo-precision/releases/latest/download/plugin.zip)

A NextTodo theme for switching between long lists and dependency graphs. Fine rules separate tasks on a cool gray canvas. The accent marks selections and ready tasks, while warm tones signal waiting and reminders. No wallpaper, glass or card shadows.

![Precision in light mode](screenshots/light.png)

## How to use

1. Go to **Settings → Plugins → Add plugin** in NextTodo. Install from GitHub using `Oahgnoh/nexttodo-precision`, or download **plugin.zip** from [Releases](https://github.com/Oahgnoh/nexttodo-precision/releases/latest) and install from a file. Do not use the source code archives.
2. Enable the plugin. In **Settings → Appearance**, select **Precision**. Light and dark modes follow the app.
3. Open **Theme options** to customize it. For a short mechanical click, choose the theme sound under the completion sound setting. Otherwise the existing sound stays in place.

![Precision in dark mode](screenshots/dark.png)

The web app in local mode only supports installation from a file. If you cannot find the GitHub option, use the download link above.

## Settings

The first choice in each row is the default. These five independent settings give 216 combinations and stay on this device.

| Setting | Choices |
| --- | --- |
| Accent | Cobalt, Graphite, Pine, Iris |
| Row spacing | Compact, Standard, Relaxed |
| Completed tasks | Strike and fade, Strike only, Fade only |
| Checkbox | Rounded square, Square |
| Completion effect | Instant, Pop, Ink |

![Cobalt, Graphite, Pine and Iris at phone width](screenshots/accents.png)

For a review, try **Graphite + Standard + Strike only** to keep completed titles legible. For tapping through tasks on a phone, try **Pine + Relaxed + Pop**.

## FAQ

**What do the colors in the graph mean?**

![Precision dependency graph](screenshots/graph.png)

Open a folder with prerequisites and switch to the graph. Follow the right-angle connectors: tinted nodes are ready, warm nodes are waiting, and gray nodes are complete. Ready nodes, connectors, selections and charts all respond to the accent. NextTodo still handles ordering, layout and dependencies.

**What permissions does it need?**

Theme only, for phones and computers with NextTodo plugin API 1.4. All 24 line icons, 14 folder colors and a synthesized 0.1-second click come with the package. No runtime scripts, network or task permissions. Changing themes never edits tasks.

See the [development notes](https://github.com/Oahgnoh/nexttodo-precision/blob/main/DEVELOPMENT.md) for build instructions.
