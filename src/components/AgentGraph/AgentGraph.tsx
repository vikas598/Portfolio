"use client";

import { useState } from "react";
import { graph } from "@/data/content";
import styles from "./AgentGraph.module.scss";

type Decision = "waiting" | "approved" | "rejected";

export default function AgentGraph() {
  const [decision, setDecision] = useState<Decision>("waiting");

  return (
    <figure className={styles.graph} data-decision={decision} data-nsd-interaction="approval-gate">
      <figcaption className={styles.caption}>
        <span className={styles.title}>{graph.title}</span>
        <span className={styles.request}>
          Example request: <q>{graph.request}</q>
        </span>
      </figcaption>

      <ol className={styles.path}>
        {graph.steps.map((step, i) => (
          <li key={step.id} className={styles.step} data-step={step.id} style={{ "--i": i } as React.CSSProperties}>
            <span className={styles.node}>{step.label}</span>
            <span className={styles.note}>
              {step.id === "approval" && decision !== "waiting"
                ? decision === "approved" ? "Approved" : "Rejected"
                : step.note}
            </span>
            {step.id === "approval" && (
              <span className={styles.controls}>
                {decision === "waiting" ? (
                  <>
                    <button type="button" className={styles.approve} onClick={() => setDecision("approved")}>Approve</button>
                    <button type="button" className={styles.reject} onClick={() => setDecision("rejected")}>Reject</button>
                  </>
                ) : (
                  <button type="button" className={styles.reject} onClick={() => setDecision("waiting")}>Ask again</button>
                )}
              </span>
            )}
          </li>
        ))}
      </ol>

      <p className={styles.status} role="status">{graph[decision]}</p>
      <p className={styles.disclaimer}>{graph.note}</p>
    </figure>
  );
}
