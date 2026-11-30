# DynaCam rebrand — 2026-11-30

DynaCam supersedes Advanced Vehicle Camera in active site branding. Route `/dynacam`, homepage anchor `/#dynacam`; no legacy redirects. Hot Salmon #F35D6D accents and Neutral Charcoal #151515 backgrounds are scoped to DynaCam. The shared white text opacity hierarchy and glass overview panel background, radius, blur and shadows are preserved; overview dividers use salmon. OCTANE, Speedbreak and studio branding retain their current identities.

Both supplied SVGs are copied byte-for-byte: secondary horizontal logo on the product page; the homepage preview uses the shared display heading. Source SVG artwork includes #F35D6D and #F15C6C tones; these are preserved rather than recolored. The website accents use #F35D6D. Existing product content/prices, Fab, Notion, support and both YouTube destinations are retained. The thumbnail is renamed to `dynacam-demo.jpg` without altering the image. Download demo remains disabled because no build was supplied. Earlier dated branding notes below are historical.

# OCTANE theme — 2026-11-30

`tokens.css` defines the three OCTANE brand colors. `ProductTheme.module.css` scopes text, focus, border, surface, glass and action roles to the OCTANE article and product page. Shared GlassPanel and ActionLink accept inherited appearance tokens with their existing defaults for other brands. The page keeps the shared radial background gradient, and Explore OCTANE keeps the shared animated gradient in Neon Citrus with graphite text. `OctaneLogo` renders the original SVG with its native aspect ratio. `OctanePreview` replaces the old tread artwork; `/octane` uses the existing server-rendered PluginPage and license selector. Active code uses OCTANE names; no legacy route, anchor alias or redirect is retained. Historical entries below are superseded for this product identity.

# Styling architecture and migration verification

## Final license label treatment — 2026-11-24

At the user's request the PERSONAL/PROFESSIONAL label again uses the MENU/CLOSE-style 280ms eased crossfade with a 4px slide. The numeric amount retains the separate single-value fade-out/swap/fade-in implementation. Current local styling sets the Overview heading to 40px and keeps the latest user-edited neutral opacity and homepage copy-spacing values. Final full-site lint and production build (including TypeScript) passed before committing.

## Single-value pricing animation correction — 2026-11-24

Replaced the two stacked CSS price/label layers with one displayed value driven by explicit idle/out/in phases. The selected request is stored separately from the displayed license: fade out for 100ms, update text on the price opacity transition-end, then fade in for 140ms. Repeated clicks update the latest request rather than queueing delayed layers. Only an invisible label-width reservation remains; there is exactly one rendered amount. Switching reduced-motion on settles directly to the latest requested license, and reduced-motion activation skips animation. Existing icon rotation and pointer stacking remain intact. Build, TypeScript, focused lint, and whitespace checks passed. Browser checks covered AVC forward/reverse pointer and keyboard activation, rapid double-click recovery to idle, a single amount at opacity 1 after settling, and HVP keyboard switching/settling with placeholders. This supersedes the earlier stacked sequential-opacity implementation.

## Price readability and Overview heading — 2026-11-24

Replaced the simultaneous label/amount crossfade and 4px slide with two sequential opacity fades: 140ms out, then 140ms in, ease-out, with no text transform. Outgoing/incoming values no longer overlap visually; existing fixed grid sizing, click targets, live announcements, and reduced-motion handling remain. Browser sampling confirmed the outgoing amount was fully transparent before the new amount appeared, with transform:none on both.

The user selected “Overview” to replace “Technical specifications” and requested approximately double the heading size. Both plugin panels use 56px headings, reduced to 48px below 375px. Browser checks confirmed the heading fits its desktop panel and even the checked 288px narrow viewport without horizontal overflow. Production build passed for the transition/rename; focused lint and TypeScript passed after the heading-size adjustment.

## Hero navigation text alignment — 2026-11-24

Removed the numbers' extra 4px top padding. Hero link numbers, titles, and subtitles now use scoped text-box trimming to capital tops and alphabetic baselines, so differing font leading no longer makes equal row padding look unequal. Existing row padding remains 20px on mobile/tablet and 24px on desktop, with the existing title/subtitle gap, link targets, and typography preserved. Browser measurements at 390, 767, and 1440 CSS pixels confirmed all four number/title tops match, top/bottom spacing matches at 20/20 or 24/24px, and no horizontal overflow. Browsers without text-box trimming retain the normal line-box fallback. Focused lint passed.

## License/price switching motion — 2026-11-24

`LicensePrice.module.css` layers both license labels and price amounts in shared grid cells, crossfading and sliding them by 4px together without resizing the button or price slot. CSS transitions reverse naturally on repeated activation; there are no timers or remounts. Both the license and MENU/CLOSE animations consume shared 280ms/ease switch tokens in `tokens.css`. USD remains stationary. Visual layers are hidden from assistive technology, with a single selected license/price announced through the existing live region; reduced-motion inherits global transition suppression. Build and focused lint passed. Browser checks verified synchronized intermediate opacity values for label/price, matching duration/easing, stable button width, AVC pointer switching between $24.99 and $44.99, and HVP keyboard switching with placeholder prices.

## Responsive audit and fixes — 2026-11-24

The user expanded a read-only site audit to authorize fixes. Focus was the homepage, shared navigation, and plugin routes, with a light Speedbreak check. Browser checks sampled actual CSS viewport widths 320, 390, 767 (tablet), 1024, 1100, and 1440; these are sampled page/width combinations, not an exhaustive matrix or a cross-browser claim.

- Plugin resource controls keep label/status phrases intact when wrapping, with left-aligned text rather than centered orphan words. Disabled status sizing, light font weight, and no-underline treatment remain.
- At the 1100px desktop transition the plugin title's font size previously used the whole viewport despite losing space to the pricing column, causing an unnecessary third line. The title now consumes a container-relative desktop size (13.5cqw capped at 128px), preserving the larger approved mobile size and wide title scale.
- Homepage section links now transfer focus to the target heading after scrolling. Back to Top transfers focus to main content. Previously keyboard navigation remained at the original control, allowing the next Tab to jump back to the wrong section.
- Replaced raw homepage product-relationship review notes with neutral factual introductory copy; HVP's three feature verification tokens are now the supplied description's confirmed descriptors. The hero's outdated artwork-pending caption now identifies the already-displayed studio artwork. Missing product details, build downloads, media, prices, and destinations remain pending.

Browser checks verified mobile/tablet menus, nested plugin links, desktop plugin dropdown, both license selectors by text/icon, footer-to-product navigation, homepage section focus, Back to Top focus, AVC player activation, correct disabled resource semantics, and intact internal anchor targets. No horizontal overflow was found in the checked combinations; no overflowing controls remained at 320px on HVP. Speedbreak passed a narrow-width overflow/readability spot check. External destination URLs were reviewed in source; external services were not exhaustively retested. Build (including TypeScript), full-site lint, and diff whitespace checks passed. No new dependencies or deployment.

## Mobile menu alignment and reveal — 2026-11-24

Synchronization follow-up: MENU/CLOSE crossfade/slide, plus/minus stroke rotation/fade, mobile drawer reveal, and panel slide all consume the header-scoped `--menu-motion-duration: 280ms` and `--menu-motion-easing: ease`. They share the same menuOpen state, start with zero animation delay, and reverse together. Closing visibility changes only after the shared duration so the exit stays visible. Desktop plugin dropdowns use the same tokens. Production build passed.

The mobile MENU/CLOSE control now uses a fixed 18px SVG plus/minus, a 10px label gap (previously 20px), unit line height, and a 1px optical label adjustment. The mobile navigation now reveals through a grid viewport with the same 280ms ease timing and -6px-to-zero slide as the desktop plugin dropdown, with shadow clearance around the glass panel. It remains mounted for closing motion; closed mobile content is inert. A breakpoint subscription releases inert on desktop, where the wrappers use display:contents and the existing dropdown remains unchanged. Existing reduced-motion rules suppress the transitions.

Build and focused lint passed. Browser verification covered narrow-layout visual alignment, opening/closing the main menu and nested plugin links, Escape closing the nested menu then main menu with focus restoration, closed menu content disappearing from the accessibility tree, desktop plugin expansion after resizing, and no horizontal overflow at the checked mobile/desktop widths.

## Button reveal parity — 2026-11-23

Added `button` to the shared ScrollReveal block selector. Previously standalone buttons were excluded while anchor links participated, making disabled demo/Fab controls appear immediately. Nested controls still follow an already-selected parent block, and reduced-motion/focus behavior is unchanged. Build and focused lint passed. Browser checks on AVC and HVP confirmed disabled controls begin at opacity 0 with a -12px vertical offset and finish at opacity 1 with no offset, retaining their disabled state.

## Consistent Fab controls — 2026-11-23

Both plugin Fab controls now reuse the secondary action treatment exported by `ActionLink`: neutral translucent fill, subtle border, rounded corners, cart icon, and matching compact padding/type. AVC remains an active link to its confirmed listing; HVP remains a disabled “Coming soon” button. Documentation retains its text-link treatment. Production build passed; browser inspection confirmed matching radius, surface, border, and height, plus the correct AVC destination and disabled HVP state.

## Page-neutral color tokens — 2026-11-23

Replaced blue-tinted shared text, border, surface, and focus colors with white alpha values in `tokens.css`. The lower glass reflection is now neutral white. Project border/surface variables reference the shared tokens, with the AVC and Speedbreak structural color overrides removed. The older project overview's hardcoded blue body text now consumes `text-copy`. Product accents and page backgrounds retain their identity. Production build passed; browser inspection on AVC confirmed neutral computed RGBA text and borders, and visual review showed no blue cast in those elements.

## Shared plugin technical brief — 2026-11-23

Follow-up spacing refinement: plugin titles now scale to 128px (previously 100px), with equal 24px desktop / 16px mobile vertical margins (previously 40px / 32px). Resource links sit 24px below the description (previously 8px). Production build passed; browser checks confirmed the desktop values and no horizontal overflow at desktop or narrow widths.

`components/projects/PluginPage.tsx` now owns the shared AVC/HVP layout, with source-grounded content and external destinations in `lib/plugin-content.ts`. It uses the existing container, chapter label, text links, media player, typography, and product theme tokens. `ProjectPage` continues to serve Speedbreak unchanged. Layout and responsive rules remain Tailwind utilities; no page styling was added to globals.

`components/ui/GlassPanel.tsx` centralizes the unchanged homepage preview panel treatment and is used by both homepage plugin previews and the new specification panels. It reuses the existing global radius and glass shadow tokens plus the original translucent black surface and 12px backdrop blur. Padding remains the responsibility of each consumer.

## Parallax image quality — 2026-11-23

Parallax images default to `quality={90}`; Next's image quality allowlist is `[75, 90]` so other images retain their existing default. The component measures the cover-rendered image width using aspect ratio, section height, and parallax margin, then supplies that width through `sizes` for browser DPR/srcset selection. Explicit `sizes` still overrides automatic sizing; `quality` can be 75 or 90. Measurements update on image load, section resize, viewport resize, or motion-preference changes, not scrolling. The current user-selected source remains `/media/wallpaper2.png` (4403×2458), with speed and vignette settings preserved. Mobile verification requested `w=1080&q=90` with a 1027px cover width inside a 375px box. Build and focused lint passed.

Parallax framing adjustment: Who We Are now uses `speed={0.75}`. Overscan covers only the visible viewport intersection instead of the entire offscreen travel range, eliminating unnecessary zoom. At the checked desktop size the image layer is approximately the section height (742px vs 739px); 180px page scroll produced 135px image motion, confirming 75% speed. Type check passed.

## Reusable parallax background — 2026-11-23

`StudioIntro` uses `ParallaxBackground` from `components/media` with `/media/whowearebg.jpg` at `speed={0.5}`. The component is decorative, absolutely fills its positioned/isolated parent, uses a cover image with calculated overscan to prevent exposed edges, and clips only its own background layer. A subtle gradient overlay preserves text readability. Content layout and scroll reveals remain independent.

Reuse inside a `relative isolate` section: `<ParallaxBackground src="/media/example.jpg" speed={0.5} />`. Speed is viewport-relative: 0 stays stationary, 0.5 moves at half scroll speed, 1 moves normally. Optional `position`, `overlay` (empty string disables), and `sizes` props control crop, tint, and responsive image sizing. Scroll work uses passive listeners and animation-frame transforms only while intersecting the viewport; resize observation keeps coverage correct. Reduced-motion users receive a static cover image. Desktop measurement confirmed 288px scroll produced 144px image movement. Build and focused lint passed.

## Header coordinated with every hero intro — 2026-11-23

Removed the separate header session timer/marker. Hero preparation, actual start, and completion now emit shared events, including on manual Replay. The header uses the hero's start timestamp and shared 1250ms move delay for its existing 220ms fade/10px entrance; late hydration can recover that timing from the hero DOM. Ordinary route changes keep the header visible and do not trigger an entrance. Focus, reduced motion, and intro interruption reveal it immediately. Checked desktop/mobile Replay (header opacity zero during trace), completion, and Speedbreak/Home navigation (header opacity stays one). Footer logo width is now 160px, and the trademark notice ends after “Epic Games, Inc.” Build and focused lint passed.

## Compact footer and CTA hover — 2026-11-23

Removed the secondary CTA hover underline; primary and secondary action links now keep their existing fill/border/arrow hover treatments without underlining. Removed the footer tagline. Footer link lists use a shared scoped 13px font size, 32px minimum rows, 4px vertical link padding, and zero list gap; column headings retain their original typography. Subtle dividers separate columns on desktop and stacked sections on mobile. The lower footer places copyright left, an Unreal Engine trademark notice in the center, and Back to top right on desktop, stacking on narrow screens. Notice wording was checked against Epic's official EULA: https://www.unrealengine.com/eula/unreal. Build and focused lint passed; desktop/mobile rows measured 32px with no horizontal overflow.

## Hero startup, mobile replay, and spacing corrections — 2026-11-23

CTA label-to-chevron spacing is 12px (previously 24px). Header social links consume the exact same color/state selectors as navigation links: white at 25% opacity normally, solid white on hover/focus/active. Hero logo maximum widths are reduced 20% to 224/304/400px. Below the tablet breakpoint its copy group centers the logo, tagline, and Discord CTA.

`HeroIntro` now retains one controller per mounted hero; replay calls that controller instead of remounting an effect through state. It measures after fonts and two animation frames so instant scrolling settles first. The session marker is written on completion or intentional interruption, rather than before startup. Its own programmatic scroll and mobile address-bar height changes no longer cancel the sequence. User wheel/touch movement, keyboard navigation, focus into hero links, reduced motion, or a real width change can still complete the intro immediately. The replay button has z-index 2 above the hero layout container (z-index 1); that transparent container previously intercepted mobile pointer clicks. Verified automatic first-load tracing in fresh desktop/mobile production sessions, mobile pointer replay, centered copy, 12px CTA gap, matching social/nav colors, and normal return fades with a steady header. Build and focused lint passed.

## Return hero fades and session header entrance — 2026-11-23

When the session intro has already played, `HeroIntro` releases its `data-reveal-skip` boundary before the page reveal controller initializes. The hero therefore receives the regular 2000ms staggered fades on return visits, without replaying the trace/move intro. Manual Replay dispatches a scoped `reveal:takeover` event to cancel any pending or running generic fades inside the hero before starting the intro.

`HeaderVisibility` now owns the header entrance through Web Animations and a separate sessionStorage marker. Its existing 220ms/10px entrance is delayed 1250ms on a first Home visit with an unplayed intro, matching the logo's move phase; other first entries use 150ms. Later navigation and manual hero replays keep the header visible. Removed the unconditional CSS entrance. Initial CSS visibility, no-script overrides, keyboard-focus completion, and reduced-motion handling prevent flashes or blocked navigation. Verified return fades and steady header state in development and production previews, plus manual replay after returning.

## Hero logo intro — 2026-11-23

The bottom-right “Replay intro” button fades in over 300ms after completion. It scrolls the hero into view and explicitly replays the full intro without clearing the session marker. A consumed replay-request ref distinguishes a button press from a cached page becoming active again, preserving the once-per-session automatic behavior. The button hides while the sequence plays and remains keyboard accessible afterward. Narrow layouts reserve extra bottom space to keep the caption and replay control separate from the hero links.

`HeroLogo.tsx` retains the original color logo's 17 vector shapes as inline SVG. `HeroIntro` traces their white outlines for 900ms, fills their original colors over 350ms, then moves the logo from the viewport center to its normal layout position over 700ms. The tagline, Discord CTA, four hero links, and preview caption fade in during that move. On mobile the final position is above the viewport center, so the logo eases upward. A sessionStorage marker limits playback to once per tab/browser session; later Home visits show the final hero immediately. Deep links and reduced motion bypass the intro. Focus, scrolling away, or resizing finishes the sequence immediately. CSS hides the pending hero content before initialization, with no-script and reduced-motion fallbacks. The hero uses `data-reveal-skip` so its own sequence does not compete with generic scroll reveals. Header motion is unchanged.

## Scroll reveals — 2026-11-23

First-paint guard: `ScrollReveal.module.css` starts each boundary with `visibility: hidden`; initialization reveals the boundary only after all block animations are armed. Cleanup restores that baseline before inactive pages can be preserved. This also closes the initial hydration gap. Reduced-motion CSS and a `noscript` override show content immediately. A temporary animation-frame sampler caught the previous fully-visible → hidden → fading sequence; after the guard, initial load and desktop/mobile return navigation recorded hidden → fading → fully visible. The sampler was removed after verification.

Return-navigation correction: the shared-layout controller is replaced by a scoped `ScrollReveal` boundary in `app/template.tsx`. Each page initializes its own observers in its layout effect before paint, including cached returns. It never scans another route's preserved DOM. The persistent footer has a separate boundary. Removed the registration-time check that skipped blocks above the viewport, since scroll restoration can still be in progress. Preserved the user's updated 2000ms duration. Checked Home → Speedbreak → Home repeatedly through header links, the section return link, and mobile logo navigation; initial Home opacity starts near zero and progresses to one, with below-fold blocks still pending. Build and focused lint passed.

`ScrollReveal.tsx` observes content blocks in `main` and `footer`, leaving the header entrance unchanged. Headings, paragraphs, standalone links, lists, definition lists, and media figures fade in while moving down 12px over 500ms. Blocks entering together are ordered by vertical position (then horizontal position), staggered by 80ms with a 320ms delay cap. Nested content follows its outer block; `data-reveal` groups custom artwork or callouts. Each block reveals once per route visit and is then unobserved. Native Web Animations avoid changing React-owned attributes during hydration and are removed after completion. Reduced motion shows content immediately, keyboard focus bypasses the reveal, and content remains visible without JavaScript. Route changes clean up observers and animations before initializing the next page.

## Shared Anton metrics — 2026-11-23

Anton display text now uses `--tracking-display: 0em` and `--leading-display: 1.1` from `tokens.css`. Global display headings, `font-heading` text (including the HVP art label and supporting Speedbreak heading), section/product type sizes, and hero navigation destination labels all consume these values. Removed local tracking/leading overrides from homepage headings, project titles/overviews, and AVC documentation heading. MADE font roles retain their own tracking and line-height behavior. Browser computed styles confirmed matching display metrics across all four routes; narrow product layouts had no horizontal overflow. Production build passed.

## Header social links — 2026-11-23

The header Contact action is replaced by Discord, Instagram, and YouTube icon links, in that order. `HeaderSocialLinks.tsx` reuses the existing Discord/Instagram artwork and adds an inline outline-style YouTube glyph through `SocialIcon.tsx`. The user-confirmed YouTube channel is stored in `studio-links.ts`. Desktop icons align right with 6px gaps and 22px artwork; on mobile the row appears right-aligned inside the menu with 44px tap targets. Links have accessible names, tooltips, and visible keyboard focus. The removed Contact-current hash subscription is no longer needed. Desktop/mobile alignment, destinations, keyboard focus movement, Escape dismissal, and narrow-layout overflow were checked in Chromium.

## Header entrance on load — 2026-11-23

The header now runs a single 220ms fade/10px slide entrance when its element first mounts. It remains visible while scrolling in either direction, including at the top of the homepage. `HeaderVisibility.tsx` retains only the pathname key for resetting navigation state; scroll listeners, hero measurements, visibility/inert attributes, resize observation, font-readiness handling, and the obsolete header-hidden navigation event are removed. Route changes within the layout do not restart the header animation. Global reduced-motion rules disable the entrance. The homepage hero reserves the shared scroll-offset space above its content to clear the now-visible fixed header.

## Shared MADE tracking — 2026-11-23

Light and Bold now share `--tracking-body: .04em`; Thin uses `--tracking-subheading: .18em`. Font-role utilities set the inherited `--font-tracking` property so child text resolves em spacing at its own font size. Display headings reset the inherited role to normal and retain their explicit tracking. Removed the old Thin-label tracking overrides and replaced the header's zero-spacing override. Browser checks confirmed the computed roles and mobile wrapping without horizontal overflow.

## MADE Outer Sans roles — 2026-11-23

`layout.tsx` loads MADE Outer Sans Thin (100), Light (300), and Bold (700) from the supplied local OTFs through a single `next/font/local` family. It replaces all Bai Jamjuree loading and the duplicate standalone MADE Bold loader. `tokens.css` maps body/sans utilities to `--font-made-outer-sans`; document body weight is 300. Shared action links and navigation use 700, as do native button labels. Small tracked subheadings and labels use 100, including “WELCOME TO BLACKWATER” at its existing `.16em` tracking, chapter labels, product identifiers, and footer/contact group headings. Current display headings retain their existing font. No Regular, Medium, or Black MADE files are loaded. Historical font references below predate this decision.

Checked computed family/weights/spacing, homepage desktop and mobile rendering, header/navigation, expanded mobile plugin links, Escape dismissal, and all product routes at mobile width with no horizontal page overflow.

## Single-pass refraction — 2026-11-23

At the user's request, `HeaderGlass.tsx` now uses one displacement pass at scale 202 for each glass surface. This replaces the three RGB passes (204/202/200), three channel-isolation matrices, and two recombination blends. The shaped map, responsive measurements, blur, and separate inset highlights are retained; chromatic separation is removed. This reduces filter operations; CPU/GPU savings have not been measured. The RGB implementation described below is historical.

## Glass inset shadow layering — 2026-11-23

Inset highlights now render on `::after` at z-index -1, above the refracting/tinted `::before` at z-index -2 and below navigation controls. Previously the surface's own inset shadow painted underneath the glass pseudo-element and was obscured. `tokens.css` separates the existing values into `--glass-inset-shadow` (the three inset highlights) and `--glass-shadow` (the two outer shadows). Both decorative layers ignore pointer input. Desktop inline navigation and the nested mobile plugin list suppress both layers; standalone dropdowns retain them. Desktop and mobile rendering, dropdown opening, and Escape dismissal were checked in Chromium.

## Header glass replacement — 2026-11-22

The user rejected the earlier FreeFrontend adaptation and supplied the complete shader from [Hire Digital's liquid glass generator](https://hiredigital.com/tools/liquid-glass-css-generator). `HeaderGlass.tsx` now implements that shaped red/green displacement map, neutral rounded center, RGB displacement scales of 204/202/200, channel isolation, and screen blending. The previous turbulence filter is removed.

Each glass surface (header, mobile menu, desktop plugins dropdown) has a separate filter and image map. A `ResizeObserver` keeps the SVG image dimensions, embedded map geometry, and rounded center matched to the actual surface, including open-menu resizing and responsive changes. Observation reconnects after route changes because navigation markup remounts. The reference's 12px bezel and 2px map smoothing are retained; the center radius follows the surface's 42px radius, clamped to half its height.

`Header.module.css` applies the supplied `blur(1.5px) → SVG lens → blur(3px) → saturate(1.5) → brightness(1.1)` sequence to decorative backdrop layers. Controls remain unfiltered. `tokens.css` contains the supplied 12% white fill, four inset/outer shadows, and radius. The generator documents its lens as Chromium-only: enhancement is enabled for Chromium with URL-filter syntax support; other engines retain the supplied 12px frosted blur/saturation/brightness/contrast fallback. Safari and Firefox rendering remain unverified.

Verification: viewed refraction over scrolled page text/media, opened the desktop dropdown and mobile menu, checked actual surface dimensions against map dimensions, expanded the nested mobile links, navigated from AVC to HVP and reopened the menu, confirmed Escape dismissal/focus restoration, and checked narrow-layout overflow in the connected Chromium browser. No animation was added; existing global reduced-motion rules still control the header visibility transition.

This document records the architecture migration. The subsequent user-directed product palettes and layout refinements are documented in [REFINEMENT_QA.md](REFINEMENT_QA.md) and `DESIGN_SYSTEM.md`; its visual baseline conclusions apply to the migration before that refinement.

## Updated instruction alignment — 2026-11-21

Reviewed the updated `AGENTS.md`, current source, existing uncommitted changes, package configuration, and installed Next.js CSS and Server/Client Component guidance. This focused follow-up preserves the approved design/content and leaves unrelated work intact.

- `Header.tsx` now renders branding and static project-menu content on the server. New `PrimaryNavigation.tsx` owns pathname-dependent active links; new `WorkMenu.tsx` owns native details behavior, DOM listeners, Escape/focus restoration, and dismissal. Server-rendered menu content is passed through `children`. Existing classes and handlers are preserved. The tradeoff is two small client entry points in place of one broad header boundary; no bundle-size reduction is claimed without measurement.
- `tokens.css` now exposes the existing 1440px page cap as `--container-page`; `Container.tsx` consumes `max-w-page`. The studio secondary accent references its existing brand token. `SpeedbreakArt.module.css` consumes the existing purple token, including the original 64/255 overlay alpha, instead of duplicating the brand hex.
- New `src/lib/product-content.ts` holds the unchanged approved Speedbreak pitch used by `SpeedbreakPreview.tsx` and `src/app/speedbreak/page.tsx`.
- `globals.css` was reviewed and left unchanged: its document defaults, focus treatment, shared reveal enhancement, and site-wide motion suppression belong globally. Artwork/keyframes remain in scoped modules. Existing media and motion client components still need their state/browser APIs; no memoization, context, dependency, or new functionality was added.

Verification: final `npm run typecheck`, `npm run lint`, `npm run build`, and `git diff --check` passed. Build output statically prerendered all four routes. Generated CSS was checked for the page-width utility, and the client reference manifest was inspected for the reduced header boundary. No intentional visual change was made; this follow-up did not rerun browser screenshots, keyboard interactions, or OS reduced-motion testing. Prior browser results above are historical, not new test results. Interactive browser smoke testing after the boundary extraction remains a verification limitation.

## Scope and audit — 2026-11-21

This is a styling refactor of the existing four routes, preserving their current composition, copy, assets, destinations, local fonts, motion, and preview placeholders. It does not approve a new design or change launch requirements.

Before editing, the audit covered `AGENTS.md`, `website-spec.md`, the design/content/workflow documents, `.github/instructions`, every route and component, configuration, font/logo/media files, all source stylesheet locations, and installed package versions. The actual installed stack is Next.js 16.4.6, React 19.3.0, Tailwind CSS 4.3.3, TypeScript 5, and React Compiler 1.0.0. React Compiler was already enabled. Existing uncommitted work was retained.

The only original source stylesheet was the 397-line `src/app/globals.css`. It mixed document rules with header/footer styles, all homepage sections, product routes, SVG decoration, video controls, animation keyframes, and responsive overrides. Reusable links, containers, labels, availability messaging, and project layouts existed as repeated markup or shared global selectors. The home route contained all feature markup, while the media player lived in the home directory despite being shared with AVC.

The migration followed three stages: shared tokens/primitives; feature and route extraction with scoped artwork; then lint, type checking, production build, browser checks, and visual comparisons. No dependencies were added, removed, or upgraded.

## Where styles belong

| Location | Responsibility |
| --- | --- |
| `src/app/tokens.css` | Existing palette named by role, body type sizes, local-font aliases, breakpoints, gutters, anchor offset, and transition timing |
| `src/app/globals.css` | Tailwind import, document defaults, focus and selection, shared reveal behavior, and motion suppression |
| `src/components/ui` | Repeated action/text links, chapter labels, and availability copy |
| `src/components/layout/Container.tsx` | Shared width and gutters; renders a `div` or semantic `section` without an extra wrapper |
| `src/components/layout` | Site header and footer; only decorative menu/progress effects use a CSS Module |
| `src/components/home` | Server-rendered hero, Speedbreak, developer-tool, and studio sections; separate AVC/HVP compositions |
| `src/components/projects/ProjectPage.tsx` | Shared back link, category, title, and overview structure for the three dedicated routes |
| `src/components/media` | Shared click-to-play player and its scoped overlay/play effects |
| Colocated `*.module.css` | Ribbon, game lighting, tread artwork, complex gradients/masks, pseudo-elements, and custom animation choreography |

Normal sizing, spacing, grids, typography, visibility, responsiveness, and simple states are Tailwind utilities in the owning component. Values specific to one composition remain local arbitrary values; they have not become dozens of artificial global tokens. Components are extracted for repeated behavior or a coherent feature, without a generic section/card framework.

The global stylesheet is now 32 lines and contains no page-specific class selectors. Tokens live separately. Defaults are in Tailwind's base layer so component utilities can override them predictably. CSS Modules use normal CSS variables rather than importing Tailwind or duplicating its generated utilities.

### Tokens and responsive behavior

The named colors retain the old hex values: background/foreground, Breaker Blue/Dark Blue, muted text, copy, captions, border, surfaces, and focus. `text-detail` and `text-body-sm` retain the existing 13px and 15px sizes at the normal root size. Small body text retains the original inherited 1.65 line height; Tailwind's default text-size line heights are intentionally overridden. Default transition timing remains CSS `ease`, matching the original styles.

Use `compact:`, `tablet:`, `desktop:`, and `wide:` for the original 375px, 760px, 1100px, and 1680px thresholds. Gutters are the original total width reductions: 40px on mobile, 64px on tablet, and 112px on desktop; content is capped at 1440px. Do not substitute Tailwind's default breakpoints or round the custom artwork dimensions during maintenance.

### Framework and interaction conventions

- Routes, composition components, and UI primitives remain Server Components. Client boundaries remain the interactive header, media player, motion control, and section index.
- React Compiler stays enabled; no manual memoization or rendering effects were introduced.
- Local font loading, image alternatives/sizes, metadata, semantic heading order, landmarks, native `details` navigation, and click-to-play behavior are preserved.
- Content is visible without reveal observation. The original reduced-motion media query and pause policy disable transitions and animations across utilities and modules, including pseudo-elements; smooth scrolling is disabled too.
- Keep full class names statically present in source. Avoid conflicting base utility classes in `className`; the action link's explicit `compact` prop handles its two existing minimum heights.
- Preserve CSS Module extensions in `next.config.ts`. The previous `as: "*.css"` setting renamed `Header.module.css` to `Header.module.css.css`, preventing scoped exports. Removing that rename allows the existing Tailwind loader and Next.js CSS Modules to work together.

The implementation was checked against the installed Next.js CSS, Server/Client Components, and React Compiler guides under `node_modules/next/dist/docs/`, the installed Tailwind loader README, and the official [Tailwind theme](https://tailwindcss.com/docs/theme) and [compatibility](https://tailwindcss.com/docs/compatibility) documentation.

## Verification

| Check | Result |
| --- | --- |
| `npm run lint` | Passed |
| `npm run typecheck` | Passed; script added for the existing TypeScript check |
| `npm run build` | Passed; all four routes statically prerendered |
| `git diff --check` | Passed |
| Homepage at 360, 390, 900, 1440, 1920 CSS pixels | Visible element widths, heights, and horizontal positions matched the pre-edit baseline; measured text sizes, colors, margins, padding, and gaps matched |
| `/speedbreak`, `/avc`, `/hvp` at 390 and 1440 pixels | Visible main text, all link labels/destinations, heading sizes, and heading rectangles matched the baseline |
| Production preview | All five homepage widths had no horizontal overflow; images loaded when scrolled into view; scoped artwork and typography rendered |
| Menu | Keyboard Space opens; Escape closes and restores summary focus; Tab leaving the panel closes it; outside pointer click closes it; mobile panel stays within the viewport |
| Navigation | Route-aware `aria-current`, skip-link focus on `main-content`, anchor navigation, and AVC/HVP section tracking worked |
| Motion control | Pause yielded zero animated elements in computed styles; resume restored the `on` state |
| Media | No iframe before activation; keyboard Enter mounted the supplied privacy-enhanced YouTube player; the player loaded and iframe received focus |

Before/after screenshots were visually reviewed alongside computed styles. The browser's full-page capture produced sticky-header/scale artifacts, so screenshot files are not a reliable automated pixel-diff baseline. Geometry comparisons were made at matching CSS viewport sizes with motion paused. Fresh viewport captures are supplied below. Hidden children of closed `details` and inactive layout properties were excluded from the visible-layout conclusion. This is not a cross-browser pixel-equivalence claim.

The final source review also restored the original hover alpha and default transition easing. OS-level reduced-motion emulation was unavailable in the connected browser. The compiled reduced-motion rule was inspected, the original preference subscription was retained, and the equivalent shared pause suppression was exercised; changing the OS preference remains a manual follow-up. No new visual or functional regression was found in the completed checks.

Existing Speedbreak media/community URLs and detailed HVP content remain pending, as documented in `CONTENT_STATUS.md`. No destinations or product claims were invented. Work remains local.

![Desktop production preview](previews/styling-after-desktop.jpg)

![Mobile production preview](previews/styling-after-mobile.jpg)
