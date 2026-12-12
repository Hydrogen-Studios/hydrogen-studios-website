> **Status:** The five model families and their functional roles are approved. Query implementation, model defaults, performance characteristics, and runtime validation are not established. The descriptions below specify intended behavior, not a guarantee of feature availability.

OCTANE's wheel-contact models differ in how they sample the environment around a mathematical wheel. They share the same kinematic wheel pose, suspension travel, wheel rotational state, and downstream tire response. Selecting a model changes the contact geometry that is observed; it does not create another tire or an independent suspension.

All models evaluate the wheel's current position and orientation, including relevant steering and alignment. They do not require a fixed suspension-origin query or an extended search over full droop. For the shared contact contract and downstream interactions, see [Wheel Contact](/octane/docs/wheel-contact).

## Line Trace {#line-trace}

Line Trace represents contact with one ray directed from the current wheel center toward the nominal supporting circumference. It is the most compact of the approved representations and can provide a useful baseline on ordinary, relatively smooth surfaces.

Because it samples one line, it does not represent tire width and can miss narrow features between sampled positions. Its exact query direction and engine-query implementation have not been finalized; do not assume a particular world-axis direction or collision API.

## Hybrid Trace {#hybrid-trace}

Hybrid Trace uses a nominal-radius sphere around the current wheel pose, with a conditional wheel-local ray fallback when a sphere hit is unsuitable because of its lateral position. The rejection behavior is intended to prevent an oversized sphere from treating an inappropriate side contact as valid support while retaining broader contact coverage than a single ray.

The approved authoring control is a lateral-hit rejection tolerance. Whether a hit is rejected, how the fallback is evaluated, and how an initial overlap is resolved require implementation and validation. No fallback sequence, query count, tolerance value, or default is specified here.

## Reduced Radius Sphere Trace {#reduced-radius-sphere-trace}

Reduced Radius Sphere Trace uses a sphere sized with reference to the wheel's width and offset toward the supporting circumference so that it retains a useful nominal reach. It is intended as a compact alternative to a full-radius sphere while preserving more geometric relevance than an arbitrarily positioned smaller sphere.

The radius is intended to be derived automatically from available wheel dimensions, with an optional radius override. The final derivation, offset convention, query type, and override range are unresolved. Compared with a full-radius representation, the reduced sphere provides less longitudinal anticipation of obstacles.

## Multi-Ray Trace {#multi-ray-trace}

Multi-Ray Trace samples a single central radial fan around the current wheel. The approved controls are sample count and angular coverage, with ray geometry generated automatically. Multiple rays can describe more of the wheel's circumference than one line and can reveal separate nearby surfaces for later contact resolution.

The design excludes multiple lateral fans and per-ray direction authoring. A radial fan remains a set of discrete samples: increasing sample count does not make it continuous collision detection, and uncovered gaps may remain. Resolution requirements for multiple samples are described in [Contact Geometry and Resolution](/octane/docs/contact-geometry-and-resolution).

## Multi-Box Trace {#multi-box-trace}

Multi-Box Trace uses full-width box sweeps arranged radially around the wheel, with adjacent terminal faces intended to form a polygonal envelope. This differs from static boxes placed across the tread: the approved representation is a set of radial sweeps, with box geometry derived automatically.

The approved controls are sample count and angular coverage. Per-box dimensions and manually assembled query geometry are not in the initial authoring scope. Overlapping sweep volumes, polygonal faceting, and the possibility that a single blocking result does not report simultaneous contacts across the full width all need to be accounted for during resolution and validation.

## Model Comparison {#model-comparison}

| Model | Intended coverage | Approved model-specific controls | Important limitation |
| --- | --- | --- | --- |
| Line Trace | One sample toward the supporting circumference | None | No tire-width coverage; narrow features may be missed. |
| Hybrid Trace | Nominal-radius sphere with conditional ray fallback | Lateral rejection tolerance | Hit rejection and fallback behavior need validation. |
| Reduced Radius Sphere Trace | Width-informed, offset sphere | Optional radius override | Less longitudinal obstacle anticipation than a full-radius sphere. |
| Multi-Ray Trace | Single central radial fan | Sample count and angular coverage | Discrete samples; no lateral fan. |
| Multi-Box Trace | Full-width radial box sweeps | Sample count and angular coverage | Overlapping volumes and incomplete simultaneous width contacts are possible. |

The first three models are intended to cover most ordinary street and street-derived vehicle use cases. Multi-Ray and Multi-Box provide higher-fidelity multiple-contact geometry when the additional coverage is useful. This is a functional comparison, not a measured ranking of cost, stability, or accuracy. No model-specific performance data or universal best choice is available.

## Choosing a Contact Model {#choosing-a-contact-model}

Choose according to the terrain and contact detail the vehicle needs, then validate the resulting behavior using representative surfaces and obstacles. A simple road surface may not benefit from more samples; curbs, gaps, or uneven support can expose limitations that a single sample cannot reveal. More samples should refine geometry, not multiply support load, tire stiffness, or grip.

Vehicle-wide selection with axle-level overrides is the approved granularity. Exact property names, ranges, and defaults are not established. Per-wheel model selection, independent lateral fans, arbitrary weighting controls, and query-optimization settings are outside the initial authoring scope.

Contact queries use the current wheel pose and are not continuous collision detection. Narrow obstacles can pass between updates. Bounded previous-to-current recovery queries or equivalent safeguards are approved for investigation where needed, but extra queries are not a guaranteed behavior. Resolve multi-sample results according to [Contact Geometry and Resolution](/octane/docs/contact-geometry-and-resolution), and see [Wheel Contact Configuration](/octane/docs/wheel-contact-configuration) for the approved configuration scope.
