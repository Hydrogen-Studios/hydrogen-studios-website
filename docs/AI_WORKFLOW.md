# AI Workflow - Hydrogen Studios Website

## Overview
This project uses a dual-agent workflow to ensure high-quality design and robust implementation. We alternate between a **Design Agent (Gemma)** and an **Implementation Agent (Qwen)**.

## Workflow Steps

### Phase 1: Design (Gemma)
1. **Briefing:** Design Agent reads `website-spec.md` and `docs/DESIGN_SYSTEM.md`.
2. **Proposal:** Design Agent proposes a layout, motion treatment, or content structure for a specific page.
3. **Approval:** The user reviews the proposal.
4. **Spec Generation:** Design Agent produces a detailed "Implementation Spec" for the approved design.

### Phase 2: Implementation (Qwen)
1. **Briefing:** Implementation Agent reads the approved "Implementation Spec" and `docs/DESIGN_SYSTEM.md`.
2. **Coding:** Implementation Agent generates Next.js and Tailwind CSS code.
3. **Verification:** Implementation Agent verifies code against the "Acceptance Checks" in `website-spec.md`.
4. **Feedback:** If bugs or design deviations are found, the Implementation Agent reports them for Design Agent refinement or direct fixing.

## Rules
- **No Autonomous Execution:** Neither agent should make final design decisions or deploy code without user approval.
- **Source of Truth:** `website-spec.md` is the authoritative requirement source.
- **Context:** Always refer to `docs/DESIGN_SYSTEM.md` for brand consistency.
- **Placeholders:** Implementation Agent must use clearly marked placeholders for missing media/links.
