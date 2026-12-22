"use client";

import { useState } from "react";
import { graph, hero, site } from "@/data/content";
import styles from "./AgentGraph.module.scss";

type Decision = "waiting" | "approved" | "rejected";

export default function AgentGraph() {
  const [decision, setDecision] = useState<Decision>("waiting");
  const outcome = decision === "waiting" ? null : graph[decision];

  return (
    <figure className={styles.graph} data-decision={decision} data-nsd-interaction="approval-gate">
      <figcaption className={styles.caption}>
        <span className={styles.title}>{graph.title}</span>
        <span className={styles.request}>
          Request: <q>{graph.request}</q>
        </span>
      </figcaption>

      <ol className={styles.path}>
        {graph.steps.map((step, i) => (
          <li key={step.id} className={styles.step} data-step={step.id} style={{ "--i": i } as React.CSSProperties}>
            <span className={styles.node}>{step.label}</span>
            <span className={styles.note}>
              {outcome && step.id === "approval" ? outcome.label : outcome && step.id === "answer" ? outcome.next : step.note}
            </span>
            {step.id === "approval" && (
              <span className={styles.controls}>
                <button type="button" className={styles.approve} aria-pressed={decision === "approved"} onClick={() => setDecision("approved")}>
                  Approve
                </button>
                <button type="button" className={styles.reject} aria-pressed={decision === "rejected"} onClick={() => setDecision("rejected")}>
                  Reject
                </button>
              </span>
            )}
          </li>
        ))}
      </ol>

      <div className={styles.status} role="status">
        {outcome ? (
          <>
            <p className={styles.heading}>{outcome.heading}</p>
            <ul className={styles.points}>
              {outcome.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {decision === "approved" ? (
              <a className="button button-primary" href={`mailto:${site.email}`}>{hero.primary}</a>
            ) : (
              <a className="button" href="#projects">{hero.secondary}</a>
            )}
          </>
        ) : (
          <p>{graph.waiting}</p>
        )}
      </div>
      <p className={styles.disclaimer}>{graph.note}</p>
    </figure>
  );
}
