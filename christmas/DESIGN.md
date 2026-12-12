# Design System: 12 Days to Best Christmas

## Palette
- `--pine-night`: `#12231b` (Primary deep backdrop & desktop surround)
- `--pine-deep`: `#1b3428` (Active pills, HUD meter container, selected movie chips)
- `--pine-mid`: `#274838` (Active tile borders & focus accents)
- `--linen`: `#faf5ea` (Primary card, sheet, and HUD surface)
- `--linen-warm`: `#f2e9d8` (Secondary surface, riddle block, filter pills)
- `--linen-edge`: `#dfd2ba` (Hairline borders)
- `--ink`: `#1e241f` (Primary text on linen)
- `--ink-muted`: `#525d55` (Secondary captions & placeholders)
- `--cranberry`: `#a8323a` (Primary CTA & featured bar pin)
- `--gold`: `#d99b26` (Focus ring, star meter fill, avatar/pin borders)

## Typography
- **Display:** `Playfair Display` (self-hosted variable woff2 in `assets/fonts/`)
- **Body:** `DM Sans` (self-hosted variable woff2 in `assets/fonts/`)
- **Numerals:** `font-variant-numeric: tabular-nums` on all star counts and progress meters

## Layout & Components
- **Mobile-first shell:** `100dvh`, `max-width: 480px` centered frame
- **Screens:** Golden Gates Puzzle -> Starter Credit Onboarding -> Full-Bleed Illustrated Snowy Village Map with Floating HUD, Landmark Pins, and Bottom-Sheet Searchable Directory
- **Iconography:** Custom inline SVGs (`stroke-width="2.1"`, round caps/joins)
