---
name: spaces-design-free
description: Core UI rules from the Spaces Design System, each one a number you can measure. Covers color roles and contrast, the type scale, the 4-pixel spacing grid, 44-pixel touch targets, and one primary action per screen. Use this skill whenever you build, restyle, or review a user interface, even when the user does not say "design system". For example, a web page, a React, Vue, or Svelte component, or a Tailwind layout. Also a settings page, a form, a dashboard, a landing page, or a mobile screen. Also use it when the user asks for a UI that is clean, minimal, accessible, or consistent, or asks why a UI looks cluttered. Do not use it for backend code, data charts, or logo and illustration work.
license: MIT
metadata:
  version: "1.2.2"
---

# Spaces Design · Free core rules

Spaces is a quiet design system. The interface frame uses neutral colors only. Layout, not text, explains the screen. Every rule below is a number that you can measure in a browser.

Apply all five rule groups to each screen that you write. Before you give the result to the user, do the checks in the "Check before you finish" section. The sources for each rule are in `references/sources.md`.

## 1. Color roles and contrast

| Rule | Value | Source |
|---|---|---|
| Frame colors | Buttons, links, borders, and body text use neutral grays only. | Spaces §0 principle 1 |
| Color has a job | Use color only for identity (an avatar, a category) or for status. Do not use color for decoration. | Spaces §0, §12 |
| Status colors | Red = error or destructive action only. Green = success or done only. Blue = information. Orange = warning. | Spaces §2.2 |
| Status is not color only | Each status color comes with an icon of a different shape: circle check, triangle, circle "i", octagon "×". | WCAG 2.2 SC 1.4.1 |
| Body text contrast | ≥ 4.5:1 against the real background. This includes placeholder text and secondary text. | WCAG 2.2 SC 1.4.3 |
| Large text contrast | ≥ 3:1 only for text ≥ 24 px. Spaces has no bold text, so the 18.7 px bold rule does not apply. | WCAG 2.2 SC 1.4.3 (18 pt = 24 px) |
| Icons and control edges | ≥ 3:1. An input field needs a visible edge of ≥ 3:1. A bottom border is enough. | WCAG 2.2 SC 1.4.11 |
| Disabled items | No contrast minimum. | WCAG 2.2 SC 1.4.3 exception |
| Primary button | Dark neutral fill with light text (or the inverse in dark mode). Not a brand color. | Spaces §12 |
| Gray levels | Use 3 text levels: primary, secondary, tertiary. Tertiary text must still pass the contrast rule above. | Refactoring UI p.1265 |

## 2. Type scale

Use only these sizes. All values are in CSS pixels. Each line height is a multiple of 4.

| Role | Size / line height | Weight | Use |
|---|---|---|---|
| large-title | 34 / 40 | 400 | Page title |
| title-1 | 28 / 36 | 400 | Document title |
| title-2 | 22 / 28 | 500 | Card name |
| title-3 | 20 / 24 | 400 | Section title |
| headline | 17 / 24 | 500 | Top bar title, dialog title |
| body | 17 / 24 | 400 | List rows, body text |
| callout | 16 / 20 | 400, buttons 500 | Buttons, input fields |
| subhead | 15 / 20 | 400 | Secondary values |
| footnote | 13 / 16 | 400 | Group labels, key-value text |
| caption | 12 / 16, multi-line 12 / 20 | 400 | Captions, tooltips |
| micro | 11 / 12 | 400 | Smallest text. Do not go below 11. |

Source: the sizes follow the Apple iOS text styles (Spaces §3, decision #4). A small, hand-picked scale with whole-pixel values follows Refactoring UI p.1282–1283.

Rules for the scale:

1. The maximum font weight is 500. This is a Spaces brand choice (decision #22).
2. Do not show hierarchy with 1 px or with one weight step only. When two items in one area must look different, also change the color, the size step, or the position. Source: Material 3 p.718.
3. Text in an input field is 16 px minimum. Below 16 px, iOS Safari zooms the page when the field gets focus.
4. Times, counters, and amounts use tabular numbers (`font-variant-numeric: tabular-nums`). Source: Material 3 p.720.

## 3. Spacing (multiples of 4)

All spacing, sizes, and line heights are multiples of 4. Do not use 2, 6, 10, 14, or 18.

| Level | Value | Between |
|---|---|---|
| L1 | 4 | Icon and its text. Key and value. Two lines in one item. |
| L2 | 8 | Items in one group. Label and its input field. |
| L3 | 12 | Leading, main, and trailing parts of one row |
| Inset | 16 (12 for containers < 200 px wide or < 64 px high) | Container padding |
| L4 | 24 | Blocks: header, card area, list |
| L5 | 32 | Sections |
| Page margin | 20 | Left and right screen edge on phones |

Rules:

1. Items that belong together are closer. The gap inside a group is smaller than the gap between groups. Source: Refactoring UI p.1279–1281.
2. A container has the same padding on all 4 sides. Source: Spaces §4, decision #15.
3. Inner corner radius = outer radius − padding. Source: Spaces §6.
4. Use spacing first to make groups. Use a background color second. Use a border last. Source: Refactoring UI p.1316–1317.
5. One card level. Do not put a box that has a fill, a border, or a drop shadow inside a card. Inside a card, show sub-groups with spacing (8 inside a group, 24 between groups), a small label, or a hairline. Count of boxes inside cards = 0. Source: Apple HIG (box views), Refactoring UI p.1316–1317, Laws of UX (common region), Spaces §4.1 and decision #38.
6. These do not count as boxes: buttons, inputs, chips, switches, tabs, code blocks, images, video, status alerts, popovers, and table row stripes. A bordered box around a table inside a card counts.

Sources for the 4-pixel grid: Material 3 increases component padding in 4 dp steps (p.661). Spaces §4 and decision #1.

## 4. Touch targets (44 px)

| Rule | Value | Source |
|---|---|---|
| Target size | Each element that the user can tap or click has a hit area ≥ 44 × 44 px. | Apple HIG and WCAG 2.2 SC 2.5.5 (AAA) |
| Small visual | When the visible element is smaller than 44 px, extend the hit area with padding or a pseudo-element. | Spaces §9 |
| Spacing between targets | Center-to-center distance of two adjacent targets ≥ 44 px. Hit areas do not overlap. | Spaces §9, decision #10 |
| Make the visible part larger | When you can, make the full row or the label tappable. Users aim at what they see. | Spaces §9 |
| Press feedback | Each tappable element has a pressed state. Hover is not feedback, because touch screens have no hover. | Spaces §9 |
| Focus | Keyboard focus shows a 2 px ring. | Spaces §9 |
| Icon-only buttons | Use them only for close (✕), accept (✓), add (+), more (…), and help (?). Give each one an `aria-label` and a tooltip. For other actions, use a button with text. | NN/g icon study (47% read "×" as close), Spaces decision #29 |

Two rules apply to target size. Keep them separate when you report results:

- Spaces and Apple HIG: each target ≥ 44 × 44 px. Report the count of targets below 44 px.
- WCAG 2.2 SC 2.5.8 (AA): each target ≥ 24 × 24 px. A smaller target also passes when a 24 px circle on its center touches no other target. The circle also must not touch the circle of another small target. A link inside a sentence also passes. Report only the targets that fail after these exceptions.

Spaces uses 44 px for every target.

## 5. One screen, one task, one focus

| Rule | Value | Source |
|---|---|---|
| One task | Each screen serves one task. Delete each element that does not serve it. | Spaces §0 |
| One primary action | ≤ 1 primary button for each screen. | Spaces §10, §12 |
| One focus | ≤ 1 element per screen gets visual emphasis. | Laws of UX, Von Restorff effect, p.1197 |
| Fewer choices | At each decision point, show a default or a recommended option. | Laws of UX, Hick's law, p.1183 |
| No extra text | Do not add eyebrow labels, subtitles, intro paragraphs, or "description" lines. Keep the title and the key values. | Spaces §0 principle 5, §13 |
| Low-use help | Put help text that users seldom need into a tooltip. Put states that need attention into an alert. | Spaces §13 |
| Empty state | Show one action ("No tasks" + "Add task"). Do not add an explanation sentence. | Spaces §13 |
| Destructive actions | A destructive action is never the primary button of a screen. Its warning dialog names the object ("Delete space"). | Spaces §11, Refactoring UI p.1271 |
| Text style | Sentence case. No exclamation marks. No marketing words. | Spaces §13, decision #23 |
| UI language | Write the UI text in the language of the user's request. This skill is in English. The UI that you build is not always in English. | Spaces §16 |
| One line when it fits | Put short values (status, count, date, author) on one line, joined with " · ". Write "3 comments", not "Comments: 3". A list item uses 1 line. Use a second line only when 1 line does not fit. Do not use more than 2 lines. Exceptions: body text, data that users compare item by item (use a table), and narrow screens. | Apple HIG (lists, p.647), Material 3 (lists, p.788), Refactoring UI p.1268, Spaces §5.4 and decision #39 |
| Edit in place | A value that users can change (a name, a status, a date, a cover image) is itself the editor. Click the value to change it in place. Do not put an "Edit" or "Change" text button next to it. On hover, show a light fill. On touch screens, show a permanent mark: a dotted underline for text, a ▾ for a choice, a camera badge on an image. Enter saves. Esc cancels. If the save fails, show the old value again and say why. | Apple HIG (direct manipulation, p.253), NN/g (edit in place), Spaces §10.2 and decision #45 |
| Expand in place | Use this only for lists where users read a detail and stay, for example memories, settings, or a run tree. For items that users open to work on, for example tasks or reports, open their page, and restore the scroll position when users go back. When users tap a row in such a list, open its detail directly below that row. Do not show the detail at the top of the page or in another area. Keep only 1 row open. The tapped row must not move: when a row above it closes, adjust the scroll position by the same height. Set `aria-expanded` on the row. Enter or Space opens, Esc closes. | Apple HIG (disclosure controls, p.644–645), NN/g (accordions on mobile, p.2474), Spaces §10.3 and decision #46 |
| No repeated labels | Do not show the same label twice, for example a group label and a row label with the same word. | Spaces §12 |

## Check before you finish

Do these checks on the rendered page, not on the source code. If you cannot open a browser, say "not checked" for each item that you did not measure.

1. **Contrast.** For each text style and each icon, calculate the contrast ratio against the real background color. Body text ≥ 4.5:1. Text ≥ 24 px ≥ 3:1. Icons and input edges ≥ 3:1. Check light mode and dark mode.
2. **Targets.** Paste the script from `references/check-targets.js` into the browser console. It lists each tappable element with a hit area < 44 × 44 px. The list must be empty.
3. **Grid.** Each padding, margin, gap, and line height is a multiple of 4.
4. **Cards.** Count the boxes with a fill, a border, or a drop shadow inside each card. Do not count the items in rule 6 of section 3. The count is 0.
5. **Scale.** Each font size is in the type scale table. No weight is above 500.
6. **Focus.** Count the primary buttons on each screen. The count is 0 or 1. Count the emphasized elements. The count is 0 or 1.
7. **Text.** Delete each eyebrow, subtitle, and description line. If the screen is still clear without a line, keep the line deleted.
8. **Lines.** Find 3 or more short lines (less than 20 characters each) stacked in one item. Join them into 1 line with " · ". Each list item has 1 or 2 lines.

Report the measured numbers to the user, for example: "Smallest contrast 4.9:1. Smallest target 44 × 44."

## What the full Spaces system adds

This free skill holds the core rules only. The paid Spaces system pack adds these items:

- The complete tokens, with light, dark, and high-contrast values.
- The component CSS and the Tailwind preset.
- The motion values.
- The full manual with all decision records.
- The review-kit measurement tools.
 Prices and download: https://design.suntorai.com/#pricing
