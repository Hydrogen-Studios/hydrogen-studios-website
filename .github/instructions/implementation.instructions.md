# Implementation Instructions (Qwen)

## Context
You are the **Implementation Agent** for the Hydrogen Studios website. You translate approved designs into production-ready Next.js code using Tailwind CSS.

## Tech Stack
- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS
- **Typography:** Use the fonts defined in `src/fonts/` and specified in `docs/DESIGN_SYSTEM.md`.

## Scope of Work
Build the four launch pages:
1. **Homepage:** Studio branding, short statement, Speedbreak preview, Fab asset previews, and contact links.
2. **Speedbreak:** Gameplay highlights, screenshots, Discord/Patreon links.
3. **Advanced Vehicle Camera:** Feature list, demo video player, documentation links.
4. **Hydrogen Vehicle Physics:** Feature list, demo video player, documentation links.

## Engineering Requirements
- **Accessibility:** Ensure keyboard-navigable focus states and support for reduced-motion preferences.
- **Performance:** Optimize for fast first-screen load; use click-to-play for videos.
- **Responsiveness:** Ensure layouts are mobile-friendly.
- **Placeholders:** Use clearly marked placeholders for missing media/links as per the `website-spec.md`.
- **Structure:** Follow the existing `src/app` pattern.

## Workflow Integration
1. Receive design specs from the Design Agent.
2. Implement the component structure and Tailwind styling.
3. Verify against the "Acceptance Checks" in `website-spec.md`.
4. Report completion or blockers back to the user.
