// The Midnight Conservatory — make.fun entry program (Node 22+, stdlib only).
// Copies this repo's game/ and screenshots/ into the output directory
// ($MAKEFUN_OUTPUT_DIR, else /output) and writes dossier.json there using
// buildDossier from the vendored make.fun library. The game itself is one
// self-contained game/index.html that plays offline in desktop Chrome.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, closeSync, existsSync, mkdirSync, openSync, readdirSync, readSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps: text_max_bytes shapes the dossier text; the rest make
// this program refuse exactly what the scorer would refuse (over 4
// screenshots or one over 256 KiB, an oversized game/ tree or path).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

// Preflight with plain-language errors before copying anything, so a local
// run tells the author what to fix instead of a bare stack trace.
const gameDir = join(here, 'game');
const shotsDir = join(here, 'screenshots');
if (!existsSync(join(gameDir, 'index.html'))) fail('game/index.html is missing beside main.ts');
if (!existsSync(shotsDir)) fail('screenshots/ is missing beside main.ts');
const shots = readdirSync(shotsDir).filter((n) => !n.startsWith('.')).sort();
if (shots.length === 0) fail('screenshots/ holds no image (the first by name is the cover)');
if (shots.length > 4) fail(`screenshots/ holds ${shots.length} files; at most 4 are judged`);
for (const name of shots) {
  const path = join(shotsDir, name);
  const bytes = statSync(path).size;
  if (bytes > 262144) fail(`screenshots/${name} is ${bytes} bytes; the cap is 262144 (256 KiB)`);
  // Magic bytes, not extensions: the dossier refuses anything that is not
  // really a PNG or JPEG, so catch a misnamed render here, locally.
  const head = Buffer.alloc(8);
  const fd = openSync(path, 'r');
  try { readSync(fd, head, 0, 8, 0); } finally { closeSync(fd); }
  const isPng = head.equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  const isJpeg = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
  if (!isPng && !isJpeg) fail(`screenshots/${name} is neither a PNG nor a JPEG render`);
}

mkdirSync(out, { recursive: true });
cpSync(gameDir, join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (err instanceof DossierError) fail(`no dossier.json written: ${err.message}`);
  throw err;
}

const dossierBytes = statSync(join(out, 'dossier.json')).size;
const shotBytes = shots.reduce((sum, n) => sum + statSync(join(shotsDir, n)).size, 0);
console.log(
  `dossier.json written to ${join(out, 'dossier.json')} ` +
  `(${dossierBytes} bytes; ${shots.length} screenshots totalling ${shotBytes} bytes, cover ${shots[0]})`,
);
