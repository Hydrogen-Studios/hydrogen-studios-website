"use client";

import { useId, useState, type ReactNode } from "react";
import styles from "./Speedbreak.module.css";

export default function FaqAccordion({ items }: { items: { question: string; answer: ReactNode }[] }) {
  const [expanded, setExpanded] = useState<number | null>(null);
  const id = useId();

  return (
    <div>
      {items.map((item, index) => {
        const open = expanded === index;
        const questionId = `${id}-question-${index}`;
        const answerId = `${id}-answer-${index}`;
        return (
          <div className={styles.faqItem} key={item.question}>
            <h3>
              <button className={styles.faqQuestion} type="button" id={questionId} aria-expanded={open} aria-controls={answerId} onClick={() => setExpanded(open ? null : index)}>
                {item.question}
                <span className={styles.faqIndicator} aria-hidden="true" />
              </button>
            </h3>
            <div className={styles.faqCollapse} data-open={open} id={answerId} role="region" aria-labelledby={questionId} aria-hidden={!open} inert={!open}>
              <div className={styles.faqClip}><div className={styles.faqAnswer}>{item.answer}</div></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
