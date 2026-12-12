> **Status:** Relative motion for supported moving and rotating surfaces, and configurable reciprocal reactions on eligible bodies, are approved functional requirements. Velocity access, body eligibility, force application, threading, safeguards, and runtime behavior are not finalized or validated.

A wheel may contact a surface that translates, rotates, or belongs to a physical body. Treating every such surface as stationary can give suspension and tire mechanics an incorrect contact velocity. OCTANE's contact contract therefore separates the surface's motion, its authored surface identity, and the physical body that may receive a reaction.

## Moving Surfaces {#moving-surfaces}

Supported moving surfaces are intended to contribute their motion to wheel contact, allowing suspension and tire behavior to respond to the environment relative to the vehicle. This includes supported rotating surfaces, not only surfaces at rest or independently simulated dynamic bodies.

Accounting for a surface's velocity is distinct from applying force back to it. Relative motion can inform the wheel's suspension and tire calculations; reciprocal physical interaction is a separate, configurable behavior and applies only when the contacted body is eligible. The final supported-body categories and access mechanism have not been established.

## Rotating Surfaces {#rotating-surfaces}

For a rotating rigid body, the velocity at the contact point depends on both body translation and angular motion. A conceptual rigid-body relation is:

`v_surface,contact = v_body + omega × r`

Here, `v_body` is the body's translational velocity, `omega` is its angular velocity, and `r` is the offset from the body's rotation reference to the contact point. This expresses the kinematic relationship only; it is not a finalized OCTANE API or a commitment to a specific implementation.

The contact point and the relevant motion state must be obtained consistently. Thread-safe access, mixed velocities when several queried samples encounter different bodies, and motion changes during a simulation step remain technical verification topics.

## Relative Contact Velocity {#relative-contact-velocity}

The wheel and surface must be compared at the contact point. Conceptually:

`v_relative = v_wheel,contact - v_surface,contact`

This relative motion is used by suspension interaction and tire-slip mechanics; it is not interchangeable with chassis velocity alone. It must remain consistent across the approved contact models and should not be applied twice by both a native tire formulation and an additional shared correction.

Relative velocity also needs coherent behavior as support is lost or reacquired. An airborne wheel must not inherit stale ground-relative motion as if contact remained valid. OCTANE's signed raw and conditioned slip are distinct tire states; their final derivation and any model-specific corrections belong to the tire mechanics and require implementation validation. See [Tire Slip](/octane/docs/tire-slip).

## Surface Identity and Physical Reaction Ownership {#surface-identity-and-physical-reaction-ownership}

The surface identity returned for contact is used to resolve the shared OCTANE surface profile. Unreal physical-surface identities are intended to map to authored OCTANE profiles, which supply tire grip and surface-dependent resistance independently of ordinary physical-material friction. In the initial scope, a resolved wheel contact has one dominant surface identity; weighted mixed-surface tire response is deferred. See [Surface Profiles and Configuration](/octane/docs/surface-profiles-and-configuration).

The dominant material identity is not necessarily the physical body that should receive a reaction. Material selection, resolved contact geometry, relative motion, and physical reaction eligibility are related inputs but remain distinct decisions. A material profile must not be used as a substitute for body ownership.

## Reciprocal Physical Interaction {#reciprocal-physical-interaction}

When enabled and when the contacted body is eligible, contact may apply a reciprocal reaction so that the interaction is not necessarily one-way. The intended relationship is equal-and-opposite contact reaction, subject to safeguards. Reciprocal interaction is not mandatory for every surface or every dynamic body.

Safeguards must keep chassis and contacted-body forces coherent, prevent duplicate application, and avoid unstable responses when the contacted body is light relative to the vehicle. No mass-ratio threshold, eligible-body list, force distribution rule, or fallback policy is finalized. In particular, a dominant surface hit does not establish that its body is a safe reaction recipient.

Whether reciprocal interaction is enabled, which bodies qualify, and how their motion and reaction are consumed must be validated together. Thread-safety requirements, mixed contacts, lightweight objects, and interaction with external physics remain open implementation and test concerns. For the common contact contract, see [Wheel Contact](/octane/docs/wheel-contact).
