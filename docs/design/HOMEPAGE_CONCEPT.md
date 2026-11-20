# Hydrogen Studios — Homepage Design Concept

**Document:** `docs/design/HOMEPAGE_CONCEPT.md`  
**Version:** 0.3 — Refined Design Proposal  
**Status:** Proposed — awaiting approval  
**Project:** Hydrogen Studios Website  
**Primary reference:** `website-spec.md`

---

# 1. Creative Thesis

## Two Disciplines. One Obsession with Motion.

Hydrogen Studios creates two kinds of experiences: the games people drive and the systems developers use to bring vehicles to life.

The homepage should express that relationship through its visual structure.

It must feel like a studio with a distinct creative identity—not a software company selling generic services, and not simply a promotional page for a single game.

The design combines two contrasting visual languages:

**The emotional side — Speedbreak**

Cinematic. Atmospheric. Energetic. Immersive.

**The technical side — Fab Assets**

Precise. Mechanical. Structured. Functional.

The Hydrogen Studios identity connects both.

### Central Design Principle

**Use contrast to create character, and consistency to create cohesion.**

Speedbreak and the Fab products should feel visually different while clearly belonging to the same studio.

Their importance must be equal, but their presentation should reflect their individual purposes.

## 1.1 Desired Impression

The visitor should immediately perceive:

- A distinctive creative studio rather than a generic product website.
- Strong automotive and technical influences.
- Confident typography and intentional composition.
- High production value without unnecessary complexity.
- Two equally important areas of work.

The website should be bold without being chaotic, technical without feeling sterile, and cinematic without sacrificing usability.

## 1.2 Visual References

The approved reference blend draws from:

- **Ferve Design:** Oversized typography, strong contrast, expressive composition.
- **Heretic:** Prominent vehicle imagery and dramatic visual hierarchy.
- **Second Star Games:** Immersive imagery and chapter-like storytelling.

These references establish principles, not templates.

Do not reproduce their layouts, artwork, typography, or branding.

## 1.3 Design Constraints

Avoid:

- Generic centered headline/subheading/button hero compositions.
- Identical feature cards for unrelated products.
- Excessive rounded rectangles or pill-shaped controls.
- Decorative gradients and glows used to fill empty space.
- Meaningless technical labels, fabricated statistics, or pseudo-engineering diagrams.
- Generic AI-generated marketing phrases.
- Excessive scroll effects that delay access to content.
- Unnecessary animation libraries or heavy rendering techniques.

Every visual element should have a clear compositional or functional purpose.

---

# 2. Visual Architecture

## 2.1 The Homepage as a Sequence

The homepage should unfold through five deliberate chapters.

| Chapter | Identity | Primary Purpose | Visual Character |
|---|---|---|---|
| 01 | Hydrogen Studios | Establish the studio | Typographic, architectural |
| 02 | Speedbreak | Introduce the game | Cinematic, atmospheric |
| 03 | Fab Assets | Introduce both tools | Technical, structured |
| 04 | The Studio | Connect both disciplines | Editorial, restrained |
| 05 | Footer | Provide navigation and contact | Minimal, functional |

The sections should not feel like interchangeable blocks stacked in a template.

Each chapter needs a distinct composition, but all must share consistent typography, colors, spacing, and interaction principles.

## 2.2 Visual Rhythm

The page should alternate between different densities.

**Hero:** Restrained composition with dramatic typography.

**Speedbreak:** Visually rich, image-dominant composition.

**Fab Assets:** Structured information and technical demonstrations.

**Studio Introduction:** Return to negative space and concise typography.

**Footer:** Compact, functional conclusion.

This progression creates visual contrast without relying on constant animation.

## 2.3 Equal Emphasis

Speedbreak and Fab Assets must receive comparable prominence.

Equal emphasis does not require equal-sized cards, identical section heights, or matching layouts.

Instead, establish parity through:

- Comparable heading prominence.
- Substantial dedicated visual space.
- Clear navigation from the homepage.
- Similar levels of editorial attention.
- Distinctive, high-quality presentations.

The homepage should not appear to be a Speedbreak website with unrelated development tools added afterward.

---

# 3. Design System

## 3.1 Color Palette

### Confirmed Brand Colors

| Color | Value | Role |
|---|---|---|
| Handel Blue | `#2a67fe` | Primary accent |
| Dark Blue | `#023455` | Brand secondary |

Preserve the colors within supplied logos. Do not recolor or reconstruct official brand artwork.

### Proposed Supporting Palette

| Token | Value | Purpose |
|---|---|---|
| `--background` | `#080b10` | Main canvas |
| `--background-raised` | `#101722` | Secondary surfaces |
| `--foreground` | `#f5f7fa` | Primary text |
| `--foreground-muted` | `#a6b2c0` | Secondary text |
| `--border-subtle` | `#263241` | Structural dividers |
| `--accent` | `#2a67fe` | Links, controls, highlights |
| `--brand-dark-blue` | `#023455` | Supporting brand areas |

These additional tokens are proposed, not yet approved.

### Color Distribution

Near-black should dominate the experience.

Use Dark Blue to introduce depth or differentiate sections, rather than as a constant full-screen background.

Handel Blue should appear selectively where it carries meaning:

- Important interactive controls.
- Navigation and focus states.
- Select typographic accents.
- Technical graphic details.
- Key transitions.

Avoid filling large areas with bright blue unless the composition specifically benefits from it.

Do not rely on color alone to communicate interaction or state.

## 3.2 Typography

Typography is one of the primary design elements.

### Font Roles

**Big Shoulders Display Bold**

Used for major headings, oversized identity treatments, and product titles.

**Bai Jamjuree**

Used for body text, navigation, buttons, labels, descriptions, and technical information.

**Dark Dimension / TJF Hardhatt Extra Bold**

Reserved for occasional expressive details where they complement the composition.

Do not use decorative fonts for essential navigation or extended reading.

### Proposed Type Scale

| Role | Desktop | Mobile |
|---|---|---|
| Hero display | 128–200px | 56–88px |
| Chapter heading | 80–128px | 48–72px |
| Product heading | 48–80px | 36–56px |
| Lead statement | 20–28px | 18–22px |
| Body | 16–18px | 16px |
| Navigation | 14–16px | 14–16px |
| Supporting labels | 12–14px | 12–14px |

These are initial ranges, not fixed values.

Use fluid typography with `clamp()` where appropriate.

### Typographic Behavior

- Use tight but legible display typography.
- Preserve readable line lengths for paragraphs.
- Use deliberate line breaks for large editorial headings.
- Avoid arbitrary letter spacing on body text.
- Keep technical labels understated.
- Avoid making every section heading visually identical.

Big Shoulders Display should establish the site's character; Bai Jamjuree should provide clarity and usability.

## 3.3 Geometry

The visual system should draw from the angular, condensed character of the supplied branding.

Favor:

- Straight edges.
- Strong alignment.
- Fine dividers.
- Controlled asymmetry.
- Occasional angled graphic treatments.
- Large, uninterrupted media regions.

Avoid turning the site into a collection of floating rounded cards.

Angular motifs should be derived from the studio identity where possible, not introduced randomly.

## 3.4 Spacing and Grid

### Desktop

- Maximum standard content width: 1440px.
- Proposed outer gutters: 48–80px.
- Twelve-column underlying grid.
- Section spacing: approximately 120–180px.
- Navigation height: approximately 80–96px.

### Tablet

- Outer gutters: approximately 32px.
- Simplified asymmetrical compositions.
- Reduced display sizes.
- Media crops adjusted to available width.

### Mobile

- Outer gutters: approximately 20–24px.
- Primarily single-column layouts.
- Clear content order.
- Full-width or near-full-width media.
- No horizontal overflow.

The grid is an alignment system, not a restriction on expressive composition.

Full-bleed imagery and large typography may intentionally extend beyond the standard content container.

---

# 4. Global Navigation

## 4.1 Desktop Header

### Composition

Use a restrained horizontal header.

**Left:** Hydrogen Studios compact logo.

**Right:** Speedbreak, Advanced Vehicle Camera, Hydrogen Vehicle Physics.

A general contact link may be included if the composition allows.

### Visual Behavior

- Minimal background treatment.
- Clear separation from hero content.
- Strong text contrast.
- Understated hover transitions.
- Handel Blue for active and focus states.

The navigation should feel integrated with the studio's identity rather than like a generic application toolbar.

### Positioning

**Proposed:** A persistent header with a restrained background treatment after scrolling.

Do not use heavy blur effects or oversized navigation containers.

## 4.2 Mobile Navigation

Use a compact logo and accessible menu control.

The expanded menu must expose all primary destinations.

Requirements:

- Keyboard accessible.
- Visible focus indicators.
- Proper expanded/collapsed semantics.
- Usable without animation.
- No hover-dependent interactions.
- Appropriate touch targets.

## 4.3 Navigation Hierarchy

Primary navigation should favor the visitor's destinations.

Do not add a separate About, Contact, or Assets overview page.

The homepage remains the studio-level entry point.

---

# 5. Chapter One — Studio Hero

## 5.1 Objective

Establish Hydrogen Studios immediately through a memorable typographic composition.

The hero should feel confident, distinctive, and technically deliberate.

Avoid the conventional pattern of a centered heading, supporting paragraph, and two identical buttons.

## 5.2 Proposed Composition

### Asymmetrical Typographic Identity

The hero occupies approximately one desktop viewport, allowing the studio identity to dominate the opening experience.

Use the supplied Hydrogen Studios logo as the authoritative brand mark.

A large editorial typography treatment may accompany the logo, but should not recreate or distort the logo artwork.

### Desktop Layout

**Upper region**

- Minimal navigation.
- Large negative space.
- Optional restrained technical detail.

**Central region**

- Dominant studio branding.
- Carefully controlled typographic hierarchy.
- Short supporting statement.

**Lower region**

- A compact indication of the studio's two disciplines.
- A subtle directional cue that encourages scrolling.

The composition should be deliberately asymmetrical, with visual weight balanced through alignment and negative space rather than perfect centering.

### Proposed Supporting Copy

"Games and tools built for the drive."

This is a draft line for visual exploration, not an approved slogan.

It may be revised or removed if the logo and surrounding composition communicate the identity more effectively.

## 5.3 Graphic Treatment

Use minimal supporting graphics.

Potential elements include:

- Fine structural lines.
- A restrained angled motif derived from the logo.
- A subtle blue edge or directional accent.
- Carefully placed technical typography.

Avoid fabricated technical readouts, meaningless coordinates, or decorative interface elements.

## 5.4 Motion

### Proposed Opening Sequence

1. The studio identity becomes visible immediately or within a very short reveal.
2. A controlled typographic motion establishes hierarchy.
3. Supporting information appears.
4. The page settles into a stable state.

Target duration: approximately 600–900ms.

Do not block navigation while the animation runs.

### Reduced Motion

All identity elements appear immediately.

No information may depend on completing an animation.

## 5.5 Transition to Speedbreak

The transition from the hero into Speedbreak should be the first major motion moment.

**Proposed concept:** A controlled visual handoff from typographic identity to cinematic vehicle imagery.

Possible implementation:

- A large media region emerges from beneath or beside the typography.
- The hero recedes naturally as the Speedbreak chapter enters.
- The vehicle imagery becomes the dominant visual element.

Avoid complex scroll hijacking or mandatory animation sequences.

The final technique should be chosen after evaluating the available media and implementation cost.

## 5.6 Mobile Adaptation

- Preserve the supplied logo's proportions.
- Scale typography fluidly.
- Reduce decorative details.
- Keep supporting text legible.
- Avoid clipped words or awkward forced line breaks.
- Ensure the primary navigation remains immediately accessible.

The mobile hero should be intentionally composed, not merely a scaled-down desktop layout.

---

# 6. Chapter Two — Speedbreak

## 6.1 Objective

Introduce Speedbreak as an immersive street-racing RPG and establish a clear path to its dedicated page.

This section should provide the homepage's strongest cinematic moment.

## 6.2 Proposed Composition

### Full-Bleed Cinematic Showcase

Use a large, uninterrupted visual region featuring authentic Speedbreak media.

The section should feel more like an editorial game reveal than a conventional product card.

### Desktop Structure

**Primary visual**

- Large vehicle or gameplay image.
- Strong atmospheric composition.
- Controlled contrast for overlaid text.

**Identity layer**

- Prominent Speedbreak title or supplied game branding.
- Concise game description.
- Development-status indication.

**Actions**

- Explore Speedbreak.
- Discord and Patreon paths once their destinations are confirmed.

Text and media should be arranged according to the actual image composition rather than forcing every asset into a predetermined overlay.

## 6.3 Content

### Approved Public Pitch

"Speedbreak is an open-world street-racing RPG where car culture meets a gritty crime story. Build and tune your ride, earn your place in Blackwater's underground, and uncover the corruption beneath its streets."

A shorter homepage excerpt may be used without changing its meaning.

### Development Status

The game is in development.

An alpha demo is coming soon, but no release date or available demo has been confirmed.

Do not imply that planned features are already playable.

## 6.4 Media Treatment

Prefer:

1. Original Speedbreak gameplay footage.
2. Original screenshots or promotional artwork.
3. A clearly identified temporary placeholder.

Do not substitute unrelated game imagery as if it represents Speedbreak.

### Media Requirements

- Responsive image crops.
- Stable dimensions to prevent layout shifts.
- Readable foreground text.
- Optimized image delivery.
- No autoplay audio.

If video is eventually used, it should not prevent the first screen or navigation from becoming usable.

## 6.5 Motion

One restrained cinematic reveal is appropriate.

Possible treatments:

- Image mask reveal.
- Subtle directional movement.
- Controlled text entrance.

Avoid multiple competing effects.

Motion should enhance the transition into the game, not distract from the content.

## 6.6 Mobile

Use an intentional mobile crop or alternate media treatment.

If overlaid text becomes difficult to read, move it outside the image.

Keep the game identity and primary action prominent.

---

# 7. Chapter Three — Fab Assets

## 7.1 Objective

Present Hydrogen Studios' technical development products with clarity, credibility, and comparable visual importance to Speedbreak.

The visual language shifts from cinematic atmosphere to precision engineering.

## 7.2 Proposed Composition

### Technical Editorial Showcase

Use a structured section containing two substantial product presentations.

Rather than two identical cards, use a modular editorial arrangement with clear hierarchy.

**Proposed layout:**

- Section-level introduction.
- Advanced Vehicle Camera feature composition.
- Hydrogen Vehicle Physics feature composition.

Each product receives a substantial media region, clear title, concise description, and direct route to its dedicated page.

Alternating alignment may create rhythm, but should not override readability.

## 7.3 Section Identity

Use the visual language of technical systems:

- Fine structural dividers.
- Strong grid alignment.
- Restrained blue highlights.
- Precise typography.
- Authentic demonstration imagery.
- Clear separation between products.

Avoid decorative engineering diagrams that do not communicate real functionality.

## 7.4 Advanced Vehicle Camera

### Confirmed Information

Advanced Vehicle Camera is a customizable modular camera system for pawns.

Its documented capabilities include:

- Drag-and-drop integration.
- Camera Profile Data Assets.
- Runtime tuning and profile switching.
- Blueprint/C++ accessible functionality.
- Custom camera behavior and game-logic integration.

The homepage should introduce the system concisely.

Detailed features belong on its dedicated page.

### Primary Action

Explore Advanced Vehicle Camera.

### Media

The supplied AVC demonstration URL is available.

Use an authentic screenshot or video preview when feasible.

Do not assume that the demonstration's visual contents have been reviewed.

## 7.5 Hydrogen Vehicle Physics

### Confirmed Description

"A simcade modular async vehicle physics system for UE5."

Do not infer additional functionality, compatibility, supported vehicle types, or performance characteristics.

### Primary Action

Explore Hydrogen Vehicle Physics.

### Media

Use authentic product imagery when supplied.

Until then, display a clearly identified development placeholder.

## 7.6 Product Layout Requirements

Both products should have:

- Clear identity.
- Comparable visual weight.
- Dedicated media region.
- Concise description.
- Prominent navigation to the product page.

Do not allow the availability of more AVC information to make HVP appear less important.

## 7.7 Motion

Use restrained interactions:

- Subtle image transitions.
- Underline or directional link movement.
- Small opacity changes.
- Controlled entrance animations.

The Fab section should feel more precise and stable than the Speedbreak section.

## 7.8 Mobile

Stack product compositions vertically.

Preserve product separation and comparable prominence.

Do not rely on hover to reveal product descriptions or actions.

---

# 8. Chapter Four — The Studio

## 8.1 Objective

Reconnect the two product categories under the Hydrogen Studios identity.

This section should explain the studio without becoming a conventional corporate About page.

## 8.2 Composition

Use a restrained editorial composition with generous negative space.

A large typographic statement may be paired with a concise description.

Avoid unnecessary cards, statistics, timelines, or invented company history.

## 8.3 Proposed Copy

"Hydrogen Studios develops original games and Unreal Engine tools, bringing automotive experiences and technical game development together."

This is proposed copy and requires approval.

## 8.4 Visual Treatment

- Strong typography.
- Minimal supporting graphics.
- Clear alignment.
- Controlled spacing.
- No major animation required.

This section should serve as a visual decompression after the two product chapters.

---

# 9. Chapter Five — Footer

## 9.1 Purpose

Provide a clear conclusion and practical navigation.

## 9.2 Content

Include:

- Hydrogen Studios branding.
- Speedbreak page link.
- Advanced Vehicle Camera page link.
- Hydrogen Vehicle Physics page link.
- Confirmed contact email.
- Confirmed Discord destinations where applicable.
- Copyright information.

Do not invent social media destinations or unsupported contact methods.

## 9.3 Composition

Use a minimal, structured footer.

Suggested treatment:

- Subtle top divider.
- Compact navigation groups.
- Strong brand identity.
- Muted supporting text.
- Handel Blue interaction states.

Avoid oversized generic calls to action unless the final composition justifies them.

---

# 10. Interaction and Motion Specification

## 10.1 Motion Philosophy

Motion should express speed, precision, and transitions between experiences.

The website should not feel animated simply because animation is available.

### Motion Hierarchy

**Primary motion**

Opening identity and cinematic vehicle reveal.

**Secondary motion**

Subtle section entrances where useful.

**Microinteractions**

Links, buttons, navigation, and media controls.

## 10.2 Proposed Timing

| Interaction | Duration |
|---|---|
| Hover/focus transition | 150–220ms |
| Small content reveal | 250–400ms |
| Section transition | 350–650ms |
| Opening sequence | 600–900ms |

These are guidelines for prototyping, not strict requirements.

## 10.3 Performance

Prefer CSS transitions and transforms for simple interactions.

Do not introduce complex animation libraries without a demonstrated need.

Avoid heavy scroll listeners, unnecessary continuous animations, and effects that cause layout instability.

## 10.4 Reduced Motion

Respect `prefers-reduced-motion`.

When reduced motion is requested:

- Disable nonessential transforms and reveals.
- Keep all content visible.
- Preserve navigation and interaction.
- Avoid motion-dependent storytelling.

The reduced-motion experience must remain complete.

---

# 11. Responsive Design Strategy

Responsive behavior must be designed intentionally rather than treated as a final implementation adjustment.

## 11.1 Desktop

Prioritize expressive typography, asymmetrical layouts, and large media regions.

Maintain clear alignment and generous negative space.

## 11.2 Tablet

Reduce typographic scale and simplify complex arrangements.

Preserve the hierarchy between the studio identity and product chapters.

## 11.3 Mobile

Use a predominantly vertical composition.

Maintain:

- Clear navigation.
- Strong product identities.
- Readable text.
- Appropriately cropped imagery.
- Accessible actions.
- Stable media dimensions.

Avoid horizontal overflow, tiny technical labels, and content hidden behind hover interactions.

## 11.4 Responsive Verification

Review at representative widths, including approximately:

- 375px — small mobile.
- 768px — tablet.
- 1280px — standard desktop.
- 1920px — large desktop.

Also inspect intermediate widths for unexpected wrapping or layout failures.

---

# 12. Implementation Contract for Qwen

This document defines the proposed design direction.

Implementation must follow the approved decisions while respecting the existing Next.js project structure.

## 12.1 Before Implementation

Qwen must:

1. Read `AGENTS.md`.
2. Read `website-spec.md`.
3. Read `docs/DESIGN_SYSTEM.md`.
4. Read this approved homepage concept.
5. Inspect existing application files and brand assets.
6. Consult the installed Next.js documentation.
7. Identify any unresolved design decisions that materially affect implementation.

Do not invent missing requirements.

## 12.2 Component Responsibilities

Suggested component boundaries:

| Component | Responsibility |
|---|---|
| SiteHeader | Primary navigation |
| StudioHero | Opening identity |
| SpeedbreakShowcase | Cinematic game introduction |
| FabShowcase | Asset-section structure |
| AssetFeature | Individual asset presentation |
| StudioIntroduction | Studio-level explanation |
| SiteFooter | Contact and navigation |

These are conceptual responsibilities, not mandatory filenames.

Prefer the existing project's component conventions.

## 12.3 Implementation Order

### Phase A — Foundation

- Brand fonts.
- Color tokens.
- Global layout.
- Responsive grid.
- Header/navigation.

### Phase B — Hero

- Studio identity.
- Typographic composition.
- Supporting statement.
- Responsive behavior.

### Phase C — Product Chapters

- Speedbreak presentation.
- AVC presentation.
- HVP presentation.
- Media placeholders and content.

### Phase D — Motion

- Opening reveal.
- Vehicle reveal.
- Microinteractions.
- Reduced-motion alternatives.

### Phase E — Verification

- Responsive behavior.
- Accessibility.
- Performance.
- Visual consistency.
- Content and link accuracy.

Do not attempt to complete every phase in one uncontrolled edit.

## 12.4 Verification

After each phase:

- Run applicable project checks.
- Inspect modified files.
- Verify the page renders.
- Check relevant responsive widths.
- Report errors and unresolved issues.
- Compare the result with the approved design.

Do not claim visual verification unless an actual rendered page was inspected.

---

# 13. Asset and Content Dependencies

| Asset or Information | Status | Implementation Treatment |
|---|---|---|
| Hydrogen Studios logos | Supplied | Use original assets |
| Brand colors | Confirmed | Apply approved tokens |
| Brand fonts | Supplied | Verify web-use rights |
| Speedbreak screenshots | Pending | Labeled placeholder |
| Speedbreak footage | Pending | Labeled placeholder |
| Speedbreak Discord | Pending | No fabricated destination |
| Speedbreak Patreon | Pending | No fabricated destination |
| AVC demo | URL supplied | Use confirmed destination |
| AVC documentation | URL supplied | Use confirmed destination |
| AVC support | Supplied | Use confirmed information |
| HVP detailed features | Pending | Use brief confirmed description |
| HVP media | Pending | Labeled placeholder |
| Fab listing URLs | Pending | No fabricated destination |
| Hosting provider | Open | Do not configure deployment |
| Website domain | Open | Do not assume from email |

Update `docs/CONTENT_STATUS.md` as confirmed assets and information become available.

---

# 14. Design Review Criteria

Before approving the concept, evaluate:

### Identity

- Does the opening immediately establish Hydrogen Studios?
- Is the supplied branding preserved?
- Does the visual direction feel distinctive?

### Composition

- Is the typography deliberately art-directed?
- Is the page visually varied without feeling fragmented?
- Is negative space used purposefully?

### Product Hierarchy

- Are Speedbreak and Fab assets equally important?
- Does each product receive an appropriate visual treatment?
- Can visitors reach all three dedicated product pages?

### Usability

- Is navigation immediately understandable?
- Are actions visible and accessible?
- Does the design adapt effectively to mobile?

### Technical Feasibility

- Can the design be implemented efficiently in the existing Next.js application?
- Are animations restrained and accessible?
- Are missing assets clearly identified?

### Content Accuracy

- Are all product claims grounded in the specification?
- Are unconfirmed URLs and features excluded?
- Are draft marketing statements marked as proposals?

---

# 15. Approval and Next Milestone

This document is a design proposal, not an authorization to implement every suggested detail.

Before implementation, confirm:

1. The asymmetrical typographic hero direction.
2. The cinematic Speedbreak chapter.
3. The structured Fab assets chapter.
4. The proposed supporting color palette.
5. The general motion direction.

After approval, Qwen should implement **Phase A and the static version of Phase B only**.

The first implementation review should focus on:

- Typography.
- Logo treatment.
- Hero composition.
- Navigation.
- Desktop and mobile balance.

Do not implement complex animations or the remaining homepage chapters until the initial visual foundation has been reviewed.

**Success condition:** The first rendered viewport should already feel recognizably Hydrogen Studios before any scroll effects, videos, or additional content are introduced.