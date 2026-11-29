// Next.js writes a static export to out/. Render publishes dist/, so move it there.
import { existsSync, renameSync, rmSync } from "node:fs";

if (!existsSync("out")) {
  console.error("No out/ folder: the static export did not run.");
  process.exit(1);
}
rmSync("dist", { recursive: true, force: true });
renameSync("out", "dist");
console.log("Static site ready in dist/");
