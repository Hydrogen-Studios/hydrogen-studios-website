> **Status:** The functional scope described here is approved. Technical implementation, final property names and defaults, editor presentation, and runtime validation are not established. Treat this page as a description of intended behavior, not a guarantee of feature availability.

Wheel contact connects the vehicle's kinematic wheel and suspension state to the simulated world. It determines where a wheel can support the vehicle, what surface it is interacting with, and how that contact is moving relative to the wheel. The result is shared by suspension and tire mechanics; a contact query is not an independent tire or a separate obstacle-physics system.

## Shared Wheel-Contact Contract {#shared-wheel-contact-contract}

All contact models use the same mathematical wheel foundation. The contact query follows the wheel's current position and the applicable suspension travel and alignment, rather than a fixed suspension origin or a mandatory search over full droop. Query orientation accounts for relevant steering, camber, and toe; visual tire-pattern spin does not define the query orientation.

The common contact result must provide coherent contact geometry, interference, relative motion, and surface identity for downstream systems. Model choice changes how geometry is sampled, not the number of tires, suspension states, or tire-friction evaluations. OCTANE's initial design uses mathematical wheels and a single primary chassis; independent rigid wheel bodies are outside this contact design.

Sampling is evaluated at the current wheel pose. It is not continuous collision detection: a narrow obstacle can pass between sampled poses. Bounded recovery queries or equivalent safeguards are subjects for investigation, not a guaranteed extra query path.

## Contact-Detection Models {#contact-detection-models}

The approved model inventory offers different ways to represent the wheel's contact envelope. The first three are intended to cover most ordinary street and street-derived vehicle use; multi-sample models are intended for cases where additional geometric coverage is useful. No single model is established as a universal default.

| Model | Intended role | Main trade-off |
| --- | --- | --- |
| Line Trace | A single sample toward the wheel's nominal supporting circumference. | Simple geometry, with no width coverage and limited sampling of narrow features. |
| Hybrid Trace | A nominal-radius sphere with a conditional ray fallback to reject unsuitable lateral hits. | Broader contact detection, with rejection and fallback behavior requiring careful validation. |
| Reduced Radius Sphere Trace | A width-informed sphere offset toward the supporting circumference. | A compact representation with less longitudinal obstacle anticipation than a full-radius sphere. |
| Multi-Ray Trace | A single central radial fan of rays. | Multiple discrete samples without lateral fans; gaps between samples remain possible. |
| Multi-Box Trace | Full-width box sweeps arranged radially around the wheel. | Broader geometric coverage, with overlapping sweeps and possible missed simultaneous contacts. |

These are functional model definitions, not finalized engine-query implementations. In particular, exact query directions, sweep construction, hit recovery, and model-specific numerical rules have not been established. For model details and selection considerations, see [Contact Detection Models](/octane/docs/contact-detection-models).

## Multi-Sample Contact Resolution {#multi-sample-contact-resolution}

Multi-ray and multi-box models can return several observations for one wheel. Those observations refine the representation of one contact; they must not behave like independent tires or multiply suspension support, tire stiffness, normal load, or grip merely because the sample count increased.

The approved requirement is to correct sample geometry into comparable wheel-contact information and resolve it coherently. Weighted resolution is the selected functional direction, but exact weights, quantity-specific aggregation, and the final geometric and force treatment are not settled. A simple average of every reported quantity is not established behavior. The result must remain stable when equivalent samples are added, avoid invalid support after contact loss, and retain meaningful response to curbs and obstacles without singular force amplification.

More samples can improve geometric coverage, but they do not guarantee continuous coverage or eliminate gaps. The exact relationship among contact position, normal, interference, and final force transmission still requires technical design and validation. See [Contact Geometry and Resolution](/octane/docs/contact-geometry-and-resolution) for the approved resolution requirements and open boundaries.

## Moving Surfaces and Surface Identity {#moving-surfaces-and-surface-identity}

Contact with a supported moving or rotating surface is intended to use relative motion rather than treating the surface as stationary. Conceptually, `v_relative = v_wheel,contact - v_surface,contact`: the wheel's contact-point velocity minus the contacted surface's velocity at that point. For a rotating surface, its contact-point velocity must account for rotation as well as translation. This affects suspension interaction and tire slip, so the same motion information must be used consistently by the downstream mechanics. The exact query, velocity-access, and threading implementation is not finalized.

Unreal physical-surface identities are intended to select shared OCTANE surface profiles. Those profiles provide OCTANE-specific tire grip and surface-dependent resistance independently of ordinary physical-material friction. A resolved wheel contact has one dominant surface identity in the initial scope; weighted mixed-surface tire response and multiple full tire evaluations are deferred. See [Surface Profiles and Configuration](/octane/docs/surface-profiles-and-configuration) and [Tire Slip](/octane/docs/tire-slip).

Surface identity and physical reaction ownership are separate concerns. Configurable equal-and-opposite reactions are intended only for eligible contacted bodies and must include safeguards. A dominant material identity does not by itself determine which body receives a physical reaction. Eligibility rules, thread-safe access, and stability limits remain to be implemented and validated. For further detail, see [Moving Surfaces and Dynamic Interaction](/octane/docs/moving-surfaces-and-dynamic-interaction).

## Configuration and Tuning {#configuration-and-tuning}

Contact-model selection is configured vehicle-wide, with axle-level overrides. The approved authoring scope is intentionally compact and conditional:

| Setting area | Approved scope |
| --- | --- |
| Shared geometry | Inherit tire radius and width where applicable; present resolved dimensions for review. |
| Hybrid Trace | Configure a lateral-hit rejection tolerance. |
| Reduced Radius Sphere Trace | Use a width-informed radius, with an optional radius override. |
| Multi-Ray and Multi-Box | Configure sample count and angular coverage; derive sample geometry automatically. |
| Other models | No additional model-specific geometric controls are currently approved. |

The exact property names, ranges, defaults, and final editor layout are not established. In particular, no approved numerical defaults should be inferred from design examples. Per-ray direction editing, per-box dimensions, multiple lateral fans, arbitrary weighting controls, separate obstacle settings, and per-wheel model selection are not part of the initial authoring scope.

For the configuration workflow and validation boundaries, see [Wheel Contact Configuration](/octane/docs/wheel-contact-configuration). Contact geometry also depends on the configured wheel and tire dimensions; it should be reviewed alongside [Wheels](/octane/docs/wheels) and [Chassis and Mass Properties](/octane/docs/chassis-and-mass-properties).

## Interaction with Suspension and Tires {#interaction-with-suspension-and-tires}

Contact is the interface between the wheel's current kinematic pose and the support and traction calculations:

- Suspension mechanics use resolved contact geometry and interference to determine support and respond coherently to contact loss and reacquisition. These results must remain consistent with spring, damper, compliance, and travel behavior; contact sampling must not duplicate suspension forces. See [Suspension](/octane/docs/suspension) and [Springs and Dampers](/octane/docs/springs-and-dampers).
- Tire mechanics use the contact state, relative motion, and resolved surface identity as inputs to slip and force evaluation. Sample count must not introduce extra tire-force evaluations or artificial grip. See [Tire Slip](/octane/docs/tire-slip) and [Tire Grip and Force Generation](/octane/docs/tire-grip-and-force-generation).
- Chassis and contacted-body reactions must be accounted for coherently with the final tire forces. Contact resolution must not add unsupported reactions or duplicate corrections owned by another subsystem.

This contract does not prescribe a final solver, force-transmission equation, temporal filter, or contact-recovery algorithm. Those choices require implementation-level design and validation against representative terrain, obstacles, moving surfaces, and vehicle layouts.

## Diagnostics and Validation Boundary {#diagnostics-and-validation-boundary}

The approved authoring direction calls for contact visualization and selective runtime diagnostics. Useful diagnostic information includes the active model, grounded state, resolved contact position and normal, query geometry, valid and rejected hits, hybrid fallback, and surface identity. Sample contributions, interference, relative velocity, reciprocal reactions, and query count are also useful candidates; final availability and presentation are not confirmed.

Use diagnostics to distinguish a geometric contact issue from suspension, tire, or surface-profile behavior. They are an intended development aid, not evidence that a specific visualizer, debug interface, query cost, or measured runtime behavior has been implemented. See [Physics Debug Visualization](/octane/docs/physics-debug-visualization).