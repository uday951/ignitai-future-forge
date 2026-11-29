import fs from "fs";
import path from "path";

/*
 * Scene image lookup. Images live in /public/scenes and are named in docs/IMAGE-BRIEF.md.
 * Pass the base name ("hero-back"); any of the extensions below is accepted, so a PNG
 * delivered instead of a JPG still works. Returns null when the image has not been added yet.
 */
const DIR = path.join(process.cwd(), "public", "scenes");
const EXTS = [".avif", ".webp", ".jpg", ".jpeg", ".png"];

export function scene(name: string): string | null {
  for (const ext of EXTS) {
    if (fs.existsSync(path.join(DIR, name + ext))) return `/scenes/${name}${ext}`;
  }
  return null;
}

/** Several frames, returned only when every one exists (for animated sequences). */
export function sceneFrames(names: string[]): string[] | null {
  const found = names.map(scene);
  return found.every(Boolean) ? (found as string[]) : null;
}

/** A video clip in /public/scenes: WebM (Chrome, Firefox, Edge) and/or MP4 (Safari). Null when neither exists. */
export function sceneVideo(name: string): { webm: string | null; mp4: string | null } | null {
  const webm = fs.existsSync(path.join(DIR, `${name}.webm`)) ? `/scenes/${name}.webm` : null;
  const mp4 = fs.existsSync(path.join(DIR, `${name}.mp4`)) ? `/scenes/${name}.mp4` : null;
  return webm || mp4 ? { webm, mp4 } : null;
}

/** Numbered frames in /public/scenes/<folder> (0001.webp, 0002.webp ...), sorted. Null when the folder is empty. */
export function sceneSequence(folder: string): string[] | null {
  const dir = path.join(DIR, folder);
  if (!fs.existsSync(dir)) return null;
  const files = fs
    .readdirSync(dir)
    .filter((f) => /\.(webp|avif|jpg|jpeg|png)$/i.test(f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  return files.length > 1 ? files.map((f) => `/scenes/${folder}/${f}`) : null;
}
