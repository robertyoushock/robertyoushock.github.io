<p align="center">
  <img src="assets/og.png" alt="Robert Youshock · Creative Technologist portfolio hero in Cobalt Nocturne" width="100%">
</p>

# robertyoushock.com

**Creative Technologist: Technical design · Design systems · Generative AI workflows.**

The personal portfolio and design system of Robert Youshock, Emerging Technologies Designer at TEGNA (Denver, CO). Rooted in broadcast motion design, computational data visualization, and maps, turning live newsroom deadlines and production bottlenecks into shipped automation tools, vendor beta pilots, and zero-cost web applications.

`Vanilla HTML · CSS · JS` · `Zero runtime dependencies` · `Zero framework bundle` · `WCAG AAA contrast` · `20/20 Impeccable audit` · `Cobalt Nocturne Dark & Light`

**[Explore the live site →](https://www.robertyoushock.com/)** · **[Read notes for AI agents →](https://www.robertyoushock.com/agents/)** · **[Design System Spec →](DESIGN.md)**

---

## The Broadcast Control Room — Election Night Edition

<p align="center">
  <img src="assets/work/tegna-elections-24/cover.webp" alt="TEGNA 2024 Election broadcast graphics package" width="100%">
</p>

A portfolio built around the precision of a live television control room: deep midnight-navy surfaces, authoritative broadcast cobalt anchors, warm Election Gold signals, and tactile interaction.

- **Condensed numbered navigation.** A compact floating bar (`RY · 1 Home · 2 About · 3 Work · 4 Contact`) with a sliding active highlight, pinned `44×44px` theme toggle, and zero horizontal scrolling on mobile (`390×844`).
- **Live availability indicator.** Pulsing green status dot (`#22C55E` on hero/dark, `#15803D` on light) signaling openness to new roles.
- **Tactile timeline scrubbing.** Moving the cursor horizontally across any desktop project row directly scrubs through that animation's stills in real time, accompanied by a gold-to-blue progress bar (`.pv-bar`) and live tabular SMPTE timecode HUD (`.pv-hud`). Active scrubbing pauses auto-play; resting for 1.2s resumes smooth cycling.
- **Touch-aware kinetic reels.** Mobile visitors receive scroll-driven frame cycling via `IntersectionObserver`, bringing broadcast motion to touch viewports without requiring hover.
- **Broadcast graphics at scale.** As a Motion Designer at TEGNA (2022–2025), Robert served as shift lead and final quality check for daily graphics deployed across 64 television stations, and led template design and animation for the nationwide 2024 Election package.

---

## Internal Enterprise Pipelines

<p align="center">
  <img src="assets/work/key-bridge-collapse/cover.webp" alt="Key Bridge collapse breaking news data visualization" width="100%">
</p>

Behind the broadcast graphics sits years of workflow automation, tooling, and pipeline engineering:

- **ExtendScript & JSX automation.** Custom After Effects, Photoshop, and Premiere scripts built to turn hours of repetitive production tasks into automated renders.
- **Gen-AI virtual-set pipeline.** An internal pilot turning generative AI imagery (Firefly & Imagen) into broadcast-ready virtual sets handed off to the 3D design team.
- **15-station beta pilot.** Run directly with Chyron's product engineering team to evaluate and roll out automated newsroom mapping tools across 15 pilot markets.
- **Enterprise confidentiality.** Internal TEGNA systems are documented with capability badges (`internal · TEGNA`) and transparent scope notes, keeping proprietary architecture protected while showing system depth.

---

## Independent Web Apps & Tools

<p align="center">
  <img src="assets/side/cairn.webp" alt="Cairn: plain-English US map boundary finder and extractor" width="100%">
</p>

Outside broadcast graphics and automation pipelines, Robert designs and ships zero-cost web tools:

- **[Our Places](https://eats.robertyoushock.com/?demo)** · `Cloudflare Pages + D1` · `Vanilla JS` · `SQLite` · `$0/month`  
  A phone-first collaborative place ranking and spatial shortlist app with offline mode and Wrapped-style story cards.  
  *[Code on GitHub →](https://github.com/robertyoushock/our-places-showcase)*

- **[Cairn](https://www.robertyoushock.com/cairn/)** · `Vanilla JS` · `MapLibre` · `Census & ArcGIS APIs` · `$0/month`  
  Find US map boundaries in plain English, check them on the map, and export clean files for Google Earth, GPS watches, or GIS software.  
  *[Code on GitHub →](https://github.com/robertyoushock/Cairn)*

- **[The Diet Coke Index](https://www.robertyoushock.com/fridgecig/)** · `Vanilla JS` · `Web App` · `$0/month`  
  A Bloomberg Terminal for Diet Coke — one tap, directions loaded, zero ads.  
  *[Code on GitHub →](https://github.com/robertyoushock/fridgecig)*

---

## The Design System — Cobalt Nocturne & Cobalt Daylight

<p align="center">
  <img src="assets/readme-dark.webp" alt="TEGNA Election 2024 case study in Cobalt Nocturne dark mode" width="49%">
  <img src="assets/readme-light.webp" alt="TEGNA Election 2024 case study in Cobalt Daylight light mode" width="49%">
</p>

The entire site runs on an authored, token-synced design system documented in [`DESIGN.md`](DESIGN.md) and verified **20/20** with `/impeccable audit` (`0` static and `0` live rendered detector findings across dark, light, mobile, and subpage viewports).

- **Dark Mode — Cobalt Nocturne:** Deep midnight-navy canvas (`#0B0F1A`), elevated slate-navy surfaces (`#131A2B`), crisp cool-white ink (`#EEF2FF`, `17.11:1`), Broadcast Cobalt anchors (`#1B3B8C`, `10.24:1` with white text), and Election Gold accents (`#FBBF24`, `11.46:1` on canvas).
- **Light Mode — Cobalt Daylight:** Cool archival paper (`#F2F5FC`), crisp white cards (`#FFFFFF`), deep navy ink (`#0D1321`, `16.99:1`), slate-navy muted metadata (`#45516B`, `7.28:1`), burnished amber text accent (`#92400E`, `6.50:1+`), and the same `#1B3B8C` cobalt hero and CTA anchors.
- **Circular bloom view transitions.** Toggling `data-theme` blooms radially from `#theme-toggle` via `document.startViewTransition` while honoring `prefers-reduced-motion: reduce`.
- **Architectural typography.** `Bricolage Grotesque` / `Outfit` display headers, `Hanken Grotesk` italic labels, `Manrope` body copy (`1.6` leading, `62–65ch` measure), and tabular `ui-monospace` telemetry (`>= 12px`).
- **Accessible by default.** Semantic landmarks, solid high-contrast hover states (zero gradient text), `outline: 2px solid var(--accent-text)` focus rings, `aria-pressed` theme toggle, `aria-current="location"` active nav, and `44×44px` touch targets.

---

## Built for Both Humans and AI Agents

- **`/agents/` page:** A dedicated summary ([`robertyoushock.com/agents/`](https://www.robertyoushock.com/agents/)) clarifying verified skills, resume numbers, and internal vs. public projects.
- **`/llms.txt`:** Plain-text markdown manifest for language model crawlers, indexed in [`robots.txt`](robots.txt).
- **Structured Schema.org Data:** JSON-LD metadata for `Person`, `CreativeWork`, and `SoftwareApplication` on every page.
- **Rich OpenGraph & Twitter Cards:** Updated `1200×630` Cobalt Nocturne `assets/og.png` preview with descriptive alt text.

---

## Local Development & Build

The codebase is entirely static with zero client-side dependencies. Subpages and metadata are built via a dependency-free Python script.

```bash
# Clone the repository
git clone https://github.com/robertyoushock/robertyoushock.github.io.git
cd robertyoushock.github.io

# Rebuild all 9 case studies, agents page, 404, sitemap, and _headers
python3 _src/build.py

# Preview locally with any static web server
python3 -m http.server 8000
# open http://localhost:8000
```

---

## Contact & Links

- **Website:** [robertyoushock.com](https://www.robertyoushock.com/)
- **Email:** [robertyoushock@gmail.com](mailto:robertyoushock@gmail.com)
- **LinkedIn:** [linkedin.com/in/robert-youshock-1ba979108](https://www.linkedin.com/in/robert-youshock-1ba979108/)
- **GitHub:** [github.com/robertyoushock](https://github.com/robertyoushock)
- **Resume:** [View Official Resume](https://drive.google.com/file/d/1pe5GCmHrd4w9osHMgBbQyYB7ftix2-LO/view)
