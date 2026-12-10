import type { ReactNode } from "react";
import Container from "@/components/layout/Container";
import ChapterLabel from "@/components/ui/ChapterLabel";
import GlassPanel from "@/components/ui/GlassPanel";
import { plugins } from "@/lib/plugin-content";
import LicensePrice from "./LicensePrice";
import { ContactDiagram, type ContactModel } from "./OctaneDiagrams";
import { BrakingDiagram, ChassisDiagram } from "./OctaneVehicleDiagrams";
import { Dyno, Grip, Suspension } from "./OctaneExhibits";
import { DrivingExperiences, ModifierDiagram, RealismSpectrum } from "./OctaneEditorial";
import OctaneLogo from "./OctaneLogo";
import ResourceLink from "./ResourceLink";
import OctaneChapterNav from "./OctaneChapterNav";
import themes from "./ProductTheme.module.css";
import styles from "./OctanePage.module.css";

const chapters = [
  ["Overview", "discover"],
  ["Chassis", "engineer"],
  ["Ground contact", "contact"],
  ["Suspension", "suspension"],
  ["Tire grip", "tires"],
  ["Powertrain", "powertrain"],
  ["Driving", "driving"],
  ["Authoring", "build"],
  ["Integration", "reference"],
] as const;

const contactGroups: { label: string; models: { id: ContactModel; name: string; description: string }[] }[] = [
  {
    label: "General-purpose models",
    models: [
      { id: "line", name: "Line Trace", description: "One ray for simple, single-point contact." },
      { id: "hybrid", name: "Hybrid Trace", description: "A full-radius sphere sweep with a conditional line trace fallback." },
      { id: "sphere", name: "Reduced Radius Sphere Trace", description: "A width-informed sphere offset below the wheel center." },
    ],
  },
  {
    label: "Higher-fidelity models",
    models: [
      { id: "rays", name: "Multi-Ray Trace", description: "One radial fan of rays with weighted contact resolution." },
      { id: "boxes", name: "Multi-Box Trace", description: "Full-width radial box sweeps with weighted contact resolution." },
    ],
  },
];

const families = ["Linear", "MacPherson", "Double wishbone / multi-link", "Trailing arm", "Semi-trailing arm", "Torsion beam", "Solid axle"];
const integrationItems = [
  { title: "Blueprint and C++", icon: "M8 6l-6 6 6 6m8-12 6 6-6 6m-2-15-4 18", copy: "Use optional simulation capabilities and extension points to connect your own racing rules, AI, traffic, damage and progression systems." },
  { title: "Telemetry and diagnostics", icon: "M3 3v18h18M6 14h3l2-6 3 10 2-6h4", copy: "Inspect resolved settings, contact geometry, wheel loads, alignment and force contributions in editor and runtime views. Use vehicle state to drive animation, audio, surface effects and instrumentation." },
  { title: "Multiplayer design goals", icon: "M4 12h16M12 8v8M9 3h6v5H9zM2 16h5v5H2zM10 16h4v5h-4zM17 16h5v5h-5zM4.5 12v4M19.5 12v4", copy: "Standalone play, listen servers and dedicated servers are targets. Network behavior and synchronization are subject to validation." },
  { title: "Initial scope", icon: "M8 4h8M4 8V4h4m8 0h4v4m0 8v4h-4m-8 0H4v-4m4-4 3 3 5-6", copy: "The initial target is Unreal Engine 5.8 on Windows, with desktop PC runtime. The focus is everyday, sports, modified street and utility vehicles. Motorcycles, tracked vehicles, independent multi-motor setups, articulated vehicles and towing are outside the initial scope." },
] as const;

function SystemChapter({
  anchor,
  label,
  title,
  illustration,
  description,
}: {
  anchor: string;
  label: string;
  title: string;
  illustration: ReactNode;
  description: ReactNode;
}) {
  const id = `octane-${anchor}`;
  return (
    <section id={id} className={styles.chapter} aria-labelledby={`${id}-title`}>
      <div className={`${styles.systemGrid} ${anchor === "tires" ? styles.reverse : ""}`}>
        <div className={styles.systemCopy} data-reveal>
          <p className={styles.kicker}>{label}</p>
          <h2 id={`${id}-title`} className={styles.systemTitle}>{title}</h2>
          {description}
        </div>
        <div className={styles.exhibitFrame} data-reveal>{illustration}</div>
      </div>
    </section>
  );
}


export default function OctanePage() {
  const { price, professionalPrice, documentation, fab } = plugins.octane;

  return (
    <section className={`${themes.octane} ${themes.page} ${styles.page}`} aria-labelledby="octane-title">
      <Container className="pt-32 pb-16 tablet:pt-40 tablet:pb-[100px]">
        <header className={styles.hero}>
          <ChapterLabel>Developer Tools</ChapterLabel>
          <div className={styles.heroGrid}>
            <div className="min-w-0">
              <h1 id="octane-title" className={styles.logo}><OctaneLogo preload /></h1>
              <p className={styles.heroSummary}>A modular, asynchronous vehicle physics framework for Unreal Engine 5, built around accessible simcade handling.</p>
              <nav aria-label="OCTANE resources" className={styles.heroResources}>
                <ResourceLink type="documentation" href={documentation} />
                <ResourceLink type="demo" />
              </nav>
            </div>
            <aside className={styles.pricing} aria-label="OCTANE pricing" data-reveal>
              {price && professionalPrice ? (
                <LicensePrice personalPrice={price} professionalPrice={professionalPrice} />
              ) : (
                <div><p className={styles.priceLabel}>Pricing</p><p className={styles.price}>TBD</p></div>
              )}
              <ResourceLink type="fab" href={fab} />
              {fab && <p className={styles.smallCopy}>Pricing and purchase handled on Fab.</p>}
            </aside>
          </div>
        </header>

        <OctaneChapterNav chapters={chapters} />

        <section id="octane-discover" className={styles.chapter} aria-labelledby="discover-title">
          <div className={styles.discoverGrid}>
            <div data-reveal>
              <p className={styles.kicker}>Overview</p>
              <h2 id="discover-title" className={styles.display}>Physically driven.<br /><span>Built for gameplay.</span></h2>
              <p className={styles.lede}>Build a planted circuit car, a drift setup that stays controllable through a transition, or a multi-axle utility vehicle. Give each one its character through the way it puts power down, transfers load and meets the road.</p>
              <p className={styles.copy}>Developed alongside Speedbreak, OCTANE is intended as a standalone framework for Unreal Engine projects. Physical vehicle behavior and adjustable assists give developers room to build toward either end of the arcade-to-simulation spectrum.</p>
              <p className={styles.smallCopy}>OCTANE is in development. This page describes its intended capabilities.</p>
            </div>
            <GlassPanel className={styles.overview} data-reveal>
              <h3>Technical overview</h3>
              <dl>
                <div><dt>Status</dt><dd><i aria-hidden="true" /> In development</dd></div>
                <div><dt>Initial target</dt><dd>Unreal Engine 5.8 · Windows PC</dd></div>
                <div><dt>Architecture</dt><dd>Modular · Async</dd></div>
                <div><dt>Integration</dt><dd>Blueprint and C++</dd></div>
              </dl>
            </GlassPanel>
          </div>
          <div data-reveal><DrivingExperiences /></div>
        </section>

        <section id="octane-engineer" className={styles.chapter} aria-labelledby="engineering-title">
          <div className={styles.chassisGrid}>
            <div className={styles.systemCopy} data-reveal>
              <p className={styles.kicker}>Chassis dynamics</p>
              <h2 id="engineering-title" className={styles.systemTitle}>Build around the vehicle.</h2>
              <p className={styles.copy}>Configure axles and wheels around a single primary chassis. Assign which wheels steer, drive and brake, from front-drive street cars and three-wheelers to multi-axle trucks.</p>
              <dl className={styles.systemDetails}>
                <div><dt>Mass and inertia</dt><dd>Set mass, center of gravity and roll, pitch and yaw inertia independently of the collision mesh. Those properties shape how loads move under braking, cornering and acceleration.</dd></div>
                <div><dt>Wheel arrangements</dt><dd>Choose single, paired or dual-tire layouts with applicable driven-wheel relationships.</dd></div>
                <div><dt>Aerodynamics</dt><dd>Tune drag, downforce and aerodynamic balance to shape high-speed behavior.</dd></div>
              </dl>
            </div>
            <ChassisDiagram />
          </div>
          <div className={styles.controlsGrid}>
            <div className={styles.brakingPanel} data-reveal>
              <BrakingDiagram />
              <p className={styles.smallCopy}>Under braking, load shifts toward the front axle. Brake distribution and ABS help shape the driver’s control through that change.</p>
            </div>
            <div data-reveal>
              <h3 className={styles.controlsTitle}>Steering, braking &amp; assists</h3>
              <dl className={styles.systemDetails}>
                <div><dt>Steering and input</dt><dd>Configure steering geometry and input response for keyboard, gamepad or wheel. Reusable input profiles carry response settings between vehicles.</dd></div>
                <div><dt>Brakes and handbrake</dt><dd>Adjust brake distribution and handbrake behavior to suit the vehicle’s layout and use.</dd></div>
                <div><dt>Driving assistance</dt><dd>Tune traction control, ABS and stability control. Countersteering, drift assistance and automatic clutch management can help shape the desired level of challenge.</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <section id="octane-contact" className={styles.chapter} aria-labelledby="contact-title">
          <div className={styles.contactGrid}>
            <div data-reveal>
              <p className={styles.kicker}>Ground contact</p>
              <h2 id="contact-title" className={styles.systemTitle}>Five ways to read the road.</h2>
              <p className={styles.copy}>Set a vehicle-wide contact model and override it by axle. The five models let developers choose how much geometry to sample for different terrain and performance budgets.</p>
              <p className={styles.copy}>The multi-sample models resolve curbs, gaps and uneven terrain into one wheel response. Moving or rotating surfaces contribute relative contact motion, with configurable reactions on eligible objects.</p>
            </div>
            <div className={styles.contactModels} data-reveal>
              {contactGroups.map(({ label, models }) => (
                <div className={styles.contactGroup} key={label}>
                  <h3>{label}</h3>
                  <ul>
                    {models.map(({ id, name, description }) => (
                      <li key={id}><ContactDiagram model={id} /><div><strong>{name}</strong><p>{description}</p></div></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <SystemChapter
          anchor="suspension"
          label="Suspension"
          title="Control how the wheel moves."
          illustration={<Suspension />}
          description={<>
            <p className={styles.copy}>Set static wheel position, travel and preload. Choose linear, progressive or dual-rate springs, then tune bump and rebound damping separately.</p>
            <dl className={styles.systemDetails}>
              <div><dt>Travel and roll</dt><dd>Set compression and extension limits, tune bump-stop engagement and use passive anti-roll coupling between wheels on an axle.</dd></div>
              <div><dt>Geometry and alignment</dt><dd>Choose a representative linkage model and set static camber, toe and caster. Geometry shapes how alignment changes through travel.</dd></div>
            </dl>
            <ul className={styles.tags} aria-label="Suspension geometry families">{families.map((family) => <li key={family}>{family}</li>)}</ul>
          </>}
        />

        <SystemChapter
          anchor="tires"
          label="Wheel & tire physics"
          title="Tune grip for the surface."
          illustration={<Grip />}
          description={<>
            <p className={styles.copy}>Specify tires with familiar dimensions and choose rigid or compliant vertical behavior. Independent wheel rotation accounts for propulsion, braking and tire-road reactions.</p>
            <dl className={styles.systemDetails}>
              <div><dt>Slip and combined grip</dt><dd>Longitudinal and lateral slip share the available grip. Tire load and surface conditions affect how the vehicle transitions from gripping to sliding.</dd></div>
              <div><dt>Reusable surface profiles</dt><dd>Use Unreal physical surface identities to share grip, rolling resistance and presentation effects across vehicles. Asphalt, gravel and dirt can each respond differently to the same tire.</dd></div>
            </dl>
          </>}
        />

        <SystemChapter
          anchor="powertrain"
          label="Powertrain"
          title="Shape how torque reaches the road."
          illustration={<Dyno />}
          description={<>
            <p className={styles.copy}>Configure engine torque, rotational behavior and forced induction. Pair the engine with clutch, transmission and differential settings suited to the vehicle.</p>
            <dl className={styles.systemDetails}>
              <div><dt>Gearing and shifting</dt><dd>Shape how the vehicle accelerates through its gears. Manual and automatic shifting are part of the intended offering.</dd></div>
              <div><dt>Torque distribution</dt><dd>Use drivetrain layout and differential behavior to control which wheels receive drive and how they share torque as grip changes.</dd></div>
            </dl>
          </>}
        />

        <section id="octane-driving" className={styles.chapter} aria-labelledby="driving-title">
          <div className={styles.sectionHeading} data-reveal>
            <p className={styles.kicker}>Vehicle physics realism spectrum</p>
            <h2 id="driving-title" className={styles.display}>Realism that <span>serves gameplay.</span></h2>
            <p className={styles.lede}>OCTANE starts from simcade so the driver can feel weight shift, anticipate grip loss and react quickly, with room to build more forgiving or specialized handling.</p>
          </div>
          <div data-reveal><RealismSpectrum /></div>
        </section>

        <section id="octane-build" className={styles.chapter} aria-labelledby="build-title">
          <div className={styles.sectionHeading} data-reveal>
            <p className={styles.kicker}>Vehicle authoring</p>
            <h2 id="build-title" className={styles.display}>Set a baseline. <span>Build on it.</span></h2>
            <p className={styles.lede}>Define a vehicle once using familiar specs, then combine reusable modifiers to build a tune for each instance.</p>
          </div>
          <div data-reveal><ModifierDiagram /></div>
          <div className={styles.authoringGrid}>
            <div data-reveal>
              <h3 className={styles.controlsTitle}>Author the base setup</h3>
              <p className={styles.copy}>Start from real-world specifications, selectable models and presets. Set defaults for the vehicle, then specify contact, suspension and alignment per axle or wheel where applicable. Use modifiers for upgrades and alternate setups that share the same vehicle layout.</p>
            </div>
            <GlassPanel className={styles.overview} data-reveal>
              <h3>Shared project settings</h3>
              <dl>
                <div><dt>Vehicle library</dt><dd>Shared definitions</dd></div>
                <div><dt>Surface profiles</dt><dd>Grip, resistance and effects</dd></div>
                <div><dt>Input profiles</dt><dd>Reusable response settings</dd></div>
              </dl>
            </GlassPanel>
          </div>
        </section>

        <section id="octane-reference" className={`${styles.chapter} ${styles.reference}`} aria-labelledby="reference-title">
          <div className={styles.sectionHeading} data-reveal>
            <p className={styles.kicker}>Integration &amp; diagnostics</p>
            <h2 id="reference-title" className={styles.display}>See what the <span>setup is doing.</span></h2>
          </div>
          <div className={styles.integrationGrid}>
            {integrationItems.map(({ title, icon, copy }) => (
              <div key={title} data-reveal>
                <svg className={styles.integrationIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={icon} />
                </svg>
                <h3>{title}</h3><p>{copy}</p>
              </div>
            ))}
          </div>
        </section>
      </Container>
    </section>
  );
}

