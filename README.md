<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/art/hero-still.webp">
  <img src="docs/art/hero.webp" width="100%" alt="Spaces. Interface rules you can measure.">
</picture>

<p align="center">English · <a href="README.zh.md">中文</a> · <a href="https://design.suntorai.com/en.html">Design site</a> · <a href="https://design.suntorai.com/manual-en.html">Manual</a></p>

# Spaces Design Skill

An agent skill for Claude Code and Codex. It gives your agent 5 groups of UI rules. Each rule is a number that you can measure in a browser, and each rule names its source.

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
  <img src="docs/art/one.webp" width="100%" alt="One screen, one task: 1 focus">
</p>

1. **Contrast.** Body text ≥ 4.5:1. Text ≥ 24 px, icons, and input edges ≥ 3:1.
2. **Type.** 10 sizes from 34 px to 11 px. Line heights are multiples of 4.
3. **Spacing.** All values are multiples of 4. No box inside a card.
4. **Touch target.** Each tappable element ≥ 44 × 44 px.
5. **One screen, one task.** ≤ 1 primary button and ≤ 1 focus for each screen.

<details>
<summary>All rules and their sources</summary>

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

</details>

## With and without

<img src="docs/art/proof.webp" width="100%" alt="Runs that pass. Touch targets: 0 of 15 without the skill, 15 of 15 with it. Contrast: 4 of 15 without the skill, 14 of 15 with it.">

The picture shows the runs that passed. We gave Claude Code the same requests 30 times: 15 runs without the skill and 15 runs with it. The prompts did not mention design rules. We did this test with version 1.1.1 and did not repeat it with version 1.2.0 or later. We did not test on real phones.

<details>
<summary>Full results, screenshots, and method</summary>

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

</details>

## More

- [Free URL check](https://design.suntorai.com/en.html#audit): measure a page that you already have.
- [Full system pack](https://design.suntorai.com/#pricing) (paid): the complete tokens, the component CSS, the motion values, the Tailwind preset, the full manual, and the review kit.

[MIT](LICENSE). Copyright (c) 2026 suntorai. The MIT License applies to the files in this repository only. The paid system pack has its own terms.
