# Brand Analysis

## Identity elements found on prl.gg

| Element | Value | Kept in rebuild |
|---|---|---|
| Name | PRL.gg, "Personal Redirect Link" | Yes |
| Tagline | Short Links. Smarter Redirects. Total Control. | Yes (homepage H1) |
| Mark | Rounded square, gold (#c19f37) → olive (#7f8a3a) → green (#17693f) gradient, white infinity-link with an arrow | Yes, as the original SVG |
| Wordmark | "PRL.gg" in deep forest (#072018); white variant | The icon is used with live text for crispness; wordmark files are kept in `public/brand` |
| Primary palette | Forest 950–700 (#04150f–#0e4433), Emerald 700–50 (#0b6b4e → #f0f9f5) | Yes, as identical tokens |
| Accent | Gold 700–100 (#8a6d1b → #f6edd4) | Yes, used sparingly (CTAs on dark, step numbers, highlights) |
| Neutrals | Ink 900–400, off-white #f7f5ef page background, line #e4e5de | Yes |
| Type | Manrope 500–800 (display), Inter 400–600 (body), system mono | Yes, via `next/font` (self-hosted at build time) |
| Shape | Radii 12/16/22/30px, soft layered shadows | Yes |
| Motion | `cubic-bezier(.22,.68,.32,1)`; reveal on scroll; respects reduced motion | Easing kept; motion is subtle and honours `prefers-reduced-motion` |
| Theme | Light by default, with an optional dark theme | Light only for launch. Dark mode is on the roadmap |

## Voice

Confident, concrete and calm. Short declarative lines ("Your link, your words.", "Every click is evidence."). Mostly British spelling ("organise", "recognise"), with "customize" used in key headlines. The rebuild keeps the headline wording and uses British spelling in body copy.

## Positioning

PRL.gg presents the link as **infrastructure**, a "link control layer" between what you publish and where people land, rather than a shortener. Its differentiators are control (destination, expiry, password, disable), clarity (analytics), and campaign structure.

## Design direction for the rebuild

- Premium and restrained: off-white canvas, white cards, forest for contrast sections, gold only as an accent.
- No stock photography (the reference has none). Visuals are product-style UI built in code and clearly labelled as previews.
- Avoid neon, heavy gradients and glassmorphism. The only gradient is the brand mark itself plus a soft blur behind the hero mock.
