# Speedbreak artist handbook

The vehicle modeling handbook lives in `public/artist/index.html` in this repository and is deployed with the existing Hydrogen Studios website. It keeps its own embedded typography, artwork, search, themes and checklist.

## Addresses

- Intended custom address: `https://artist.hydrogenstudios.us/`
- Main-site and local-preview path: `/artist`

`next.config.ts` rewrites the artist host's root to the static handbook before the studio homepage is matched. Other hosts keep their existing homepage. The artist host's favicon resolves to `public/artist/favicon.ico`.

## Vercel domain setup

Add `artist.hydrogenstudios.us` to **Settings > Domains** on the existing website project. Assign it to Production and serve the project without a redirect to the main domain. Follow the exact DNS record Vercel provides. This does not require another Vercel project or deployment pipeline.

## Updating the handbook

Replace `public/artist/index.html` with the latest approved standalone HTML from `E:/SPEEDBREAK-ASSETS/_DOCS/Guidelines/Speedbreak_Vehicle_Modeling_Handbook.html`, then commit and push through the normal website workflow. Update `public/artist/favicon.ico` if the approved icon changes. The HTML already embeds its icon and other assets; no build step or extra dependencies are required for the handbook itself.

The handbook's approved Bai Jamjuree Medium/Bold and Anton styling is self-contained and intentionally independent of the main website's typography.
