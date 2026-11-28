// DataNusa — entry program for the make.fun national statistics site bounty.
// Copies app/ and screenshots/ into the output directory and writes the
// dossier.json that the bounty scorer rebuilds with the same library.
import { cp, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));

// The grader mounts the repo read-only and gives us a writable output dir;
// locally the same variable lets us test into any folder.
function resolveOutDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}
const outDir = resolveOutDir();

async function copyEntryAssets(): Promise<void> {
  await mkdir(outDir, { recursive: true });
  await cp(join(repoRoot, "app"), join(outDir, "app"), { recursive: true });
  await cp(join(repoRoot, "screenshots"), join(outDir, "screenshots"), { recursive: true });
}

await copyEntryAssets();

// Caps the bounty sets for a frontend entry: dossier text, screenshots and
// the app bundle itself.
const dossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
};
const dossier = buildDossier(outDir, dossierCaps);
await writeFile(join(outDir, "dossier.json"), dossier);
console.log("wrote " + join(outDir, "dossier.json") + " (" + dossier.length + " bytes)");
