# Sources

This file gives the source of each rule in SKILL.md. The page numbers point to the book or the guide that the Spaces team read. This file has short summaries only. It does not copy text from the sources.

## Levels

Spaces sorts sources into 5 levels. When two sources disagree, the higher level wins.

| Level | Kind | Example | What Spaces does |
|---|---|---|---|
| 1 | Standard | WCAG 2.2 | Always follow. |
| 2 | Research | NN/g user tests | Follow. Write a reason when Spaces is different. |
| 3 | Agreement between brands | Apple, Google, and NN/g say the same thing | Follow. Write a reason when Spaces is different. |
| 4 | Platform habit | Apple HIG, Material 3 | Follow Apple. Write each exception down. |
| 5 | Brand taste | Spaces | Spaces decides. Never against level 1. |

## Standards (level 1)

| Rule | Reference |
|---|---|
| Text contrast 4.5:1, large text 3:1 | WCAG 2.2 SC 1.4.3 Contrast (Minimum). Large text = 18 pt (24 px) regular or 14 pt (18.7 px) bold. |
| Icons and control edges 3:1 | WCAG 2.2 SC 1.4.11 Non-text Contrast |
| Color is not the only signal | WCAG 2.2 SC 1.4.1 Use of Color |
| Placeholder text and secondary text have no exception | WCAG 2.2 SC 1.4.3. Disabled controls have an exception. |
| Labels or instructions for each input, including the format and the required fields | WCAG 2.2 SC 3.3.2 Labels or Instructions (A) |
| Target 44 × 44 | WCAG 2.2 SC 2.5.5 Target Size (Enhanced, AAA). |
| Target 24 × 24 (a separate, lower rule) | WCAG 2.2 SC 2.5.8 Target Size (Minimum, AA). A smaller target passes when a 24 px circle on its center does not touch another target. Links inside a sentence pass. |

## Research and guides (levels 2–4)

| Rule | Reference |
|---|---|
| Touch target ≥ 44 × 44 pt | Apple Human Interface Guidelines, Accessibility (book p.657) |
| Common buttons ≥ 44 × 44, secondary ≥ 28 × 28 | Apple HIG, iPadOS pointer (book p.779). Spaces uses 44 for all. |
| Component padding in 4 dp steps | Material 3, Layout (book p.661) |
| Avoid font sizes that are almost the same | Material 3, Typography (book p.718) |
| Tabular numbers for changing values | Material 3, Typography (book p.720) |
| Large text threshold in px | Material 3, Accessibility (book p.633) |
| 2–3 gray levels for text hierarchy | Refactoring UI (book p.1265) |
| A small set of fixed spacing values | Refactoring UI (book p.1262, p.1273) |
| Gaps between groups > gaps inside groups | Refactoring UI (book p.1279–1281) |
| Hand-picked type scale, whole pixels | Refactoring UI (book p.1282–1283) |
| Spacing before background, background before border | Refactoring UI (book p.1316–1317) |
| One card level: sub-groups use padding and alignment, not a box inside a box | Apple Human Interface Guidelines, Box views (book p.641) |
| Too many borders make a layout look cluttered. Spacing alone can show groups. | Laws of UX, Law of Common Region (book p.1223) |
| Dividers can show a nested parent-child relation | Material 3, Dividers (book p.787) |
| Keep list item text short. Show only the title and put the rest in a detail view. | Apple Human Interface Guidelines, Lists and tables (book p.647) |
| List items have 1, 2, or 3 lines. A 3-line item on a phone becomes 2 lines on a large screen. | Material 3, Lists (book p.788, p.790). Spaces uses 2 lines at most. |
| Do not use a label when the value explains itself. Combine the label and the value ("3 bedrooms"). | Refactoring UI (book p.1267–1268) |
| Let users act on the object directly. A label is necessary only when the mapping is not clear. | Apple Human Interface Guidelines, Direct manipulation (book p.253) |
| Edit in place works for narrow tables. Make the edit mode look different, so users do not change a value by mistake. | NN/g, Edit in place (book p.1812, p.2502) |
| Put a disclosure control next to the content that it shows or hides | Apple Human Interface Guidelines, Disclosure controls (book p.644–645) |
| On mobile, use a separate page or an accordion, not an overlay | NN/g, Mobile overlays (book p.2474) |
| Destructive action is not the primary button | Refactoring UI (book p.1271) |
| The most important thing is the strongest element | Laws of UX, Von Restorff effect (book p.1197–1198) |
| The main color on the primary button | Refactoring UI (book p.1340) and Apple Human Interface Guidelines (book p.57, p.68). For consumer products only. |
| Brand color in the content, not only in the frame | Apple Human Interface Guidelines (book p.551) |
| Mark only the smaller group of fields, required or optional | Carbon Design System, Forms pattern (carbondesignsystem.com/patterns/forms-pattern) |
| Error text comes after the hint text, and the hint stays | GOV.UK Design System, Error message (design-system.service.gov.uk/components/error-message) |
| Error summary at the top, with links. The focus moves to it. | GOV.UK Design System, Error summary (design-system.service.gov.uk/components/error-summary) |
| Only 47% of users read an icon-only "×" as "close" | NN/g, Digital Icons That Work |

## Spaces decisions (level 5 and Spaces records)

| Rule | Spaces record |
|---|---|
| Primary buttons are counted for each object | Spaces page tests, 2026-12. Manual §10 and §12 say one for each screen. |
| Tool: neutral frame, color only for identity and status | Manual §0 principle 1 |
| Consumer product: main color, background tint, and picture style | Spaces page tests, 2026-12. Manual §0 principle 1 has no exception for this. |
| Status colors and what they mean | Manual §2.2 |
| Data page: values out of range first. Long form: progress. | Spaces page tests, 2026-12. No outside source yet. |
| Font weight ≤ 500 | Decision #22 |
| Sentence case in English | Decision #23 |
| Line heights are multiples of 4 | Decision #1 |
| Equal padding on 4 sides, 16 and 12 | Decision #15 |
| Placeholder text uses the secondary gray (4.5:1) | Decision #19 |
| Status shown by icon shape and color | Decision #20 |
| Input field 44 high, 16 px text, 3:1 bottom border | Decision #21 |
| Icon-only buttons limited to 5 icons | Decision #29 |
| No eyebrows and no text that repeats | Manual §0 principle 5, §13 |
| Always write what the user must know before an action | Spaces page tests, 2026-12. Manual §13 has one exception only: options that change the result or the cost (decision #25). |
| An empty state shows one action. A destructive dialog names the object. | Manual §11, §13 |
| UI language | Manual §16 |
| Pressed state, 2 px focus ring, 44 px between target centers | Manual §9, Decision #10 |
| Inner radius = outer radius − padding | Manual §6 |
| One card level, with exceptions | Manual §4.1, Decision #38 |
| One line when it fits, 2 lines at most for a list item | Manual §5.4, Decision #39 |
| Edit in place, no "Edit" text buttons | Manual §10.2, Decision #45 |
| Expand in place, 1 row open, the tapped row does not move. Only for lists where users read a detail and stay. | Manual §10.3, Decision #46 |
| Work through a list: list and open item side by side at ≥ 1024 px, own page on phones. | Manual §5.3 (list + detail), Apple HIG (split views) |
