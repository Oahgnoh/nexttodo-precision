# Precision · 精工

[简体中文](README.md) · [Download plugin](https://github.com/Oahgnoh/nexttodo-precision/releases/latest/download/plugin.zip)

A NextTodo theme for switching between long lists and dependency graphs. The accent marks selections and ready tasks, while warm tones signal waiting and reminders. Tags use a soft tint and completed tasks get a check without a solid fill. No wallpaper, glass or card shadows.

**One theme, two reading modes.** Standard aligns dividers with the text and strikes through and fades completed titles. Enhanced increases text and outline contrast, uses full-width dividers and strikes through completed titles without fading them.

![Precision in light mode](screenshots/light.png)

## How to use

1. Go to **Settings → Plugins → Add plugin** in NextTodo. Install from GitHub using `Oahgnoh/nexttodo-precision`, or download **plugin.zip** from [Releases](https://github.com/Oahgnoh/nexttodo-precision/releases/latest) and install from a file. Do not use the source code archives.
2. Enable the plugin. In **Settings → Appearance**, select **Precision**. Light and dark modes follow the app.
3. In **Theme options → Reading mode**, select **Standard** or **Enhanced**. For a short mechanical click, choose the theme sound under the completion sound setting. Otherwise the existing sound stays in place.

![Precision in dark mode](screenshots/dark.png)

The web app in local mode only supports installation from a file. If you cannot find the GitHub option, use the download link above.

## Settings

Six settings give 192 combinations. The first choice in each row is the default. Settings stay on this device. Switching reading modes keeps your accent, spacing, checkbox, effect and connectors. Relaxed spacing also increases line height.

| Setting | Choices |
| --- | --- |
| Accent | Cobalt, Graphite, Pine, Iris |
| Reading mode | Standard, Enhanced |
| Row spacing | Compact, Standard, Relaxed |
| Checkbox | Rounded square, Square |
| Completion effect | Instant, Pop |
| Graph connectors | Right angles, Curves |

![Cobalt, Graphite, Pine and Iris at phone width](screenshots/accents.png)

For a review, try Graphite with Enhanced reading mode and Standard spacing. On a phone, try Pine with Relaxed spacing and Pop.

## FAQ

**Where is Precision Enhanced after updating from 1.1.0?**

It is no longer a separate theme. If the app switches to Plain, select **Precision** in **Settings → Appearance**, set **Theme options → Reading mode** to **Enhanced**, then reselect your accent and connectors as needed.

In the original Precision theme, Strike only maps to Enhanced, and Strike and fade maps to Standard. Reading mode now controls dividers and completed titles. Fade only and Ink have been removed and fall back to Standard and Instant respectively.

**What do the colors in the graph mean?**

![Standard mode with Cobalt and right angles above, Enhanced mode with Graphite and curves below](screenshots/graph.png)

Open a folder with prerequisites and switch to the graph. Accent-colored nodes are ready and warm nodes are waiting. Completed nodes are near-white in light mode and dark gray in dark mode. Ready nodes have the darkest fill in light mode and the brightest in dark mode. Ready nodes, connectors, selections and charts all respond to the accent. NextTodo still handles ordering, layout and dependencies.

**What permissions does it need?**

Theme only, for phones and computers with NextTodo plugin API 1.4. All 24 line icons, 14 folder colors and a synthesized 0.1-second click come with the package. No runtime scripts, network or task permissions. Changing themes never edits tasks.

See the [development notes](https://github.com/Oahgnoh/nexttodo-precision/blob/main/DEVELOPMENT.md) for build instructions.
