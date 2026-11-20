# Hydrogen Studios — AI Development Instructions

<!-- BEGIN:nextjs-agent-rules -->

**## This is NOT the Next.js you know**

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## 1. Project Overview

This repository contains the official website for **Hydrogen Studios, LLC**, a game development studio creating original games and Unreal Engine development assets.

The website serves two equally important destinations:

- **Speedbreak:** An open-world street-racing RPG currently in development.
- **Fab Assets:** Advanced Vehicle Camera (AVC) and Hydrogen Vehicle Physics (HVP), two Unreal Engine products.

The website must feel distinctive, technically sophisticated, immersive, and visually memorable. Its creative direction combines **precision engineering with high-energy arcade aesthetics**.

### Launch Scope

The initial website contains four pages:

1. Homepage — studio identity, Speedbreak preview, both asset previews, and contact information.
2. Speedbreak — game presentation, screenshots, development status, Discord, and Patreon.
3. Advanced Vehicle Camera — features, demonstration media, documentation, support, and Fab destination.
4. Hydrogen Vehicle Physics — features, demonstration media, documentation, support, and Fab destination.

Do not introduce additional pages, services, or functionality without authorization.

## 2. Source of Truth

Before beginning a task, read the relevant project instructions and existing files.

Use the following hierarchy:

1. **`website-spec.md`** — authoritative product requirements, confirmed decisions, scope, and acceptance criteria.
2. **`AGENTS.md`** — repository-wide development instructions and agent responsibilities.
3. **`docs/DESIGN_SYSTEM.md`** — approved visual language, typography, colors, and component styling.
4. **`docs/CONTENT_STATUS.md`** — current content availability, missing assets, pending links, and placeholders.
5. **`.github/instructions/`** — specialized design and implementation instructions.
6. **`docs/AI_WORKFLOW.md`** — recommended collaboration and handoff procedures.

Current user instructions take precedence over earlier project decisions when they explicitly revise them.

If documents conflict, identify the conflict rather than silently choosing an interpretation. Do not modify authoritative specifications without permission.

Read only the documents relevant to the current task. Avoid unnecessarily loading the entire repository into context.

## 3. AI Agent Responsibilities

Two local AI models are used through Ollama and VS Code.

### Design Agent — Gemma

Gemma is responsible for:

- Art direction and visual identity.
- Page composition, hierarchy, and layout.
- Typography, spacing, and color relationships.
- Responsive design concepts.
- Animation and interaction proposals.
- Component appearance and design consistency.
- Visual critique and design refinement.

Before proposing a design, Gemma should inspect the website specification, available brand assets, existing components, and relevant design documentation.

Design proposals must be sufficiently specific for another agent to implement.

Where appropriate, specify layout structure, spacing relationships, typography, visual assets, interactive states, responsive behavior, and motion.

Do not invent product imagery, logos, game screenshots, or unsupported product information.

Gemma should not make substantial application-code changes unless explicitly instructed.

### Implementation Agent — Qwen

Qwen is responsible for:

- Next.js and React implementation.
- TypeScript development.
- Styling and responsive behavior.
- Component architecture and reuse.
- Accessibility and semantic HTML.
- Animation implementation.
- Media optimization and performance.
- Debugging, testing, and refactoring.

Qwen must implement the approved design rather than independently redesigning major visual elements.

Minor implementation-level adjustments are permitted when they preserve the intended appearance and behavior.

Significant visual changes should be proposed for review before implementation.

### Shared Responsibilities

Both agents must:

- Follow the project specification.
- Preserve established branding.
- Inspect existing code before modifying it.
- Avoid unnecessary changes.
- Distinguish confirmed facts from assumptions.
- Report uncertainty and tool failures.
- Verify completed work.
- Preserve existing functionality unless a change is authorized.

Neither agent should claim to have inspected, tested, or modified something unless the corresponding operation actually succeeded.

## 4. Design Direction

The Hydrogen Studios website combines:

**Precision engineering:** Technical clarity, deliberate composition, sharp geometry, structured layouts, and polished product demonstrations.

**High-energy arcade:** Oversized typography, dramatic imagery, speed-inspired graphics, bold contrast, and selective expressive motion.

### Brand Colors

Confirmed brand colors:

- Handel Blue: `#2a67fe`
- Dark Blue: `#023455`

The overall website uses near-black and deep-blue backgrounds, white typography, and bright-blue accents.

Additional colors must be documented as proposed or approved design tokens.

### Typography

- **Big Shoulders Display:** Headlines and oversized display typography.
- **Bai Jamjuree:** Body text, navigation, controls, and product details.
- **Dark Dimension:** Occasional expressive accents.
- **TJF Hardhatt Extra Bold:** Occasional expressive accents.

Use the supplied local font files where appropriate. Preserve their intended weights and styles.

Do not substitute generic fonts without justification.

### Visual References

The approved direction draws inspiration from:

- Ferve Design — https://fervedesign.com/
- Heretic — https://www.heretic.wtf/
- Second Star Games — https://www.secondstargames.co.uk/

The intended combination emphasizes oversized typography, a memorable vehicle focal point, and immersive game imagery.

These websites are creative references, not sources of reusable assets.

### Avoid Generic AI Website Design

Avoid:

- Repetitive card grids without a clear design purpose.
- Excessive rounded rectangles and pill-shaped elements.
- Decorative gradients and glows without visual justification.
- Generic marketing language and invented value propositions.
- Repetitive eyebrow headings above every section.
- Excessive microanimations and unnecessary scroll effects.
- Identical layouts for visually distinct products.
- Placeholder content presented as finished marketing copy.

Favor purposeful composition, distinctive typography, strong imagery, thoughtful negative space, and intentional visual hierarchy.

The homepage should open with oversized Hydrogen Studios branding and a short statement, then reveal Speedbreak and the Fab assets with equal prominence.

## 5. Content Integrity

Treat `website-spec.md` as authoritative for product descriptions, capabilities, and development status.

### Speedbreak

Use the approved public pitch:

> Speedbreak is an open-world street-racing RPG where car culture meets a gritty crime story. Build and tune your ride, earn your place in Blackwater’s underground, and uncover the corruption beneath its streets.

The game is in development. An alpha demo is coming soon, but no public demo, store page, or release date has been confirmed.

Do not imply that planned gameplay systems are already playable or guaranteed for the alpha.

Avoid unreleased story spoilers and internal development details.

### Unreal Engine Assets

Use only confirmed product information.

Do not infer features, compatibility, documentation, availability, or performance claims from product names.

Advanced Vehicle Camera and Hydrogen Vehicle Physics must each have a dedicated product page.

### Missing Content

When information is unavailable:

- Use clearly labeled placeholders in the local preview.
- Do not invent URLs, screenshots, videos, release dates, or product features.
- Do not create functional-looking purchase or download buttons with fabricated destinations.
- Track unresolved items in `docs/CONTENT_STATUS.md`.
- Ask for missing information when it blocks meaningful progress.

Placeholders are acceptable during development but must be resolved or intentionally omitted before launch.

## 6. Engineering Standards

### Framework and Dependencies

Use the existing project scaffold and installed dependencies.

Before implementing framework-specific functionality:

1. Inspect the installed Next.js version.
2. Read the relevant documentation under `node_modules/next/dist/docs/`.
3. Check existing project conventions and configuration.
4. Follow the documented APIs for the installed version.

Do not assume older Next.js conventions are valid.

Do not add packages without a clear technical justification.

### Component Architecture

Prefer:

- Reusable components where reuse is meaningful.
- Clear component responsibilities.
- Type-safe interfaces.
- Semantic HTML.
- Consistent design tokens.
- Maintainable styling.
- Simple, understandable implementations.

Avoid premature abstraction, unnecessary dependencies, oversized components, and duplicated logic.

Follow the existing repository's conventions for file organization, styling, and naming.

### Accessibility

Implement:

- Keyboard-accessible navigation and controls.
- Visible focus indicators.
- Semantic headings and landmarks.
- Appropriate image alternatives.
- Readable contrast.
- Responsive layouts.
- Reduced-motion support.
- Accessible media controls.

Essential content and navigation must remain available when animations are disabled.

### Performance

Prioritize:

- A usable first screen before large media finishes loading.
- Optimized images and fonts.
- Minimal unnecessary client-side JavaScript.
- Lazy loading for noncritical media.
- Click-to-play embedded demonstrations.
- No autoplay audio.
- Smooth motion without excessive rendering cost.

Do not sacrifice accessibility or maintainability for visual effects.

## 7. Development Workflow

### Before Starting

1. Identify the requested task and its scope.
2. Read relevant instructions and documentation.
3. Inspect affected files and existing functionality.
4. Identify dependencies and potential conflicts.
5. Determine whether the task requires design approval.
6. Plan the smallest reasonable implementation.

For substantial tasks, provide a brief plan before modifying files.

### Design-to-Implementation Handoff

For significant visual work:

1. Gemma reviews requirements and existing assets.
2. Gemma proposes the design and explains key decisions.
3. The user approves or requests revisions.
4. Approved decisions are recorded in the design documentation.
5. Qwen implements the design.
6. The implementation is reviewed against the approved direction.
7. Identified discrepancies are corrected.

Routine bug fixes, minor styling adjustments, and refactoring do not require a full design handoff.

### Incremental Development

Work in manageable milestones.

Prefer completing and verifying one component or section before starting another.

Do not rewrite unrelated files, introduce additional features, or reorganize the project without authorization.

Preserve user changes and existing work.

Do not overwrite uncommitted modifications without reviewing them first.

## 8. Verification and Quality Assurance

### Before Modifying Code

- Inspect relevant existing files.
- Check applicable project instructions.
- Read the installed Next.js documentation when relevant.
- Identify affected components and dependencies.

### After Modifying Code

Perform applicable checks:

- TypeScript validation.
- Linting.
- Production build.
- Functional behavior.
- Responsive layout.
- Accessibility.
- Browser rendering and visual consistency.
- Reduced-motion behavior.
- Broken links and missing assets.

Use the project's actual configured commands.

Do not invent test results or claim checks passed without executing them.

If a check cannot be performed, explain why.

### File Operation Verification

After creating or editing files:

1. Confirm the operation succeeded.
2. Verify the expected file exists.
3. Inspect the resulting content when appropriate.
4. Confirm unrelated content was preserved.
5. Report failures accurately.

A generated response describing intended changes is not evidence that those changes were written to disk.

### Completion Reports

At the end of an implementation task, briefly report:

- Files created or modified.
- Functionality implemented.
- Verification performed and results.
- Remaining issues or placeholders.
- Any decisions requiring user input.

Do not report unperformed work as complete.

## 9. Project Boundaries

The initial website is a polished local preview intended for eventual public launch.

Unless explicitly requested, do not add:

- Authentication or visitor accounts.
- Content management systems.
- Databases.
- Newsletter collection.
- Contact forms.
- Analytics or tracking services.
- On-site checkout.
- Locally hosted product documentation.
- Additional pages outside the agreed scope.

Hosting and deployment decisions remain open.

Prefer solutions compatible with inexpensive or free hosting, but do not select a provider without approval.

## 10. Maintaining Project Documentation

Keep documentation accurate as the project evolves.

- Update `docs/DESIGN_SYSTEM.md` when visual decisions are approved.
- Update `docs/CONTENT_STATUS.md` when content or asset availability changes.
- Update `docs/AI_WORKFLOW.md` when the collaboration process changes.
- Update specialized instructions when recurring practices are established.

Do not automatically rewrite `website-spec.md` when implementation details change.

Propose specification updates separately when new decisions alter the agreed requirements.

Keep agent instructions concise and avoid duplicating large portions of the specification across files.

## 11. Guiding Principle

**Build a distinctive, polished Hydrogen Studios website that accurately represents the studio and its products.**

Visual creativity must serve the brand and visitor experience. Engineering decisions must support performance, accessibility, and maintainability.

Follow the specification, respect approved design decisions, verify actual results, and prioritize quality over unnecessary complexity.