"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import styles from "./OctaneExhibits.module.css";

type Point = { x: number; y: number };
const geometries = ["Linear", "MacPherson", "Double wishbone"] as const;
type Geometry = typeof geometries[number];
const pivots = {
  lower: { x: 105, y: 173 },
  upper: { x: 125, y: 115 },
  strut: { x: 159, y: 55 },
};

function pointBetween(from: Point, to: Point, fraction: number): Point {
  return { x: from.x + (to.x - from.x) * fraction, y: from.y + (to.y - from.y) * fraction };
}

function suspensionPosition(geometry: Geometry, travel: number) {
  if (geometry === "Linear") {
    const lower = { x: 226, y: 174 - travel * .34 };
    return { lower, upper: { x: 226, y: lower.y - 70 }, tilt: 0 };
  }

  const angle = travel * .0031;
  const lower = { x: pivots.lower.x + 119 * Math.cos(angle), y: pivots.lower.y - 119 * Math.sin(angle) };
  if (geometry === "MacPherson") {
    const length = Math.hypot(pivots.strut.x - lower.x, pivots.strut.y - lower.y);
    const upper = pointBetween(lower, pivots.strut, 70 / length);
    const baseAngle = Math.atan2(pivots.strut.x - (pivots.lower.x + 119), pivots.lower.y - pivots.strut.y);
    const strutAngle = Math.atan2(upper.x - lower.x, lower.y - upper.y);
    return { lower, upper, tilt: (strutAngle - baseAngle) * 180 / Math.PI };
  }

  // The upright and upper arm are rigid links. Their joint is the outboard intersection of the two link circles.
  const dx = lower.x - pivots.upper.x;
  const dy = lower.y - pivots.upper.y;
  const distance = Math.hypot(dx, dy);
  const arm = 98;
  const upright = 72;
  const along = (arm ** 2 - upright ** 2 + distance ** 2) / (2 * distance);
  const across = Math.sqrt(Math.max(0, arm ** 2 - along ** 2));
  const upper = {
    x: pivots.upper.x + (along * dx + across * dy) / distance,
    y: pivots.upper.y + (along * dy - across * dx) / distance,
  };
  return { lower, upper, tilt: Math.atan2(upper.x - lower.x, lower.y - upper.y) * 180 / Math.PI };
}

function Spring({ top, bottom }: { top: Point; bottom: Point }) {
  const points = [top];
  const distance = Math.hypot(bottom.x - top.x, bottom.y - top.y);
  const normalX = (bottom.y - top.y) / distance;
  const normalY = (top.x - bottom.x) / distance;
  for (let index = 0; index < 15; index++) {
    const point = pointBetween(top, bottom, .17 + index * .047);
    const offset = index % 2 === 0 ? 7 : -7;
    points.push({ x: point.x + offset * normalX, y: point.y + offset * normalY });
  }
  points.push(bottom);
  return <polyline className={styles.spring} points={points.map(({ x, y }) => `${x},${y}`).join(" ")} />;
}

export function Suspension() {
  const [geometry, setGeometry] = useState<Geometry>("Double wishbone");
  const [travel, setTravel] = useState(0);
  const { lower, upper, tilt } = suspensionPosition(geometry, travel);
  const uprightCenter = pointBetween(lower, upper, .45);
  const wheel = { x: uprightCenter.x + 41, y: uprightCenter.y };
  const springTop = geometry === "Linear" ? { x: 226, y: 52 } : pivots.strut;
  const springBottom = geometry === "Double wishbone" ? pointBetween(pivots.lower, lower, .69) : upper;
  const travelLabel = travel === 0 ? "Static" : `${Math.abs(travel)}% ${travel > 0 ? "bump" : "rebound"}`;

  return (
    <div data-reveal-skip>
      <div className={styles.controls} role="group" aria-label="Suspension geometry">
        {geometries.map((name) => <button type="button" key={name} aria-pressed={geometry === name} onClick={() => setGeometry(name)}>{name}</button>)}
      </div>
      <div className={styles.stage}>
        <svg viewBox="0 0 400 234" role="img" aria-label={`${geometry}, front-view suspension geometry`}>
          <path className={styles.axis} strokeDasharray="4 5" d="M33 139H366M267 26v185" />
          <path className={styles.frame} d="M57 62h61l30-20h31v14h-19l-34 41v81H57Z" />
          <path className={styles.frame} d="M62 88h37v64H62" />
          {geometry !== "Linear" && <line className={styles.linkage} x1={pivots.lower.x} y1={pivots.lower.y} x2={lower.x} y2={lower.y} />}
          {geometry === "Double wishbone" && <line className={styles.linkage} x1={pivots.upper.x} y1={pivots.upper.y} x2={upper.x} y2={upper.y} />}
          {geometry === "Linear" && <path className={styles.linkage} d="M180 52h46v25" />}
          <line className={styles.springAxis} x1={springTop.x} y1={springTop.y} x2={springBottom.x} y2={springBottom.y} />
          <Spring top={springTop} bottom={springBottom} />
          <line className={styles.upright} x1={lower.x} y1={lower.y} x2={upper.x} y2={upper.y} />
          <line className={styles.linkage} x1={uprightCenter.x} y1={uprightCenter.y} x2={wheel.x} y2={wheel.y} />
          <g transform={`translate(${wheel.x} ${wheel.y}) rotate(${tilt})`}>
            <rect className={styles.wheel} x="-22" y="-51" width="44" height="102" rx="9" />
            <path className={styles.tread} d="M-11-46v92m22-92v92M-19-34h38m-38 68h38" />
            <circle className={styles.pivot} r="6" />
          </g>
          {[springTop, lower, upper, ...(geometry === "Linear" ? [] : [pivots.lower]), ...(geometry === "Double wishbone" ? [pivots.upper] : [])].map((point, index) => (
            <circle key={index} className={styles.pivot} cx={point.x} cy={point.y} r="4" />
          ))}
          <path className={styles.axis} d="M340 66v112m-5-108 5-4 5 4m-10 104 5 4 5-4" />
        </svg>
        <div className={styles.stageLabel}><span>Front view · Illustrative</span><span>{tilt.toFixed(1)}° camber</span></div>
      </div>
      <label className={styles.slider}>
        <span>Suspension travel <output>{travelLabel}</output></span>
        <input type="range" min="-100" max="100" value={travel} aria-valuetext={travelLabel} onChange={(event) => setTravel(Number(event.target.value))} />
      </label>
      <p className={styles.caption}>In bump, the wheel rises while the chassis-side pivots stay fixed. Link geometry determines how its alignment changes.</p>
    </div>
  );
}

const surfaceGrip = { Dry: 1, Wet: .72, Gravel: .58 } as const;
type Surface = keyof typeof surfaceGrip;
const gripCenter = { x: 180, y: 123 };
const dryRadius = 78;
const clampDemand = (value: number) => Math.round(Math.max(-100, Math.min(100, value)));

export function Grip() {
  const [surface, setSurface] = useState<Surface>("Dry");
  const [demand, setDemand] = useState<Point>({ x: 48, y: -35 });
  const limit = surfaceGrip[surface];
  const ratio = Math.hypot(demand.x, demand.y) / (100 * limit);
  const overLimit = ratio > 1;
  const x = gripCenter.x + demand.x * dryRadius / 100;
  const y = gripCenter.y - demand.y * dryRadius / 100;

  function setFromPointer(event: PointerEvent<SVGSVGElement>) {
    const matrix = event.currentTarget.getScreenCTM();
    if (!matrix) return;
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    setDemand({
      x: clampDemand((point.x - gripCenter.x) / dryRadius * 100),
      y: clampDemand((gripCenter.y - point.y) / dryRadius * 100),
    });
  }

  return (
    <div data-reveal-skip>
      <div className={styles.controls} role="group" aria-label="Road surface">
        {Object.keys(surfaceGrip).map((name) => (
          <button type="button" key={name} aria-pressed={surface === name} onClick={() => setSurface(name as Surface)}>{name}</button>
        ))}
      </div>
      <div className={styles.stage} data-exceeded={overLimit}>
        <svg
          viewBox="0 0 360 246" role="img" aria-label="Combined acceleration, braking, and cornering demand relative to available grip"
          aria-describedby="octane-grip-instructions"
          className={styles.gripPlot}
          onPointerDown={(event) => {
            if (event.button !== 0 || !event.isPrimary) return;
            event.preventDefault();
            event.currentTarget.setPointerCapture(event.pointerId);
            setFromPointer(event);
          }}
          onPointerMove={(event) => {
            if (event.currentTarget.hasPointerCapture(event.pointerId)) setFromPointer(event);
          }}
        >
          <path className={styles.axis} d="M180 33v180M88 123h184" />
          <rect className={styles.gripBounds} x={gripCenter.x - dryRadius} y={gripCenter.y - dryRadius} width={dryRadius * 2} height={dryRadius * 2} />
          <circle className={styles.gripGrid} cx="180" cy="123" r={dryRadius} />
          <circle className={styles.envelope} cx="180" cy="123" r={dryRadius * limit} style={{ "--grip-radius": `${dryRadius * limit}px` } as CSSProperties} />
          <line className={styles.gripVector} x1="180" y1="123" x2={x} y2={y} />
          <circle className={styles.gripPoint} cx={x} cy={y} r="5" />
          <g className={`${styles.plotText} ${styles.gripLabels}`} textAnchor="middle">
            <text x="180" y="20">Acceleration</text><text x="180" y="235">Braking</text>
            <text x="49" y="128">Left</text><text x="311" y="128">Right</text>
          </g>
        </svg>
        <div className={styles.stageLabel}><span>Grip envelope · Illustrative</span><strong>{Math.round(ratio * 100)}% · {overLimit ? "Grip exceeded" : "Within grip"}</strong></div>
      </div>
      <div className={styles.gripControls}>
        <label className={styles.slider}>
          <span>Longitudinal <output>{Math.abs(demand.y)}% {demand.y < 0 ? "brake" : "drive"}</output></span>
          <input type="range" min="-100" max="100" value={demand.y} aria-valuetext={`${Math.abs(demand.y)} percent ${demand.y < 0 ? "braking" : "acceleration"}`} onChange={(event) => setDemand({ ...demand, y: Number(event.target.value) })} />
        </label>
        <label className={styles.slider}>
          <span>Lateral <output>{Math.abs(demand.x)}% {demand.x < 0 ? "left" : "right"}</output></span>
          <input type="range" min="-100" max="100" value={demand.x} aria-valuetext={`${Math.abs(demand.x)} percent ${demand.x < 0 ? "left" : "right"}`} onChange={(event) => setDemand({ ...demand, x: Number(event.target.value) })} />
        </label>
      </div>
      <p className={styles.caption} id="octane-grip-instructions">Drag the point within the dashed square or use the sliders. The circle shows the grip available on the selected surface.</p>
    </div>
  );
}

const rpm = [1500, 2200, 2900, 3600, 4300, 5000, 5700, 6400, 7100];
const curves = {
  Stock: [240, 280, 315, 330, 324, 306, 286, 255, 220],
  Street: [261, 306, 345, 359, 351, 333, 308, 277, 240],
  Sport: [247, 290, 333, 362, 374, 370, 352, 323, 280],
  Turbo: [238, 292, 355, 408, 427, 421, 401, 371, 330],
};
type Tune = keyof typeof curves;
const ticks = [0, 100, 200, 300, 400, 500];
const graphX = (index: number) => 43 + index * 38;
const graphY = (value: number) => 174 - value * .306;
// Mechanical horsepower from torque in newton-metres and engine speed in revolutions per minute.
const horsepower = (torque: number, speed: number) => torque * speed * (2 * Math.PI / 60) / 745.699872;
const formatRpm = new Intl.NumberFormat("en-US");

export function Dyno() {
  const [tune, setTune] = useState<Tune>("Stock");
  const [curve, setCurve] = useState(curves.Stock);
  const [sample, setSample] = useState(5);
  const frame = useRef(0);
  const displayed = useRef(curves.Stock);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function selectTune(name: Tune) {
    if (name === tune) return;
    setTune(name);
    cancelAnimationFrame(frame.current);
    const target = curves[name];
    const start = displayed.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) {
      displayed.current = target;
      setCurve(target);
      return;
    }

    let started: number | undefined;

    function update(time: number) {
      started ??= time;
      const progress = motion.matches ? 1 : Math.min(1, (time - started) / 280);
      const eased = 1 - (1 - progress) ** 3;
      const next = progress === 1 ? target : start.map((value, index) => value + (target[index] - value) * eased);
      displayed.current = next;
      setCurve(next);
      if (progress < 1) frame.current = requestAnimationFrame(update);
    }

    frame.current = requestAnimationFrame(update);
  }

  const power = curve.map((torque, index) => horsepower(torque, rpm[index]));
  const points = (values: number[]) => values.map((value, index) => `${graphX(index)},${graphY(value)}`).join(" ");
  const sampleLabel = `${formatRpm.format(rpm[sample])} RPM`;

  return (
    <div data-reveal-skip>
      <div className={styles.controls} role="group" aria-label="Example engine calibrations">
        {Object.keys(curves).map((name) => (
          <button type="button" key={name} aria-pressed={tune === name} onClick={() => selectTune(name as Tune)}>{name}</button>
        ))}
      </div>
      <div className={styles.stage}>
        <div className={styles.chartLegend}><span><i /> Torque (N·m)</span><span><i /> Power (hp)</span></div>
        <svg viewBox="0 0 378 208" role="img" aria-label={`${tune} illustrative torque and power by RPM`}>
          {ticks.map((tick) => <g key={tick}><path className={styles.axis} d={`M43 ${graphY(tick)}H347`} /><text className={styles.plotText} x="35" y={graphY(tick) + 4} textAnchor="end">{tick}</text></g>)}
          {[0, 2, 4, 6, 8].map((index) => <text className={styles.plotText} key={index} x={graphX(index)} y="193" textAnchor="middle">{rpm[index] / 1000}k</text>)}
          <text className={styles.plotText} x="195" y="206" textAnchor="middle">RPM</text>
          <line className={styles.marker} x1={graphX(sample)} x2={graphX(sample)} y1="21" y2="174" />
          <polyline className={styles.torque} points={points(curve)} />
          <polyline className={styles.power} points={points(power)} />
          <circle className={styles.torqueDot} cx={graphX(sample)} cy={graphY(curve[sample])} r="3.5" />
          <circle className={styles.powerDot} cx={graphX(sample)} cy={graphY(power[sample])} r="3.5" />
        </svg>
      </div>
      <label className={styles.slider}>
        <span>Inspect engine speed <output>{sampleLabel}</output></span>
        <input type="range" min="0" max={rpm.length - 1} value={sample} aria-valuetext={sampleLabel} onChange={(event) => setSample(Number(event.target.value))} />
      </label>
      <div className={styles.dynoReadout}><span><b>{Math.round(curve[sample])}</b> N·m</span><span><b>{Math.round(power[sample])}</b> hp</span></div>
      <p className={styles.caption}>Illustrative calibrations. Power is calculated from torque and engine speed.</p>
    </div>
  );
}

