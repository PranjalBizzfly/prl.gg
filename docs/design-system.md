# Design System

## Colour: derived from the logo

The PRL.gg mark is a gradient running **antique gold `#c19f37` → olive `#7f8a3a` → forest green `#17693f`**, and the wordmark is **deep forest `#072018`**. Both themes are built from those four colours.

| Theme | Character |
|---|---|
| **Light: "Ivory & Forest"** | Warm ivory canvas, white cards, deep-forest text and primary buttons, antique-gold accents |
| **Dark: "Forest Night & Gold"** | Near-black forest canvas, lifted forest cards, ivory text, an ivory primary button, warm gold highlights, light-green links |

Every colour is a CSS variable (`--c-*` in `src/app/globals.css`) that switches on `[data-theme]`. Tailwind utilities (`bg-surface`, `text-ink-900`, `text-emerald-700` …) map to those variables through `@theme inline`, so components never need `dark:` overrides.

### Tokens

| Token | Light | Dark | Use |
|---|---|---|---|
| `offwhite` (page) | #f7f5ef | #06110d | Page background |
| `surface` | #ffffff | #0c1a14 | Cards, inputs, menus |
| `surface-2` | #f0ede4 | #11231b | Muted panels |
| `line` / `line-soft` | #e3e0d5 / #eeebe2 | white 9% / 5% | Borders, dividers |
| `ink-900 / 700 / 500 / 400` | #0b1712 / #27342e / #56655d / #7b887f | #eef4f0 / #c3d1c9 / #93a69b / #71857a | Headings, body, secondary, muted |
| `forest-950…700` | #04150f → #0f3f2f | #030b08 → #19402f | Footer, CTA and security bands; demo result cards |
| `emerald-700 / 600` | #0f5a35 / **#17693f** (logo) | #7fdcac / #4fc98d | Links, icons, chart series |
| `emerald-100 / 50` | #d8ede0 / #edf6f0 | green 18% / 9% | Eyebrow pills, focus rings |
| `olive-500` | **#7f8a3a** (logo) | #a3ae55 | Gradient midpoint |
| `gold-700 / 500 / 100` | #7d6318 / **#c19f37** (logo) / #f4ebd2 | #e6cb78 / #cfac45 / gold 14% | Notices, step numbers, gold CTA |
| `primary` / `primary-fg` | #072018 / white | #e9f0ea / #072018 | Primary buttons (inverted in dark) |
| `danger` | #b42318 | #f97066 | Form errors |
| `mist` (fixed) | #d7e8de | #d7e8de | Text on forest bands in both themes |

### Signature gradient
`bg-brand` and `text-brand` reproduce the logo gradient. A lighter variant is used in dark mode. They are used **sparingly**: currently only the hero's "Smarter Redirects." line, to keep the look premium rather than loud.

### Contrast (WCAG 2.1, checked numerically)
All text and background pairs pass AA in both themes. For example: body text is 11.9:1 (light) and 12.2:1 (dark), links 7.6:1 and 11.6:1, secondary text 5.6:1 and 7.5:1, primary buttons 17.1:1 and 14.7:1, and the gold notice text 4.8:1 and 10.9:1.

### Exceptions by design
QR codes always render dark-on-white, because inverted QR codes scan unreliably.

## Theme switching
- `src/lib/theme.ts`: an inline `<head>` script applies the saved or system theme **before first paint**, so there is no flash.
- `ThemeToggle` (header on desktop and mobile) saves the choice in `localStorage` under `prl-theme`. Until a choice is made, the site follows the OS setting live.
- `theme-color` meta values: #f7f5ef (light) and #06110d (dark).
- The original wordmark files swap automatically: forest on light, white on dark and in the footer.

## Typography
Manrope 500–800 for display (−0.02em tracking, balanced wrapping), Inter for body (15–18px, 1.6–1.7 line height), system monospace for links and URLs.

## Shape, elevation, motion
Cards use a 22px radius, inputs 12px, and buttons are pills. `shadow-soft` and `shadow-lift` are theme-aware (deeper and outlined in dark). The brand easing is `cubic-bezier(.22,.68,.32,1)`. Theme changes cross-fade the background over 250ms, and all motion is disabled under `prefers-reduced-motion`.

## Utilities
`container-x`, `eyebrow`, `btn`, `btn-primary`, `btn-gold`, `btn-ghost`, `card`, `field`, `label`, `grid-bg`, `bg-brand`, `text-brand`.
