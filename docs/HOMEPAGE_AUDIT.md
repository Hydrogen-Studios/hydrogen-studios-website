# Hydrogen Studios website audit and revision

Date: 2026-11-21. Scope: the homepage, shared navigation/footer, and the destinations reached from the homepage. This is a working local preview, not a launch certification.

## Findings and changes

| Area | Finding in the first version | Revision |
| --- | --- | --- |
| Brand identity | The hero logo dominated almost the entire first screen, delaying the explanation of the studio. | Removed the oversized hero logo; kept the official expanded artwork in the masthead and introduced the studio through a complete, conversational heading and specific project description. |
| Logo integrity | The header paired the compact mark with a homemade text wordmark. | Uses the supplied full-color SVG without reconstruction, distortion or recoloring. Official compact artwork is reserved for the studio section and browser icon. |
| Navigation | Three equally styled long product links flattened the hierarchy. | Grouped the game and developer-tools paths, with a native disclosure that opens a descriptive work index and direct routes to all three products. |
| Copy | Repeated fragments such as Games with feel, Make your mark, Every angle, In motion and Two disciplines/One drive sounded interchangeable. | Removed those slogans and punctuation patterns. Kept product names, the approved game pitch and source-grounded descriptions. Supporting headings now explain the studio, game or tools. |
| Composition | The hero and all product sections relied on large type plus rectangular posters. | A dimensional ribbon opening, cut-corner game artwork with offset editorial copy, a sticky developer-tools index, AVC demonstration with facts/resources, and a distinct HVP composition establish different rhythms. |
| Effects | Avoiding almost all lighting and effects made the page feel flat. | Directional gradients, selective glows, metallic ribbon lighting and a brief game-light reveal add depth. These follow the user's express permission to use such effects. |
| Motion | The first page mainly had a small opening fade. | Added a staged heading entrance, moving ribbon highlight, progressive scroll-linked ribbon movement/reading indicator, restrained section entrances and interactive states. |
| Motion ergonomics | Continuous effects would require a user control. | Added Pause/Resume motion; disabling motion removes animations, transitions and smooth scrolling. OS reduced-motion preferences take precedence. No navigation waits for animation. |
| AVC resources | AVC documentation and support appeared after HVP, making ownership ambiguous. | Both links are inside the AVC article and repeated on its own page, with explicit AVC labels. |
| Authentic media | AVC used a generic typography poster despite a real demo being supplied. | Uses the authentic video thumbnail from the supplied YouTube ID and a click-to-load player, plus a direct YouTube alternative. Playback was observed. |
| HVP claims | Only a short confirmed description exists. | Preserved the exact confirmed description. The tread-inspired artwork is explicitly studio artwork and does not imply a working product simulation or unconfirmed features. |
| Product destinations | All three dedicated routes were effectively empty. | Added usable source-grounded previews, appropriate page titles, return paths and the shared footer. AVC includes the real demo and resources. These previews still await remaining content. |
| Semantics | Site-wide footer was nested inside main. | Extracted a shared footer placed after main in the root layout. Homepage retains one h1 and a logical heading hierarchy. |
| Loading | Unused decorative font families were preloaded, and stock application branding remained. | Disabled preloads for the two unused decorative fonts, retained supplied font families and added official-brand PNG/ICO browser icons. Video remains absent until clicked. |
| Responsive behavior | The first layout treated mobile primarily as stacked desktop blocks. | Reworked heading scale, artwork placement, work-index panel, product index, media dimensions and tap targets for phones and tablets. Fixed a mobile line-break spacing issue during review. |

## Original inspirations, inspected directly

- [Ferve Design](https://fervedesign.com/): inspected the large opening identity and its reduction into a compact navigation context, high contrast and changes of scale around work. Applied the principle of controlled scale rather than copying its giant logo or red palette.
- [Heretic](https://www.heretic.wtf/): inspected the current car-led opening, compact navigation and overlap between typography and a strong focal subject. Applied a single focal visual with layered lighting. No car image, brand artwork, wording or layout was copied.
- [Second Star Games](https://www.secondstargames.co.uk/): inspected the opening artwork, chapter structure, framing and transition into a contrasting studio section. Applied distinct visual environments and chapter progression. Did not adopt the blocking introduction, ornate framing or heavy reveal-dependent text.

The studio does not yet have authentic Speedbreak media in this checkout, so the cinematic part of that reference blend cannot honestly be completed. The blue Blackwater treatment is labeled as artwork, not a game screenshot. None of the reference sites' assets were reused.

The supplied website specification, design system, content status, homepage concept, specialized instructions and current implementation were also reviewed. The user's latest directions supersede older requirements for a massive opening logo and compact-only header mark; the authoritative website-spec.md was preserved.

## Verification performed

- npm run lint: passed.
- npx tsc --noEmit: passed; final production build also completed TypeScript validation.
- npm run build: passed; all four pages and the app icon were statically generated.
- git diff --check: passed.
- Local homepage: HTTP 200.
- Rendered layout checked at measured CSS widths 320, 375, 767, 1280 and 1920px, plus the normal 1208px preview. Document width did not exceed viewport width at those sizes. The narrowest scan also found no text elements extending past the viewport.
- Work index: opens, exposes all product destinations, closes with Escape and restores focus, and closes when a product is selected. Direct navigation to AVC was exercised through this index.
- Product index: anchors target the correct articles; HVP selection updates the current location indicator.
- Motion control: observed the root motion state switching off, the ribbon animation becoming none and scrolling becoming immediate. Essential content remained visible.
- Video: no iframe before interaction; activation loaded the supplied privacy-enhanced YouTube player. The actual four-view vehicle-camera demonstration played. Reload stopped playback after testing.
- All three product routes inspected in the browser: correct titles, substantive introductions, return links and footer. AVC resources are present on AVC.
- All homepage images loaded, local fonts reported loaded, and the browser recorded no runtime errors during the final check.
- Representative solid-color contrast calculations: primary text 17.75:1, hero body 10.75:1, navigation metadata 7.82:1, product metadata 8.08:1 and white primary-action text against Breaker Blue 4.70:1. These samples do not constitute a full pixel-by-pixel contrast audit of gradients or media.

## Remaining limitations

- Authentic Speedbreak imagery and footage, HVP media and detailed information, both Fab URLs and Speedbreak Discord/Patreon destinations remain unavailable. No fictional links or unavailable purchase/download actions were added.
- The linked Notion documentation could not be retrieved by the research tool. Existing confirmed descriptions were used; no additional documentation claims were inferred. The Discord invite's current validity was not independently verified.
- This review used the available in-app browser. Cross-engine testing, real-device testing, assistive-technology testing, Lighthouse/WebPageTest measurements and OS-level reduced-motion emulation remain to be done. The CSS preference handling was reviewed and the equivalent user-facing motion-off behavior was exercised.
- Full media/font rights, final copy approval, domain and hosting remain launch work. No hosting provider was chosen and no site was published.

## Implementation notes

Native HTML details/summary supplies the disclosure behavior. CSS provides the effects and scroll-driven enhancement, with IntersectionObserver used for one-time entrances and the active product index. No new animation or UI dependency was necessary. Content is server-rendered and remains visible if the enhancement code is unavailable; the direct YouTube link remains available without the embedded player.

Technical references: [CSS animation timelines](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline), [Intersection Observer](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API), plus the installed Next.js image, font, linking, metadata and developer-indicator documentation.

Review images are in docs/previews/: before-revision.jpg, homepage-desktop-v2.jpg, homepage-mobile-v2.jpg and homepage-full-v2.jpg.
