# Hydrogen Studios website specification

> Status: Ready for implementation with deferred items | Last updated: 2026-11-14
> Labels: Chosen / Recommended / Open / Out of scope

## Purpose and audience
- **Chosen:** Website for Hydrogen Studios, LLC, a game design/development studio owned by the user.
- **Chosen:** A “cool landing page” with two main destinations: Speedbreak and Fab assets.
- **Chosen:** The Fab assets are Advanced Vehicle Camera and Hydrogen Vehicle Physics.
- **Chosen:** Equal emphasis on Speedbreak and Fab assets, with two clear paths under the Hydrogen Studios brand.
- **Recommended audience:** Players interested in Speedbreak and developers evaluating the studio’s assets.
- **Chosen actions:** Discover Speedbreak, join its Discord, support it on Patreon; evaluate assets and visit their Fab listings.
- **Recommended success measures:** Visitors can identify the studio, find both main paths, understand each product, and reach Discord, Patreon, support, or Fab without confusion. Automated analytics is not currently requested.
- **Open:** Whether any additional audience needs priority or quantitative tracking is desired later.

## Pages and content
| Page or destination | Visitor goal | Key content | Main action | Status |
|---|---|---|---|---|
| Studio landing page | Discover Hydrogen Studios and its work | Studio introduction and two clear paths | Explore Speedbreak or Fab assets | Chosen |
| Speedbreak | Discover the game and get involved | Gameplay, screenshots, alpha demo coming soon, Discord and Patreon links | Join Discord; support development on Patreon | Dedicated page chosen; concise homepage preview |
| Fab assets | Discover the studio’s development assets | Advanced Vehicle Camera and Hydrogen Vehicle Physics | To establish | Destination chosen; page scope open |
| Advanced Vehicle Camera | Evaluate the asset before visiting Fab | Detailed features, videos, documentation or support links | View on Fab | Dedicated page chosen |
| Hydrogen Vehicle Physics | Evaluate the asset before visiting Fab | Detailed features, videos, documentation or support links | View on Fab | Dedicated page chosen |

- **Chosen launch scope:** Four pages: homepage, Speedbreak, Advanced Vehicle Camera, and Hydrogen Vehicle Physics. Put a short studio introduction, contact information, and both asset previews on the homepage.
- **Out of scope for launch:** Separate About, Contact, and shared Assets overview pages.

- **Chosen:** Each Fab asset gets a dedicated website page with detailed features, videos, and documentation or support links before linking to Fab.
- **Chosen:** Speedbreak has a dedicated game page with gameplay, screenshots, the upcoming alpha, Discord, and Patreon; keep its homepage preview concise.
- **Chosen:** Both asset previews live on the homepage and link to their dedicated product pages; no shared overview page at launch.
- **Open:** Fab listing URLs, Speedbreak media, product imagery, and source/licensing details for website media. Studio logos and fonts have been supplied.
- **Chosen:** Speedbreak has no store page or available demo. An alpha demo is coming soon; no release date has been supplied.
- **Chosen:** Speedbreak visitors should discover the game, join Discord, and have an option to contribute to the project on Patreon.
- **Open:** Speedbreak Discord invite and Patreon URL; game media. The supplied asset-support Discord is recorded below; its use for Speedbreak has not been confirmed.

### Asset content supplied during discovery
- **User-confirmed update, 2026-11-23:** Both plugin pages use the approved Technical brief layout, “Developer Tools” chapter label, equal title spacing above/below, inline Documentation/book and View on Fab/cart controls below the description, and a “Technical specifications” panel sharing the homepage plugin preview glass styling. Both list Unreal Engine 5.8+. AVC Fab listing: https://www.fab.com/listings/9429a46e-b835-432e-8dbd-6eff1d705032. HVP has no listing yet and uses a tentative disabled Fab button. These decisions supersede conflicting pending compatibility/listing notes below.
- **Chosen:** Defer detailed asset copy and continue website planning. Retain the supplied material for later drafting.
- **User-supplied AVC description:** Advanced Vehicle Camera is a customizable, modular camera system for pawns, with drag-and-drop integration, a commented node/function library, detailed documentation and guides, and an example pawn. Camera Profile Data Assets store behaviors; profiles can be cycled and tuned in real time. Custom game logic can drive the camera, and camera variables can drive local post-process or camera-shake effects.
- **User-supplied AVC FAQ:** Supports non-vehicle pawns as well as vehicles; includes racing-game-inspired presets and supports custom presets; C++/Blueprint-accessible functions can alter camera properties during construction and at runtime.
- **Supplied AVC documentation:** https://hydrogenstudios.notion.site/571ddd591baa4eb0b1b6c01ba2f8e1d5?v=5ee276a6c52143d381bce73a6ce6c979&pvs=4
- **Supplied AVC demo:** https://youtu.be/PBEExWfyjtg
- **Supplied AVC support:** Discord https://discord.gg/szfndVXYFn and email contact@hydrogenstudios.us for questions or bug reports. User describes support as best effort depending on the project; no response-time commitment supplied.
- **User-supplied HVP description:** “a simcade modular async vehicle physics system for UE5.”
- **Open:** HVP feature details, demos, documentation and support destination; both Fab URLs; engine/version compatibility and current availability. Do not infer these from product names or the AVC description.
- **Source status:** Descriptions supplied directly by the user. Linked documentation and demo contents have not yet been reviewed; opening them is deferred with detailed product-copy work.

## Brand and experience
- **Chosen:** The landing page should feel “cool.”
- **Chosen:** Mix “precision engineering” and “high-energy arcade” (user: “a mix of 3 and 2”). Combine clean layouts, technical diagrams, and crisp product demonstrations with punchy color, oversized type, speed-inspired graphics, and playful motion.
- **Open:** Available game/product imagery and exact animation treatments. Initial references, font roles, palette, and motion intensity are chosen below.
- **Recommended:** Keep product information easy to scan and concentrate expressive graphics and motion around major visual moments.
- **Chosen:** User-supplied visual references: [Ferve Design](https://fervedesign.com/), [Heretic](https://www.heretic.wtf/), and [Second Star Games](https://www.secondstargames.co.uk/).
- **Recommended, awaiting decision:** Borrow Ferve’s oversized typography and strong contrast; Heretic’s prominent vehicle focal point and expressive type; Second Star Games’ immersive game artwork and chapter-based storytelling. These are observations and proposed borrowing principles, not confirmed user preferences. Homepages reviewed 2026-11-14.
- **Open:** Exact motion treatments have not been evaluated in depth.
- **Chosen:** Reference blend: bold typography, a memorable vehicle focal point, and immersive game imagery.
- **Chosen:** Preserve Hydrogen Studios’ existing branding, supplied in `brand-assets/`.
- **Chosen:** Brand files supplied in `brand-assets/`: full and compact color PNG logos, full and compact white PNG logos, a color SVG logo, and `COLORS.txt`.
- **Chosen:** Supplied palette: Breaker Blue `#2a67fe` and Dark Blue `#023455`, as written in `COLORS.txt`.
- **Chosen:** Mostly dark website: near-black and deep-blue backgrounds, white typography, and bright-blue accents, supporting immersive vehicle imagery.
- **Observed:** Logo styling includes slanted, condensed lettering and angled graphic elements, providing a visual starting point for the engineering × arcade direction.
- **Chosen:** Supplied font files: Bai Jamjuree (regular, italic, bold, bold italic), Big Shoulders Display (light, bold), Dark Dimension, and TJF Hardhatt Extra Bold.
- **Chosen:** Big Shoulders Display for headlines and Bai Jamjuree for body text, navigation, and product details; reserve Dark Dimension and TJF Hardhatt Extra Bold for occasional accents.
- **Recommended:** Use the supplied Big Shoulders Display Bold weight for oversized headings.
- **Open:** Font licensing/source information for website use.
- **Observed:** SVG contains a slightly different blue (`#2b67ff`); use `COLORS.txt` for proposed website color tokens while preserving supplied logo files.
- **Chosen:** Opening screen leads with oversized studio branding and a short statement; Speedbreak and Fab assets are revealed with equal emphasis as visitors scroll.
- **Recommended:** Keep direct navigation to both destinations available in the header, including for keyboard and reduced-motion users.
- **Chosen:** A few standout motion moments: an animated opening and vehicle reveal, with restrained motion through product details.
- **Recommended:** Provide a reduced-motion version that keeps all content and navigation accessible without animated reveals.
- **Open:** Specific animation techniques and suitable vehicle imagery or footage.
- **Open:** Any additional brand usage rules beyond the supplied logos, colors, and fonts.
- **Recommended:** Use original Hydrogen Studios and Speedbreak media and identity; reference-site artwork and branding are inspiration, not reusable assets.

## Functionality and requirements
- **Chosen:** Clear navigation toward Speedbreak and the two Fab assets.
- **Chosen:** Provide Speedbreak Discord and Patreon links. Their relative prominence remains open.
- **Chosen:** Asset pages link to their Fab listings and provide videos plus documentation or support paths.
- **Chosen:** Demo videos play on the asset page when clicked. Documentation, Discord/email support, and Fab use external links.
- **Supplied:** AVC documentation uses the supplied Notion link; AVC support uses the supplied Discord invite and email. **Open:** HVP documentation/support URLs and demo media.
- **Out of scope for launch:** Locally hosted asset documentation and on-site checkout.
- **Recommended:** Responsive layout, keyboard access, readable contrast, and reduced-motion support.
- **Chosen:** Homepage contact uses direct email and Discord links; no contact form or message storage.
- **Open:** Confirm whether the supplied AVC support email and Discord invite should also serve as general studio and Speedbreak destinations.
- **Recommended:** No visitor accounts, newsletter collection, or analytics service for the initial preview; no such features have been requested. Any later data collection requires a separate decision.
- **Recommended:** English launch content; descriptive page titles and search summaries; text alternatives for meaningful images; keyboard-visible focus; responsive layouts; readable contrast; reduced-motion alternatives; optimized media and click-loaded demo players.
- **Recommended:** Performance acceptance should include a usable first screen before large media loads, no autoplay audio, and no loss of essential content when animation is reduced.
- **Open:** Exact domain, hosting provider, and long-term maintenance ownership. Other operational decisions are recorded below.
- **Chosen:** Update website content through Codex or the project files; no separate content-editing service or dashboard at launch.
- **Chosen:** User owns a domain; hosting still needs to be chosen.
- **Chosen:** Prefer free hosting if it meets the studio’s needs; consider paid hosting only if necessary. No provider or paid service has been selected.
- **Chosen:** No fixed deadline. Build a polished local preview first, then launch when the content is ready.
- **Chosen:** Use clearly marked placeholders for missing imagery, footage, and links in the local preview. User can supply available materials as work progresses; replace placeholders before launch.
- **Recommended:** Missing destinations should be visibly marked as pending in the preview rather than given invented URLs or working-looking purchase/download actions.
- **Open:** Domain name and hosting provider. The supplied support email does not confirm the intended website domain.

## Existing project context
- Existing website scaffold: `../hydrogen-studios-website`.
- Discovery brief location: `documents-and-assets/website-spec.md`.
- **Open:** Implementation and service choices; this interview establishes the brief.

## Speedbreak source material and proposed public pitch
- **Supplied references:** `E:/SPEEDBREAK-ASSETS/_CORE DESIGN/speedbreak_gdd.md`; `E:/SPEEDBREAK-ASSETS/_CORE DESIGN/SPEEDBREAK_MASTER_NARRATIVE_BIBLE_CURRENT_CANON.md`; `E:/SPEEDBREAK-ASSETS/_CORE DESIGN/Speedbreak_Comprehensive_Project_Summary.docx`.
- **Source-grounded:** Open-world street-racing RPG; single-player-first design; accessible driving with simulation-inspired depth; performance tuning and visual customization; races and missions that earn rewards and unlock opportunities; a grounded story about loss, revenge, and corruption in Blackwater.
- **Chosen public pitch:** “Speedbreak is an open-world street-racing RPG where car culture meets a gritty crime story. Build and tune your ride, earn your place in Blackwater’s underground, and uncover the corruption beneath its streets.”
- **Chosen:** Balance driving, customization, and the crime-story premise in public-facing messaging.
- **Recommended:** Present these as the game’s development direction. The design documents do not establish which features are playable now or will ship in the upcoming alpha. Multiplayer, specific world size, full customization catalogues, and event counts are not launch promises.
- **Source distinction:** The project summary contains story details that differ from the supplied current narrative bible, including protagonist spelling, city naming, and late-game chapter/ending material. For draft website copy, use shared high-level facts and the current bible’s names; do not merge conflicting versions. This does not authorize edits to source documents.
- **Recommended:** Keep public copy focused on the premise, driving, and car culture; omit major mystery answers, late-game reveals, and internal production details. Exact public story boundary remains open.

## Acceptance checks
- [ ] The first screen clearly identifies Hydrogen Studios with oversized branding and a short statement; scrolling reveals equally prominent Speedbreak and asset paths. Direct header navigation is recommended.
- [ ] Both named Fab products are represented accurately.
- [ ] Local-preview placeholders are clearly identified; all launch-facing placeholders are replaced or their unfinished sections intentionally omitted before publication.
- [ ] All four agreed pages are present, with a concise Speedbreak preview, both asset previews, studio introduction, and contact links on the homepage.
- [ ] Speedbreak copy uses the approved pitch, identifies the upcoming alpha accurately, and offers Discord and Patreon paths without implying an available demo or store page.
- [ ] Each asset page supports click-to-play demo media and external documentation/support/Fab destinations when supplied.
- [ ] Supplied brand logos, blue palette, and agreed font roles are used; standout motion is confined to the opening and vehicle reveal with restrained motion in product details.
- [ ] Core navigation and content work on mobile and by keyboard; reduced-motion preferences preserve access to all content.
- [ ] Before publication, check final links, media rights, font permissions, content accuracy, and free-hosting suitability. No provider or expense is selected by this brief.

## Decisions and remaining questions
- **Chosen:** Studio identity, named products, and the landing page’s two main destinations.
- **Chosen:** Give Speedbreak and Fab assets equal prominence.
- **Chosen:** Speedbreak discovery, Discord participation, and Patreon support; alpha demo coming soon with no current store page or demo.
- **Chosen:** Dedicated pages for Advanced Vehicle Camera and Hydrogen Vehicle Physics, with detailed features, videos, documentation or support links, and Fab links.
- **Chosen:** Initial brand direction combines precision engineering and high-energy arcade.
- **Chosen:** Dedicated Speedbreak page and a concise homepage preview.
- **Chosen:** Detailed asset copy is deferred; retain supplied AVC materials and HVP summary for later drafting.
- **Chosen:** Four launch pages; studio introduction, contact information, and asset previews on the homepage.
- **Chosen:** Click-to-play demo videos on asset pages, with external documentation, Discord/email support, and Fab links.
- **Chosen:** Content updates through Codex or project files; no separate editing service.
- **Chosen:** Direct email and Discord contact; no form or message storage.
- **Chosen:** Free hosting preferred, existing domain, no fixed deadline, polished local preview before launch, and clearly marked placeholders allowed during preview.
- **Chosen:** Mobile usability, accessibility, performance, and search basics described above are accepted implementation requirements.
- **Chosen:** The specification is ready to guide implementation with the listed missing content and hosting details intentionally open.
- **Recommended:** No extra visitor-data features for the initial preview; none have been requested.
- **Open, may remain deferred for implementation:** Final media and links, detailed asset copy/HVP details, general studio/Speedbreak contact destinations, exact domain, hosting provider, rights/source confirmations, and long-term maintenance ownership.
- **Reversible assumption:** Use the source-grounded genre for drafting; platforms and alpha feature scope remain unconfirmed.

## History
- 2026-11-14: Started discovery using the supplied website-discovery guide. Recorded only the user’s stated scope as chosen.
- 2026-11-14: User chose equal emphasis on Speedbreak and Fab assets.
- 2026-11-14: User confirmed Speedbreak discovery, Discord, and Patreon goals, with an alpha demo coming soon and no current store page or demo.
- 2026-11-14: User chose a dedicated page for each Fab asset with detailed features, videos, documentation or support links, and a link to Fab.
- 2026-11-14: User chose a mix of precision engineering and high-energy arcade for the landing page’s personality.
- 2026-11-14: User supplied three visual reference sites. Reviewed homepage content and first-screen visuals; recorded proposed qualities to borrow pending user selection.
- 2026-11-14: User accepted the suggested blend of bold type, a vehicle focal point, and immersive game imagery.
- 2026-11-14: User confirmed existing Hydrogen Studios branding must be preserved; files or their location are pending.
- 2026-11-14: Reviewed newly supplied brand assets and recorded the provided blue palette and logo variants.
- 2026-11-14: User chose a mostly dark website with near-black and deep-blue backgrounds, white type, and bright-blue accents.
- 2026-11-14: User chose a studio-first opening with oversized branding and a short statement, revealing both destinations on scroll.
- 2026-11-14: User added font files; recorded supplied families and proposed website roles. Also observed a Discord logo archive in the assets folder.
- 2026-11-14: User approved Big Shoulders Display headlines and Bai Jamjuree text, reserving the other fonts for occasional accents.
- 2026-11-14: User chose an animated opening and vehicle reveal, with restrained motion through product details.
- 2026-11-14: User chose a dedicated Speedbreak page with gameplay, screenshots, the upcoming alpha, Discord, and Patreon, plus a concise homepage preview.
- 2026-11-14: User supplied the GDD, current narrative bible, and comprehensive project summary in response to the game-pitch question. Reviewed the GDD, narrative overview/canon boundaries, and extracted summary text; recorded a proposed public pitch, source discrepancies, and unconfirmed alpha scope.
- 2026-11-14: User approved the public Speedbreak pitch and equal balance of driving, customization, and the crime-story premise.
- 2026-11-14: User supplied AVC description/FAQ, Notion documentation, demo video, support Discord and email, plus a short HVP description; chose to defer detailed product copy and continue planning. Core discovery draft is ready for review with open items explicitly retained.
- 2026-11-14: User chose four launch pages, placing the short studio introduction, contact information, and both asset previews on the homepage; no separate About, Contact, or Assets overview page.
- 2026-11-14: User chose click-to-play demo videos on asset pages and external links for documentation, Discord/email support, and Fab.
- 2026-11-14: User chose content updates through Codex or the project files without a separate editing service.
- 2026-11-14: User confirmed an existing domain and no hosting choice yet; domain name remains unconfirmed.
- 2026-11-14: User chose a free-first hosting preference, with paid hosting considered only if necessary.
- 2026-11-14: User chose no fixed deadline: polished local preview first, then launch when content is ready.
- 2026-11-14: User authorized clearly marked preview placeholders, to be replaced before launch, and will supply available materials as work progresses.
- 2026-11-14: User chose direct email and Discord contact with no form or message storage. Consolidated the discovery brief and proposed practical acceptance checks for final review.
- 2026-11-14: User marked the specification ready for implementation, accepted the recommended mobile/accessibility/performance/search basics, and explicitly retained missing content and hosting details as open.
