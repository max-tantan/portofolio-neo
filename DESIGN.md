# Design Direction — `portofolio-neo`

**Design Read:** Reading this as: Creative developer portfolio for clients and recruiters, in a neo-brutalist pastel zine style, dial `ENERGY 3 / RHYTHM 2 / MOTION 2`.

## Dials

- **ENERGY 3 (Bold):** Thick `3px` ink borders, hard offset shadows, uppercase display headings, and a 3D interactive hero give the portfolio an unmistakable zine/playground voice.
- **RHYTHM 2 (Balanced with breaks):** Sections alternate between split hero, full-bleed marquee bands, 2-column about, asymmetric skills grid, featured-plus-grid projects, numbered timeline, and asymmetric contact.
- **MOTION 2 (Purposeful interaction):** Interactive physics (`MagnetName`, `TiltCard` on project cards, `Magnetic` CTAs, `Hero3D`/`Sidebar3D`) reward exploration while informational sections (`About`, `Skills`) stay grounded and `prefers-reduced-motion` is respected.

## One-Line Reasons (R-31)

- **Palette (R-29):** 3 core pastel surfaces (`--pink` `#ffc8dd`, `--mint` `#a8e6cf`, `--sky` `#a0d2f0`) + 1 accent (`--butter` `#ffe08a`) on `--cream` (`#fff8f0`) and `--ink` (`#1a1a2e`) preserve high-contrast readability with playful zine warmth.
- **Typography (R-06):** `Archivo Black` carries loud poster headings, `Space Grotesk` keeps body copy readable, and `Space Mono` uppercase tags act as printed zine index stamps/metadata.
- **Layout & Hierarchy (R-05, R-14):** `Projects` leads with a full-width featured split card above a 2-column grid, and `Skills` gives the primary stack card a 2-column lead span so not every card has identical weight.
- **Motion (R-19):** Tilt and hover rotation are scoped to `Projects` cards (the primary portfolio artifacts) rather than stacked on every informational card.
