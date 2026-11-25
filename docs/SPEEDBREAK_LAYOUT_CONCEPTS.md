# Speedbreak layout exploration archive

The first six responsive page studies explored a dedicated Speedbreak identity without an opening hero image. The user later selected a combination of **Slipstream** typography and accent sections with **Prism Fold** cards from a subsequent in-chat study. That combined design is now implemented at `/speedbreak`, with a dedicated header and the shared studio footer. See [Content status](CONTENT_STATUS.md) for the current implementation and outstanding assets.

The six earlier directions below are retained as design history. Their initial recommendations and implementation suggestions do not supersede the approved combined design.

The interactive gallery is a local-only review artifact, excluded from version control and deployment. It remains available in the original working directory at `http://localhost:3000/speedbreak-concepts/index.html` while the development server is running; it is not included in a fresh checkout. The standalone entry file is `public/speedbreak-concepts/index.html`. Use the six concept buttons, Desktop/Mobile width controls, Design notes, visual overview, and comparison table. Query strings such as `?concept=garage` open a specific study. “View page alone” opens the selected design without comparison controls.

## Six design directions

| Direction | Desktop composition and logo | Section sequence | Mobile adaptation | Tradeoff |
| --- | --- | --- | --- | --- |
| Midnight Editorial | Original color logo in the upper-left masthead, 280px wide. Large left headline, right alpha/status column, editorial contents and bottom text rule. | Driving and build; world; media; status; community; FAQ. | Headline and description lead, followed by action and an inline alpha strip. Editorial spreads stack; contents rail is omitted because game section navigation stays available. | Best balanced identity with limited approved imagery. A sticky status rail is an optional later refinement. |
| The Blackwater File | Color logo at the upper right, 240px wide. Tall Blackwater spine, center premise, right chapter index. No fabricated story evidence. | World; driving and build; status; media; FAQ; community. | City spine becomes a normal heading. File links stack below the premise; world details remain native disclosures. | Most distinctive story introduction; requires restraint so it never implies invented canon. |
| Garage Index | Color logo at upper left, 220px wide. Two-column introduction and interactive Build/Tune/Drive workbench; four-part status strip below. | Driving and build; media; world; status; community; FAQ. | Large verb buttons and one readable description replace dashboard density; status strip becomes 2×2. | Strong mechanical focus. Needs approved captures before any real tuning or car comparison can be shown. |
| After-hours Manifesto | Color logo centered at 320px. Full-width typographic poster, pink Blackwater band, two-column premise/actions beneath. | World; media; driving and build; community; status; FAQ. | Headline wraps naturally at 65px, accent strip is flat, copy and actions stack. No overlapping words or horizontal poster scrolling. | Strongest visual signature; avoid more large slogans below the opening. |
| The Open Workshop | Color logo at 340px in a publication masthead; permanent premise alongside an honest status ledger. | Status and updates; driving and build; world; community; media; FAQ. | Premise precedes the ledger; update content becomes one vertical stream. | Best pre-alpha audience hub. Real updates are needed before treating this as an active journal. |
| Choose Your Route | Color logo centered at 260px above premise. Three text lanes for world, garage and project, joined by an abstract line. | World; driving and build; status; media; community; FAQ. | Three large stacked links; connecting line removed. All destinations remain in normal page flow. | Best for a growing content library. Do not hide essential information behind a choice. |

The opening headlines are draft editorial copy, not game taglines approved for publication. The actual logo is never recreated with the heading font or stretched to fit a layout.

## Content and asset decisions

The public pitch, Blackwater setting, genre, in-development status, and “alpha demo coming soon” are approved. When the [live page](https://hydrogenstudios.us/speedbreak) was inspected before implementation, it contained an introduction, availability and a brief pending-content block.

`website-spec.md` supplies the development direction: single-player-first, accessible driving with simulation-inspired depth, tuning, visual customization, races and missions with rewards and unlocks. Those themes are explicitly labeled as direction, not playable or promised alpha features. Specific cars, manufacturers, handling systems, controller or wheel support, platforms, accessibility options, system requirements and release dates are unverified. No internal narrative material or spoilers were used.

The user supplied the original `E:/SPEEDBREAK-ASSETS/Graphics/Logo_MAIN/T_speedbreak_shear6_rotate2_color.svg`. The prototype uses an unchanged copy at `assets/speedbreak-color.svg`, preserving its 1027.55×273.5 viewBox, gradient and proportions. It replaces the initial PNG preview in all six directions. Mobile logo width is 240px; the closing signature is 150px. Avoid repeating the logo at every chapter.

The website's existing Anton display font, MADE Outer Sans Thin body file and Bold file are bundled for local parity. The existing implementation maps the Thin file to weight 300; this study preserves that behavior rather than claiming a missing Light file was supplied. The color system uses the approved `#555CFD`, `#F50170` and `#10003C` with neutral dark surfaces. Existing studio branding is retained.

The carousel uses three explicitly labeled proposed capture slots, with previous/next controls and no invented gameplay. The trailer position is an unpopulated module with the existing studio YouTube destination. The roadmap reports Now / Next / Later without dates or percentages. The updates module has an honest empty state, not fabricated development posts.

Discord, YouTube and Instagram use `src/lib/studio-links.ts`. Discord is labeled studio community rather than a separate verified game invite. Steam and Patreon remain informational pending positions with no fake URLs, disabled purchase controls, made-up membership benefits or download actions. FAQ includes honest availability, platform, car/input and accessibility answers. Press kit is proposed with a direct studio contact link, not a nonexistent ZIP.

## Initial implementation recommendations

The original recommendations below concerned the six preliminary directions. The final implementation remains at `src/app/speedbreak/page.tsx`, with static content on the server and small interactive components. It retains local fonts and the existing studio footer, while using its own header through `LandingFrame` and `StudioHeaderBoundary`, as subsequently requested by the user. The prototype’s extra closing attribution was omitted in favor of the shared footer.

Recommended component boundaries:

- `SpeedbreakLogo`: a server component using `next/image` with intrinsic dimensions, useful alt text and `object-contain`. Use the supplied SVG directly without modifying its gradient or logo geometry.
- `SpeedbreakIntro`: selected direction's static first-screen composition and approved pitch from `src/lib/product-content.ts`.
- `GameFeatures`, `BlackwaterSection`, `DevelopmentStatus`, `CommunityLinks`, and `GameFAQ`: server-rendered sections with stable anchor IDs. Use native `details` for disclosures.
- `MediaCarousel`: a small client boundary only when real media exists. Use React state, previous/next buttons, clear captions, a polite count announcement and no auto-advance. Lazy-load images after the first screen.
- `WorkbenchTabs`: a small client component only if Garage Index is selected. Use pressed buttons and a persistent description with a polite announcement; do not add a simulation or configurator dependency.
- `ClickToPlayTrailer`: render only when an approved video exists. Show a real poster first, then mount the player on explicit activation; no autoplay audio.

Use the existing Tailwind v4 tokens and ProductTheme scope. For Editorial, start with `grid grid-cols-1 desktop:grid-cols-12` and give the introduction seven columns, a spacer two and status three. Use `font-heading`, `font-body`, `bg-speedbreak-background`, `border-project-border`, and existing project action styles. Keep ordinary spacing/layout in utilities; put poster geometry, dossier writing mode, route connectors and scoped container-query preview styles in a CSS Module. Do not copy the standalone prototype's global selectors into `globals.css`.

Keep structured content as typed arrays with an explicit status such as `approved`, `direction`, or `proposed`, and optional verified destinations. Missing URLs should omit active controls. Derive storefront prominence from the presence of an approved Steam URL: Discord is primary today; wishlist can become primary when the store page exists. Add neither invented `SoftwareApplication` platform metadata nor release dates.

Preserve native anchor navigation and logical heading order. Keep body copy at least 16px, focus visible, controls comfortably touchable, and animation optional. The prototype uses container queries so its Mobile button applies the same narrow layout as an actual narrow viewport; production can use existing tablet/desktop breakpoints. Prefer `clamp()` display sizes over fixed oversized headings. No extra dependencies, CMS, analytics, forms, or animation packages are needed.

## Delivery and review

During the initial exploration, `/speedbreak` was preserved. Those review assets remain local in `public/speedbreak-concepts`, excluded by `.gitignore` along with their generated ZIP and raw captures. They are not part of the committed application or a fresh checkout. The original SVG is used as supplied; no Illustrator conversion or new artwork was generated.

Earlier desktop and mobile screenshots remain local in `docs/previews/speedbreak-concepts`. The comparison's Design notes contain per-concept reasoning, SVG placement, mobile behavior and implementation guidance. A [final implementation preview](previews/speedbreak-landing/final.jpg) is retained in version control.

Browser checks covered all six designs at 1440×1100 and 390×844, with loaded logos and no horizontal page overflow. An additional 320px-width pass found no heading, copy or image boxes outside the page. The simulated Mobile control produced the intended 390px preview. Six visual comparison buttons, concept switching, Design notes, garage Tune/Drive controls, media next/previous, FAQ disclosure, native section anchors and keyboard activation were exercised. No broken anchor destinations or final broken images were found; keyboard focus had a visible outline. The browser reported no captured errors. Reduced-motion suppression is included in CSS; OS-level preference emulation was not performed.

`node --check public/speedbreak-concepts/prototype.js` and `git diff --check` passed. No framework application files or dependencies changed, so no Next.js production build was needed for this static review gallery. The existing local server was reused and left running; the attempted additional server exited after detecting it. No Next.js issue requiring an agent-feedback report was identified.
