> **Status:** The shared geometry and multi-sample resolution requirements are approved. Exact geometric corrections, weighting, force transmission, stabilization, and recovery algorithms remain implementation and validation work. This page describes requirements rather than finalized solver behavior.

Every contact model must provide geometry that can be used consistently by suspension and tire mechanics. Multi-Ray and Multi-Box models can produce several observations for one wheel; those observations describe one wheel contact and must be resolved without multiplying the wheel's physical support or tire forces.

## Contact Position {#contact-position}

Contact position locates the resolved wheel-environment interaction and is needed to relate the contact to the current wheel pose and downstream force accounting. Model-specific query results may need geometric correction before they can be compared or combined—for example, a swept shape's hit location is not automatically equivalent to a point on the nominal wheel envelope.

The resolved position should be coherent with the wheel's suspension geometry and the contact normal. The final reference convention, correction equations, and force-application point are not selected. A simple average can place the apparent contact over an unsupported gap and may fail to preserve the original moment; position aggregation therefore cannot be treated as a complete force solution.

## Contact Normal {#contact-normal}

The contact normal describes the local orientation of the supporting geometry. It informs how the contact contributes to suspension support, tire interaction, and obstacle response. A multi-sample model may encounter different or opposing normals, so its effective normal must remain meaningful for the resolved geometry.

Normal aggregation must handle near-cancelling directions and invalid or redundant samples safely. No exact normalization, rejection threshold, or force projection rule is finalized. In particular, force corrections must not amplify without bound as a normal approaches a horizontal orientation.

## Contact Interference {#contact-interference}

Interference describes geometric overlap or compression relevant to the wheel's contact state. It contributes to coherent tire compliance and suspension response, but different quantities need not use the same aggregation rule. The amount of interference, contact depth, and sample weight cannot be assumed interchangeable across all models.

Resolution must preserve significant loading and obstacle interference without allowing one sample or an uncorrected overlap measure to dictate every aspect of the response. No final interference equation, stiffness law, or universal averaging rule is approved. See [Springs and Dampers](/octane/docs/springs-and-dampers) for the separate mechanical response to suspension movement.

## Multiple Contact Samples {#multiple-contact-samples}

Multi-Ray and Multi-Box models may observe several surfaces around one wheel, such as a tire bridging two corners with a gap between them. Resolving compatible observations can reduce abrupt switching between individual hits and improve stability. Their count refines contact geometry; it does not represent multiple independent tires.

The shared response must not scale normal load, support stiffness, or friction in direct proportion to sample count. Each contact model uses one principal suspension state and one principal tire-friction evaluation. Samples must be corrected into comparable information before resolution, and force and moment accounting must remain consistent with the final resolved result.

More samples do not guarantee contact at every point or continuous collision detection. A radial fan has discrete gaps, and box sweeps can overlap or fail to expose every simultaneous width contact. The appropriate interpretation depends on model geometry and needs validation.

## Weighted Contact Resolution {#weighted-contact-resolution}

Weighted resolution is the approved functional direction for multi-sample contact: combine compatible sample information into a stable, coherent wheel result rather than selecting whichever hit happens to be deepest or treating every sample as a full-strength tire. Weighting must be appropriate to the quantity being resolved; a single generic average of positions, normals, interference, and load is not established behavior.

The exact weighting law, sample eligibility rules, geometric corrections, and force distribution are not finalized. Do not infer linear penetration weights or a particular averaging equation. A resolved position or normal is not by itself proof that support forces and moments are conserved. Stability is preferred over aggressive instantaneous response, but temporal stabilization must never preserve support after its underlying contact has become invalid.

## Contact Loss and Reacquisition {#contact-loss-and-reacquisition}

When the current wheel pose no longer has valid support, the simulation must stop using stale contact data as though the ground were still present. Reacquisition should remain coherent with suspension travel, tire compliance, and mechanically informed extension rather than snapping the wheel to an unrelated position or retaining a smoothed ghost contact.

The contact model samples the current wheel position; it does not require an extended full-droop search. At speed, a narrow obstacle can be crossed between sampled poses. Bounded previous-to-current queries or equivalent recovery safeguards may be investigated where current-pose sampling demonstrably misses important contacts, but neither a fixed extra search nor continuous collision detection is guaranteed.

The final lifecycle rules for contact state, extension, stabilization, and high-speed recovery remain subject to implementation and testing. Related suspension behavior is covered in [Suspension Travel and Ride Height](/octane/docs/suspension-travel-and-ride-height).

## Curbs and Obstacles {#curbs-and-obstacles}

OCTANE uses one unified wheel-contact representation for support and meaningful obstacle response; a separate mandatory curb or obstacle subsystem is not part of the approved scope. Contact geometry should allow recognizable engagement with raised or angled surfaces while keeping the resulting reaction coherent with the wheel, suspension, tire, and chassis.

For example, the geometry of a curb contact can contribute resistance in the direction opposite travel as well as vertical support. That response must come from a coherent treatment of the contact geometry, not an independent full-strength force for every trace or an unbounded correction based on a near-horizontal normal. The exact force-transmission model, treatment of simultaneous curb and road contacts, and quantitative acceptance limits have not been finalized.

Use the [Contact Detection Models](/octane/docs/contact-detection-models) page to understand how each model samples these features. For visual inspection of queries and resolved contacts, see [Physics Debug Visualization](/octane/docs/physics-debug-visualization).
