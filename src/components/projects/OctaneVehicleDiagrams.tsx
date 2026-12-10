"use client";

import { useState } from "react";
import styles from "./OctaneVehicleDiagrams.module.css";

const parts = [
  { id: "engine", label: "Engine", marker: [185, 25], leader: "M185 38v68", detail: "This longitudinal front engine produces torque and delivers it to the transmission behind it." },
  { id: "transmission", label: "Transmission", marker: [271, 25], leader: "M271 38v82", detail: "The selected gear changes the torque and rotational speed sent to the driveshaft." },
  { id: "driveshaft", label: "Driveshaft", marker: [369, 25], leader: "M369 38v103", detail: "The driveshaft runs through the center tunnel and carries rotation to the rear differential." },
  { id: "differential", label: "Rear differential & axles", marker: [472, 25], leader: "M472 38v21l-32 44v22l16 15", detail: "The differential turns the torque path across the rear axle. Its two half-shafts drive the rear wheels while allowing different wheel speeds through a corner." },
  { id: "steering", label: "Steering", marker: [119, 272], leader: "M119 259v-61l15-11", detail: "The steering rack moves the front tie rods to turn the front wheels. In this rear-wheel-drive layout, those wheels steer without receiving engine torque." },
] as const;

type Part = typeof parts[number]["id"];
const torqueRoute = "M213 150H470V82 M470 150V218";

export function ChassisDiagram() {
  const [selection, setSelection] = useState<Part | "flow">("engine");
  const activePart = parts.find((part) => part.id === selection);

  return (
    <figure className={styles.chassis} data-reveal>
      <div className={styles.header}>
        <span>Vehicle architecture</span>
        <span>Front-engine · Rear-wheel drive</span>
      </div>
      <svg className={styles.cutaway} viewBox="0 0 600 300" role="img" aria-labelledby="octane-chassis-title octane-chassis-desc">
        <title id="octane-chassis-title">Top-down cutaway of a front-engine, rear-wheel-drive coupe</title>
        <desc id="octane-chassis-desc">The nose and steered wheels are on the left. The engine drives the transmission, center driveshaft, rear differential, and two rear wheels. The numbered controls identify each assembly.</desc>
        <defs>
          <linearGradient id="octane-car-skin" x1="0" x2="0" y1="0" y2="1" gradientUnits="objectBoundingBox">
            <stop stopColor="#39444f" />
            <stop offset=".5" stopColor="#222b35" />
            <stop offset="1" stopColor="#39444f" />
          </linearGradient>
          <pattern id="octane-car-tread" width="9" height="9" patternUnits="userSpaceOnUse">
            <path d="M0 2L9 7" stroke="#8e9ba8" strokeOpacity=".38" fill="none" />
          </pattern>
        </defs>

        <path className={styles.construction} d="M45 150H556M158 48V252M470 48V252" />
        <path className={styles.body} d="M54 150Q54 120 65 100Q74 91 103 86L124 83Q139 65 158 65Q177 65 194 78L246 82Q301 77 353 80L427 79Q444 63 470 63Q496 63 509 80L536 89Q550 93 552 108L555 150 552 192Q550 207 536 211L509 220Q496 237 470 237Q444 237 427 221L353 220Q301 223 246 218L194 222Q177 235 158 235Q139 235 124 217L103 214Q74 209 65 200Q54 181 54 150Z" />
        <g className={styles.bodyDetails}>
          <path d="M119 88Q88 98 85 129v42q3 31 34 41M73 130v40M82 150h17M515 93q19 14 22 38v38q-3 24-22 38M540 135v30" />
          <path d="M194 84l58 11m-58 121 58-11M402 94l33-12m-33 124 33 12" />
          <path d="M241 91l-9-12 18-3 8 14m-17 119-9 12 18 3 8-14" />
          <path className={styles.glass} d="M243 99Q284 87 335 90L395 96Q411 107 417 125V175Q411 193 395 204L335 210Q284 213 243 201Q254 179 254 150Q254 121 243 99Z" />
          <path d="M280 98l-10 27v50l10 27M389 99l13 25v52l-13 25M288 111h82m-82 78h82" />
          <path d="M280 133h141v34H280Z" strokeDasharray="5 3" />
        </g>
        <path className={styles.headlights} d="M65 122q8-19 29-24M65 178q8 19 29 24" />
        <path className={styles.tailLights} d="M545 107l3 18m-3 68 3-18" />
        <g className={styles.wheels}>
          <rect x="129" y="54" width="58" height="30" rx="6" /><rect x="129" y="216" width="58" height="30" rx="6" />
          <rect x="438" y="50" width="64" height="34" rx="6" /><rect x="438" y="216" width="64" height="34" rx="6" />
        </g>

        <g className={styles.assembly} data-active={selection === "steering"}>
          <path d="M133 111v78M133 112l25-29m-25 105 25 29" fill="none" strokeWidth="2.5" />
          <rect x="127" y="118" width="12" height="64" rx="4" />
          <circle cx="158" cy="84" r="4" /><circle cx="158" cy="216" r="4" />
        </g>
        <g className={styles.assembly} data-active={selection === "engine" || selection === "flow"}>
          <path d="M148 121h15v58h-15l-8-8v-42Z" />
          <rect x="161" y="107" width="76" height="86" rx="8" />
          <rect x="167" y="113" width="63" height="20" rx="4" />
          <rect x="167" y="167" width="63" height="20" rx="4" />
          <rect x="179" y="140" width="43" height="20" rx="4" />
          <path d="M176 117v12m13-12v12m13-12v12m13-12v12m-39 42v12m13-12v12m13-12v12m13-12v12M188 145h24m-24 10h24M148 133v34" fill="none" />
        </g>
        <g className={styles.assembly} data-active={selection === "transmission" || selection === "flow"}>
          <path d="M237 127h15l19 8h21l17 8v14l-17 8h-21l-19 8h-15Z" />
          <path d="M247 130v40m11-35v30m12-28v26m12-26v26m11-23v20" fill="none" />
        </g>
        <g className={styles.assembly} data-active={selection === "driveshaft" || selection === "flow"}>
          <rect x="310" y="146" width="141" height="8" rx="3" />
          <rect x="312" y="142" width="11" height="16" rx="2" /><rect x="436" y="142" width="11" height="16" rx="2" />
        </g>
        <g className={styles.assembly} data-active={selection === "differential" || selection === "flow"}>
          <path d="M470 83v52m0 30v52" fill="none" strokeWidth="4" />
          <path d="M451 145l8-10h19l9 8v14l-9 8h-19l-8-10Z" />
          <circle cx="470" cy="150" r="7" />
          <rect x="464" y="84" width="12" height="10" rx="2" /><rect x="464" y="206" width="12" height="10" rx="2" />
        </g>

        {selection === "flow" && (
          <g className={styles.flow} aria-hidden="true">
            <path className={styles.flowRoute} d={torqueRoute} />
            <path className={styles.flowPulse} d="M213 150H470" pathLength="100" />
            <path className={`${styles.flowPulse} ${styles.axlePulse}`} d="M470 150V82" pathLength="100" />
            <path className={`${styles.flowPulse} ${styles.axlePulse}`} d="M470 150V218" pathLength="100" />
          </g>
        )}
        <g aria-hidden="true">
          {parts.map(({ id, marker: [x, y], leader }, index) => (
            <g key={id} className={styles.callout} data-active={selection === id}>
              <path d={leader} />
              <circle cx={x} cy={y} r="13" />
              <text x={x} y={y} dy=".35em" textAnchor="middle">{index + 1}</text>
            </g>
          ))}
        </g>
      </svg>
      <figcaption className={styles.details}>
        <div className={styles.choices} role="group" aria-label="Inspect a vehicle assembly">
          {parts.map(({ id, label }, index) => (
            <button type="button" key={id} aria-pressed={selection === id} onClick={() => setSelection(id)}>
              <span aria-hidden="true">{index + 1}</span>{label}
            </button>
          ))}
          <button type="button" aria-pressed={selection === "flow"} onClick={() => setSelection("flow")}>Trace torque</button>
        </div>
        <p className={styles.readout} aria-live="polite">{activePart?.detail ?? "Torque travels from the engine through the transmission and driveshaft, then splits at the differential to both rear wheels."}</p>
      </figcaption>
    </figure>
  );
}

export function BrakingDiagram() {
  const [braking, setBraking] = useState(false);
  return (
    <figure className={styles.braking}>
      <figcaption>Load transfer under braking</figcaption>
      <button
        type="button"
        className={styles.brakeControl}
        aria-label="Apply brakes"
        aria-pressed={braking}
        onClick={() => setBraking(!braking)}
      >
        <svg viewBox="0 0 420 173" aria-hidden="true">
          <path className={styles.construction} d="M102 24v132m215-132v132M26 140h368" />
          <path className={styles.brakeStructure} d="M40 26h73m-66-6-7 6 7 6" />
          <g className={styles.brakeBody}>
            <path className={styles.brakeShell} d="M51 118v-18l14-12 60-11 52-37h88l51 37 48 14 9 13v14Z" />
            <path className={styles.brakeStructure} d="M146 77l38-28h73l37 28Zm69-28v28M54 107h36m29 0h181m31 0h39" />
            <circle className={styles.massPoint} cx="215" cy="87" r="4" />
          </g>
          <g className={styles.brakeTires}><circle cx="102" cy="120" r="20" /><circle cx="317" cy="120" r="20" /></g>
          <path className={styles.frontLoad} d="M102 140V84m-8 8 8-8 8 8" />
          <path className={styles.rearLoad} d="M317 140V84m-7 7 7-7 7 7" />
        </svg>
        <span className={styles.brakeHint}>Hover or press to brake</span>
      </button>
      <div className={styles.loadLegend}><span><i /> Front normal force</span><span><i /> Rear normal force</span></div>
    </figure>
  );
}
