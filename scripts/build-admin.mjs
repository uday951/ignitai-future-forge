// Builds the private admin dashboard (admin/) and serves it from dist/admin, i.e. ignivance.in/admin.
// --ignore-scripts skips the Supabase CLI binary download, which the deploy doesn't need.
import { execSync } from "node:child_process";
import { cpSync, existsSync, rmSync } from "node:fs";

const run = (cmd) => execSync(cmd, { stdio: "inherit", cwd: "admin" });

if (!existsSync("dist")) {
  console.error("Build the main site first: dist/ is missing.");
  process.exit(1);
}
run("npm ci --include=dev --ignore-scripts --no-audit --no-fund");
run("npm run build");
rmSync("dist/admin", { recursive: true, force: true });
cpSync("admin/out", "dist/admin", { recursive: true });
console.log("Admin dashboard ready in dist/admin/");
