# Spaces Design Skill

An agent skill that makes Claude Code and Codex build user interfaces that pass measured rules for contrast, type, spacing, and touch targets.

[English](#english) · [中文](#中文)

## English

### What it does

This skill gives your coding agent 5 groups of UI rules. Each rule is a number that you can measure in a browser. Each rule names its source.

1. Color roles and contrast: body text ≥ 4.5:1, text ≥ 24 px ≥ 3:1, icons and input edges ≥ 3:1.
2. Type scale: 10 sizes from 34 px to 11 px. Line heights are multiples of 4.
3. Spacing: all values are multiples of 4. One card level: no box inside a card.
4. Touch targets: each tappable element ≥ 44 × 44 px.
5. One screen, one task: ≤ 1 primary button and ≤ 1 focus for each screen.

The agent loads the skill when you ask for UI work. You do not have to say "design system".

### Install in 30 seconds

**Claude Code** (plugin, recommended)

```text
/plugin marketplace add Suntorlin/spaces-design-skill
/plugin install spaces-design@spaces-design-skill
```

**Claude Code** (copy the folder)

```sh
git clone https://github.com/Suntorlin/spaces-design-skill.git
mkdir -p ~/.claude/skills
cp -R spaces-design-skill/skills/spaces-design-free ~/.claude/skills/
```

Start a new Claude Code session. To use the skill in one project only, copy the folder into `.claude/skills/` of that project.

**Codex** (and other agents that read `AGENTS.md`)

```sh
curl -fsSL https://raw.githubusercontent.com/Suntorlin/spaces-design-skill/main/skills/spaces-design-free/AGENTS.md >> AGENTS.md
```

Run this command in the root folder of your project.

**Claude apps** (claude.ai, desktop): download the zip from https://design.suntorai.com/downloads/spaces-design-free.zip. Then upload it in Settings > Capabilities > Skills.

### Test: with and without the skill

We did this test with version 1.1.1 of the skill. We did not repeat it with version 1.2.0 or later.

We gave Claude Code (Sonnet 5.5) the same request 30 times, with 3 prompts. Each prompt had 5 runs with the skill and 5 runs without the skill. The prompts did not mention design rules.

| Prompt | Language | Text of the prompt |
|---|---|---|
| Short, English | English | "Make a simple settings page in one HTML file named index.html. Write all UI text in English." |
| Short, Chinese | Chinese | The same request in Chinese |
| Detailed, Chinese | Chinese | A settings page with a profile, 3 notification switches, a theme choice, a language choice, sign out, and delete account. In Chinese. |

We measured each page at 390 px and 1280 px, in light mode and dark mode.

| Result | Short, English: with / without | Short, Chinese: with / without | Detailed, Chinese: with / without |
|---|---|---|---|
| Runs with touch targets smaller than 44 px | 0 of 5 / 5 of 5 | 0 of 5 / 5 of 5 | 0 of 5 / 5 of 5 |
| Smallest touch target side | 44 px / 24 px | 44 px / 24 px | 44 px / 28 px |
| Runs with text below the contrast minimum | 0 of 5 / 3 of 5 | 0 of 5 / 3 of 5 | 1 of 5 / 5 of 5 |
| Lowest text contrast, light mode | 5.74:1 / 4.47:1 | 5.27:1 / 4.47:1 | 5.13:1 / 4.43:1 |
| Lowest text contrast, dark mode | 6.76:1 / 2.54:1 | 6.38:1 / 2.54:1 | 3.67:1 / 3.23:1 |
| Text elements with a font weight above 500 | 0 / 4 to 6 | 0 / 4 | 0 / 7 to 11 |

The skill loaded in 15 of 15 runs.

The touch target result is the same for all 3 prompts. The contrast result is less clear:

- Without the skill, most contrast failures are near the limit in light mode (4.43:1 to 4.47:1, minimum 4.5:1). In dark mode, the primary button had white text on light blue (2.54:1).
- With the skill, 1 run of 15 failed: in dark mode, the initial in the avatar had a contrast of 3.67:1.

On 17 December, with an earlier version of the skill, we also sent 3 requests that are not UI work: a CSV script, a matplotlib chart, and an Express API. We sent each request 1 time. The skill did not load for these 3 requests.

![Touch targets at 390 px: red is smaller than 44 px, green is 44 px or larger](docs/images/compare-targets.png)

![Dark mode at 390 px: without the skill, the button text has a contrast of 2.54:1](docs/images/compare-dark.png)

Method: we used the `contrast.cjs` and `targets.cjs` tools of the Spaces review kit (version 1.2.8). The contrast tool hides the text, reads the background pixels behind each text box, and reports the worst 10%. We did not test on real phones.

### Rules and sources

| Rule | Value | Source |
|---|---|---|
| Body text contrast | ≥ 4.5:1 | WCAG 2.2 SC 1.4.3 |
| Large text contrast | ≥ 3:1 for text ≥ 24 px | WCAG 2.2 SC 1.4.3 (18 pt = 24 px) |
| Icons and input edges | ≥ 3:1 | WCAG 2.2 SC 1.4.11 |
| Status is not color only | Each status color has an icon of a different shape | WCAG 2.2 SC 1.4.1 |
| Type scale | 34, 28, 22, 20, 17, 16, 15, 13, 12, 11 px | Apple iOS text styles. Refactoring UI p.1282 |
| Smallest text | 11 px | Apple HIG |
| Input text | ≥ 16 px | iOS Safari zooms the page below 16 px |
| Spacing | Multiples of 4 | Material 3 (4 dp steps). Refactoring UI p.1273 |
| One card level | 0 boxes with a fill, a border, or a shadow inside a card | Apple HIG (box views). Refactoring UI p.1316. Laws of UX (common region) |
| Touch target | ≥ 44 × 44 px, ≥ 44 px apart. This is stricter than WCAG 2.2 SC 2.5.8 (AA, 24 px with a spacing exception). | Apple HIG. WCAG 2.2 SC 2.5.5 (AAA) |
| One focus for each screen | ≤ 1 primary button | Laws of UX (Von Restorff effect) |

The full list with page numbers is in [`skills/spaces-design-free/references/sources.md`](skills/spaces-design-free/references/sources.md).

### Links

- Design site: https://design.suntorai.com/en.html
- Full rules (manual): https://design.suntorai.com/manual-en.html
- Free URL check: https://design.suntorai.com/en.html#audit
- Full system pack and prices: https://design.suntorai.com/#pricing

The paid system pack adds the complete tokens, the component CSS, the motion values, the Tailwind preset, the full manual, and the review kit.

### License

[MIT](LICENSE). Copyright (c) 2026 suntorai.

The MIT License applies to the files in this repository only. The paid system pack has its own terms.

## 中文

### 这是什么

一个给 AI 写界面用的 skill。装上以后，Claude Code 和 Codex 写出的界面会守住对比度、字号、间距和点击区这几条可测的规则。

### 30 秒安装

**Claude Code**（插件，推荐）

```text
/plugin marketplace add Suntorlin/spaces-design-skill
/plugin install spaces-design@spaces-design-skill
```

**Claude Code**（复制文件夹）

```sh
git clone https://github.com/Suntorlin/spaces-design-skill.git
mkdir -p ~/.claude/skills
cp -R spaces-design-skill/skills/spaces-design-free ~/.claude/skills/
```

装好后新开一个会话。只想在某个项目里用，就把文件夹放进那个项目的 `.claude/skills/`。

**Codex**（以及其他读 `AGENTS.md` 的工具）

在项目根目录运行：

```sh
curl -fsSL https://raw.githubusercontent.com/Suntorlin/spaces-design-skill/main/skills/spaces-design-free/AGENTS.md >> AGENTS.md
```

**Claude 应用**：下载 https://design.suntorai.com/downloads/spaces-design-free.zip ，在"设置 > 功能 > Skills"里上传。

### 装与不装的实测

这次实测用的是 skill 1.1.1。1.2.0 及以后的版本没有重测。

用 3 种提示词，让 Claude Code（Sonnet 5.5）一共写了 30 次设置页。每种提示词装 skill 5 次、不装 5 次，提示词里都没提设计规范。3 种提示词是：英文短句、中文短句、中文详细版（列出账户、3 个通知开关、外观、语言、退出和删除账户）。每个页面在 390 和 1280 两个宽度、浅色和深色下各测一次。

| 结果 | 英文短句：装 / 不装 | 中文短句：装 / 不装 | 中文详细：装 / 不装 |
|---|---|---|---|
| 有小于 44px 点击区的次数 | 0/5 / 5/5 | 0/5 / 5/5 | 0/5 / 5/5 |
| 最小点击边 | 44px / 24px | 44px / 24px | 44px / 28px |
| 有文字对比度不达标的次数 | 0/5 / 3/5 | 0/5 / 3/5 | 1/5 / 5/5 |
| 浅色最低对比度 | 5.74 / 4.47 | 5.27 / 4.47 | 5.13 / 4.43 |
| 深色最低对比度 | 6.76 / 2.54 | 6.38 / 2.54 | 3.67 / 3.23 |
| 字重超过 500 的文字元素 | 0 / 4–6 | 0 / 4 | 0 / 7–11 |

装了 skill 的 15 次，skill 都自动加载了。

3 种提示词的点击区结果一致。对比度的差别没那么大：
- 不装时，浅色下的不达标大多只差一点（4.43–4.47，门槛是 4.5）。深色下，主按钮是白字配浅蓝底，只有 2.54:1。
- 装了的 15 次里有 1 次不达标：深色下头像里的字是 3.67:1。

另外，12-17 用更早的版本测过 3 个和界面无关的请求（CSV 脚本、图表、后端接口），各测 1 次，skill 都没有被误用。测量用的是 Spaces review-kit 1.2.8 的 `contrast.cjs` 和 `targets.cjs`，没在真机上验证。

### 规则和出处

规则清单见上面英文部分的表格，完整出处和页码在 [`references/sources.md`](skills/spaces-design-free/references/sources.md)。

### 链接

- 设计站：https://design.suntorai.com
- 完整规范：https://design.suntorai.com/manual.html
- 免费网址体检：https://design.suntorai.com/#audit
- 体系包和价格：https://design.suntorai.com/#pricing

付费体系包里还有完整的 tokens、组件 CSS、动效参数、Tailwind 预设、完整手册和 review-kit 检查工具。

### 许可

[MIT](LICENSE)，署名 suntorai。MIT 只适用于本仓库里的文件。付费体系包另有条款。
