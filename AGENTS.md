# Hydrogen Studios — Agent Instructions

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## 1. Project and responsibilities

This repository is the official website for **Hydrogen Studios, LLC**, an indie game development studio creating original games and Unreal Engine development assets. The current site presents:

- **Speedbreak**, an open-world street-racing RPG in development.
- **DynaCam** and **OCTANE Vehicle Physics**, Unreal Engine products.

The current site has four primary routes: the studio homepage, Speedbreak, DynaCam, and OCTANE. Keep work within the requested scope. Do not add pages, services, or visitor-data features without authorization.

The implementation agent owns architecture, code, styling, accessibility, performance, and verification for its assigned task. The design agent owns visual direction and critique when that role is assigned. These are task responsibilities, not model identities. Older instructions that name particular models or prescribe a model-specific handoff are historical; do not require them.

## 2. Source of truth and project facts

Before work, read relevant instructions and the files being changed. Use this order:

1. The user's current request and confirmed decisions.
2. `website-spec.md` for product requirements, accepted scope, and content.
3. `AGENTS.md` for repository-wide implementation rules.
4. `docs/DESIGN_SYSTEM.md` and `docs/STYLING_ARCHITECTURE.md` for approved visual identity and styling implementation.
5. `docs/CONTENT_STATUS.md` for current content, assets, links, and placeholders.
6. Relevant `.github/instructions/` and other documentation.

If two sources conflict, follow the higher source and call out any material unresolved conflict. Some project notes may lag current decisions: the current deployment direction is **GitHub for source control and Vercel for hosting/deployment**, using **hydrogenstudios.us**. Do not describe the host or domain as undecided. This direction does not authorize changing DNS, production settings, or publishing.

Do not invent product capabilities, compatibility, performance claims, links, screenshots, videos, dates, or availability. Clearly mark local-preview placeholders and track outstanding content in `docs/CONTENT_STATUS.md` when content status changes.

### Confirmed identity

- Creative identity: precision engineering with high-energy arcade character; polished, immersive, technically clear, and distinctive.
- Studio colors: Breaker Blue `#2a67fe` and Dark Blue `#023455`.
- Speedbreak identity: blurple `#555CFD`, hot pink `#F50170`, and dark purple `#10003C`.
- DynaCam identity: Hot Salmon `#F35D6D` accents and Neutral Charcoal `#151515` backgrounds; preserve supplied SVG artwork, shared white text hierarchy and the overview glass panel styling.
- OCTANE uses Neon Citrus `#CFFF2E` accents, Deep Graphite `#12151B` surfaces, Pure White `#FFFFFF` text, and the supplied primary SVG logo. No steel grey or off-white.
- Preserve the current display-heading font. MADE Outer Sans replaces Bai Jamjuree throughout: Light (300) for body/details, Thin (100) with wider tracking for small subheadings/labels, and Bold (700) for buttons/navigation. Load only those three MADE weights. Prefer supplied local font assets.
- Preserve the existing Hydrogen Studios brand assets and proportions. Reference sites inform inspiration only; do not reuse their assets.

Use the latest approved details in `docs/DESIGN_SYSTEM.md` and the project styling docs. The site can use gradients, glows, and motion when they serve the composition and remain professional, accessible, and performant. Avoid generic repeated card grids, decorative effects without purpose, filler copy, repetitive section labels, and final-looking fabricated media.

### Content guardrails

- Preserve the approved Speedbreak public pitch: “Speedbreak is an open-world street-racing RPG where car culture meets a gritty crime story. Build and tune your ride, earn your place in Blackwater’s underground, and uncover the corruption beneath its streets.” The game is in development and an alpha demo is coming soon. No public demo, store page, release date, or confirmed alpha feature list exists unless a newer user-approved source says otherwise.
- Do not expose unreleased story spoilers or internal development details.
- DynaCam/OCTANE claims must come from supplied product materials or approved project documentation. Do not infer features from product names.
- Prefer intentional omission over a fabricated URL or functional-looking purchase/download action. Mark preview placeholders clearly.

## 3. Technology and documentation

Current project stack (confirm against `package.json` before relying on version-specific behavior):

- Next.js 16.4.6, App Router
- React and React DOM 19.3.0
- TypeScript 5
- Tailwind CSS 4.3.4
- React Compiler enabled in the project

For framework/library behavior, use the installed version's documentation first. Next.js guides are installed under `node_modules/next/dist/docs/`; also consult the official docs linked below when useful. Do not copy conventions from a different framework version or a boilerplate merely because it is popular.

## 4. Styling system

Use Tailwind CSS 4 utilities for most component styling, shared CSS theme tokens for repeated visual decisions, and CSS Modules for complex component-specific styling that is clearer in CSS (for example, intricate artwork, pseudo-element compositions, or keyframes). These approaches can coexist.

### Tokens and reusable styles

- Treat approved design values as a shared API: colors and semantic color roles, typography, spacing, breakpoints, content widths, radii, borders, shadows, and motion values should be centralized when repeated.
- Put values that should generate Tailwind utilities in the existing Tailwind v4 `@theme` token system, currently `src/app/tokens.css`. Keep ordinary CSS custom properties for values that should not create utilities, scoped product themes, or runtime-adjustable values.
- Name tokens for their meaning/use (for example, foreground, surface, focus, section spacing), not just their appearance. Keep product-scoped colors scoped to the relevant theme.
- Check `docs/STYLING_ARCHITECTURE.md` and existing tokens before adding or changing a token. Do not create near-duplicate tokens or silently change an approved visual value.
- Tailwind arbitrary values are appropriate for genuinely one-off geometry, artwork, or a unique composition. Promote a value to a token when it represents a repeated design decision; do not ban arbitrary values or create a token for every isolated pixel.
- Prefer composing utility classes in markup. Extract a component when a meaningful interface/behavior is reused or a distinct responsibility improves clarity. Do not create abstractions solely to shorten a long class list.
- Avoid runtime-generated Tailwind class fragments (such as `bg-${color}-500`) that the scanner cannot detect. Use complete class strings, CSS variables, or explicit maps.

### Global CSS and CSS Modules

- Keep `src/app/globals.css` limited to Tailwind imports, global theme imports, document-level defaults, reset/base styles, global focus/selection behavior, and truly site-wide animation or reduced-motion rules.
- Do not put page layouts, product artwork, component selectors, one-off overrides, or growing collections of unrelated styles in `globals.css`.
- Use Tailwind classes for straightforward component layout and states. Use a colocated `*.module.css` when styling needs complex selectors, pseudo-elements, custom keyframes, or a cohesive set of rules that is easier to reason about as CSS.
- CSS Modules must stay scoped and colocated with the component/feature they serve. They may consume shared CSS custom properties/tokens; do not redeclare global brand values inside modules.
- Avoid competing styles for the same component spread among global CSS, Tailwind, and modules. Keep ownership clear and remove obsolete styles when replacing them.
- Put reusable custom Tailwind utilities/variants in the existing shared styling system only when they describe a general-purpose behavior, not a one-page visual treatment.

## 5. React components and code organization

- Follow the existing `src/app`, `src/components`, `src/lib`, and feature-specific organization. Keep route entry points in `src/app`; colocate route-private pieces with that route and put cross-route components in the shared components area.
- Keep data/content separate from presentation when it is repeated, structured, or needs one authoritative edit. Keep simple static content close to its only consumer. Avoid building an abstraction for a single trivial use.
- Use descriptive PascalCase component filenames/names consistent with nearby code; use lowercase/kebab-case for route segments and follow existing conventions for utilities and styles.
- Components should have one clear reason to change. Split a large component when distinct sections, stateful interaction, or independently reusable behavior warrant it, not by arbitrary line count.
- Prefer semantic HTML and small, typed props. Use explicit union types for finite variants and avoid `any`, unnecessary type assertions, duplicated types, and boolean props that create unclear combinations.
- Keep data flow explicit; lift state only to the lowest common owner that needs it. Do not introduce global state/context for local UI state.
- Keep render pure: do not mutate props/state, access time/randomness or browser globals as render-time data, or perform side effects during render.
- Use Effects only to synchronize with an external system (such as a DOM API, subscription, or browser API). Derive values during render and handle user-triggered work in event handlers instead of using Effects as a general data-flow mechanism. Clean up subscriptions/listeners and async work.
- Follow the Rules of Hooks. Prefer readable control flow and direct implementations over clever abstractions.

## 6. Next.js server/client boundaries

- App Router pages and layouts are Server Components by default. Keep static content, page composition, metadata, and server-capable work on the server.
- Add `'use client'` only at the smallest component boundary that needs state, event handlers, Effects, browser APIs, or client-only hooks. A client boundary pulls its imports into the client module graph; do not mark an entire page/layout client-only for a small interaction.
- Compose server-rendered content into client components through props/children where appropriate. Keep providers as deep in the tree as possible.
- Never expose secrets or server-only values in client modules or public environment variables. Use documented server/client boundaries for imports.
- Avoid unnecessary client fetching and waterfalls. For independent asynchronous work, start it in parallel where the data flow permits; stream or defer noncritical content only when it improves the actual experience.
- Follow the installed Next.js docs for route conventions, caching, metadata, images, fonts, navigation, and data APIs. Do not assume an older convention still applies.

## 7. React 19 and React Compiler

- Write idiomatic React that follows purity and Hook rules; the compiler depends on these invariants.
- The project uses React Compiler. Rely on compiler memoization for ordinary components and values. Do not add `useMemo`, `useCallback`, or `memo` by habit.
- Manual memoization remains valid when profiling or a concrete API/effect dependency requires it. Explain non-obvious cases and verify behavior; do not remove existing memoization mechanically.
- Do not disable the compiler or add compiler directives as a workaround without investigating the cause and documenting the reason.
- Use React 19 and Next.js APIs as documented for the installed versions. Do not introduce legacy patterns solely for familiarity.

## 8. Accessibility, design, and performance

- Use semantic landmarks, a logical heading hierarchy, descriptive link/button names, and useful alt text. Decorative images should have empty alt text.
- All interactive elements must work by keyboard, show a visible focus indicator, and have adequate target size and contrast. Do not communicate status by color alone.
- Respect `prefers-reduced-motion`; essential information and navigation must remain available without animation. Do not autoplay audio. Demonstration media should be click-to-play.
- Ensure responsive layouts work at narrow viewports and zoom without clipping, horizontal scroll, or hidden essential content.
- Prefer Next.js image/font facilities and correctly sized local media when appropriate. Lazy-load noncritical media, keep first-screen content usable while large assets load, and avoid sending client JavaScript for static content.
- Use animation and visual effects selectively. Preserve accessibility and maintainability when pursuing visual impact.

## 9. Dependencies and project boundaries

Use existing dependencies and native platform features when they suffice. Before adding a package, inspect the current stack, identify the need it solves, and present the reason and alternatives for user approval before installation. Do not add a comprehensive pre-styled UI library (including Material UI, Bootstrap, or shadcn/ui) without approval. Do not add an animation library unless an approved interaction requires it.

Unless requested, do not add authentication, accounts, CMS, database, newsletter collection, contact forms, analytics/tracking, checkout, or locally hosted product documentation. Use direct contact links and the approved external destinations already documented.

## 10. Workflow and verification

1. Identify the task, read relevant docs/code, inspect the current implementation and local changes, and note conflicts or missing source content.
2. Make the smallest coherent change that satisfies the task. Preserve unrelated and uncommitted work. Ask for a decision only when a missing fact or major design/scope choice blocks safe progress.
3. For UI work, compare the result with the approved design system, check narrow and wide layouts, keyboard interaction, focus, contrast, and reduced motion.
4. Run only checks that are relevant and configured by the project. Available scripts are `npm run typecheck`, `npm run lint`, and `npm run build`; do not claim a check passed unless it was run and passed. Do not install dependencies without approval.
5. Report changed files, meaningful behavior, checks actually performed, and any unresolved content or limitations.

For code changes, read the relevant installed Next.js guide before implementation as required by the generated rules at the top of this file. Inspect configured scripts rather than inventing commands. If a check cannot run, say why.

## 11. Authoritative references

Use these as focused references, not text to copy wholesale into the project:

- [Next.js App Router documentation](https://nextjs.org/docs/app)
- [Next.js project structure](https://nextjs.org/docs/app/getting-started/project-structure)
- [Next.js Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [Next.js CSS and styling](https://nextjs.org/docs/app/getting-started/css)
- [Next.js production checklist](https://nextjs.org/docs/app/guides/production-checklist)
- [Tailwind CSS theme variables](https://tailwindcss.com/docs/theme)
- [Tailwind CSS utility classes](https://tailwindcss.com/docs/styling-with-utility-classes)
- [Tailwind CSS custom styles](https://tailwindcss.com/docs/adding-custom-styles)
- [React Compiler introduction](https://react.dev/learn/react-compiler/introduction)
- [React Rules](https://react.dev/reference/rules)
- [You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect)
- [Vercel React Best Practices](https://github.com/vercel-labs/agent-skills/blob/main/skills/react-best-practices/AGENTS.md)

## Guiding principle

Build a distinctive, polished Hydrogen Studios website that represents the studio and its products accurately. Let the approved identity lead visual decisions; let the simplest maintainable implementation lead technical decisions. Keep content truthful, reusable decisions consistent, and results verified.

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, from this file's directory run `npx --no-install next internal agent-feedback-instructions` once without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
