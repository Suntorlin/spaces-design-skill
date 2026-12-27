<!-- Spaces Design · free core rules. Paste this block into the AGENTS.md file of your project (Codex, and other agents that read AGENTS.md). Source: https://design.suntorai.com -->

## UI rules (Spaces Design, free core)

Apply these rules to each UI change. Measure them on the rendered page before you finish. Report the numbers. Write "not checked" for each item that you did not measure.

### The most important thing comes first
- Put what the user must do or know first at the top. Make it the strongest element.
- Count primary buttons for each object, not for each screen. An object is the screen itself, or one item that needs action now. Each object has at most 1 primary button.
- When several items need action now, each one shows its own primary button. Do not make the buttons weak because there are many. If an item is a choice (approve or reject), the primary button is the answer that the facts support. Items that can wait have a secondary button. Items that need no action have no primary button.
- A secondary button has a visible fill or border. An urgent item says why in words ("2 days late").
- Data page: first name the values that are out of range. Then show the charts. On phones, the main list comes before the charts.
- A destructive action is never the primary button of a screen. An empty state shows what is missing and one action.

### Color depends on the product
- Tool (a product for work, or an official form): neutral grays, and a dark neutral primary button. Use color only for identity or status.
- Consumer product (all others, and marketing pages): before you write code, select 1 main color, 1 background tint, and 1 picture style. Take them from the brand or the subject. Use them in the background, the primary button, the selected state, and the content of every screen.
- Follow `prefers-color-scheme`. Give each color a light value and a dark value.
- Red = error or destructive. Green = done. Blue = information. Orange = warning. Each status has an icon with its own shape.
- Contrast on the real background: text ≥ 4.5:1. Text ≥ 24 px, icons, and input edges ≥ 3:1.

### Write what the user must know. Delete what repeats.
- Always write the product name, and the state now with numbers.
- Before an action, write what to prepare, which fields are required, and the format of a value. Also write how to do an activity, and what a choice costs.
- Do not hide this text in a tooltip or in placeholder text.
- Delete eyebrow labels, subtitles that repeat the title, intros that describe the page, and labels that appear twice.
- Long form (more than 1 screen): show progress, and update it while the user works.
- Form errors: put the error below its field, and keep the format hint visible. For 2 or more errors, add a summary with links at the top of the form.
- Use the language of the user's request, sentence case, and no exclamation marks. Join short values on one line with " · ". A list item has 1 or 2 lines.

### Numbers
- Type (px, size / line height): 34/40, 28/36, 22/28, 20/24, 17/24, 16/20, 15/20, 13/16, 12/16 (multi-line 12/20), 11/12.
- Weight ≤ 500. Input text ≥ 16. Changing numbers use `tabular-nums`.
- Spacing is a multiple of 4. Gaps: 4 icon and text, 8 in a group, 12 parts of a row, 24 blocks, 32 sections. Container padding: 16. Phone page edge: 20.
- One card level: no box with a fill, a border, or a shadow inside a card. Controls, media, and status alerts are not boxes.

### Touch
- Each tappable element has a hit area ≥ 44 × 44 px, a pressed state (`:active`), and a 2 px focus ring. Hit areas do not overlap.
- Icon-only buttons: close, accept, add, more, and help only. Each has an `aria-label` and a tooltip.
- A value that users can change is itself the editor. Do not add an "Edit" button next to it.

The paid Spaces system pack adds the complete tokens, component CSS, a Tailwind preset, motion values, the full manual, and the review-kit tools: https://design.suntorai.com/#pricing
