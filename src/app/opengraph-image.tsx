import { ImageResponse } from "next/og";
import { graph, hero, site } from "@/data/content";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0d1214", color: "#e6edef" }}>
        <div style={{ display: "flex", fontSize: 28, color: "#9aa9af" }}>{`${site.role} · ${site.location}`}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 96, letterSpacing: -2 }}>{site.name}</div>
          <div style={{ display: "flex", fontSize: 32, marginTop: 24, maxWidth: 900, color: "#9aa9af" }}>{hero.statement}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          {graph.steps.map((step, i) => (
            <div key={step.id} style={{ display: "flex", alignItems: "center" }}>
              {i > 0 && <div style={{ width: 24, height: 2, background: "#5ccfe6" }} />}
              <div style={{ display: "flex", padding: "10px 14px", fontSize: 20, border: `2px solid ${step.id === "approval" ? "#f2a65a" : "#5ccfe6"}` }}>{step.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
