# OCTANE documentation preview — 2026-12-12

The consolidated outline contains eight groups, 213 pages, and 714 sections.
Each page has one Markdown file; sections are anchored headings within it.
Pages are generated from JSON and Markdown using `npm run docs:build`; see
[OCTANE_DOCS_AUTHORING.md](./OCTANE_DOCS_AUTHORING.md). The earlier preview
pages and redirects were discarded at the user's request. The new pages are
planned placeholders, not confirmation of product features. As requested, all generated
pages are public and indexable, and search includes planned and draft pages;
status-based publication filtering is not implemented.

The standalone HTML documentation preview is served at `/octane/docs` from `public/octane-docs/`, with a link from the OCTANE product page. Its handbook-derived styling and embedded Anton/Bai Jamjuree fonts are independent of the main site's typography. The overview, quick setup guide, nested vehicle-system categories, sample references, and related-topic links demonstrate layout and navigation only; installation instructions, settings, and technical content remain unverified and pending.

The OCTANE product page and documentation share a compact Hydrogen Studios favicon: a white H and Neon Citrus 2 on a transparent background, with no studio wording. Other site routes retain their existing icons.

The Wheel Alignment page demonstrates nested Markdown headings in its
page-specific table of contents; its technical content remains unverified.

Article last-updated dates are maintained manually alongside the preview content.
Article descriptions sit below the subdued last-updated and reading-time metadata, using the body text size.

Some categories retain their existing decorative icons beside their article titles.

The preview uses a shared type scale: 16px for reading copy and content titles, 14px for navigation and supporting details, and a separate hierarchy for section, responsive page, and responsive hero headings. Deep sidebar labels wrap, with compact nested indentation.

Reading copy uses the softer theme text color, while article headings and emphasized text retain the primary foreground.

Its light theme uses a cooler, darker green accent and a matching recolored copy of the supplied OCTANE logo on a light surface. Desktop sidebars have equal widths, keeping the existing center content width centered.

Both themes use restrained OCTANE-inspired ambient lighting and surface gradients, including in the search modal and selected results; the hero and article headings remain free of localized background gradients. The light theme retains its accessible green accent.

Preview callouts have a square green left accent, no other borders, and fade into the page toward the right.

Sidebar topic numbers use a hierarchical manual-style sequence (for example, 2, 2.1, and 2.1.1); the documentation overview remains unnumbered. Selected topics share the same outlined treatment at every nesting level.

Sidebar category links span the full row, with a separate arrow control for
expansion. The chevron flips vertically and the nested list animates unless reduced motion
is requested.

Article headings are uppercase, with their full hierarchy shown in header breadcrumbs and the current page highlighted in green. Documentation links to the `/octane/docs` homepage, topic ancestors link to their pages, and group labels are non-clickable. The homepage breadcrumb displays only Documentation; older `#overview` links still work.

# OCTANE specialization section — 2026-12-10

Added Optimization after the original Integration chapter, using the existing chapter navigation and scroll spy. Integration retains its two-by-two grid, including multiplayer and initial scope; Optimization is the only new navigation entry. Chapter anchor offsets account for both sticky navigation layers.

Authoritative content: `Docs/Product/octane_product_description.md` in Hydrogen-Studios/OCTANE-Vehicle-Physics at commit `8f04409a9794ca4391e9542e4d88f6317e0244a4`, supplied by the user and retrieved from GitHub. The default branch initially returned the earlier description; the explicit commit contains the new section.

The server-rendered source diagram connects the full framework, an independently exportable Project Specialization Specification, and a separate deterministic derivative. The Brush-only example retains applicable vehicle tuning, shared dependencies and required public integrations. A separate optional AI-assisted engineering treatment uses the same specification and describes profiling and regression testing. Both workflows are explicitly in design and technical investigation; no tools, benchmarks, availability dates or measured performance gains are claimed. The general-purpose framework remains authoritative upstream. No dependencies, client JavaScript, or new animations were added.

Verification: TypeScript and production build passed. Full lint passed with no errors and the existing unused-variable warning in `public/speedbreak-concepts/prototype.js`. Browser checks at 320, 390, 820, 1024 and 1440px found no horizontal page overflow or clipped new-section text. Desktop, tablet and mobile compositions were visually inspected. Optimization anchor placement and active-section highlighting worked below the sticky navigation; mobile active links remained visible in the existing scrolling nav. Keyboard Tab/Shift+Tab focus and Enter activation were verified. No browser console errors were observed. Reduced-motion behavior was checked in source: the static diagram adds no motion and its reveal enhancement inherits the existing reduced-motion rules; OS preference emulation was unavailable. Work remains local; no publication performed.

# Artist handbook collection diagram — 2026-12-01

Replaced the section 5.1 collection hierarchy code block with a responsive, expandable tree using the handbook theme. Preserved all 77 source entries and their relationships. Added Expand all / Collapse all controls, keyboard-accessible native disclosure, print expansion, and a fully expanded SVG companion for the official Markdown.

# Artist handbook modifier diagram — 2026-12-01

Replaced the modifier-order code block in section 7.3 with a Blender-inspired diagram that follows the handbook theme. The modifier sequence remains unchanged, Decimate is shown normally off, and a further Data Transfer pass is optional. Widened the desktop contents rail from 280px to 420px at the user's request. The official Markdown uses a matching vector diagram.

# Artist handbook navigation update — 2026-12-01

Removed the redundant VEHICLE ART sidebar label, moved Overview up, and named the landing page Overview. Shifted the desktop contents divider left with a 280px contents rail. Added 300ms ease-in/out contents navigation with reduced-motion support. Each of the 20 chapter headers now shows reading time followed by a bullet and a concise chapter description. Main-site /artist and /artist/index.html now permanently redirect to the live artist.hydrogenstudios.us subdomain. Standalone/local-preview HTML remains usable.

# Artist handbook — 2026-12-01

Added the approved Speedbreak vehicle modeling handbook under `public/artist/`, with embedded fonts, images and interaction. `/artist` serves the handbook; host-based routing prepares `artist.hydrogenstudios.us` on the existing Vercel project. The main website retains its existing homepage. Domain activation requires attaching the subdomain to that project and completing Vercel's DNS instructions. See `docs/ARTIST_HANDBOOK.md` for maintenance and deployment setup.

# DynaCam rebrand — 2026-11-30

DynaCam supersedes Advanced Vehicle Camera in active site branding. Route `/dynacam`, homepage anchor `/#dynacam`; no legacy redirects. Hot Salmon #F35D6D accents and Neutral Charcoal #151515 backgrounds are scoped to DynaCam. The shared white text opacity hierarchy and glass overview panel background, radius, blur and shadows are preserved; overview dividers use salmon. OCTANE, Speedbreak and studio branding retain their current identities.

Both supplied SVGs are copied byte-for-byte: secondary horizontal logo on the product page; the homepage preview uses the shared display heading. Source SVG artwork includes #F35D6D and #F15C6C tones; these are preserved rather than recolored. The website accents use #F35D6D. Existing product content/prices, Fab, Notion, support and both YouTube destinations are retained. The thumbnail is renamed to `dynacam-demo.jpg` without altering the image. Download demo remains disabled because no build was supplied. Earlier dated branding notes below are historical.

## DynaCam changed files and verification

Added `src/app/dynacam/page.tsx`, `src/components/home/DynaCamPreview.tsx`, `src/components/projects/DynaCamLogo.tsx`, and both `public/logos/dynacam-logo-*.svg` assets. Renamed the unchanged video thumbnail to `public/media/dynacam-demo.jpg`; removed the old AVC route and preview file. Updated `src/lib/site-config.ts`, `src/lib/plugin-content.ts`, `src/lib/studio-links.ts`, `src/app/tokens.css`, `src/components/home/DeveloperTools.tsx`, `src/components/home/ProductShowcase.tsx`, `src/components/layout/PrimaryNavigation.tsx`, `src/components/layout/Footer.tsx`, `src/components/projects/PluginPage.tsx`, `src/components/projects/ProjectPage.tsx`, `src/components/projects/ProductTheme.module.css`, `src/components/media/DemoPlayer.tsx`, `src/components/media/DemoPlayer.module.css`, and `src/components/ui/ActionLink.module.css`. Updated current identity guidance in `AGENTS.md`, `.github/instructions/implementation.instructions.md`, `website-spec.md`, `docs/DESIGN_SYSTEM.md`, `docs/STYLING_ARCHITECTURE.md` and this file.

Production build including TypeScript passed after the corrected #F35D6D color. Full lint passed with zero errors and the existing unused-variable warning in `public/speedbreak-concepts/prototype.js`. HTTP checks returned 200 for homepage, DynaCam, OCTANE and Speedbreak; old `/avc` returns 404 with no redirect. Active source has no AVC name/path references. Source/copy SHA-256 hashes match for both logos. Browser checks at desktop 1280px and mobile 390px confirmed loaded logos, no horizontal overflow, muted white body/eyebrow values (60%/40%), #F35D6D accents, preserved overview glass background and shadows, homepage product navigation, keyboard license switching, and video iframe activation retaining the original YouTube ID. No browser console errors were observed. External video playback was not verified beyond iframe activation; links and embed destinations remain unchanged. Download build remains pending. No dependencies added or deployment performed; unrelated work preserved.

# OCTANE editorial page — 2026-12-10

The `/octane` route uses the same split product-header pattern as DynaCam, followed by nine editorial chapters. The intended offering follows the supplied brief and feature list. A rear-wheel-drive chassis schematic, five wheel contact diagrams grouped by model fidelity, and a braking load-transfer diagram accompany the copy.

The Suspension, Tire Grip, and Powertrain chapters each include a keyboard-accessible illustration using representative geometry and example values. The Authoring chapter summarizes shared vehicle, surface, and input settings. The page describes intended features and does not show validated OCTANE simulation or performance data.

OCTANE remains in development. The header displays TBD for pricing, pending documentation, and coming-soon states for the demo and Fab listing. Product support destinations also remain pending.

# OCTANE rebrand — 2026-11-30

OCTANE Vehicle Physics uses `/octane` and `/#octane` throughout active source, navigation and footer. The old route is removed without a redirect per user direction. `public/logos/octane-logo-primary.svg` is a byte-identical copy of the supplied attachment (SHA-256 E3F4F971CCCA26237BD025DE7AEE727E73772D3C19D545CEC2E5D4C117AAF373), used on the homepage preview and product heading. Its artwork is preserved. Scoped palette: Neon Citrus #CFFF2E accents, Deep Graphite #12151B surfaces, Pure White #FFFFFF text. The old tread artwork is removed. The existing page-background radial gradient is retained using citrus over graphite; Explore OCTANE retains the shared animated button gradient with citrus and graphite text. Studio, AVC and Speedbreak retain their identities.

Pricing, detailed features, demo footage/build, Fab listing, documentation and product support destinations remain pending; existing disabled controls and honest media placeholders remain. Earlier dated entries below describe historical implementations and are superseded for product branding, routes and artwork by this entry.

## Rebrand verification and changed files

Production build and TypeScript passed. ESLint completed with zero errors and one existing unused-variable warning in `public/speedbreak-concepts/prototype.js`. Whitespace checks passed. Browser checks covered homepage and OCTANE at 390px and desktop widths (1280/1440px), no horizontal overflow, native SVG proportions/loading, exact white text and graphite surfaces, citrus action colors, keyboard license switching, mobile nested navigation and menu closing, and the homepage Explore OCTANE destination. Restored radial page background and citrus button gradients were verified in the browser after rebuilding. No browser console errors were observed. HTTP checks: `/`, `/octane`, `/avc`, `/speedbreak` return 200; `/hvp` returns 404 with no redirect. No dependencies added or deployment performed. Existing unrelated working changes are preserved.

Added:
- `src/app/octane/page.tsx`
- `src/components/home/OctanePreview.tsx`
- `src/components/projects/OctaneLogo.tsx`
- `public/logos/octane-logo-primary.svg`

Updated:
- `src/app/tokens.css`
- `src/components/home/DeveloperTools.tsx`
- `src/components/home/ProductShowcase.tsx`
- `src/components/layout/Footer.tsx`
- `src/components/layout/PrimaryNavigation.tsx`
- `src/components/projects/PluginPage.tsx`
- `src/components/projects/ProductTheme.module.css`
- `src/components/ui/ActionLink.module.css`
- `src/components/ui/GlassPanel.tsx`
- `src/lib/plugin-content.ts`
- `src/lib/site-config.ts`
- `AGENTS.md`
- `.github/instructions/implementation.instructions.md`
- `website-spec.md`
- `docs/DESIGN_SYSTEM.md`
- `docs/STYLING_ARCHITECTURE.md`
- `docs/CONTENT_STATUS.md`

Removed:
- `src/app/hvp/page.tsx`
- `src/components/home/HvpPreview.tsx`
- `src/components/home/HvpArt.module.css`

# Content Status

## Speedbreak timing adjustment — 2026-11-25

User-directed follow-up: card selection, title rotation, and label fades now share a 400ms transition. Hover brightening takes 350ms. This supersedes the timings below; carousel behavior is unchanged. The user authorized committing and pushing this adjustment.

## Speedbreak motion timing and default autoplay — 2026-11-25

Card selection, title rotation, and label fades now take 480ms instead of 800ms; hover brightening takes 270ms instead of 450ms. Both are 60% of the previous durations. The carousel remains enabled by default and now continues while the pointer is over the images. Explicit pause/play, keyboard-focus pausing, manual selection, offscreen/background-tab pausing, and reduced-motion preferences remain supported. This supersedes the hover-pausing behavior described below. The user authorized committing and pushing this update.

## Speedbreak landing refinements — 2026-11-25

The user approved these refinements and authorized a full diff review, commit, and push. Review also restricted carousel hover pausing to mouse pointers so touch taps do not trigger simulated hover pauses. Local design studies and raw preview captures remain excluded from version control.

Local follow-up to the approved standalone design: widened the content container to 1760px, anchored the Blackwater accent to its text block, and changed the hero headline to “Reimagining the racing genre.” The three interactive pillars now cover the cars, the story, and the world. Card expansion and title rotation share an 800ms ease-in-out transition; hover brightening transitions separately, and the broader sheen uses each card’s gradient angle. Marketing copy uses the approved premise and documented game direction in player-facing language without repeated alpha-scope disclaimers; the alpha is still described as upcoming, with no promised date or feature list.

The header uses a smaller original logo, a spaced divider, a uniform muted uppercase studio attribution, uppercase navigation, and the existing Discord/YouTube/Instagram destinations. The effects control is at the bottom-right of the hero. The hero reuses the community link styling for Discord, Steam wishlist, and Patreon support, including sourced SVG symbols. The user confirmed no Steam or Patreon URLs are available; those two elements are disabled and say “Coming soon.” The alpha action is also a native disabled “Coming soon” button, reserved for a future download/terms page. No page or destination was invented. The bottom community section’s source and styling, the shared studio footer, and other routes remain unchanged apart from the requested wider Speedbreak content alignment.

The carousel advances every six seconds while visible, with a pause/play control, hover/focus and background-tab pauses, and manual navigation that stops autoplay until resumed. Automatic slide changes do not announce repeatedly to screen readers. Reduced-motion preferences disable autoplay and ambient motion. FAQ answers animate both opening and closing, keep one answer open, and hide collapsed content from keyboard and assistive technology. No dependency was added.

Verification: production build, TypeScript, focused ESLint, and diff whitespace checks passed; full ESLint has no errors and retains the existing unused-variable warning in the ignored design-lab prototype. Browser measurements at 320, 390, 620, 760, 1024, 1440, 1920, and 2560 CSS pixels found no horizontal overflow or clipped page text. The Blackwater accent’s left edge matches its text at each checked width. The desktop logo measured about 39px high in a 104px header; at 390px it measured about 32px in a 179px header, with uniform 10px uppercase credit text. Browser checks exercised automatic slide changes, pause, next-image wraparound, arrow keys, thumbnails, card selection with pointer/Enter, effects pause and keyboard resume, and FAQ single-open/Space-to-close behavior. Answer heights interpolated on opening and closing and settled to zero when closed, with hidden/inert states. OS-level reduced-motion emulation is unavailable in this browser connection; the shared media-query subscription and CSS rules are implemented. The community section matches the previous source exactly, and no other route, footer, or global source/style changed. The existing local development server was reused and left running.

## Speedbreak standalone landing page — 2026-11-25

The user subsequently authorized a full diff review, commit and push. The local-only design gallery, duplicated prototype fonts, ZIP archive and raw review captures are excluded from version control; the implementation, design notes and final preview are retained. No hosting settings were changed or manual deployment initiated.

The user approved the combined Slipstream typography/accent ledge and Prism Fold cards for implementation on the existing `/speedbreak` route, local only. The page now has its own scoped styling, original SVG logo, a linked “An original game by Hydrogen Studios” attribution to the right of the logo, uppercase header navigation, and selective use of the hero’s gradient text on the alpha and community headings. The shared studio header is omitted only on `/speedbreak` by `StudioHeaderBoundary`; the original studio footer and all other page implementations/styles are retained.

The static page is server-rendered; small client components own the expandable game pillars, optional ambient sheen, and manual gallery with thumbnails, keyboard controls, and live captions. Reduced-motion preferences suppress effects and disable the motion toggle. The game’s approved pitch and development-direction distinctions remain intact. Native FAQ disclosures group related answers without an extra dependency.

The original Speedbreak SVG is copied unchanged to `public/logos/speedbreak.svg`. Three optimized WebP copies of the existing studio automotive artwork are under `public/media/speedbreak`, explicitly labeled as studio artwork rather than game captures. These are the same preview images approved in the combined in-chat design. Speedbreak screenshots, trailer, Steam/Patreon destinations, press-kit download, release date, platforms, specific cars, input/accessibility options, and alpha feature list remain unannounced or pending. Existing studio Discord, YouTube, Instagram and email destinations are reused. No publishing, new dependencies, or changes to other product content are included.

Verification: production build and TypeScript passed; full ESLint completed with no errors and the existing unused-variable warning in the earlier design-lab prototype. Browser checks at measured 320, 390, 760, 1024 and 1440 CSS pixels found no horizontal overflow or clipped page text. Card selection, keyboard activation, optional sheen, gallery next/previous/thumbnails/arrow keys, single-open FAQ behavior, section-link focus, and footer Back to Top focus were exercised. The original footer navigated to AVC and back; the header attribution navigated home; homepage/HVP retained their studio header while Speedbreak used its own. Footer source/styles, global styles/tokens, homepage and AVC/HVP page sources have no diff. No browser errors were captured. OS-level reduced-motion emulation was not available; its subscription and CSS suppression are implemented. The existing development server was reused and left running. Work remains local.

## Speedbreak layout studies — 2026-11-25

Six local responsive layout studies are available in `public/speedbreak-concepts/index.html`, with a concept switcher, width preview, per-direction rationale, existing studio links, proposed media-slot carousel, garage verb controls, and FAQ. They preserve the production Speedbreak page. See `SPEEDBREAK_LAYOUT_CONCEPTS.md` for content scope and Next.js/Tailwind migration recommendations.

The user supplied the original Speedbreak SVG at `E:/SPEEDBREAK-ASSETS/Graphics/Logo_MAIN/T_speedbreak_shear6_rotate2_color.svg`. All six studies now use an unchanged copy at `public/speedbreak-concepts/assets/speedbreak-color.svg`, preserving the 1027.55×273.5 viewBox, gradient and proportions. This supersedes the initial PNG preview. No approved gameplay media, trailer, Steam URL, Patreon URL, press-kit download, dated updates, release dates, platforms or alpha feature list was added. Project design direction is visibly distinguished from approved public facts. Studio Discord, YouTube and Instagram reuse `src/lib/studio-links.ts`.

## Responsive audit content cleanup — 2026-11-24

With user authorization to fix audit findings, raw `[VERIFY PRODUCT RELATIONSHIP]` and `[VERIFY HVP FEATURE ...]` strings were removed from the visible homepage. The introduction now says “Explore our Unreal Engine camera and vehicle systems.” HVP highlights restate only its directly supplied simcade, modular, async description. The displayed hero wallpaper is labeled “Studio artwork · Development preview” rather than claiming its artwork is missing. This supersedes the older visible-placeholder descriptions below; it does not confirm internal project use or add HVP product capabilities. Detailed HVP features/media/destinations, download builds for both products, and HVP prices remain outstanding.

## License pricing toggle — 2026-11-23

Pointer follow-up: the large price text intercepted hits over the license control. A positioned stacking layer now keeps the toggle above that text. Browser pointer clicks on the label and SVG were verified independently on AVC and HVP; AVC changed to $44.99 and back to $24.99, while HVP changed licenses with placeholder prices. This resolves the earlier pointer-test limitation. The cycle icon rotates -90deg on hover/focus with the shared 200ms ease timing, returning on exit; reduced-motion suppresses rotation. Computed hover rotation, timing, and hit target were checked in-browser.

Both plugin pages now default to a right-aligned PERSONAL license toggle above the price. It switches to PROFESSIONAL and back, with a two-arrow cycle icon. AVC Personal is user-confirmed at $24.99 USD; Professional is user-confirmed at $44.99 USD. Both HVP prices remain placeholders. The toggle matches the USD text's 14px size and neutral muted color, brightens to white on hover/focus, and uses the header's 200ms ease color transition. Its top aligns with the title on desktop. The small client component keeps the rest of each page server-rendered, announces the selected license/price, and groups with the existing reveal animation. Build and focused lint passed. Browser checks confirmed both AVC prices with Enter/Space, HVP placeholder switching, computed type/color/transition values, and desktop top alignment without overflow. Pointer automation did not reliably activate the control in the current browser surface; keyboard interaction was verified.

## Demo download controls — 2026-11-23

Added a native disabled “DOWNLOAD DEMO · COMING SOON” button next to Documentation on both plugin pages, with an arrow-into-tray icon. Shared text-control classes match documentation typography, height, spacing, and icon size; disabled demo controls use neutral muted text. Controls wrap on narrow screens. Neither asset has a downloadable build, and no download destinations were invented. Production build and focused lint passed; HTTP checks confirmed disabled demo controls render on both routes.

## Asset price layout — 2026-11-23

Follow-up: user confirmed AVC at **$24.99 USD**. HVP remains `$XX USD`. Both prices now render at 88px rather than 64px, and the visible Price placeholder labels were removed. Title-to-description margins were halved to 8px mobile / 12px tablet and desktop. Production build passed.

Both plugin pages now display an unboxed, right-aligned price group at the top of the title's desktop grid row. Each shows `$XX USD` and “Price placeholder” until prices are supplied. The existing Fab control moved into this group: AVC retains its confirmed destination, HVP retains its disabled Coming soon state. Documentation remains beneath the description; Technical specifications keeps its glass panel. On narrow layouts pricing stacks below the introduction. Build passed; browser checks confirmed matching desktop title/price top positions on both routes and no horizontal overflow on desktop or the checked narrow HVP viewport. No actual prices or license terms have been inferred.

## Plugin technical brief update — 2026-11-23

- Both plugin routes use the shared technical brief layout: Developer Tools chapter label, equally spaced title, description, inline book/cart resource controls, demo/content column, and Technical specifications sidebar.
- The sidebar shares `GlassPanel` with the homepage plugin previews, preserving their radius, translucent surface, blur, and shadows. Existing shared typography, container, project colors, and link styles are reused.
- The user confirmed Unreal Engine **5.8+** for both plugins, superseding older compatibility-pending notes below.
- The user supplied AVC's direct Fab URL: https://www.fab.com/listings/9429a46e-b835-432e-8dbd-6eff1d705032. AVC documentation and demo are preserved; its documentation query string was corrected to use a literal `&` in the JSX value.
- HVP has no listing yet. Per user direction its tentative Fab button is disabled and labeled “Coming soon.” HVP documentation, demonstration media, detailed features, and product support destinations remain pending; no capabilities or URLs were inferred.
- Verification: production build (including TypeScript), focused ESLint, and diff whitespace checks passed. Browser checks covered both routes at desktop and narrow widths without horizontal overflow, equal title margins (40px desktop / 32px narrow), panel radius (20px) and blur (12px), resource destinations, visible keyboard focus, and AVC click-to-play playback. Changes remain local.

| Page | Content Element | Source / Status | Placeholder Status |
|---|---|---|---|
| **Homepage** | Studio Intro | New approved manifesto and exact supporting copy from `../homepagespec-clean.md` implemented; cinematic automotive artwork pending | [ ] |
| | Speedbreak Preview | New approved concise pitch and development indicators implemented; media/current version pending | [ ] |
| | Fab Asset Previews | Confirmed descriptions and three supplied AVC highlights implemented; real AVC thumbnail/player; HVP artwork and three feature positions visibly marked pending | [ ] |
| | Contact Info | **Ready** (Instagram/Fab/studio Discord/email) | [x] |
| **Speedbreak** | Game Pitch | **Ready** (Source-grounded) | [x] |
| | Gameplay/Screenshots | Pending Media | [ ] |
| | Discord/Patreon Links | Pending URLs | [ ] |
| **Advanced Vehicle Camera** | Feature Details | **Ready** (AVC Description) | [x] |
| | Demo Video | **Ready** (Link) | [x] |
| | Documentation/Support | **Ready** (Notion/Discord) | [x] |
| **Hydrogen Vehicle Physics** | Feature Details | **Pending** (HVP Details) | [ ] |
| | Demo Video | Pending Media | [ ] |
| | Documentation/Support | Pending URLs | [ ] |

## Local revision — 2026-11-21

The three dedicated routes now contain usable source-grounded previews. AVC documentation and support are grouped within AVC on both the homepage and its own page. The supplied AVC demo was opened and observed playing. Its authentic thumbnail is stored at public/media/avc-demo.jpg, sourced from https://i.ytimg.com/vi/PBEExWfyjtg/maxresdefault.jpg for the supplied video ID. This is AVC media, not Speedbreak media. The Notion destination could not be retrieved during research; detailed claims still rely on the directly supplied description.

## Confirmed studio destinations and introduction — 2026-11-21

The user supplied and approved the short “Who we are” description: “We’re a team of indie developers, artists, and car enthusiasts from around the world, volunteering our time to come together on passion projects.” It appears above Speedbreak.

The user confirmed all four “Find us” destinations:

- Instagram: https://www.instagram.com/hydrog2nstudios/
- Fab seller: https://www.fab.com/sellers/Hydrogen%20Studios
- Studio Discord: https://discord.com/invite/szfndVXYFn (same invite as existing AVC support)
- Email: contact@hydrogenstudios.us

These are implemented in `src/lib/studio-links.ts`. No social destinations are missing. The Fab seller page resolved with the studio name during verification; Instagram and Discord could not be independently fetched by the research tool, so their destinations rely on the user's confirmation. Project media and unannounced Speedbreak/other product destinations retain their existing pending status.

## Approved homepage redesign — 2026-11-21

`../homepagespec-clean.md` supersedes the earlier homepage compositions and introduction. This is a local development implementation, not approval to publish.

- Hero: official studio logo and confirmed Discord destination. No approved automotive background was supplied; the reserved dark composition is visibly labeled `Cinematic automotive artwork pending · Development preview`. Studio manifesto uses the explicitly allowed dark background pending approved artwork.
- Speedbreak: exact new homepage copy; `IN DEVELOPMENT`, `[CONFIRM CURRENT VERSION]` and `UP NEXT: ALPHA COMING SOON`. The artwork area reads `Artwork placeholder · Not a game screenshot`. No invented build number, gameplay image, demo link, release date or game community URL.
- AVC: three highlights grounded in the directly user-supplied description/FAQ in `website-spec.md`: drag-and-drop integration; Camera Profile Data Assets with real-time tuning; Blueprint/C++ accessible camera controls. Existing demo and dedicated-page documentation/support remain working. The supplied Discord symbol is used from `Discord-Logo.zip`.
- HVP: retain the supplied simcade modular async Unreal Engine 5 description and original tread artwork. `[VERIFY HVP FEATURE 1]` through `[VERIFY HVP FEATURE 3]` are development placeholders. Detailed features, demonstration media, support/documentation and listing destinations remain pending.
- Product relationship: no source establishes internal use in the studio's projects. The approved headline remains; `[VERIFY PRODUCT RELATIONSHIP]` and an explicit development note replace the unsupported supporting statement until verified or a factual replacement is approved.
- Footer: consolidated studio Discord/community support, confirmed email and four existing Explore destinations. The legal entity follows existing project guidance; current year is computed server-side with hourly revalidation. No empty legal links or unverified attribution wording was added.
- Publication still requires artwork/media/font rights, Speedbreak current version, HVP content, product relationship verification, final destination review, legal entity confirmation, and review of applicable Epic trademark and third-party video/privacy disclosures. No legal advice or claim of compliance is implied by this local preview.

Fresh architecture and verification results: `HOMEPAGE_REDESIGN.md`. Older QA documents describe earlier iterations.
