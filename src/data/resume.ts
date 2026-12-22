import { existsSync } from "node:fs";
import path from "node:path";
import { site } from "./content";

/** Evaluated at build time (server only): the Resume link appears only if the PDF is there. */
export const resumeHref: string | null = existsSync(path.join(process.cwd(), "public", site.resumeFile))
  ? site.resumeFile
  : null;
