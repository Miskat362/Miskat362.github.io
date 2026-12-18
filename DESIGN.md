# Design system — Field Notebook

Direction for Miskat Ahmmed's portfolio. Mode: **Experience** — the work leads, the chrome recedes.
Character: precise, quiet, a little warm. World: a researcher's working notebook — paper, ink, hairlines, real figures.

Replaces the previous "galaxy" look (violet/cyan gradients, glass, glow, shooting stars). Content, copy,
project list, papers, certificates and section order are unchanged.

## Palette

| Token | Value | Use |
|---|---|---|
| `paper` | `#F7F4EE` | page ground |
| `paper-raised` | `#FCFAF5` | cards, image mats, quote blocks |
| `paper-sunken` | `#EFEAE1` | code, tables, inset panels |
| `ink` | `#1A1A17` | headings, primary text, solid buttons |
| `ink-secondary` | `#3D3A33` | body copy, lede |
| `ink-muted` | `#5F5B52` | meta, dates, captions |
| `rule` | `#DCD6C9` | hairlines, table rules, image borders |
| `accent` | `#A63A24` | link hover, one figure per viewport, focus ring |
| `accent-press` | `#8A2E1B` | pressed states |

Rules: one warm neutral ramp plus a single accent. No hue gradients on surfaces, no gradient text, no glass,
no colored glow or colored shadow, no decorative blur blobs. Category color-coding is gone — categories are
labels; color comes from project screenshots and certificate images.

Contrast: ink 15.9:1, secondary 10.3:1, muted 6.2:1, accent 5.9:1 on paper.

## Typography

| Role | Family | Size / line / tracking | Weight |
|---|---|---|---|
| Name (H1) | Newsreader | `clamp(3rem, 7vw, 5.5rem)` / 1.02 / −0.025em | 400 |
| Section (H2) | Newsreader | `clamp(1.875rem, 3.2vw, 2.75rem)` / 1.1 / −0.02em | 400 |
| Entry (H3) | Newsreader | 1.1875–1.5rem / 1.25 / −0.015em | 400–500 |
| Lede | IBM Plex Sans | 1.25rem / 1.6 | 400 |
| Body | IBM Plex Sans | 1.0625rem / 1.7, measure ≤ 66ch | 400 |
| Data / dates | IBM Plex Mono | 0.75rem / 1.4 / 0.04em, `tabular-nums` | 400–500 |

Rules: sentence case, never wide-tracked uppercase. Hierarchy from size and space, not weight or fill.
Italic only for paper titles. No negative tracking below 1.5rem. Mono is for code, data, dates and stack
names — never as a technical costume or a section label.

## Spacing and grid

- 4px base. Steps: 4 8 12 16 24 32 48 64 96 128.
- Page gutter `px-5 sm:px-8`; container 1120px; section rhythm `py-14 md:py-20 lg:py-24`.
- 12-column grid. Section headers are left-aligned with a hairline above; content sits below, not centered.
- Prose measure 62–68ch. Space above a heading exceeds space below it.
- **Surface budget: at most two card-like surfaces per viewport.** Images sit in single hairline frames; no
  nested cards, no equal-size card grids as page structure.

## Patterns

| Section | Pattern |
|---|---|
| Nav | flat bar, name left, links right, quiet CTA; hairline appears on scroll; active section underlined in accent with `aria-current`; no pill, no glass |
| Hero | left-aligned masthead; name in serif; one-sentence positioning; two actions max; research-status badge smooth-scrolls to `#research`; portrait in a hairline frame |
| About | prose column + definition list of facts with mono figures; no stat cards |
| Skills | ruled glossary: serif term left, comma-separated stack right |
| Projects | ruled index: 16:10 plate in cols 1–3, serif title and summary in cols 4–12, whole row is the link; first five shown with an editorial `Show all 11 projects` / `Show fewer` toggle |
| Research | citation entries: status and year in the margin, title / authors / venue / abstract / keywords |
| Certificates | contact sheet: 4:3 scan in a hairline frame, title/issuer/category/date beneath; long notes live in the lightbox |
| Experience | single-column ruled timeline, dates in a left mono column |
| Education | three records hung from their own rules |
| Contact | sign-off: statement, email as a large serif link with a 44px copy-email icon button (`Copied` confirmation for 2s), channels as labelled lines |
| Footer | copyright left; subtle `Sketch: On / Off` toggle next to `Back to top ↑` |
| Archive page | `#/certificates`: same sheet under its own H1 (cards H2), instant scroll-to-top with focus and title update, category filters as underlined text, bottom-ruled search with live count |
| Story-flow canvas | one continuous decorative ink thread weaving both margins and crossing between sections via a spring coil + sine wave, stepped PCB trace, heartbeat pulse, wide wave, double-helix braid, three ascending architectural steps, and a wide cross-page slingshot with a 360° loop-de-loop into a paper plane; scroll-drawn motifs (`{ }`, database cylinder, neural hub, convergence loss curve, contact-sheet grid, git commit graph, open book + graduation cap + knowledge tree); six faint floating sketches with spring cursor parallax on desktop; hidden only on `#/certificates` |

## Imagery

Plates carry the only colour beyond the accent. Project art for the older repos is drawn as ink-and-paper
diagrams (paper ground, ink linework, one seal-red element, 16:10) so it never pretends to be a screenshot;
newer projects use real UI captures cropped to their focal panel. Certificates are the original scans.

## Motion

- One authored moment (hero entrance) plus one ambient organic story-flow canvas behind the home view.
- The canvas is decorative and non-interactive, aligned to section positions with `ResizeObserver`, and
  hidden only on the archive route. A solid accent pen tip rides the leading edge of the scroll-drawn path.
- Breakpoints: `>= 1200px` full left↔right weaving path, large scroll-drawn motifs, floating opposite-side
  sketches and spring-damped cursor parallax (±12–15px, fine-pointer only); `768–1199px` clean right-gutter
  wave with compact motifs and pen tip, no floating sketches; `< 768px` 16px far-right gutter wave with
  pen tip and tiny gap micro-motifs.
- Transitions 140–180ms on color, underline, opacity; transform ≤ 2px. No looping animation.
- Link underline: 1px accent, grows from the left. `:focus-visible` 2px accent outline, 2px offset.
- Navigation and close controls are native 44px targets on touch; mobile menu exits before scrolling; route changes jump instantly.
- `prefers-reduced-motion` renders the complete static canvas for the current breakpoint (no pen animation or
  parallax) and shortens everything else to zero (including modal and menu transitions).

## Final state

All sections run on the tokens above. The transitional bridge (`galaxy.*`, `mist`, `line`, `surface`,
`shadow-glow`, `.glass`, `.glow-border`, `.text-gradient`) is deleted; both config and CSS now contain only
`paper`, `ink`, `rule` and `accent`. Detector advisories that remain by design: the warm paper background
(`cream-palette`) and em-dash density in the copy.
