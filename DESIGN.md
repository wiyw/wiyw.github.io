# wiyw.github.io

Design record for Greyson's portfolio. Pixel-art deep space, Tokyo Night at the edges, pixel type everywhere.

## 1. Direction

- **Product.** A portfolio for Greyson (wiyw): iOS firmware reverse engineering, patch diffing and CVE work, with Linux ricing on the side.
- **Character.** Exact, nocturnal, quietly playful.
- **World.** A deep-space observatory run from a terminal: a black hole, a Milky Way band, star fields, IPSW archives.
- **Moments.** The pixel black hole in the hero, the jb-research diff panel, and the interactive console in About.
- **Signature.** The four-point pixel star, beside section indexes and the hero role line.

## 2. Visual Theme & Atmosphere

A pixel-art space site rendered with restraint. Near-black ink canvas, a drifting star field with a dust band and the occasional meteor, chunky warm accretion colors only inside the hero's black hole canvas. Chrome stays quiet: 1px hairlines, square corners, mono metadata, one blue accent. Every word is set in a pixel face; the joke is in the pixels, not in the copy.

## 3. Color

```
--color-canvas:          #07070d   /* deep space */
--color-canvas-soft:     #0b0b14   /* inset panels */
--color-surface:         #0f1019   /* cards */
--color-surface-2:       #161726   /* hover */
--color-surface-3:       #1e2032   /* active palette row */

--color-hairline:        #22243a
--color-hairline-strong: #303352

--color-ink:             #e6e9f5   /* headings, active text */
--color-body:            #a9b1d6   /* body */
--color-mute:            #828bb0   /* meta, captions, labels */

--color-blue:            #7aa2f7   /* the one accent */
--color-amber:           #ffb86b   /* accretion, inside the canvas only */

--color-green:           #9ece6a   /* additions, success, prompt */
--color-yellow:          #e0af68   /* changed, warning, draft */
--color-red:             #f7768e   /* removals, errors */
```

One ink-tinted neutral ramp, three text roles, one blue accent. Warm hues appear only inside the black hole artwork; green/yellow/red in chrome are semantic. No hue gradients on surfaces, no glow, no violet.

## 4. Type

All text is pixel type. Three faces, each with a job:

- **Pixelify Sans** (400/500) - body, nav, buttons, prose, card copy.
- **VT323** (400) - mono: prompts, dates, diffs, tags, code, terminal, metadata.
- **Silkscreen** (400) - display only: wordmark, hero name, section indexes, stack group labels.

Scale after the pixel pass: 12-13 micro, 14 mono, 15 small, 16 prose, 17 body, 20 lead, 24-30 card titles, 34 section titles, 64 hero name. No negative tracking anywhere: pixel faces set their own rhythm. Weights 400-500, 600 rare.

## 5. Components

- **Buttons.** Primary: ink fill, canvas text, 2px radius, a hard 3px offset shadow in `hairline-strong` that presses down on click. Secondary: transparent, 1px `hairline-strong`, 2px radius. No pills.
- **Cards.** `surface`, 1px `hairline`, 2px radius. Hover: `hairline-strong` + `surface-2`, 2px lift. No shadows on cards; overlays keep one neutral shadow.
- **Window chrome.** Square traffic-light dots, mono path title.
- **Pixel star.** 4px squares in a plus, blue, 12px total; beside section indexes and the hero role line.
- **Black hole card.** Window chrome, a 120x120 pixel canvas scaled crisply, footer with `$ ./blackhole --pixel` and the grid size. Warm accretion disk on a black event horizon; a blue galaxy spiral in the corner.
- **Diff panel.** `canvas-soft` inset, mono, area / +new / -gone / ~changed, tabular, semantic colors, plus the change-mix bar.
- **Console.** Interactive terminal in About: `help`, `ls`, `cat <file>`, `neofetch`, `projects`, `writing`, `whoami`, `clear`, with `↑`/`↓` history.
- **Stack.** Four grouped columns (languages, reverse engineering, systems, web) on a hairline rule, group label in Silkscreen blue, items in body type.
- **Nav.** Fixed 64px bar, transparent until scroll, then `canvas/85` + blur + hairline. Pixel wordmark, mono path, `⌘K` keycap.
- **Command palette.** `surface`, `hairline-strong`, 2px radius, grouped Navigate / Projects / Writing / Elsewhere, active row `surface-3` with a 1px inset highlight.

## 6. Layout

- 72rem container, 24px gutters, 32px on desktop.
- Sections separated by hairlines, 64px vertical padding mobile, 96px desktop.
- Hero: copy left, black hole card right on `lg`, stacked below; fills the first screen.
- Work: featured card, then a wide lead project card and five compact cards (three at 2 columns, two at 3).
- Writing rows, then Stack, then About (copy + console left, GitHub card right), then Contact.
- Radius ladder: 0-2px everywhere; only dots stay round.

## 7. Motion

One curve: `cubic-bezier(0.22, 1, 0.36, 1)`, 150ms default. The background is a tilted Milky Way band with a warm bulge and dust rifts that zooms in as you scroll, under three parallax star layers, cross stars and occasional shooting stars; the hero accretion disk rotates slowly. In light mode the band is a paper-toned wash with ink constellation lines instead of a dark band, so body text keeps its contrast. Both canvases pause when the tab is hidden and render one static frame under `prefers-reduced-motion`. Hover is a color or surface step (cards lift 2px); the primary button presses into its shadow; the palette and reader fade and rise 6px. No parallax on content, no tilt, no blinking cursors.

## 8. Responsive

- Nav links collapse under `md` into a full-screen menu; the `⌘K` button stays.
- Hero stacks copy above the black hole card.
- Work grid collapses to one column; the diff panel drops below its copy.
- Stack groups go 4 → 2 → 1 columns.
- Writing rows drop the date column under `md`.
- The reader keeps a sticky header.

## 9. Do / Don't

**Do**
- Keep the pixel language in the type, the art and the small marks; keep the reading surfaces calm.
- Use mono for anything that reads as data.
- Show real content: real diff numbers, firmware versions, repo names.
- Separate with hairlines and surface steps, not shadows.

**Don't**
- Turn the page into an 8-bit game: no chunky borders on every box, no pixel gradients.
- Mix a non-pixel typeface in.
- Put warm accretion colors in the chrome.
- Add hue gradients, glow, or gradient text.
- Hardcode GitHub data the API already provides.

## 10. Agent Prompt Guide

Bias: near-black `#07070d` canvas with a drifting pixel star field and meteors, ink `#e6e9f5`, three text roles from one ramp, one blue `#7aa2f7` accent, Pixelify Sans body, VT323 mono, Silkscreen display only, 1px hairlines, 2px corners, hard-offset primary buttons, a warm pixel black hole as the hero moment, pixel stars as the signature, jb-research featured, geohunt led, Inversion Studios and its projects included, plus a grouped Stack section.

Reject: non-pixel fonts, violet gradients, neon glow, glassmorphism, emoji icons, fabricated metrics, looping decorative motion outside the space canvases.
