---
name: Psalms Coffee
description: Dark luxury psalter for a faith-rooted coffee house
colors:
  deep-black: "#0B0907"
  espresso: "#1A120C"
  espresso-roast: "#24180F"
  warm-ivory: "#F1EADC"
  vellum: "#E7DCC7"
  ink: "#1D1510"
  ink-soft: "#5B4A3C"
  antique-gold: "#B08D57"
  gilt-highlight: "#C9A76E"
  gold-ink: "#6E532C"
  on-dark: "#EFE7D8"
  on-dark-soft: "#B5A893"
typography:
  hero:
    fontFamily: "Bodoni Moda, Didot, Georgia, serif"
    fontSize: "clamp(4rem, 13.5vw, 11rem)"
    fontWeight: 400
    lineHeight: 0.86
    letterSpacing: "-0.04em"
  display:
    fontFamily: "Bodoni Moda, Didot, Georgia, serif"
    fontSize: "clamp(2.75rem, 6.4vw, 5.5rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.025em"
  item:
    fontFamily: "Bodoni Moda, Didot, Georgia, serif"
    fontSize: "clamp(1.9rem, 3.4vw, 2.9rem)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  label:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "0.74rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.2em"
rounded:
  none: "0px"
spacing:
  gutter: "clamp(1.25rem, 4.5vw, 4rem)"
  section: "clamp(5.5rem, 12vw, 10.5rem)"
  max: "1360px"
components:
  button-primary:
    backgroundColor: "{colors.antique-gold}"
    textColor: "{colors.deep-black}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 1.6rem"
    height: "3.25rem"
  button-primary-hover:
    backgroundColor: "{colors.gilt-highlight}"
  button-line:
    textColor: "{colors.on-dark}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 1.6rem"
    height: "3.25rem"
---

# Design System: Psalms Coffee

## Overview

**The Coffee-House Psalter.** The site reads like an illuminated book of psalms laid on an espresso bar. Scripture is the structure, not decoration: every section answers to a cited verse, the story opens with a gilt drop cap, and the signature drinks (Love, Grace, Kindness, Manna) form an index, each paired with its psalm. Deep black and espresso grounds alternate with warm ivory vellum; antique gold is used sparingly, like gilding. No cards, no rounded boxes. Hairlines, measure and photography carry the page.

## Colors

### Primary
- **Antique Gold** `#B08D57`: the gilding. Primary action, hairline rules on dark, verse numbers, scripture citations on dark.
- **Gilt Highlight** `#C9A76E`: italic scripture phrases on dark, hover fill of the gold button.
- **Gold Ink** `#6E532C`: gold's role on ivory (citations, drop cap, italic accents). It passes 4.5:1 on both ivory and vellum.

### Neutral
- **Deep Black** `#0B0907`: hero, atmosphere, footer, header when solid.
- **Espresso** `#1A120C` / **Espresso Roast** `#24180F`: the Signatures and Visit grounds.
- **Warm Ivory** `#F1EADC` / **Vellum** `#E7DCC7`: the light sections (Story, Menu / Community).
- **Ink** `#1D1510`, **Ink Soft** `#5B4A3C`: text on ivory. **On Dark** `#EFE7D8`, **On Dark Soft** `#B5A893`: text on dark.

### Named Rules
- **The Gilding Rule.** Gold never fills a region. It appears as a rule, a citation, a drop cap, an italic phrase, or the single primary button in a view.
- **The Alternation Rule.** Sections alternate dark and ivory, in this order: hero (black), story (ivory), signatures (espresso), menu (ivory), room (black), community (vellum), visit (espresso roast), footer (black).
- **The Grade Rule.** All editorial photography takes `--grade: sepia(.14) saturate(.88) contrast(1.03)` so stock reads as one shoot.

## Typography

Bodoni Moda (variable, optical sizes, self-hosted) for display and item names; Hanken Grotesk (variable, self-hosted) for text and uppercase labels.

### Hierarchy
- Hero: 4–11rem, -0.04em, line-height .86.
- Display (section heads): 2.75–5.5rem, -0.025em.
- Item names (signatures): 1.9–2.9rem; menu dishes 1.45–1.7rem.
- Body: 1.0625rem / 1.65; prose measure ≤ 36rem.
- Labels/nav/buttons: 0.7–0.78rem, weight 600, tracking .18–.22em, uppercase.
- Citations (`cite`): 0.7–0.72rem uppercase, tracking .2em, gold.

### Named Rules
- **The Scripture Voice Rule.** Italic Bodoni is reserved for words drawn from Scripture or the psalm theme ("and see.", "an offering.", "Be still.", "in unity."). Generic headings ("The Signatures", "The Menu") stay roman.
- **Citation after, never before.** A verse reference follows its quotation. Nothing sits above a heading as a label (no eyebrows or kickers).

## Layout

12-column logic within a 1360px wrap and a fluid gutter. Sections breathe at `clamp(5.5rem, 12vw, 10.5rem)` vertically. The hero takes the full viewport (100svh), with content anchored bottom-left and a hairline status bar. Story and Signatures use asymmetric two-column splits. The Room is an overlapping collage on a 12-column grid. Breakpoints: 1100px (burger replaces the inline nav), 900px (single column; signature photos move inline), 560px (compact).

## Elevation & Depth

Flat by default. Depth comes from overlap (the story plates and the room collage) and a single soft drop shadow on light-ground photos: `0 30px 60px -30px rgba(29,21,16,.45)`. On dark grounds, photos sit flush with a 1px gold hairline inset.

## Shapes

Square corners throughout (0px). The only round elements are the open/closed status dot and the Instagram glyph. The room facts use rotated 5px gold diamonds as bullets.

## Components

### Buttons
- **Gold** (primary): gold fill, black uppercase label; on hover a lighter gilt sweeps in from the left; the arrow nudges 4px.
- **Line**: 1px gold-tinted border on dark; turns gold on hover.
- **Ghost**: text with a 1px underline that contracts on hover.

### Navigation
Fixed masthead: transparent over the hero, solid black with a gold hairline after 40px of scroll, and hidden while scrolling down (it returns on scroll up or focus). Below 1100px a "Menu" burger opens a full-screen black drawer with large Bodoni links that rise in, plus the verse, live hours and CTAs. The drawer has a focus trap, closes on Esc, and locks body scroll.

### Feature Index (signature component, currently "Be Mine")
The current feature menu as an index: lowercase roman numerals in gold italic, a Bodoni name (a button), the price in gold, a short line and a psalm with its citation. On desktop a sticky stage reveals each drink's photo with a 1.1s clip-path wipe as its name is hovered, focused or scrolled to centre. On mobile each item shows its own photo inline. When the feature menu changes, swap the items and keep the pairing of each drink with a real psalm.

### Menu rows
A photo (5.25×6.5rem; 4.25rem on mobile), a Bodoni name, a dotted gold leader and the price, separated by hairlines in two columns. Items without a meaningful photo (water, juice box, merchandise) use the `dish--plain` text row rather than filler imagery. Tabs (Coffee / Non-Coffee / Pastry / Kids / Retail) filter rows, with arrow-key navigation. Names and prices come verbatim from the owner's menu; names are set in title case.

### Status
A live open/closed indicator computed in America/Los_Angeles time: a pulsing sage dot when open, terracotta when closed. Today's row is highlighted in the hours table.

## Do's and Don'ts

### Do:
- Pair every new drink or section with a real psalm citation (KJV).
- Keep gold to gilding; let black, espresso and ivory carry the area.
- Use dark, low-key, warm photography, graded with `--grade`.
- Keep scripture italic and everything else roman.

### Don't:
- Don't add cards, rounded containers, gradients on text or glassy blur.
- Don't put labels or eyebrows above headings.
- Don't invent prices, founding dates or testimonials. The owner supplies facts.
- Don't use photos that show another café's branding.
