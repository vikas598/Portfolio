import styles from "./WriteFlow.module.scss";

type Node = { label: string; edge?: string; tone?: "wait" | "end"; children?: Node[] };

/** AutoInsight's routing and write-safety path, as a nested list so it reads without the lines. */
const flow: Node = {
  label: "Question",
  children: [
    {
      label: "Supervisor",
      children: [
        {
          label: "SQL agent",
          children: [
            { edge: "read", label: "Answer + chart", tone: "end" },
            {
              edge: "write",
              label: "Safety checks",
              children: [
                { edge: "low risk", label: "Applied", tone: "end" },
                { edge: "risky", label: "Admin approval", tone: "wait" },
              ],
            },
          ],
        },
        {
          label: "ML agent",
          children: [{ label: "Forecast / segments / anomalies", tone: "end" }],
        },
      ],
    },
  ],
};

function Branch({ node }: { node: Node }) {
  return (
    <li>
      <span className={styles.row}>
        {node.edge && <span className={styles.edge}>{node.edge}</span>}
        <span className={styles.node} data-tone={node.tone}>{node.label}</span>
      </span>
      {node.children && (
        <ul>
          {node.children.map((child) => (
            <Branch key={child.label} node={child} />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function WriteFlow() {
  return (
    <figure className={styles.flow}>
      <figcaption>How a question moves through AutoInsight</figcaption>
      <ul>
        <Branch node={flow} />
      </ul>
    </figure>
  );
}
