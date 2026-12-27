---
name: spaces-design-free
description: Core UI rules from the Spaces Design System. They tell you what to make prominent, when to use color, and which text a user needs. They also give numbers that you can measure for contrast, type sizes, the 4-pixel spacing grid, and 44-pixel touch targets. Use this skill whenever you build, restyle, or review a user interface, even when the user does not say "design system". For example, a web page, a React, Vue, or Svelte component, or a Tailwind layout. Also a form, a settings page, an admin or data page, a landing page, or a mobile screen. Also use it when the user asks for a UI that is clean, minimal, accessible, or consistent, or asks why a UI looks cluttered. On a page with charts, use it for the page around the charts, not for the charts. Do not use it for backend code, or for logo and illustration work.
license: MIT
metadata:
  version: "1.3.0"
---

# Spaces Design · Free core rules

A Spaces screen is calm, and the user sees the most important thing first. Layout shows the structure. Words give the facts that layout cannot show.

Sections 1 to 3 need a decision from you for each screen. Make these decisions before you write code. Sections 4 to 6 are fixed numbers. Before you give the result to the user, do the checks in the last section. The sources are in `references/sources.md`.

## 1. The most important thing comes first

1. Decide what the user must do or know first on this screen. Put it at the top. Make it the strongest element.
2. **Count primary buttons for each object, not for each screen.** An object is the screen itself (one form, one dialog), or one item that needs the user's action now. Each object has at most 1 primary button. Its other actions are secondary.
3. **When several items need action now, each of these items shows its own primary button.** The button names the action ("Approve"). Do not make the buttons weak because there are many. If some items can wait, sort by urgency and give the items that can wait a secondary button. An item that needs no action has no primary button. A general action for the page, such as "New", is then secondary.
   - If an item is a choice between two answers (approve or reject), the primary button is the answer that the facts support. If the facts support neither, give both buttons the same visible border.
4. A secondary button still looks like a button. It has a visible fill or border. Gray text alone is not a button.
5. An urgent item says why in words ("2 days late"), with a status icon and a status color. A normal item has no status color.
6. **Data page:** first name the values that are out of range ("Store 4: 9% returns, limit 5%"). Then show the charts. On phones, the main list comes before the charts.
7. A destructive action is never the primary button of a screen. Its dialog names the object ("Delete space"), and the dialog has a red "Delete" button.
8. An empty state shows what is missing and one action ("No tasks" + "Add task").

## 2. Color depends on the product

Decide which type of product this is. A product for work is a tool. If you are not sure, select consumer product.

| | Tool | Consumer product |
|---|---|---|
| What it is | Users open it to finish work: admin, records, settings, an editor. An official form is also in this group. | Users select it for pleasure, mood, or taste: food, travel, music, wellness, games. Marketing pages are also in this group. |
| Palette | Neutral grays for the frame, buttons, links, and text. | Before you write code, select 1 main color, 1 background tint, and 1 picture style. Use the brand colors if they exist. If not, take the colors from the subject: its material, place, or time of day. |
| Primary button | Dark neutral fill with light text. The inverse in dark mode. | The main color. |
| Where color goes | Only identity (an avatar, a category) and status. | The background, the primary button, the selected state, and the content of every screen. This includes forms and settings. A colorful picture above plain gray cards is a failure. |

For all products:

- Follow the system theme with `prefers-color-scheme`. Give each color a light value and a dark value.
- Red = error or destructive. Green = done. Blue = information. Orange = warning. Do not use the main color to show a status.
- Each status has an icon with its own shape. Color is never the only signal.
- Text contrast ≥ 4.5:1 on the real background. This includes secondary text, placeholder text, and text on a picture or a color. Text ≥ 24 px: ≥ 3:1. Icons and input edges: ≥ 3:1.

## 3. Write what the user must know. Delete what repeats.

For each line, ask: without this line, does the user stop, guess, or make a mistake? If yes, keep the line. If another element already says it, delete the line.

**Always write these when they apply:**

- The name of the product, on the first screen.
- The state now, with numbers: what is done, what is next, what is late.
- Before a form or a long task: what to prepare, and how long it takes.
- In a form: which fields are required, and the format of a value. Mark only the smaller group, in words: "(optional)" or "(required)".
- For an activity, such as an exercise or a setup step: how to do it, in 1 to 3 short sentences.
- For a choice: what it costs or changes.

**Always delete these:** eyebrow labels, a subtitle that repeats the title, an intro that describes the page ("Here you can see…"), and slogans. Do not show the same label twice.

A tooltip is only for help that users seldom need. Do not put an "always write" item in a tooltip or in placeholder text.

**Forms:**

- **Long form (more than 1 screen):** show progress, and update it while the user works. For example: "Step 2 of 4", or "6 of 14 required fields done".
- **Errors:** put the error below its field, and keep the format hint visible. For 2 or more errors, also put a summary with links at the top of the form, and move the focus to it. For 1 error, move the focus to the field.

**Style:** Write in the language of the user's request. Use sentence case. Do not use exclamation marks or marketing words. Put short values on one line, joined with " · " ("3 comments · Due Friday"). A list item has 1 line, or 2 lines at most. Instructions, body text, tables, and narrow screens can use more lines.

## 4. Type (px, size / line height)

Use only these sizes:

- 34/40 page title. 28/36 document title. 22/28 card name, weight 500. 20/24 section title.
- 17/24 body and list rows. The top bar title and the dialog title also use 17/24, with weight 500.
- 16/20 buttons (weight 500) and input fields. 15/20 secondary values. 13/16 group labels.
- 12/16 captions (12/20 for more than 1 line). 11/12 is the smallest text.

1. The weight is 400 when the list gives no weight. The maximum weight is 500.
2. Do not show hierarchy with 1 px or one weight step only. Also change the color, the size step, or the position.
3. Text in an input field is ≥ 16 px. If it is smaller, iOS Safari zooms the page.
4. Times, counters, and amounts use `font-variant-numeric: tabular-nums`.

## 5. Spacing

All spacing, line heights, and component sizes are multiples of 4. Font sizes, borders, and focus rings are exceptions.

| Value | Between |
|---|---|
| 4 | An icon and its text. Two lines in one item. |
| 8 | Items in one group. A label and its input field. |
| 12 | The parts of one row |
| 16 | Container padding, the same on all 4 sides (12 in containers < 200 px wide or < 64 px high) |
| 20 | The left and right edge of a phone screen |
| 24 | Blocks: header, card area, list |
| 32 | Sections |

1. The gap inside a group is smaller than the gap between groups.
2. Make groups with spacing first, then with a background color, then with a border.
3. One card level. Do not put a box with a fill, a border, or a shadow inside a card. Use spacing, a small label, or a hairline. Controls, media, code blocks, status alerts, popovers, and table row stripes are not boxes.
4. Inner corner radius = outer radius − padding.

## 6. Touch and interaction

1. Each element that the user can tap has a hit area ≥ 44 × 44 px. If the visible part is smaller, extend the hit area with padding or a pseudo-element. When you can, make the full row or the label tappable.
2. Adjacent targets are ≥ 44 px apart, center to center. Hit areas do not overlap.
3. Each tappable element has a pressed state (`:active`). Hover is not feedback, because touch screens have no hover.
4. Keyboard focus shows a 2 px ring.
5. Icon-only buttons: use them only for close (✕), accept (✓), add (+), more (…), and help (?). Give each one an `aria-label` and a tooltip. Other actions use text.
6. **Edit in place.** A value that users can change is itself the editor. Click it to change it. Do not add an "Edit" button next to it. Show a light fill on hover, and a permanent mark on touch screens (a dotted underline, a ▾). Enter saves. Esc cancels. If the save fails, show the old value and the reason.
7. **Expand in place.** Use this only for lists where users read a detail and stay, such as settings. The detail opens directly below the row, and the row does not move. Keep 1 row open. Set `aria-expanded`.
8. **Work through a list.** When users handle many items one after the other, such as an inbox or a review queue, keep the list on the screen. At ≥ 1024 px, show the list and the open item side by side. After an action, open the next item. On phones, the item opens on its own page, and the scroll position returns when users go back.

## Check before you finish

Check the rendered page at 390 px and at 1280 px, in light mode and in dark mode. If you cannot open a browser, write "not checked" for each item that you did not measure.

1. **First look.** Look at the first phone screen only. You can see what needs action, and its button looks like a button. Each object has at most 1 primary button.
2. **Color.** Consumer product: the main color is in the content of every screen, not only in the picture. Tool: each color shows identity or status.
3. **Words.** Find each "always write" item on the screen. Then delete the lines that repeat.
4. **Forms.** Submit the form with 2 errors. The format hints are still visible, and the summary is at the top.
5. **Contrast.** Measure each text style, icon, and input edge on its real background.
6. **Targets.** Paste `references/check-targets.js` into the browser console. The list must be empty. Then make sure that each tappable element has an `:active` style.
7. **Numbers.** Spacing and line heights are multiples of 4. Font sizes are in the list. No weight is above 500. There are 0 boxes inside cards.

Report the numbers, for example: "Smallest contrast 4.9:1. Smallest target 44 × 44." 44 px is the Spaces and Apple rule (WCAG 2.2 SC 2.5.5, AAA). WCAG 2.2 SC 2.5.8 (AA) is a separate rule: 24 px, with exceptions for spacing and for links in a sentence. A target of 24 to 43 px is not a WCAG AA failure.

The paid Spaces system pack adds the complete tokens, component CSS, a Tailwind preset, motion values, the full manual, and the review-kit tools: https://design.suntorai.com/#pricing
