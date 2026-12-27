// Transformă exportul static (out/) într-o variantă cu căi relative (artifact/),
// care funcționează pe orice găzduire și din orice subfolder. Folderul artifact/ se urcă pe site.
import { cpSync, mkdirSync, readFileSync, writeFileSync, rmSync, readdirSync } from 'node:fs';
import { basename, join } from 'node:path';
import { build } from 'esbuild';
import csp from './csp.cjs';

// Adresa finală, doar pentru site-ul model (scripts/publica.ps1). La client o pune pregateste.cjs.
const adresa = process.env.SITE_URL?.replace(/\/+$/, '');

rmSync('artifact', { recursive: true, force: true });
cpSync('out', 'artifact', { recursive: true });
// rămân doar paginile și fișierele din public/; din Next.js luăm stilurile și fonturile
for (const f of readdirSync('artifact')) if (f.endsWith('.txt') || f.startsWith('_') || f.startsWith('404') || readdirSync('artifact').includes(f + '.html')) rmSync(join('artifact', f), { recursive: true, force: true });
mkdirSync('artifact/assets');
for (const d of ['css', 'media']) cpSync(`out/_next/static/${d}`, `artifact/assets/${d}`, { recursive: true });
for (const f of readdirSync('artifact/assets/css')) {
  const p = join('artifact/assets/css', f);
  writeFileSync(p, readFileSync(p, 'utf8').replaceAll('/_next/static/media/', '../media/'));
}

// Scriptul paginilor: componentele noastre cu Preact în loc de React.
const { metafile } = await build({
  entryPoints: ['client/index.tsx'], outdir: 'artifact/assets/js', entryNames: 'site-[hash]', metafile: true,
  bundle: true, minify: true, format: 'iife', target: 'es2020', jsx: 'automatic', legalComments: 'none',
  define: { 'process.env.NODE_ENV': '"production"' },
  alias: { react: 'preact/compat', 'react-dom': 'preact/compat', 'react-dom/client': 'preact/compat/client', 'react/jsx-runtime': 'preact/jsx-runtime' },
});
const script = basename(Object.keys(metafile.outputs)[0]);
const font = readdirSync('artifact/assets/media').find((f) => f.startsWith('ddent-serif'));

for (const f of readdirSync('artifact').filter((f) => f.endsWith('.html'))) {
  let s = readFileSync(join('artifact', f), 'utf8');
  // regulile CSP trebuie să fie înaintea oricărui script
  let cap = `<meta http-equiv="Content-Security-Policy" content="${csp.pagina}">`;
  if (s.includes('id="app"')) {
    s = s.replace(/<script(?![^>]*src="(config|comun)\.js")[^>]*>[\s\S]*?<\/script>/g, '')
      .replace(/<link rel="preload" as="script"[^>]*>/g, '')
      .replace(/<script src="(config|comun)\.js">/g, '<script src="$1.js" defer>')
      .replaceAll('"/icon.svg', '"./icon.svg').replaceAll('"/_next/static/', '"./assets/')
      .replace('</head>', () => `<script src="./assets/js/${script}" defer></script></head>`);
    cap += `<link rel="preload" href="./assets/media/${font}" as="font" type="font/woff2" crossorigin>`;
    if (s.includes('_next')) throw new Error(`${f}: a rămas o cale către _next`);
  }
  if (adresa) {
    const url = `${adresa}/${f === 'index.html' ? '' : f}`;
    s = s.replace(/<meta property="og:image"[^>]*>/, '').replace('</head>', `<link rel="canonical" href="${url}"><meta property="og:url" content="${url}"><meta property="og:image" content="${adresa}/og.jpg"></head>`);
  }
  writeFileSync(join('artifact', f), s.replace(/<meta charset="utf-8"\/?>/i, (m) => m + cap));
}
console.log('artifact/ gata');
