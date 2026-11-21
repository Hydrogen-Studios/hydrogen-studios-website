# Styling architecture and migration verification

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
