<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/art/hero-still.webp">
  <img src="docs/art/hero.webp" width="100%" alt="Spaces. Interface rules you can measure.">
</picture>

<p align="center">English · <a href="README.zh.md">中文</a> · <a href="https://design.suntorai.com/en.html">Design site</a> · <a href="https://design.suntorai.com/manual-en.html">Manual</a></p>

# Spaces Design Skill

An agent skill for Claude Code and Codex. It tells your agent what to make prominent, when to use color, and which text a user needs. It also gives numbers that you can measure in a browser: contrast, type sizes, spacing, and touch targets.

```text
/plugin marketplace add Suntorlin/spaces-design-skill
/plugin install spaces-design@spaces-design-skill
```

Start a new session, then ask for a screen. The skill loads when you ask for UI work.

<details>
<summary>Other ways to install: copy the folder, Codex, Claude apps</summary>

**Claude Code, copy the folder**

```sh
git clone https://github.com/Suntorlin/spaces-design-skill.git
mkdir -p ~/.claude/skills
cp -R spaces-design-skill/skills/spaces-design-free ~/.claude/skills/
```

Start a new Claude Code session. To use the skill in one project only, copy the folder into `.claude/skills/` of that project.

**Codex, and other agents that read `AGENTS.md`**

Run this command in the root folder of your project.

```sh
curl -fsSL https://raw.githubusercontent.com/Suntorlin/spaces-design-skill/main/skills/spaces-design-free/AGENTS.md >> AGENTS.md
```

**Claude apps** (claude.ai, desktop)

Download [the zip](https://design.suntorai.com/downloads/spaces-design-free.zip). Then upload it in Settings > Capabilities > Skills.

</details>

## Five rules

<p>
  <img src="docs/art/contrast.webp" width="50%" alt="Contrast: body text is 4.5 to 1 or more"><img src="docs/art/type.webp" width="50%" alt="Type: 10 sizes from 34 to 11 pixels">
  <img src="docs/art/spacing.webp" width="50%" alt="Spacing: all values are multiples of 4"><img src="docs/art/target.webp" width="50%" alt="Touch target: 44 by 44 pixels or more">
  <img src="docs/art/one.webp" width="100%" alt="One focus: the most important thing comes first">
</p>

1. **Contrast.** Body text ≥ 4.5:1. Text ≥ 24 px, icons, and input edges ≥ 3:1.
2. **Type.** 10 sizes from 34 px to 11 px. Line heights are multiples of 4.
3. **Spacing.** All values are multiples of 4. No box inside a card.
4. **Touch target.** Each tappable element ≥ 44 × 44 px.
5. **One focus.** The most important thing is the strongest element. Each form, dialog, or item that needs action has ≤ 1 primary button.

The skill also has rules for color and for text. A tool for work uses neutral grays. A consumer product uses 1 main color in all its content.

<details>
<summary>Main rules and their sources</summary>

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
| Pressed state | Each tappable element has an `:active` style | Spaces manual §9 |
| One focus | The most important thing is the strongest element | Laws of UX (Von Restorff effect) |
| Primary button | ≤ 1 for each object: a form, a dialog, or an item that needs action | Spaces page tests, 2026-12 |

The full list with page numbers is in [`skills/spaces-design-free/references/sources.md`](skills/spaces-design-free/references/sources.md).

</details>

## With and without

<img src="docs/art/three-results.webp" width="100%" alt="An example plant app, without and with the skill. Touch target: 24 px without, 44 px with. Pressed button: no change without, darker and smaller with. Phone in dark mode: a white page without, a dark page with.">

We made this example to show the 3 results in the table. It is not a test page.

| Result, 27 December 2026 | With the skill | Without the skill |
|---|---|---|
| Pages with a touch target smaller than 44 px | 0 of 12 | 6 of 12 |
| Pages where most buttons do not change when pressed | 0 of 12 | 8 of 12 |
| Pages that follow the dark mode of the system | 12 of 12 | 0 of 12 |

We tested the new skill with Claude Opus 5.6 on 4 types of pages that we did not use to change the skill. **The skill did not win the blind comparison.** In 108 pairs, 3 AI judges selected the page with the skill 50 times and the page without it 58 times. The first 2 page types used an earlier build, and we changed one rule after that. No person judged the pages, and we did not test on real phones.

<details>
<summary>Method, and the comparison with version 1.2.2</summary>

- We made each type of page 3 times with the skill and 3 times without it. That is 24 pages.
- The judges did not know which page used the skill. For each pair, they selected the page that is better to use.
- Text contrast and task completion were the same with and without the skill. All pages passed.
- In the last 2 page types, 2 pages without the skill had no button that we could measure.

We also compared the new skill with version 1.2.2. In 48 pairs, the AI judges selected the new skill 45 times and the old version 3 times. Do not use this result as proof for other pages. These 4 pages are the pages that we used to change the skill. We tested build 215f965, which does not have the last rule change.

</details>

## More

- [Changelog](CHANGELOG.md): what changed in each version.
- [Free URL check](https://design.suntorai.com/en.html#audit): measure a page that you already have.
- [Full system pack](https://design.suntorai.com/#pricing) (paid): the complete tokens, the component CSS, the motion values, the Tailwind preset, the full manual, and the review kit.

[MIT](LICENSE). Copyright (c) 2026 suntorai. The MIT License applies to the files in this repository only. The paid system pack has its own terms.
