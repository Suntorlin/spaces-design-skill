<!-- Spaces Design · free core rules. Paste this block into the AGENTS.md file of your project (Codex, and other agents that read AGENTS.md). Source: https://design.suntorai.com -->

## UI rules (Spaces Design, free core)

Apply these rules to each UI change. Measure them on the rendered page before you finish. Report the numbers. Write "not checked" for each item that you did not measure.

### Color and contrast
- Buttons, links, borders, and body text use neutral grays only. Use color only for identity or status.
- Red = error or destructive only. Green = success only. Blue = information. Orange = warning.
- Each status color comes with an icon of a different shape (WCAG 2.2 SC 1.4.1).
- Body text, secondary text, and placeholder text: contrast ≥ 4.5:1 (WCAG 2.2 SC 1.4.3).
- Text ≥ 24 px: contrast ≥ 3:1. Icons and input field edges: ≥ 3:1 (WCAG 2.2 SC 1.4.11).
- The primary button is a dark neutral fill with light text. It is not a brand color.

### Type scale (px, size / line height)
- 34/40, 28/36, 22/28, 20/24, 17/24, 16/20, 15/20, 13/16, 12/16 (multi-line 12/20), 11/12. Use no other sizes. Do not go below 11.
- Font weight ≤ 500.
- Do not show hierarchy with 1 px or one weight step only. Also change the color, the size step, or the position.
- Input field text ≥ 16 px. Times and counters use `tabular-nums`.

### Spacing
- All spacing, sizes, and line heights are multiples of 4.
- Gaps: 4 (icon and text), 8 (items in a group), 12 (parts of a row).
- Container padding: 16. Small containers: 12.
- Gaps between blocks: 24. Gaps between sections: 32. Phone page margin: 20.
- Gaps inside a group are smaller than gaps between groups. Padding is the same on all 4 sides.
- One card level: no box with a fill, a border, or a drop shadow inside a card. Inside a card, group with spacing, a small label, or a hairline. Controls, media, status alerts, and table row stripes do not count.

### Touch targets
- Each tappable element has a hit area ≥ 44 × 44 px (Apple HIG, WCAG 2.2 SC 2.5.5 AAA). This is stricter than WCAG 2.2 SC 2.5.8 (AA, 24 px with a spacing exception). Report the two results separately.
- Adjacent targets are ≥ 44 px apart, center to center. Hit areas do not overlap.
- Each tappable element has a pressed state and a 2 px focus ring.
- Icon-only buttons: close (✕), accept (✓), add (+), more (…), help (?) only. Each has an `aria-label` and a tooltip.

### One screen, one task
- ≤ 1 primary button for each screen. ≤ 1 emphasized element for each screen.
- No eyebrow labels, subtitles, intro paragraphs, or description lines. Keep the title and the key values.
- Empty states show one action. Destructive actions are never the primary button.
- English text uses sentence case. No exclamation marks.
- Write the UI text in the language of the user's request. Do not show the same label twice.
- Put short values (status, count, date, author) on one line, joined with " · ". A list item has 1 line, or 2 lines when 1 line does not fit. Exceptions: body text, data for item-by-item comparison (use a table), narrow screens.
- Edit in place: a value that users can change is itself the editor. Click it to change it. Do not add an "Edit" or "Change" button next to it. Show a light fill on hover and a permanent mark on touch screens. Enter saves, Esc cancels, a failed save shows the old value and the reason.
- Expand in place: use it only for lists where users read a detail and stay, for example memories or settings. A tapped row opens its detail directly below it, never at the top of the page. Tasks and reports open their own page, and going back restores the scroll position. Keep 1 row open. The tapped row does not move. Use `aria-expanded`. Enter or Space opens, Esc closes.

The paid Spaces system pack adds the complete tokens, component CSS, motion values, the Tailwind preset, the full manual, and the review-kit tools: https://design.suntorai.com/#pricing
