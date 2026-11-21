# Product themes and refinement QA — 2026-11-21

Implemented from the user's pasted refinement brief, additional palette direction, and subsequently confirmed studio URLs. Existing product claims, fonts, media, animations, four-route scope, and clearly labeled placeholders remain intact. No dependencies were changed.

## Changes and ownership

- `src/app/tokens.css` and `src/components/projects/ProductTheme.module.css`: exact Speedbreak blurple/pink/purple and AVC pink, plus inherited text/action/surface tokens. HVP keeps the default studio blues and its existing artwork. Light text tints and darker button shades support contrast without introducing unrelated accent hues.
- `src/components/projects/ProjectPage.tsx`, the Speedbreak/AVC routes, and their homepage previews: apply each product theme to headings, artwork, borders, status details, actions, media controls, and resources. Speedbreak's tagline now sits directly under its title with a pink editorial rule.
- `src/components/ui/ActionLink.tsx`, `TextLink.tsx`, and `Availability.tsx`: stronger primary actions with arrows; quieter in-page jumps and supporting links; visible focus and underline states. Gradient/solid hover switching was removed in favor of stable color transitions. Pink primary buttons retain readable white labels.
- `src/components/home/StudioHero.tsx`, `DeveloperTools.tsx`, `HvpPreview.tsx`, and project heading styles: give the existing Big Shoulders Display font approximately 1.1–1.15 line heights where sentence/display headings previously used cramped spacing. No font substitution.
- `src/components/layout/Header.tsx`: all three primary items open project pages. “Our work” replaces “Work index,” with consistent body-font styling and full project names, studio, and contact destinations in the panel. `Footer.tsx` also exposes the studio/contact anchors and keeps support explicitly labeled AVC.
- `src/components/home/StudioIntro.tsx`: the supplied “Who we are” description appears above Speedbreak at `#studio`.
- `src/components/home/FindUs.tsx`: replaces the old about section at `#find-us`, with icon-plus-label links for Instagram, Fab, Discord, and email. Confirmed destinations live in `src/lib/studio-links.ts`. Decorative SVG icons do not duplicate accessible names.
- `src/components/home/StudioMotion.tsx`: matching SVG play/pause shapes replace unrelated Unicode glyphs, while preserving preference subscription, accessible labels, pressed state, keyboard use, and disabled reduced-motion state.
- `README.md`, `DESIGN_SYSTEM.md`, and `CONTENT_STATUS.md`: document current conventions, approved palettes, and confirmed destinations. The authoritative product specification was not rewritten.

## Verification performed

| Check | Result |
| --- | --- |
| `npm run lint` | Passed |
| `npm run typecheck` | Passed |
| `npm run build` | Passed; all four routes statically prerendered |
| `git diff --check` | Passed |
| All four routes at 360, 390, 760, 900, and 1440 CSS pixels | No horizontal page overflow or overflowing heading boxes in all 20 combinations |
| Product theme isolation | Browser-computed homepage accents were Speedbreak `#555cfd`, AVC `#f50170`, and HVP `#6395ff`; Speedbreak background resolved to `#10003c` |
| Typography | Desktop and mobile views inspected; display line spacing increased and no visible clipped descenders found in the inspected views |
| Primary action | “Discover the game” was 50px tall; keyboard focus showed the 2px outline; Enter opened `/speedbreak` |
| Menu | Keyboard Space opens; Escape closes and restores summary focus; selecting “Find us” closes the panel and reaches the contact section |
| Contact links | All four hrefs match the user's supplied destinations; contact rows are at least 80px tall and wrap within the mobile container |
| Motion | Pause yielded zero animated elements; resume restored `data-motion="on"`; icons changed between two pause bars and one play path |
| Skip link | Enter focused `main-content` |
| Media | No iframe before keyboard activation; Enter created the existing privacy-enhanced YouTube player |
| Runtime console | No browser errors in the final homepage review |

Hover rules were inspected in source/compiled styles: shared primary actions darken their inherited background, underline the label, and translate only the fixed-size arrow. Focus and activation were exercised by keyboard. The connected browser does not expose a dedicated hover action or OS reduced-motion emulation; a full manual pointer-hover sweep and OS preference toggle remain follow-ups. Reduced-motion CSS and subscription logic are retained, and the shared pause suppression was exercised.

No new functional or layout regression was found in the checks above. Screenshot review is visual, not an automated pixel-diff assertion. The final whitespace-only contact JSX cleanup does not alter the rendered layout.

## Destinations and remaining content

All requested studio destinations are supplied and implemented. The user confirmed the existing Discord invite is suitable for the studio community as well as AVC support. The [Fab seller page](https://www.fab.com/sellers/Hydrogen%20Studios) resolved with Hydrogen Studios' name. Instagram and Discord could not be independently retrieved by the research tool; those URLs rely on user confirmation. No login or message posting was performed.

Existing missing game/product media, unreleased Speedbreak destinations, and HVP detail placeholders remain tracked in `CONTENT_STATUS.md`. No release date, playable feature, store page, or extra product capability was invented.

## Review images

![Speedbreak page](previews/refinement-speedbreak-desktop.jpg)

![AVC page](previews/refinement-avc-desktop.jpg)

![HVP keeps the studio blues](previews/refinement-hvp-desktop.jpg)

![Speedbreak homepage chapter](previews/refinement-speedbreak-section.jpg)

![AVC homepage article](previews/refinement-avc-section.jpg)

![Mobile opening](previews/refinement-home-mobile.jpg)

![Mobile Find us](previews/refinement-find-us-mobile.jpg)
