// Face variante WebP pentru pozele din public/images, ca telefonul să descarce doar cât afișează.
// Rulează singur la dev și build. Pentru altă poză înlocuiește fișierul .jpg, restul se reface.
import { existsSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const LATIMI = [480, 800, 1200];
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const toate = walk('public/images').map((f) => f.replaceAll('\\', '/'));
const poze = toate.filter((f) => /\.(jpe?g|png)$/i.test(f)).sort();
const lista = {}, facute = new Set();
await Promise.all(poze.map(async (f) => {
  const { autoOrient } = await sharp(f).metadata();
  const latimi = [...LATIMI.filter((w) => w < autoOrient.width), Math.min(autoOrient.width, 1920)].filter((w, i, a) => a.indexOf(w) === i);
  for (const w of latimi) {
    const iesire = f.replace(/\.\w+$/, `-${w}.webp`);
    facute.add(iesire);
    if (existsSync(iesire) && statSync(iesire).mtimeMs > statSync(f).mtimeMs) continue;
    await sharp(f).autoOrient().resize(w).webp({ quality: 74 }).toFile(iesire);
  }
  lista[f.slice('public/'.length)] = latimi;
}));
// variantele rămase de la poze șterse
for (const f of toate) if (/-\d+\.webp$/.test(f) && !facute.has(f)) rmSync(f);
writeFileSync('lib/imagini.json', JSON.stringify(Object.fromEntries(Object.entries(lista).sort()), null, 2) + '\n');
