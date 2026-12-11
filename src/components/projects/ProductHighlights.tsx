import styles from "./ProductHighlights.module.css";

const highlights = {
  dynacam: [
    { label: "Drag & Drop", lines: ["Drag &", "Drop"], path: "M11 2h2v8l3-3 1.5 1.5L12 14 6.5 8.5 8 7l3 3V2ZM3 15h4v2H5v3h14v-3h-2v-2h4v7H3v-7Z" },
    { label: "Reusable Profiles", lines: ["Reusable", "Profiles"], path: "M3 4h18v3H3V4Zm2 5h14v3H5V9Zm2 5h10v6H7v-6Zm3 1v4l4-2-4-2Z" },
    { label: "Blueprint & C++", lines: ["Blueprint &", "C++"], path: "M8 4 1 12l7 8 2-2-5-6 5-6-2-2Zm8 0-2 2 5 6-5 6 2 2 7-8-7-8ZM13 3h2l-4 18H9l4-18Z" },
  ],
  octane: [
    { label: "Modular Physics", lines: ["Modular", "Physics"], path: "M4 3h6v6H4V3Zm10 0h6v6h-6V3ZM4 15h6v6H4v-6Zm10 0h6v6h-6v-6ZM11 5h2v2h-2V5ZM6 10h2v4H6v-4Zm10 0h2v4h-2v-4Zm-5 7h2v2h-2v-2Z" },
    { label: "C++ Core", lines: ["C++", "Core"], path: "M8 4 1 12l7 8 2-2-5-6 5-6-2-2Zm8 0-2 2 5 6-5 6 2 2 7-8-7-8ZM13 3h2l-4 18H9l4-18Z" },
    { label: "Tailored Optimization", lines: ["Tailored", "Optimization"], path: "M3 4h18v2H3V4Zm2 4h14v2H5V8Zm2 4h10v2H7v-2Zm2 4h6v2H9v-2Zm2 4h2v2h-2v-2Z" },
  ],
} as const;

export default function ProductHighlights({ product, description }: { product: "dynacam" | "octane"; description: string }) {
  const name = product === "dynacam" ? "DynaCam" : "OCTANE Vehicle Physics";
  return (
    <section className={`${styles.panel} ${product === "octane" ? styles.octane : ""}`} aria-labelledby={`${product}-intro-title`}>
      <div className={styles.intro}>
        <h2 id={`${product}-intro-title`}>What is {name}?</h2>
        <p>{description}</p>
      </div>
      <ul className={styles.features} aria-label={`${name} highlights`}>
        {highlights[product].map(({ label, lines, path }) => (
          <li key={label}>
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path fillRule="evenodd" d={path} /></svg>
            <span>{lines[0]}<br />{lines[1]}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
