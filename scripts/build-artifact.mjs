// Transformă exportul static (out/) într-o variantă cu căi relative (artifact/),
// care funcționează pe orice găzduire și din orice subfolder. Folderul artifact/ se urcă pe site.
import { cpSync, readFileSync, writeFileSync, rmSync, readdirSync, statSync, renameSync } from 'node:fs';
import { join, extname } from 'node:path';

rmSync('artifact', { recursive: true, force: true });
cpSync('out', 'artifact', { recursive: true });
for (const f of ['404.html', '_not-found.html', '_not-found.txt', 'index.txt', '404']) rmSync(join('artifact', f), { recursive: true, force: true });
for (const f of readdirSync('artifact')) if (f.endsWith('.txt') || readdirSync('artifact').includes(f + '.html') || f === '_not-found') rmSync(join('artifact', f), { recursive: true, force: true });

// Serverul de artefacte rezervă numele care încep cu „_”: _next -> assets, iar fișierele
// nefolosite de App Router (_buildManifest, pages/_app, _not-found...) sunt eliminate.
renameSync('artifact/_next', 'artifact/assets');
const walk0 = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk0(p) : [p]; });
for (const f of walk0('artifact')) if (f.split('/').some((seg) => seg.startsWith('_'))) rmSync(f);

const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
for (const file of walk('artifact')) {
  const ext = extname(file);
  if (!['.html', '.js', '.css'].includes(ext)) continue;
  let s = readFileSync(file, 'utf8');
  if (ext === '.css') s = s.replaceAll('/_next/static/media/', '../media/');
  else s = s.replaceAll('"/icon.svg', '"./icon.svg').replaceAll('\\"/icon.svg', '\\"./icon.svg').replaceAll('"/_next/', '"./assets/').replaceAll('\\"/_next/', '\\"./assets/');
  writeFileSync(file, s);
}
console.log('artifact/ gata');
