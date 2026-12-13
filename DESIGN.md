# wiyw.github.io

Design record for Greyson's portfolio. Raycast's structure, Tokyo Night's palette, Inter for voice, JetBrains Mono for anything the machine would say.

## 1. Direction

- **Product.** A portfolio for Greyson (wiyw): iOS firmware reverse engineering, patch diffing and CVE work, with Linux ricing on the side.
- **Character.** Exact, nocturnal, quietly wry.
- **World.** A firmware workbench at night: terminal phosphor, IPSW archives, decompiler panes, Tokyo Night.
- **Moments.** The jb-research diff panel with real build pairs and counts, and the hero prompt card.
- **Signature.** The green `$` with a blue block cursor, in exactly three places.

## 2. Visual Theme & Atmosphere

Professional developer console, not a terminal emulator. Near-black canvas, hairline 1px borders, a tight surface ladder, one white pill CTA, generous section rhythm. The terminal survives as a motif: one hero card, one diff panel in the featured project, and a `$` prompt wherever machine output is shown. Nothing glows, nothing floats, no color washes.

## 3. Color

```
--color-canvas:          #0d0e14   /* page */
--color-canvas-soft:     #10111a   /* inset code/diff panels */
--color-surface:         #13141d   /* cards, nav */
--color-surface-2:       #191b27   /* hover */
--color-surface-3:       #202232   /* active palette row */

--color-hairline:        #232534   /* 1px borders */
--color-hairline-strong: #2f3245   /* stronger borders, dialogs */

--color-ink:             #c0caf5   /* headings, active text */
--color-body:            #a9b1d6   /* body text */
--color-mute:            #8b93b3   /* meta, captions, labels */

--color-blue:            #7aa2f7   /* the one accent: links, focus, selection */
--color-green:           #9ece6a   /* additions, success, prompt */
--color-yellow:          #e0af68   /* changed, warning, draft */
--color-red:             #f7768e   /* removals, errors */
```

Rules: one ink-tinted neutral ramp; three text roles; blue is the only accent and covers a few percent of the page. Green, yellow and red are semantic only, on diff numbers, status dots and the prompt. No second hue in the chrome. `mute` is the floor for readable text and stays near 4.5:1 on every surface.

## 4. Type

- **Sans:** Inter (400/500), headings, body, nav, buttons.
- **Mono:** JetBrains Mono (400/500), prompts, dates, diffs, chips, code, metadata.
- Scale: 11 (micro mono), 12 (mono meta), 13 (small), 14 (prose), 15 (body), 18 (lead), 20 (contact lead), 24/30 (card and reader titles), 40 (section titles), 52/76 (hero).
- Sentence case everywhere. No uppercase tracked labels. Negative tracking only on display sizes: `-0.02em` from 40px, `-0.03em` from 56px. Weights 400 to 600, 600 only on the hero name.

## 5. Components

- **Buttons.** Primary: ink fill, canvas text, pill. Secondary: transparent, 1px `hairline-strong`, radius 10. Keycaps radius 4.
- **Cards.** `surface`, 1px `hairline`, radius 12. Hover: `hairline-strong` + `surface-2`. No shadows on cards; overlays (palette, reader) keep one neutral shadow.
- **Chips.** None as boxes. Tags and topics are quiet mono text with `#`; statuses are a 1.5px dot plus mono text.
- **Diff panel.** `canvas-soft` inset, mono. Columns area / +new / -gone / ~changed, tabular, colored by meaning. A change-mix bar (yellow changed, green new, red gone) is its rich moment, built from the same real counts.
- **Nav.** Fixed 64px bar, transparent until scroll, then `canvas/85` + blur + hairline. Wordmark `wiyw`, path `~/greyson`, `⌘K` keycap.
- **Command palette.** `surface`, `hairline-strong`, radius 12, grouped Navigate / Projects / Writing / Elsewhere, active row `surface-3` with a 1px inset highlight.
- **Writing rows.** Hairline-separated buttons; date mono, title ink, summary mute, tags mute; hover surface and blue title. Drafts read `wip`; the section aside carries `rss ↗`, and `/rss.xml` is generated at build from the published posts.
- **Signature prompt.** `$` in green, command in ink, output in mute, cursor as a static blue block. The hero terminal is interactive: `help`, `ls`, `cat <file>`, `neofetch`, `projects`, `writing`, `clear`, with `↑`/`↓` history.

## 6. Layout

- 72rem container, 24px gutters, 32px on desktop.
- Sections separated by hairlines, 64px vertical padding mobile, 96px desktop.
- Hero: two columns on `lg` (copy / terminal), single column below, and the hero fills the first screen (`min-h-[100svh]`).
- Featured project: two columns on `lg` (copy / diff panel).
- Projects: a 6-column grid with a rhythm, one wide lead card and three compact cards. Not four identical tiles.
- About: copy and specs left, live GitHub card right.
- Radius ladder: 4 keycaps, 6 tags and rows, 10 controls, 12 cards and dialogs, pill only for the primary CTA.

## 7. Motion

One curve: `cubic-bezier(0.22, 1, 0.36, 1)`, 150ms default. Hover is a color or surface step, and a linked card lifts 2px. The palette and reader fade and rise 6px; the hero enters once on load. No looping motion except the GitHub loading skeleton. No parallax, no tilt, no scale on hover, no blinking cursors.

## 8. Responsive

- Nav links collapse under `md`; the `⌘K` button stays.
- Hero stacks copy above the terminal card; the featured diff panel drops below its copy.
- Writing rows drop the date column under `md`.
- The reader keeps a sticky header and 20px card padding.
- Diff tables and code scroll horizontally rather than wrapping.

## 9. Do / Don't

**Do**
- Keep one accent for action and let semantic colors do the rest.
- Use mono for anything that reads as data.
- Show real content: real diff numbers, firmware versions, repo names.
- Separate with hairlines and surface steps, not shadows.

**Don't**
- Rebuild the site as a fake shell.
- Mix a third typeface.
- Put a second hue in the chrome.
- Add gradient washes, glows, or gradient text.
- Hardcode GitHub data the API already provides.

## 10. Agent Prompt Guide

Bias: near-black `#0d0e14`, ink `#c0caf5`, three text roles from one ramp, one blue `#7aa2f7` accent, semantic green/yellow/red only in diffs and statuses, Inter headlines, JetBrains Mono for all data, 1px hairlines, 12px cards, one white pill CTA, terminal as motif only, `⌘K` palette, jb-research featured, a wide-plus-compact project rhythm.

Reject: shell emulators, neon, gradients, glassmorphism, uppercase tracked eyebrows, emoji icons, purple action colors, fabricated metrics, looping decorative motion.
