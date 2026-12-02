# Speedbreak artist handbook

The vehicle modeling handbook lives in `public/artist/index.html` in this repository and is deployed with the existing Hydrogen Studios website. It keeps its own embedded typography, artwork, search, themes and checklist.

## Addresses

- Live address: `https://artist.hydrogenstudios.us/`
- Main-site `/artist` and `/artist/index.html` permanently redirect to the subdomain (including the www host).
- Local/Vercel-preview path: `/artist` remains directly available.

`next.config.ts` rewrites the artist host's root to the static handbook before the studio homepage is matched. Other hosts keep their existing homepage. The artist host's favicon resolves to `public/artist/favicon.ico`.

## Vercel domain setup

Add `artist.hydrogenstudios.us` to **Settings > Domains** on the existing website project. Assign it to Production and serve the project without a redirect to the main domain. Follow the exact DNS record Vercel provides. This does not require another Vercel project or deployment pipeline.

## Updating the handbook

Replace `public/artist/index.html` with the latest approved standalone HTML from `E:/SPEEDBREAK-ASSETS/_DOCS/Guidelines/Speedbreak_Vehicle_Modeling_Handbook.html`, then commit and push through the normal website workflow. Update `public/artist/favicon.ico` if the approved icon changes. The HTML already embeds its icon and other assets; no build step or extra dependencies are required for the handbook itself.

The handbook's approved Bai Jamjuree Medium/Bold and Anton styling is self-contained and intentionally independent of the main website's typography.

## Navigation and layout

The landing page is named Overview. The sidebar starts with Overview immediately below the logo. The desktop contents rail is 420px wide with a divider and its own padding. Contents links scroll for 300ms using an ease-in/out curve, update deep-link history, and respect reduced-motion settings. User input cancels a running scroll.

Each chapter header shows its reading time, a bullet separator and a brief description. The former Official handbook metadata label is omitted.

Section 7.3 uses a responsive Blender-inspired modifier diagram with handbook colors and typography. Decimate is shown disabled during normal modeling; additional Data Transfer passes are optional. The Markdown companion uses the editable vector reference in the Guidelines folder.

Section 5.1 uses a themed, expandable collection tree. All 77 original scene entries and their parent relationships are preserved; part categories expand to show variants. Native disclosure controls support keyboard use, and Expand all / Collapse all control the whole diagram. Printing expands the tree and restores its state afterward. The Markdown companion uses a fully expanded editable SVG.
