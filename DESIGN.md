# wiyw.github.io — Raycast structure, Tokyo Night palette

DESIGN.md for Greyson's portfolio: a near-black developer-tool surface laid out like a command palette, colored only by Tokyo Night, with Inter for voice and JetBrains Mono for anything the machine would say.

## 1. Visual Theme & Atmosphere

Professional developer console, not a terminal emulator. The page borrows Raycast's marketing language: near-black canvas, hairline 1px borders, a tight surface ladder, one white pill CTA, and generous section rhythm. Color comes from Tokyo Night: blue carries action, purple carries tags, cyan carries code, and green/yellow/red are reserved for diff and status semantics.

The terminal survives as a motif, not a mechanic: one hero card, one diff panel inside the featured project, and a `$` prompt wherever machine output is shown. Mood: quiet, technical, credible, a little nocturnal.

## 2. Color Palette & Roles

```
--color-canvas:          #0d0e14   /* page */
--color-canvas-soft:     #10111a   /* inset code/diff panels */
--color-surface:         #13141d   /* cards, nav pill */
--color-surface-2:       #191b27   /* hover */
--color-surface-3:       #202232   /* active palette row */

--color-hairline:        #232534   /* 1px borders */
--color-hairline-strong: #2f3245   /* stronger borders, dialogs */

--color-ink:             #c0caf5   /* headings, active text */
--color-body:            #a9b1d6   /* body text */
--color-mute:            #7f87a8   /* secondary text */
--color-dim:             #565f89   /* metadata, comments */

--color-blue:            #7aa2f7   /* primary accent, links, focus */
--color-cyan:            #7dcfff   /* inline code */
--color-purple:          #bb9af7   /* tags */
--color-green:           #9ece6a   /* add, success, prompt */
--color-yellow:          #e0af68   /* changed, warnings, drafts */
--color-orange:          #ff9e64   /* language dots */
--color-red:             #f7768e   /* removed, errors */
```

Rules: blue is the only action color. Purple marks taxonomy (tags), never buttons. Green/yellow/red appear only on diff numbers, status chips, and prompt glyphs. No gradients except the faint radial washes behind the hero and featured card.

## 3. Typography Rules

- **Sans:** Inter (400/500/600). Headlines, body, nav, buttons. Tight tracking on display: `-0.03em` to `-0.04em`.
- **Mono:** JetBrains Mono (400/500/700). Prompts, metadata, dates, chips, diff tables, code, section indexes.
- Hero name: 52px mobile / 76px desktop, weight 600.
- Section titles: 30px mobile / 40px desktop, weight 600.
- Body: 15px / 1.6. Reading view: 14px / 1.75.
- Meta and eyebrows: 10–12px mono, uppercase eyebrows tracked `0.16em–0.2em`.

## 4. Component Stylings

**Buttons**
- Primary: white/ink fill (`--color-ink`), canvas text, fully rounded pill, 13px/500. Hover: pure white.
- Secondary: transparent fill, 1px `--color-hairline-strong`, body text. Hover: blue border, ink text.
- Tertiary: mono text link with `↗`.

**Cards**
- `--color-surface`, 1px `--color-hairline`, radius 12px. Hover: `--color-hairline-strong` + `--color-surface-2`. No shadows except the hero/dialog elevation.

**Chips / tags**
- Fully rounded, 1px border, mono 10px. Topics use neutral hairline + dim text; statuses use tonal washes (`green/30` border + `green/5` fill).

**Terminal / diff panels**
- `--color-canvas-soft`, 1px hairline, mono 11–12px. Prompt `$` in green, command in ink, output in mute, cursor as a blinking blue block. Diff columns: area (body), `+new` green, `-gone` red, `~changed` yellow.

**Nav**
- Fixed 64px bar, transparent until scroll, then `canvas/85` + backdrop blur + hairline bottom. Wordmark `wiyw` mono, path `~/greyson` dim. Command button: hairline pill with `⌘K` kbd.

**Command palette (⌘K)**
- Centered 12vh from top, max-width 36rem, `--color-surface` panel, `--color-hairline-strong` border, radius 12px. Input row with blue `›`. Grouped results (Navigate / Projects / Writing / Elsewhere), active row `--color-surface-3` with blue icon tile. Footer key hints in dim mono.

**Writing rows**
- Full-width button rows separated by hairlines. Date in mono dim (desktop), title ink, summary mute, tags dim. Hover: surface fill, title turns blue.

## 5. Layout Principles

- Container: 72rem max, 24px gutters, 32px on desktop.
- Sections: 64px vertical padding mobile, 96px desktop, separated by 1px hairlines.
- Hero: two columns on `lg` (copy / terminal card), single column below.
- Featured project: two columns on `lg` (copy / diff panel), diff below copy on mobile.
- Grids: project cards 2-up on `md`; about 2-up on `lg`.
- Radius ladder: 6px controls, 12px cards/dialogs, full pills.

## 6. Depth & Elevation

Flat by default: border + tonal shift only. The surface ladder is `canvas → canvas-soft → surface → surface-2 → surface-3`. Elevation is reserved for the hero terminal card and overlays (palette, post reader): large soft black shadows, 1px strong hairline, backdrop blur on the scrim. No glows, no scale-on-hover.

## 7. Do's and Don'ts

**Do**
- Keep one accent for action and let Tokyo Night syntax colors do the rest.
- Use mono for anything that reads as data: dates, diffs, prompts, indexes, chips.
- Show real content: real diff numbers, real firmware versions, real repo names.
- Use 1px hairlines and tonal surfaces to separate, not shadows.
- Preserve the prompt motif in exactly three places: hero, featured diff, footer hint.

**Don't**
- Rebuild the whole site as a fake shell; the terminal is seasoning.
- Mix in a third typeface.
- Use blue and purple interchangeably, or put purple on interactive controls.
- Add light-mode sections, gradients beyond the faint radial washes, or drop shadows on cards.
- Hardcode scores or activity that the GitHub API already provides.

## 8. Responsive Behavior

- Nav links collapse under `md`; the `⌘K` button remains.
- Hero terminal card stacks below the copy; the radial wash is clipped by `overflow-hidden`.
- Diff tables and code scroll horizontally rather than wrapping.
- Writing rows drop the date column under `md` and keep title/summary/read affordance.
- Post reader goes full-bleed-ish: 16px page gutters, 20px card padding, sticky header.

## 9. Agent Prompt Guide

Bias: near-black `#0d0e14` canvas with `#c0caf5` ink, Tokyo Night accents led by `#7aa2f7` blue, Inter headlines and JetBrains Mono for all machine/data surfaces, 1px hairline borders, 12px card radius, white pill CTA, terminal as a motif in hero and featured diff only, `⌘K` palette as the interaction signature, jb-research as the hero project.

Reject: full-screen shell emulators, neon glows, gradient text, glassmorphism, multi-typeface mixing, purple action buttons, light-mode intrusions, fabricated metrics.
