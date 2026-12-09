# Hydrogen Studios website

The four-route local preview uses Next.js 16.4.6, React 19.3.0, TypeScript, Tailwind CSS 4.3.4, and React Compiler. Use the existing installed dependencies; package changes require approval.

## Development and checks

```sh
npm run dev
npm run lint
npm run typecheck
npm run build
npm run start
```

The development preview defaults to http://localhost:3000. Build before starting the production preview.

Tailwind CSS and `@tailwindcss/turbopack` are pinned to 4.3.4. Version 4.3.3 of the loader could serve the previous CSS edit because its compiler cache checked file timestamps without comparing the source content. The [upstream fix](https://github.com/tailwindlabs/tailwindcss/pull/20582) is included in 4.3.4. After changing installed packages, restart the development server. Font-family edits in CSS should then appear on each save without a browser reload.

## Search indexing

`src/lib/seo.ts` defines the approved metadata and canonical routes for the main site's public pages. Add new indexable main-site pages to this registry and use `pageMetadata` on their route; `src/app/sitemap.ts` generates the sitemap from the registry. `src/app/robots.txt` advertises it to crawlers. The separate artist handbook is not included in the main site's sitemap. The Speedbreak design studies are served with an `X-Robots-Tag: noindex` header.

The homepage and product routes render structured data via `src/components/seo/StructuredData.tsx`. Social metadata uses supplied assets; the studio logo is a fallback until suitable product-specific sharing images are approved. After deployment, verify `https://hydrogenstudios.us/sitemap.xml` returns XML and check its status in Google Search Console.

## Styling

- `src/app/tokens.css`: semantic palette, type roles, exact existing breakpoints, and shared page dimensions.
- `src/app/globals.css`: Tailwind entry point, document defaults, focus treatment, shared reveal enhancement, and motion policy.
- `src/components/ui`: shared action links, text links, chapter labels, and availability information.
- `src/components/layout`: container, header, and footer.
- `src/components/home`: homepage sections and their artwork.
- `src/components/projects`: shared dedicated-route structure.
- `src/components/media`: click-to-play demonstration player shared by the homepage and AVC route.

Use Tailwind utilities for normal component layout and responsive styles. Keep complex gradients, masks, artwork, pseudo-element choreography, and custom keyframes in colocated CSS Modules. Do not add page selectors to the global stylesheet.

See [styling architecture and verification](docs/STYLING_ARCHITECTURE.md) for migration details, conventions, and checks. Product requirements remain in [website-spec.md](website-spec.md); [content status](docs/CONTENT_STATUS.md) tracks the existing launch placeholders. Project palettes are scoped in `src/components/projects/ProductTheme.module.css`; confirmed studio/social destinations live in `src/lib/studio-links.ts`. Assets and fonts are local; the YouTube embed is created only after activation.
