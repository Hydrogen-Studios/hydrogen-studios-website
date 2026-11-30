# DynaCam rebrand — 2026-11-30

DynaCam supersedes Advanced Vehicle Camera in active site branding. Route `/dynacam`, homepage anchor `/#dynacam`; no legacy redirects. Hot Salmon #F35D6D accents and Neutral Charcoal #151515 backgrounds are scoped to DynaCam. The shared white text opacity hierarchy and glass overview panel background, radius, blur and shadows are preserved; overview dividers use salmon. OCTANE, Speedbreak and studio branding retain their current identities.

Both supplied SVGs are copied byte-for-byte: secondary horizontal logo on the product page; the homepage preview uses the shared display heading. Source SVG artwork includes #F35D6D and #F15C6C tones; these are preserved rather than recolored. The website accents use #F35D6D. Existing product content/prices, Fab, Notion, support and both YouTube destinations are retained. The thumbnail is renamed to `dynacam-demo.jpg` without altering the image. Download demo remains disabled because no build was supplied. Earlier dated branding notes below are historical.

# Design System - Hydrogen Studios

## 1. Brand Identity
- **Core Concept:** A mix of **"precision engineering"** and **"high-energy arcade."**
- **Visual Direction:** Bold, technical, and high-contrast. It should feel engineered yet punchy.
- **Tone:** Professional and capable, but with a "cool," immersive edge.

## 2. Color System
- **Page-neutral colors (2026-11-23):** Shared foreground, copy, muted, caption, focus, border, and surface tokens use unsaturated white with role-specific alpha. Text opacity is 94% / 76% / 68% / 64% for foreground / copy / muted / caption; borders use 16%, surfaces 5% or 2%, and focus 85%. Shared glass reflections are neutral white. Project borders/surfaces inherit these shared values. Product accents, colored titles/links, and intentional background identities remain chromatic.
- **Confirmed Colors:**
    - **Breaker Blue:** `#2a67fe` (Primary accent)
    - **Dark Blue:** `#023455` (Secondary/Deep blue)
    - **Backgrounds:** Near-black and deep-blue (Mostly dark aesthetic).
    - **Typography:** White (Primary) and bright-blue (Accents).
- **Proposed Tokens:**
    - Neutral Grays (for secondary information).
    - Interactive states (hover/active) based on Handel Blue.

## 3. Typography
- **Display text:** `Anton`, with shared `--tracking-display: 0em` and `--leading-display: 1.1`. Applies to display headings, hero destination labels, while OCTANE uses its supplied logo artwork. This supersedes earlier Big Shoulders Display guidance.
- **Body/Details:** `MADE Outer Sans Light` (300).
- **Tracking:** MADE Outer Sans Light uses `--tracking-body` (currently `.02em`), Bold uses `--tracking-bold` (`.08em`), and Thin uses `--tracking-subheading` (currently `.24em`), including “WELCOME TO BLACKWATER”. These shared values supersede the earlier per-component tracking settings.
- **Small subheadings/Labels:** `MADE Outer Sans Thin` (100).
- **Buttons/Navigation:** `MADE Outer Sans Bold` (700). Only Thin, Light, and Bold are loaded for this family. This user-directed system, approved 2026-11-23, supersedes the historical Bai Jamjuree notes below; current display headings retain their existing font.
- **Accents:** `Dark Dimension` and `TJF Hardhatt Extra Bold` - Used sparingly for visual impact.

## 4. Layout & Spacing
- **Grid:** Balanced, clean layout that prioritizes large visual focal points.
- **Spacing:** Generous use of white space (dark space) to allow imagery and oversized type to breathe.
- **Content Widths:** Max-width containers to maintain readability on ultra-wide displays.
- **Responsive Breakpoints:** Standard mobile/tablet/desktop scaling with content prioritisation for smaller screens.
- **Section Composition:** Studio introduction leads with oversized branding; Speedbreak and Fab assets are revealed with equal emphasis via scrolling.

## 5. Component Guidelines
- **Navigation:** Persistent header with clear paths to Speedbreak and Fab assets.
- **Buttons:** High-contrast, using Handel Blue or White with clear state changes.
- **Product Showcases:** Large imagery or video containers with clear "Click to Play" indications.
- **Media Containers:** Optimized for high-quality vehicle imagery and gameplay footage.
- **Footer:** Minimal, containing studio intro and contact links (Email/Discord).

## 6. Motion & Interaction
- **Opening:** Animated studio branding and vehicle reveal.
- **Product Pages:** Restrained, functional motion for UI elements.
- **Reduced Motion:** All animations must be strictly optional/disabled for users with reduced-motion preferences, preserving all content and functionality.

## 7. Visual Anti-Patterns (DO NOT USE)
- Generic "AI-generated" landing page aesthetics (e.g., generic glassmorphism, excessive cards).
- Meaningless decorative gradients.
- Repetitive section labels or generic "About Us" blocks.
- Generic marketing "fluff" language.
- Inventing missing imagery or placeholders that look "final."

## 8. Accessibility
- **Contrast:** High contrast between white/blue and dark backgrounds.
- **Keyboard:** Full keyboard navigation with clearly visible focus indicators.
- **Responsive:** Usable on all screen sizes without loss of essential content.

## 9. Asset Usage
- **Logos:** Preserve supplied Hydrogen Studios logos and proportions from `brand-assets/`.
- **Media:** Do not invent missing media. Use clearly marked placeholders for missing footage/links.
- **Source:** Preserve the studio's existing identity; reference sites are for inspiration only.

## Status of Decisions
- **Confirmed:** Brand concept, Colors, Typography, Launch Pages, and Motion moments.
- **Recommended (Awaiting Approval):** Specific grid measurements, specific motion intensity.

## User-directed homepage refinement — 2026-11-21

The user requested a smaller opening brand treatment, the official expanded logo in the header, a more distinctive navigator, clearer AVC resource grouping, more natural copy and more varied layouts. Gradients, glows and other effects are explicitly welcome when the result remains alive, sleek and professional. These directions supersede the earlier oversized-logo proposal. The implemented second preview uses directional lighting, original ribbon artwork and optional motion; final composition and draft copy remain under visual review. See docs/HOMEPAGE_AUDIT.md and docs/HOMEPAGE_HANDOFF.md.

## Styling implementation — 2026-11-21

The current composition is preserved through semantic tokens, Tailwind utilities in reusable React components, and colocated CSS Modules for complex artwork/motion. See [STYLING_ARCHITECTURE.md](STYLING_ARCHITECTURE.md) for ownership, exact breakpoints, migration verification, and limitations. These tokens name existing values; this refactor introduces no new visual approval decisions.

## Product palettes and refinement — 2026-11-21

The user approved distinct project identities:

- **Speedbreak:** blurple `#555CFD`, hot pink `#F50170`, and dark purple background `#10003C`. The homepage chapter and dedicated route share these values, with blurple actions, pink editorial/status details, and purple artwork/surfaces.
- **Advanced Vehicle Camera:** hot pink `#F50170` as the sole chromatic accent, with neutral dark surfaces. Its homepage article, dedicated route, resources, player controls, and navigation indicators inherit the same theme.
- **OCTANE Vehicle Physics:** Neon Citrus `#CFFF2E` accents, Deep Graphite `#12151B` surfaces, Pure White `#FFFFFF` text, and the unchanged supplied primary SVG logo. No steel grey or off-white. Its route and homepage anchor are `/octane` and `/#octane`; no legacy route or redirect is retained.

`ProductTheme.module.css` scopes inherited semantic project tokens; `tokens.css` exposes them to Tailwind utilities. The exact brand colors are used in decorative/large treatments. Lighter text tints preserve contrast, and pink action backgrounds use `#C9005B` (white contrast 5.78:1) with `#DA0064` on hover (5.04:1). Speedbreak actions use the exact blurple (4.84:1 against white). Studio blue actions retain `#2A67FE` (4.70:1 against white) and darken on hover.

The refinement retains local Big Shoulders Display and Bai Jamjuree. Sentence/display headings now use line heights of approximately 1.1–1.15 instead of tightly stacked sub-1 values. Short Speedbreak display headings remain uppercase; longer headings retain sentence case.

Primary project actions are filled buttons with arrows and an underline on hover; in-page jumps and supporting resources use quieter, visibly underlined links. Hover transitions change colors rather than switching between gradient and solid backgrounds. Keyboard focus remains visibly outlined and motion preferences still suppress transitions/animations.

Primary header navigation consistently opens project pages. “Our work” contains full project names plus “Who we are” and “Find us” anchors, all using body typography. A compact introduction using the user's supplied team description sits before Speedbreak. The former studio section is replaced by four icon-and-label contact/social links. The user confirmed the studio Discord destination also serves AVC support, so it can be used for “Join Discord” while support links retain their product labels. URLs live in `src/lib/studio-links.ts`.
