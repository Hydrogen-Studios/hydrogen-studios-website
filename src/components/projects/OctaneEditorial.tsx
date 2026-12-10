"use client";

import { useState } from "react";
import styles from "./OctaneEditorial.module.css";

const experiences = [
  ["Circuit", "Tune chassis balance, tire grip and brake distribution for repeatable laps and predictable behavior at the limit."],
  ["Drift", "Tune rear grip, differential behavior and countersteering assistance to shape initiation, angle and transitions."],
  ["Rally", "Combine responsive suspension and surface profiles to handle loose gravel, changing grip and uneven roads."],
  ["Road & open world", "Use responsive steering and progressive grip to make everyday driving feel natural across a range of roads and speeds."],
  ["Utility & off-road", "Configure axle layouts, suspension travel and contact sampling for uneven surfaces and low-speed traction."],
  ["Arcade & action", "Pair responsive inputs with adjustable assists to make demanding maneuvers easier to learn and recover."],
] as const;

export function DrivingExperiences() {
  const [selected, setSelected] = useState<number>(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const captionIndex = hovered ?? selected;
  return (
    <div className={styles.experiences} onPointerLeave={() => setHovered(null)}>
      <div className={styles.experienceTags} role="group" aria-label="Target driving experiences">
        {experiences.map(([label], index) => (
          <button
            key={label}
            type="button"
            aria-pressed={selected === index}
            aria-describedby="octane-experience-caption"
            onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(index); }}
            onFocus={() => setHovered(index)}
            onBlur={() => setHovered(null)}
            onClick={() => { setHovered(null); setSelected(index); }}
          >{label}</button>
        ))}
      </div>
      <p className={styles.experienceCaption} id="octane-experience-caption" aria-live="polite">
        {experiences[captionIndex][1]}
      </p>
    </div>
  );
}

const spectrum = [
  {
    label: "Arcade",
    compactLabel: "Arcade",
    description: "Immediate response and forgiving recovery take priority over detailed mechanical behavior.",
    feel: "Quick turn-in, readable slides and easy recovery.",
    depth: "Simplified grip, weight transfer and drivetrain reactions.",
    access: "Direct inputs and a broad margin for correction.",
    tuning: "Tune handling response and recovery around the intended feel.",
    considerations: "Fewer exposed systems can simplify setup. Runtime cost depends on implementation and the wider game.",
    games: ["Need for Speed: Nitro", "Asphalt 9: Legends", "Burnout Paradise"],
  },
  {
    label: "Arcade-oriented simcade",
    compactLabel: "Arcade +",
    description: "Recognizable differences between cars add character while generous handling keeps the pace up.",
    feel: "Responsive steering and forgiving slides, with distinct vehicle personalities.",
    depth: "Weight transfer, traction and driveline layout influence the response.",
    access: "Controls and recovery leave room for late corrections.",
    tuning: "Focus on grip balance, steering response and stability.",
    considerations: "Authoring often centers on handling targets and assist behavior. Runtime cost depends on the systems enabled.",
    games: ["Driver: San Francisco", "Midnight Club: Los Angeles", "Race Driver: GRID (2008)"],
  },
  {
    label: "Simcade",
    compactLabel: "Simcade",
    description: "OCTANE targets recognizable automotive dynamics, planted and predictable handling, meaningful mechanical customization and responsive controls that keep driving accessible.",
    feel: "Progressive grip loss, readable weight transfer and predictable recovery.",
    depth: "Chassis, tires, suspension and powertrain shape how each vehicle responds.",
    access: "Responsive inputs and configurable assists support different starting points.",
    tuning: "Real-world settings such as gearing, spring rate and brake balance have visible effects.",
    considerations: "Choose the models and authoring detail that fit the project. Runtime cost varies with configuration and implementation.",
    games: ["Forza Horizon 5", "Need for Speed: Shift", "Project Gotham Racing 4"],
  },
  {
    label: "Simulation-oriented simcade",
    compactLabel: "Sim +",
    description: "Vehicle setup, braking and load transfer matter more through each corner, with aids available to make the behavior easier to learn.",
    feel: "Braking zones, weight shifts and throttle timing shape the line.",
    depth: "More interacting mechanical systems influence grip and balance.",
    access: "Assists can support learning while precise inputs reward practice.",
    tuning: "Alignment, damping, gearing and brake balance carry greater setup weight.",
    considerations: "More setup parameters can increase calibration and validation work. Runtime cost depends on how those systems are implemented.",
    games: ["Forza Motorsport (2023)", "Gran Turismo 7", "Project CARS 2", "F1 24"],
  },
  {
    label: "Simulation",
    compactLabel: "Sim",
    description: "Reproducing physical behavior across specific vehicles and conditions is the primary design goal.",
    feel: "Small changes in load, slip, surface and input can alter the response at the limit.",
    depth: "Specialized models can address phenomena such as tire behavior, aero or structural deformation.",
    access: "Feedback and optional aids can support a wide range of drivers.",
    tuning: "Detailed setup rewards knowledge of the specific vehicle and its operating conditions.",
    considerations: "Specialized models can require more input data and validation. Efficient implementations and careful model selection still matter.",
    games: ["Assetto Corsa", "iRacing", "BeamNG.drive"],
  },
] as const;
const octaneTarget = 2;

export function RealismSpectrum() {
  const [selected, setSelected] = useState<number>(octaneTarget);
  const position = spectrum[selected];
  const details = [
    ["Driving feel", position.feel],
    ["Mechanical depth & customization", `${position.depth} ${position.tuning}`],
    ["Driver accessibility", position.access],
    ["Computation & authoring", position.considerations],
  ];

  return (
    <div className={styles.panel}>
      <fieldset className={styles.spectrum}>
        <legend className="sr-only">Vehicle physics realism spectrum</legend>
        <div className={styles.curvePlot}>
          <p className={styles.targetLabel}>OCTANE target</p>
          <svg viewBox="0 0 1000 190" preserveAspectRatio="none" role="img" aria-label="Conceptual illustration of increasing physical depth, decreasing accessibility, and OCTANE’s intended balance centered on simcade. The curves are qualitative.">
            <rect x="400" y="0" width="200" height="190" rx="8" className={styles.targetBand} />
            <path d="M500 8V190" className={styles.targetGuide} style={{ transform: `translateX(${(selected - octaneTarget) * 20}%)` }} />
            <path d="M100 155 C260 155 340 88.5 500 88.5 S740 22 900 22" className={styles.depthCurve} />
            <path d="M100 22 C260 22 340 88.5 500 88.5 S740 155 900 155" className={styles.accessCurve} />
            <path d="M100 145 C250 145 350 24 500 24 S750 145 900 145" className={styles.balanceCurve} />
          </svg>
        </div>
        <div className={styles.spectrumNodes}>
          {spectrum.map(({ label, compactLabel }, index) => (
            <label className={styles.spectrumNode} key={label} data-target={index === octaneTarget}>
              <input
                className="sr-only"
                type="radio"
                name="octane-realism"
                checked={index === selected}
                onChange={() => setSelected(index)}
                aria-label={index === octaneTarget ? `${label}, OCTANE target` : label}
              />
              <span className={styles.node} aria-hidden="true" />
              <span className={styles.fullLabel} aria-hidden="true">{label}</span>
              <span className={styles.compactLabel} aria-hidden="true">{compactLabel}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <ul className={styles.curveLegend} aria-label="Conceptual curves">
        <li>Physical depth</li><li>Accessibility</li><li>OCTANE’s target balance</li>
      </ul>
      <div className={styles.spectrumDetail} aria-live="polite" aria-atomic="true">
        <div>
          <h3>{position.label}</h3>
          <p>{position.description}</p>
          <h4>Representative games</h4>
          <ul className={styles.games}>{position.games.map((game) => <li key={game}>{game}</li>)}</ul>
        </div>
        <dl className={styles.traits}>
          {details.map(([label, detail]) => <div key={label}><dt>{label}</dt><dd>{detail}</dd></div>)}
        </dl>
      </div>
      <p className={styles.note}>The curves illustrate concepts rather than measured values. The spectrum describes OCTANE’s design philosophy. Developers configure models and assists independently. The games are approximate editorial references based on handling and vehicle physics, with no endorsement or claim of matching physics.</p>
    </div>
  );
}

const baseVehicle = [
  { label: "Mass", value: 1500, unit: "kg" },
  { label: "Engine torque", value: 300, unit: "N·m" },
  { label: "Spring rate", value: 40, unit: "N/mm" },
] as const;

const modifiers = [
  { name: "Stage 1 Engine Tune", stat: 1, delta: 60 },
  { name: "Weight Reduction", stat: 0, delta: -100 },
  { name: "Sport Suspension", stat: 2, delta: 10 },
] as const;

const formatNumber = new Intl.NumberFormat("en-US");
const formatDelta = (delta: number) => `${delta > 0 ? "+" : "−"}${formatNumber.format(Math.abs(delta))}`;

export function ModifierDiagram() {
  const [enabled, setEnabled] = useState<readonly string[]>(["Stage 1 Engine Tune", "Weight Reduction"]);
  const changes = baseVehicle.map((_, stat) => modifiers.reduce(
    (change, modifier) => modifier.stat === stat && enabled.includes(modifier.name) ? change + modifier.delta : change,
    0,
  ));

  function toggle(name: string) {
    setEnabled((current) => current.includes(name) ? current.filter((entry) => entry !== name) : [...current, name]);
  }

  return (
    <div className={styles.panel}>
      <div className={styles.modifierFlow}>
        <div className={styles.flowStep}>
          <h3>Base vehicle</h3>
          <p className={styles.stepNote}>Shared definition</p>
          <dl className={styles.stats}>
            {baseVehicle.map(({ label, value, unit }) => <div key={label}><dt>{label}</dt><dd>{formatNumber.format(value)} <span>{unit}</span></dd></div>)}
          </dl>
        </div>
        <span className={styles.connector} aria-hidden="true">+</span>
        <fieldset className={styles.flowStep}>
          <legend className="sr-only">Reusable modifiers</legend>
          <h3>Modifier stack</h3>
          <p className={styles.stepNote}>Toggle example upgrades</p>
          <ol className={styles.switches}>
            {modifiers.map(({ name, stat, delta }) => (
              <li key={name}><label>
                <input type="checkbox" checked={enabled.includes(name)} onChange={() => toggle(name)} />
                <span>{name}<small>{formatDelta(delta)} {baseVehicle[stat].unit} · {baseVehicle[stat].label.toLowerCase()}</small></span>
              </label></li>
            ))}
          </ol>
        </fieldset>
        <span className={styles.connector} aria-hidden="true"><span /></span>
        <div className={`${styles.flowStep} ${styles.effective}`} aria-live="polite" aria-atomic="true">
          <h3>Effective vehicle</h3>
          <p className={styles.stepNote}>Resolved for this instance</p>
          <dl className={styles.stats}>
            {baseVehicle.map(({ label, value, unit }, index) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{formatNumber.format(value + changes[index])} <span>{unit}</span>
                  {changes[index] !== 0 && <small>{formatDelta(changes[index])} {unit}</small>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className={styles.resolver}>
        <h4>Configuration resolver</h4>
        <p>At initialization, OCTANE validates compatible modifiers, resolves overlapping property changes in stack order and recalculates dependent properties. The effective configuration feeds the simulation for that vehicle instance.</p>
      </div>
      <div className={styles.externalFlow}>
        <span>Garage, upgrades or saves</span><span aria-hidden="true">→</span><span>Record the base and modifiers</span><span aria-hidden="true">→</span><span>Initialize the vehicle instance</span>
      </div>
      <p className={styles.note}>Illustrative values. The shared base stays intact while each instance applies its chosen modifiers to supported properties.</p>
    </div>
  );
}
