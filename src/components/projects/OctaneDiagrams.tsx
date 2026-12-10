import styles from "./OctanePage.module.css";

export type ContactModel = "line" | "hybrid" | "sphere" | "rays" | "boxes";

const contactCenter = { x: 32, y: 25 };
const wheelRadius = 20;
const roadY = contactCenter.y + wheelRadius;
const radialSamples = [-90, -67.5, -45, -22.5, 0, 22.5, 45, 67.5, 90].map((angle) => {
  const radians = angle * Math.PI / 180;
  return { angle, x: Math.sin(radians), y: Math.cos(radians) };
});

export function ContactDiagram({ model }: { model: ContactModel }) {
  const { x, y } = contactCenter;
  return (
    <svg className={styles.contactIllustration} viewBox="0 0 64 50" aria-hidden="true">
      {model !== "hybrid" && <circle className={styles.contactWheel} cx={x} cy={y} r={wheelRadius} />}
      <g className={styles.contactTrace}>
        {model === "line" && <line x1={x} y1={y} x2={x} y2={roadY} />}
        {model === "hybrid" && <>
          <circle className={styles.contactSweep} cx={x} cy={y} r={wheelRadius} />
          <line className={styles.contactFallback} x1={x} y1={y} x2={x} y2={roadY} />
        </>}
        {model === "sphere" && <>
          <line className={styles.contactGuide} x1={x} y1={y} x2={x} y2={roadY - 8} />
          <circle className={styles.contactSweep} cx={x} cy={roadY - 8} r="8" />
        </>}
        {model === "rays" && radialSamples.map((sample) => (
          <line key={sample.angle} x1={x} y1={y} x2={x + sample.x * wheelRadius} y2={y + sample.y * wheelRadius} />
        ))}
        {model === "boxes" && radialSamples.map((sample) => {
          const sweepX = x + sample.x * (wheelRadius - 2);
          const sweepY = y + sample.y * (wheelRadius - 2);
          return (
            <g key={sample.angle}>
              <line className={styles.contactGuide} x1={x} y1={y} x2={sweepX} y2={sweepY} />
              <rect className={styles.contactSweep} x="-3.8" y="-2" width="7.6" height="4" transform={`translate(${sweepX} ${sweepY}) rotate(${-sample.angle})`} />
            </g>
          );
        })}
      </g>
      <line className={styles.contactRoad} x1="5" y1={roadY} x2="59" y2={roadY} />
      <circle className={styles.contactHub} cx={x} cy={y} r="1.65" />
    </svg>
  );
}

