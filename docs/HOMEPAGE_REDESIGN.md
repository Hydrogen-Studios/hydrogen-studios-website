# Homepage redesign — 2026-11-21

## Frosted glass follow-up

The user requested an Apple Liquid Glass-inspired header with soft background blur and subtle refractive-looking edge glints. `Header.module.css` now separates the glass surface from the controls: a backdrop-blurred, lightly saturated translucent layer provides frost; a masked 1.5px rim adds directional corner glints and a brighter, sharper backdrop treatment. This is a lightweight CSS approximation of refraction, without displacement shaders, JavaScript animation or new dependencies. Text is not filtered. Noninteractive pseudo-elements do not intercept controls. The mobile navigation and desktop dropdown share the material, with a denser tint for reading; the inline mobile Plugins list has no extra glass layer. Unsupported backdrop filters retain the opaque navy fallback; unsupported mask compositing retains the inset edge highlight.

Verified the rendered 16px surface blur, 1px edge blur, masked rim, crisp unfiltered controls, desktop dropdown, Escape focus restoration, mobile Enter disclosures and 320px overflow-free layout. Home still hides the entire header at scroll zero, including glass/shadows. No runtime errors observed. Typecheck, lint and production build passed. No new animation was introduced. Screenshots: `previews/redesign/header-frosted-glass.jpg` and `header-frosted-mobile.jpg`. Fallback branches were inspected in source, not emulated in another browser engine.

## Latest header and button decisions

Subsequent user instructions replace Story with Home linking to `/`, keep current destinations highlighted in white with blue underlines, and move Contact into a separate right-aligned secondary CTA. On compact layouts Contact uses the same secondary style within the mobile menu. Home uses native navigation so it also returns to the page top when activated from a homepage hash. Plugins remains highlighted on both product routes and the current product stays highlighted in its dropdown.

Buttons now share `--radius-button: .375rem` (6px): the global native-button base rule and shared ActionLink component consume the same token. Final logo artwork is approximately 40px high on desktop and 38px on mobile, below Contact's 44px height, with extra padding in the logo link. Its desktop image width is 88px and mobile width is 84px; the original artwork proportions remain intact.

Checked all route highlights, Home returning to `/` at scroll zero, desktop Contact placement and its contact anchor, secondary CTA appearance, global/native button radius, and mobile Contact keyboard activation/menu closure. Layout checks at 320, 390, 900, 1100 and 1440px found no horizontal overflow. Final lint and production build passed; typecheck also passed during this change and the final build repeated TypeScript validation. Screenshot: `previews/redesign/header-home-contact.jpg`. Earlier measurements and navigation descriptions below are historical.

## Header follow-up — user-directed corrections

The user's subsequent feedback supersedes the original dropdown heading/numbering and navigation text colors. Header logo is now 136px wide on desktop and 108px on mobile, with at least 12px of vertical padding. Desktop separators sit outside the interactive labels, so underlines no longer extend through separator padding. Navigation and product rows use white at 30% opacity by default and solid white on hover, keyboard focus and press. The dropdown heading is removed; product rows show `01` and `02` with animated blue underlines. Reduced-motion suppression still applies.

Verified desktop label underline widths match their link widths; default computed text is `rgba(255,255,255,0.3)` and focused/hovered text reaches solid white. Logo has approximately 14px clearance above and below on desktop. At 320px the expanded mobile menu and numbered product rows fit without horizontal overflow. Escape closes the dropdown and restores focus, then closes the mobile menu. Typecheck, lint and production build passed; no browser runtime errors observed. Follow-up screenshots: `previews/redesign/header-refinement-desktop.jpg` and `header-refinement-mobile.jpg`.

## Audit before implementation

Read the complete `../homepagespec-clean.md`, repository `AGENTS.md`, website specification, design/styling/content documentation, implementation/design instructions, installed Next.js component/CSS/image/navigation guidance, all four routes, shared components, tokens, and media. The new user-approved homepage specification governs composition and copy where older design notes conflict. Existing uncommitted work is the starting point and is preserved outside this scope. Work is local; publication is not requested.

- Routes: `/`, `/speedbreak`, `/avc`, `/hvp`. Preserve `#studio`, `#speedbreak`, `#assets`, `#find-us` and product deep links `#avc`, `#hvp`.
- Stack: installed Next.js 16.4.6, React 19.3.0, Tailwind 4.3.3, TypeScript 5, React Compiler. Dependencies already installed; no additions needed.
- Foundation: `tokens.css`, `Container`, `ActionLink`, `TextLink`, `ChapterLabel`; local Big Shoulders Display/Bai Jamjuree. Breakpoints remain compact 375, tablet 760, desktop 1100, wide 1680px. Existing gutters/page cap retained.
- Old header was sticky and always visible, with project navigation and a native details work menu. Replace with the approved floating centered four-item navigation and semantic button disclosures. Product pages need top clearance after the header leaves document flow.
- Old homepage uses ribbon artwork, promotional headings, themed game/AVC panels, a tools index, and a flat contact list. These conflict with the newly approved layouts. After checking all imports, removed the superseded WorkMenu, ToolsIndex, StudioMotion, ribbon/game placeholder components and their CSS. Removed their unused reveal/pause rules and homepage-only product-theme backgrounds. Dedicated product identities and working click-to-play media remain.
- Destinations: user-confirmed `src/lib/studio-links.ts` is authoritative. No product listing, game community, Patreon, or legal URLs are invented.
- Assets: official logos and local fonts supplied. `public/media/avc-demo.jpg` is confirmed AVC media only. No suitable approved cinematic automotive hero/studio/Speedbreak images exist. Keep dark studio composition and visible hero/Speedbreak artwork placeholders. Preserve original HVP tread artwork with its pending-media caption.
- Facts: AVC's directly user-supplied description supports drag-and-drop integration, runtime Camera Profile Data Assets, and Blueprint/C++ control. HVP has only the supplied simcade modular async UE5 description; three detailed feature positions remain placeholders. Internal use of products is unverified. Speedbreak version is unverified; alpha-coming-soon wording is approved.

## Ownership and implementation order

1. Refine semantic theme/type/spacing/interaction tokens and shared label/link variants; add a small typed `site-config.ts` for reused routes, anchors, names, tagline and configured destinations.
2. Build header visibility/disclosure behavior and footer; preserve native anchor history and current-page back-to-top.
3. Rebuild hero, studio manifesto, Speedbreak, alternating developer showcases, and grouped contact directory using those foundations.
4. Validate rendered routes and interactions, then run typecheck, lint, build and whitespace checks. Record actual results below.

Typography exceptions: the manifesto and Speedbreak wordmark use local fluid editorial sizes. No global alternate scale or new responsive thresholds are introduced. Navigation collapses at the existing desktop threshold: below 1100px the full logo plus a mathematically centered group would have insufficient balancing space. Product alternation starts at the same threshold to preserve readable media and technical copy. The directory uses tablet for two groups and desktop for all three regions.

## Publication dependencies

Approved automotive artwork/rights for hero and studio; official Speedbreak media and current version; HVP technical features, demonstration and product resources; factual approval of the products' internal-use relationship; final media/font rights; legal entity review and applicable Epic attribution/privacy requirements. No unverified legal wording or empty legal links are rendered. See `CONTENT_STATUS.md`.

## Implemented ownership

- `src/lib/site-config.ts`: typed shared routes, homepage anchors, product names, tagline and destinations, using the unchanged confirmed `studio-links.ts`.
- `tokens.css` and `ui/*`: semantic accent/surface/type/spacing/glass roles, consistent primary/secondary/editorial links and unnumbered labels. Existing product route actions keep their scoped identities; homepage primary actions use studio blue.
- `Header.tsx`: server-rendered official logo and composition. `HeaderVisibility.tsx` owns measured route-aware visibility; measurements happen on resize/content/font changes, scroll checks are frame-coalesced and do not update React state. `PrimaryNavigation.tsx` owns accessible button disclosures, hash/route active states, keyboard focus and dismissal. No continuous section tracking.
- `Footer.tsx`: server-rendered three-column navigation, consolidated community/support, native back-to-top and current-year copyright with hourly cached revalidation.
- `StudioHero`, `StudioIntro`, `SpeedbreakPreview`, `DeveloperTools`, `FindUs`: approved section compositions/copy. Shared server-rendered `ProductShowcase` preserves copy → features → media → CTA DOM order and desktop alternation. `AvcPreview` retains interactive `DemoPlayer`; `HvpPreview` retains approved original tread artwork with an explicit pending-media caption.
- `ProjectPage.tsx` adds clearance for the fixed header; dedicated route content, resources and product themes remain. `layout.tsx` provides the current-page `#top` anchor. No new dependencies, destinations, routes, services or generated imagery.

## Fresh verification

| Check | Observed result |
| --- | --- |
| `npm run typecheck` | Passed on final source |
| `npm run lint` | Passed on final source |
| `npm run build` | Passed on final source; homepage and all three product routes statically prerendered |
| `git diff --check` | Passed using repository settings; existing Windows line-ending notices only |
| Homepage responsive sweep | No horizontal page overflow at measured CSS widths 320, 375, 758, 760, 900, 1098, 1100, 1440, 1680 and 1920px |
| Four-route review | Rendered and visually reviewed homepage, Speedbreak, AVC and HVP at mobile, tablet, desktop and wide sizes. Route sweep recorded actual widths in `previews/redesign/responsive-checks.json`; browser zoom produced mobile 351–390, tablet 810–900, desktop 1440 and wide 1728–1920px samples. Final homepage media/order checks used exact 390, 900, 1440 and 1920px widths. No horizontal page overflow or broken visible images. |
| Hero and breakpoint behavior | Desktop initial viewport contains all four hero links. Mobile grows to approximately 860px at 390×844 rather than clipping. Header collapses below 1100px; product showcases stack below the same breakpoint; directory becomes two columns at tablet and three regions at desktop. |
| Measured header threshold | Desktop: hidden at scroll 442px, shown at 454px with measured midpoint 450px. Mobile: hidden below midpoint 430px, shown at 439px. Tablet: hidden at 441px, shown at 468px with midpoint 450px. Wide: hidden at 526px, shown at 587px with midpoint 540px. Both directions and responsive remeasurement exercised. Header is fixed, so revealing it does not change hero geometry. |
| Navigation and restoration | Hero Speedbreak targets the homepage showcase; CTA/header target `/speedbreak`. Story and Contact work from subpages. Direct product deep links preserved. Back/forward and reload restore the contact position with the header visible and heading clear (mobile contact heading approximately 237px, header bottom 86px). Native back-to-top works on the current route. |
| Menus | Desktop Enter opens Plugins; Escape closes and returns focus. Tab through product links to Contact closes the dropdown. Mobile Enter/Space/click expand menu and inline plugins; Escape closes each level; selecting HVP closes both menus and opens its route. Outside clicks close menus. No focus trap. Scrolling above threshold closes menus and moves header focus to the hero heading. |
| Keyboard access | Skip link shows a visible outline and focuses `main-content`; next Tab reaches Discord, skipping inert hidden header links. Contact directory follows Community then Products & Contact. Focus outlines verified on disclosure controls and links; entire directory rows and primary actions are links. |
| Media/performance | AVC iframe absent before activation; keyboard activation loads the supplied privacy-enhanced YouTube player, playback observed and focus enters the iframe. Thumbnail is lazy and loads after scrolling into view at all four primary homepage sizes. Official logo dimensions and media aspect ratios reserve space. No continuous page animations or extra animation dependency. No performance score or instrumented CLS benchmark claimed. |
| Contrast | Core palette calculations: muted/background 9.23:1, muted/surface 8.47:1, white/blue CTA 4.70:1, blue large manifesto text/background 4.17:1, focus/surface 10.80:1. Glass readability also reviewed visually. |
| Reduced motion | Inspected compiled production CSS: the reduced-motion media query suppresses transitions and animations, including pseudo-elements. Anchor jumps are immediate for everyone. Browser preference was `false`; available browser controls do not support OS/media emulation, so a live preference change remains a manual check. |
| Runtime | No site runtime errors observed during the completed route/interaction checks. An initial development-only logo loading warning was addressed with eager, high-priority hero-logo loading. |

During verification, long smooth-scroll jumps made history restoration unpredictable. Removed global smooth scrolling; repeated native anchor, back/forward and reload checks passed. A keyboard check also found Plugins staying open when Tab reached Contact; added disclosure-scoped blur dismissal and verified that it closes while focus remains on Contact.

Preview screenshots and geometry records are under `docs/previews/redesign/`. Full-page screenshots initially may omit below-fold lazy thumbnails before scrolling; final homepage captures were refreshed after confirming the thumbnail loaded. These are visual review artifacts, not a cross-browser pixel-diff baseline. Historical QA documents describe older iterations.

Remaining verification limits: one connected browser engine; no physical touch-device testing, OS reduced-motion toggle, screen-reader session, or automated accessibility/performance audit. External community/contact destinations match user-confirmed configuration; third-party reachability was not revalidated and no test messages were sent. Publication was not performed.
