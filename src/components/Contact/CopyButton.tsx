"use client";

import { useState } from "react";

export default function CopyButton({ text }: { text: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2500);
  }

  return (
    <>
      <button type="button" className="button" onClick={copy}>
        {state === "copied" ? "Copied" : "Copy address"}
      </button>
      <span role="status" className="visually-hidden">
        {state === "copied" ? "Email address copied" : ""}
        {state === "failed" ? "Could not copy. The address is shown on the page." : ""}
      </span>
    </>
  );
}
