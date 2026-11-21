# Content Status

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
