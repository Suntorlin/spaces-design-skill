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

We gave Claude Code (Sonnet) the same request 6 times, in Chinese. In English, the request is: "Make a simple settings page in one HTML file." The request did not mention design rules. 4 runs had the skill. 2 runs did not have the skill. We measured each page at 390 px and 1280 px, in light mode and dark mode.

| Result | With the skill (4 runs) | Without the skill (2 runs) |
|---|---|---|
| Runs that failed contrast or touch targets | 0 of 4 | 2 of 2 |
| Lowest text contrast (light mode) | 4.76:1 | 3.43:1 |
| Text below the contrast minimum (light mode) | 0 | 5 in each run |
| Touch targets < 44 px (of 10) | 0 | 5 to 10 |
| Smallest touch target side | 44 px | 28 px |
| Values not on the 4 px grid | 3 (browser defaults of `<option>`) | 37 to 38 |
| Font weights > 500 | 0 | 9 |

The skill loaded in 4 of 4 runs. We also sent 3 requests that are not UI work: a CSV script, a matplotlib chart, and an Express API. The skill did not load for these 3 requests.

![Settings page without and with the skill](docs/images/compare-light.png)

![Touch targets: red is < 44 px, green is ≥ 44 px](docs/images/compare-targets.png)

Method: we used the `contrast.cjs` and `targets.cjs` tools of the Spaces review kit. The contrast tool hides the text, reads the background pixels behind each text box, and reports the worst 10%. We did not test on real phones.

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

See [LICENSE](LICENSE).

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

同一句需求"做一个设置页"，让 Claude Code（Sonnet）写了 6 次，需求里没提设计规范。4 次装了 skill，2 次没装。每个页面都在 390 和 1280 两个宽度、浅色和深色下测量。

| 结果 | 装 skill（4 次） | 不装（2 次） |
|---|---|---|
| 对比度或点击区不达标的样本 | 0 / 4 | 2 / 2 |
| 最差文字对比度（浅色） | 4.76:1 | 3.43:1 |
| 小于 44px 的点击区（共 10 个） | 0 | 5–10 |
| 最小点击边 | 44px | 28px |
| 不在 4 倍数网格上的值 | 3（`<option>` 的浏览器默认值） | 37–38 |

4 次该用 skill 的都自动用上了。另外 3 个和界面无关的请求（CSV 脚本、图表、后端接口）都没有误用。测量用的是 Spaces review-kit 的 `contrast.cjs` 和 `targets.cjs`，没在真机上验证。

### 规则和出处

规则清单见上面英文部分的表格，完整出处和页码在 [`references/sources.md`](skills/spaces-design-free/references/sources.md)。

### 链接

- 设计站：https://design.suntorai.com
- 完整规范：https://design.suntorai.com/manual.html
- 免费网址体检：https://design.suntorai.com/#audit
- 体系包和价格：https://design.suntorai.com/#pricing

付费体系包里还有完整的 tokens、组件 CSS、动效参数、Tailwind 预设、完整手册和 review-kit 检查工具。
