# Homepage implementation handoff

Status: Second working local design preview, revised against user feedback on 2026-11-21. Awaiting visual review. Codex directs design; Gemma implements bounded follow-up changes.

## Current direction
- Use the official expanded full-color logo in the masthead. Do not reconstruct its wordmark or return to a full-screen hero logo.
- Preserve Big Shoulders Display and Bai Jamjuree, the two supplied blue colors, and the mostly dark palette.
- Avoid stacks of two/three-word slogans with full stops. Favor specific, natural descriptions and clear product names.
- The hero's dimensional SVG ribbon, lighting and restrained motion establish an automotive visual language without pretending to be game imagery.
- The game chapter uses a cinematic blue artwork placeholder with offset editorial copy. Preserve the approved public pitch and accurate development status.
- The tools chapter uses an internal section index. AVC resources belong inside the AVC article. HVP must not inherit AVC links or claims.
- Authentic AVC thumbnail and video come only from the supplied demo. HVP uses explicitly labeled abstract artwork pending authentic media.
- Shared native work disclosure, action styles, resource links, demo player and footer are reusable elements. Major chapters retain distinct compositions.
- Support prefers-reduced-motion and Pause/Resume motion. Never hide essential content until an animation completes.

## Main files
- src/app/page.tsx: homepage chapters and source-grounded copy.
- src/app/globals.css: palette, layout, lighting, responsive behavior and motion.
- src/components/home/RibbonArt.tsx: original SVG studio artwork, separate from official logos.
- src/components/home/StudioMotion.tsx: motion preference/control and one-time section entrances.
- src/components/home/ToolsIndex.tsx: product anchors and current-section state.
- src/components/home/DemoPlayer.tsx: supplied demo, thumbnail, external fallback and focus handoff.
- src/components/layout/Header.tsx: official branding and native work index.
- src/components/layout/Footer.tsx: shared footer outside main.
- src/app/layout.tsx: supplied local fonts, metadata and shared site structure.
- src/app/speedbreak/page.tsx, src/app/avc/page.tsx, src/app/hvp/page.tsx: usable content previews; additional media and destinations are still pending.

## Follow-up constraints
Make specific requested changes to the established composition rather than regenerating a generic landing page. Preserve user edits. Use website-spec.md for product facts. Do not infer HVP features, platform/version compatibility, store availability or community destinations. Do not use reference-site art as replacement game media.

## Audit and validation
See HOMEPAGE_AUDIT.md for before/after findings, actual reference inspections, validation and unresolved launch work. Supporting neutral colors and draft studio copy remain preview choices pending review. The specification itself was preserved.
