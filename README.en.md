# Precision · 精工

[简体中文](README.md) · [Download plugin](https://github.com/Oahgnoh/nexttodo-precision/releases/latest/download/plugin.zip)

Two NextTodo themes for switching between long lists and dependency graphs. The accent marks selections and ready tasks, while warm tones signal waiting and reminders. No wallpaper, glass or card shadows.

**One plugin, two reading styles.** Precision keeps dividers aligned with the task text. Precision Enhanced gives text and outlines more contrast and strikes through completed titles without fading them.

![Precision in light mode](screenshots/light.png)

## How to use

1. Go to **Settings → Plugins → Add plugin** in NextTodo. Install from GitHub using `Oahgnoh/nexttodo-precision`, or download **plugin.zip** from [Releases](https://github.com/Oahgnoh/nexttodo-precision/releases/latest) and install from a file. Do not use the source code archives.
2. Enable the plugin. In **Settings → Appearance**, select **Precision** or **Precision Enhanced**. Light and dark modes follow the app. Existing users can keep Precision selected. No separate installation is needed.
3. Open **Theme options** to customize it. For a short mechanical click, choose the theme sound under the completion sound setting. Otherwise the existing sound stays in place.

![Precision in dark mode](screenshots/dark.png)

The web app in local mode only supports installation from a file. If you cannot find the GitHub option, use the download link above.

## Settings

The first choice in each row is the default. Settings stay on this device. Each accent subtly tints the workspace: steel blue, neutral gray, soft green or pale violet. Relaxed spacing also increases line height.

| Setting | Precision (216 combinations) | Precision Enhanced (96 combinations) |
| --- | --- | --- |
| Accent | Cobalt, Graphite, Pine, Iris | Same |
| Row spacing | Compact, Standard, Relaxed | Same |
| Checkbox | Rounded square, Square | Same |
| Completed tasks | Strike and fade, Strike only, Fade only | Strike only (fixed) |
| Completion effect | Instant, Pop, Ink | Instant (fixed) |
| Row dividers | Inset (fixed) | Full width, Inset |
| Graph connectors | Right angles (fixed) | Right angles, Curves |

![Cobalt, Graphite, Pine and Iris at phone width](screenshots/accents.png)

For a review, try **Graphite + Standard + Full width** in Precision Enhanced. For tapping through tasks on a phone, try **Pine + Relaxed + Pop** in Precision.

## FAQ

**What do the colors in the graph mean?**

![Cobalt with right angles above, Graphite in Precision Enhanced with curves below](screenshots/graph.png)

Open a folder with prerequisites and switch to the graph. Accent-colored nodes are ready, warm nodes are waiting, and gray nodes are complete. Ready nodes have the darkest fill in light mode and the brightest in dark mode. Ready nodes, connectors, selections and charts all respond to the accent. NextTodo still handles ordering, layout and dependencies.

**What permissions does it need?**

Theme only, for phones and computers with NextTodo plugin API 1.4. All 24 line icons, 14 folder colors and a synthesized 0.1-second click come with the package. No runtime scripts, network or task permissions. Changing themes never edits tasks.

See the [development notes](https://github.com/Oahgnoh/nexttodo-precision/blob/main/DEVELOPMENT.md) for build instructions.
