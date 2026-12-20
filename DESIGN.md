---
name: Robert Youshock Portfolio & Design System
description: Broadcast motion design, generative AI workflows, and technical design systems
colors:
  primary: "#1B3B8C"
  primary-bright: "#1E47A8"
  primary-deep: "#102458"
  accent-gold: "#FBBF24"
  accent-gold-deep: "#F59E0B"
  accent-gold-light-text: "#92400E"
  secondary-blue: "#3B82F6"
  secondary-blue-text: "#93C5FD"
  secondary-blue-light-text: "#1E40AF"
  tertiary-indigo: "#6366F1"
  tertiary-indigo-deep: "#312E81"
  tertiary-indigo-text: "#A5B4FC"
  tertiary-indigo-light-text: "#3730A3"
  neutral-bg: "#0B0F1A"
  neutral-surface: "#131A2B"
  neutral-fg: "#EEF2FF"
  neutral-body-soft: "#D6DDF0"
  neutral-mute: "#A3B0CC"
  neutral-line: "rgba(238, 242, 255, 0.14)"
  neutral-line-strong: "rgba(238, 242, 255, 0.36)"
  light-bg: "#F2F5FC"
  light-surface: "#FFFFFF"
  light-frame: "#E4EAF6"
  light-fg: "#0D1321"
  light-body-soft: "#263147"
  light-mute: "#45516B"
  light-line: "rgba(13, 19, 33, 0.12)"
  light-line-strong: "rgba(13, 19, 33, 0.34)"
  on-brand: "#FFFFFF"
  frame-dark: "#E4E8F5"
  scrollbar-dark: "#334166"
  scrollbar-light: "#94A3B8"
  rec-beacon: "#FF4D4D"
  live-status: "#22C55E"
  live-status-light: "#15803D"
typography:
  display:
    fontFamily: "'Bricolage Grotesque', 'Outfit', sans-serif"
    fontSize: "clamp(56px, min(15.7vw, 27vh), 330px)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  display-xl:
    fontFamily: "'Bricolage Grotesque', 'Outfit', sans-serif"
    fontSize: "clamp(48px, 6.4vw, 96px)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "'Bricolage Grotesque', 'Outfit', sans-serif"
    fontSize: "clamp(32px, 5vw, 88px)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.04em"
  headline-md:
    fontFamily: "'Bricolage Grotesque', 'Outfit', sans-serif"
    fontSize: "clamp(28px, 4.8vw, 72px)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.038em"
  title-lg:
    fontFamily: "'Bricolage Grotesque', 'Outfit', sans-serif"
    fontSize: "clamp(28px, 3.2vw, 48px)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.035em"
  title:
    fontFamily: "'Manrope', sans-serif"
    fontSize: "clamp(22px, 2.5vw, 40px)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body-lg:
    fontFamily: "'Manrope', sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  body:
    fontFamily: "'Manrope', sans-serif"
    fontSize: "clamp(16px, 1.35vw, 19px)"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  label:
    fontFamily: "'Hanken Grotesk', 'Manrope', sans-serif"
    fontSize: "clamp(12px, 0.95vw, 15px)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.04em"
  label-sm:
    fontFamily: "'Manrope', sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "normal"
  mono:
    fontFamily: "ui-monospace, 'SFMono-Regular', Menlo, monospace"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.06em"
rounded:
  xs: "4px"
  sm: "8px"
  md: "18px"
  lg: "24px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "36px"
  xl: "clamp(20px, 5vw, 72px)"
components:
  button-primary:
    backgroundColor: "{colors.neutral-fg}"
    textColor: "{colors.neutral-bg}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
  button-pill:
    backgroundColor: "transparent"
    textColor: "{colors.neutral-fg}"
    rounded: "{rounded.pill}"
    padding: "0 18px"
  card-interactive:
    backgroundColor: "rgba(238, 242, 255, 0.05)"
    textColor: "{colors.neutral-fg}"
    rounded: "{rounded.lg}"
    padding: "36px 36px 40px"
  card-brand:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-brand}"
    rounded: "{rounded.lg}"
    padding: "30px 30px 32px"
---

# Design System: Robert Youshock — Cobalt Nocturne

## Overview

**Creative North Star: "The Broadcast Control Room — Election Night Edition"**

This system reflects the intersection of live broadcast motion design, computational data visualization, and generative AI tool-building. Rooted in deadline-driven television graphics across 64 stations (including the TEGNA Election 2024 package) and custom internal newsroom pipelines, the visual language trades generic dark-mode glows for authoritative ultramarine broadcast surfaces, crisp archival daylight mode, and warm gold signal accents.

- **Dark Mode — Cobalt Nocturne:** Deep midnight navy canvas (`#0B0F1A`) with elevated slate-navy surfaces (`#131A2B`), crisp cool-white ink (`#EEF2FF`, 17.11:1), network cobalt hero/CTA blocks (`#1B3B8C`, 10.24:1 with white text), and Election Gold accents (`#FBBF24`, 11.46:1 on canvas, 6.13:1 on cobalt).
- **Light Mode — Cobalt Daylight:** Cool archival paper canvas (`#F2F5FC`), crisp white elevated cards (`#FFFFFF`), deep navy ink (`#0D1321`, 16.99:1), slate-navy muted metadata (`#45516B`, 7.28:1), burnished amber text accent (`#92400E`, 6.50:1+), and the same authoritative `#1B3B8C` cobalt hero and CTA anchors.
- **Theme Transitions:** Switching `data-theme` blooms radially from `#theme-toggle` via `document.startViewTransition` (honoring `prefers-reduced-motion: reduce`).

---

## Colors

### Brand & Signal
- **Broadcast Cobalt** (`#1B3B8C`): Hero canvas, hot metric card, current-role card, and CTA anchor (`10.24:1` AAA with `#FFFFFF`).
- **Cobalt Highlight** (`#1E47A8`) & **Cobalt Deep** (`#102458`): Controlled tonal ends of the brand linear gradient (`8.33:1` and `14.84:1` AAA with `#FFFFFF`).
- **Election Gold** (`#FBBF24`) & **Gold Deep** (`#F59E0B`): Signature lightning bolt, selection highlight, focus rings on dark/brand surfaces, scrubber fill, and hover accents (`11.46:1` on `#0B0F1A`, `6.13:1` on `#1B3B8C`).
- **Light-Mode Gold Text** (`#92400E`): High-contrast burnished amber for text, eyebrows, and labels on light paper (`6.50:1` AA on `#F2F5FC`, `7.09:1` AAA on `#FFFFFF`).
- **Network Blue** (`#3B82F6` / text `#93C5FD` dark / `#1E40AF` light) & **Telemetry Indigo** (`#6366F1` / deep `#312E81` / text `#A5B4FC` dark / `#3730A3` light): Structural spectrum accents, data tags, and active card borders.
- **REC Beacon** (`#FF4D4D`): Live timecode indicator dot inside the floating monitor HUD.

### Neutrals
- **Dark Canvas** (`#0B0F1A`), **Dark Surface** (`#131A2B`), **Dark Ink FG** (`#EEF2FF`), **Dark Body Soft** (`#D6DDF0`), **Dark Muted** (`#A3B0CC` — `8.78:1` AAA on `#0B0F1A`).
- **Light Canvas** (`#F2F5FC`), **Light Surface** (`#FFFFFF`), **Light Ink FG** (`#0D1321`), **Light Body Soft** (`#263147`), **Light Muted** (`#45516B` — `7.28:1` AAA on `#F2F5FC`).
- **Mat Frame** (`#E4E8F5` dark / `#E4EAF6` light): Gallery mat around the framed hero card.

### Named Rules
1. **The Broadcast Cobalt Rule.** Hero, featured stat card, active-role card, and CTA blocks use solid or linear-gradient Cobalt/Indigo backing (`#1E47A8 → #1B3B8C → #312E81 → #102458`) with crisp `#FFFFFF` text (`8.33:1` to `14.84:1` AAA) — never place white text over bright yellow-gold stops or hazy floating radial blobs.
2. **The WCAG AA/AAA Contrast Rule.** All readable body, muted, metadata, and link text meets or exceeds `4.5:1` (targeting `7:1+` AAA) in both dark and light modes.
3. **The Solid-Text Rule.** Headings, project rows, and case-study titles use crisp solid colors that shift cleanly on hover/focus — no `background-clip: text` gradient fills.
4. **The Neutral-Depth Rule.** All elevation shadows use neutral dark tones (`rgba(0,0,0,...)` in dark mode, `rgba(13,19,33,...)` in light mode) with offset + soft blur — no colored glow halos.
5. **The First-Paint Visibility Rule.** Hero lockup and section headings render legible immediately without `opacity: 0` traps or clipping during load.

---

## Typography

- **Display:** `Bricolage Grotesque` (fallbacks: `Outfit`, `sans-serif`) — tight block headlines, bold 700.
- **Title / Body:** `Manrope` (fallbacks: `sans-serif`) — calm geometric prose, `line-height: 1.6`, measure `65ch`.
- **Italic / Label:** `Hanken Grotesk` (fallbacks: `Manrope`, `sans-serif`) — expressive italic subheadings and labels.
- **Mono / Telemetry:** `ui-monospace, 'SFMono-Regular', Menlo, monospace` — SMPTE timecode HUD and tabular metadata (`>= 11.5px`).

---

## Layout & Shapes

- Fluid container capped at `1200px` (`--pad: clamp(20px, 5vw, 72px)` on subpages; `1700px` max on wide homepage bands).
- **Playground Grid (`.play`):** 2-column grid with an automatic full-width split feature layout for an odd trailing card (`:last-child:nth-child(odd)`) so no empty slot ever orphans on desktop.
- **Shapes:** Full pills (`999px`) for buttons/nav/badges; `24px` (`--r-lg`) for primary cards & hero; `18px` (`--r-md`) for monitors, thumbnails & sub-cards; `8px` (`--r-sm`) for focus rings & tech tags; `4px` (`--r-xs`) for telemetry chips & progress bars.
- **Touch Targets:** Minimum `44×44px` hit box on every button, link, nav anchor, pill, and theme toggle.

---

## Elevation & Browser Surfaces

- **Shadows:** `--shadow-sm`, `--shadow-md`, `--shadow-lg` — offset neutral shadows only.
- **Themed Browser Surfaces:** `::selection` (Election Gold `#FBBF24` + `#0B0F1A`), `caret-color`, `scrollbar-color`, `text-underline-offset: 0.22em`, `font-variant-numeric: tabular-nums` on counts, years, indexes, and timecode.
- **Reduced Motion:** Targeted suppression preserving instant state updates and subtle `120ms` feedback transitions — never a blunt `0.001ms` global kill.

---

## Do's and Don'ts

### Do
- Keep every color token synced between `index.html`, `_src/site.css`, `_src/build.py`, and `DESIGN.md`.
- Pair every theme toggle with `aria-pressed` and updated `meta[name="theme-color"]`.
- Use solid high-contrast accents for interactive hover states and `outline: 2px solid var(--accent-text)` for `:focus-visible`.

### Don't
- Don't place white text over `#FBBF24` or `#F59E0B` gold gradient stops.
- Don't use `background-clip: text` gradient fills on headings or links.
- Don't leave stray hardcoded hex colors outside `:root` and `[data-theme="light"]`.
- Don't use colored box-shadow halos on dark surfaces.
- Don't reference unloaded webfont families.
