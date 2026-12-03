// news-image-20261203 — entry for make.fun "Sum up 3 December's world news
// in one image". Node 22, stdlib only, no network. Copies the bundled
// entry.png byte-for-byte to $MAKEFUN_OUTPUT_DIR/entry.png (or /output).
import { copyFileSync, mkdirSync, chmodSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
// Empty env var counts as unset; a relative dir resolves against the cwd.
const rawOut = (process.env.MAKEFUN_OUTPUT_DIR || "").trim();
const outDir = resolve(rawOut === "" ? "/output" : rawOut);
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.png");
copyFileSync(src, dest);
chmodSync(dest, 0o644);
