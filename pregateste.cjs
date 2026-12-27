// Pregătește site-ul pentru găzduirea clientului: verifică datele și scrie folderul de-urcat.
// Rulare: node pregateste.cjs https://www.firma.ro
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm')
const csp = require('./scripts/csp.cjs')
process.chdir(__dirname)
const domeniu = String(process.argv[2] || '').replace(/\/+$/, '')
if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/i.test(domeniu)) {
  console.error('Scrie și domeniul clientului. Exemplu: node pregateste.cjs https://www.firma.ro')
  process.exit(1)
}
// Unde este site-ul gata construit și de unde se iau datele.
const TIPURI = {
  electrician: { din: 'dist', titlu: 'Electrician în ', schema: 'Electrician' },
  dentist: { din: 'artifact', titlu: 'Clinică stomatologică în ', schema: 'Dentist' },
  detailing: { din: '.', titlu: 'Detailing auto în ', schema: 'AutoRepair' },
  barber: { din: 'public', titlu: 'Frizerie în ', schema: 'BarberShop' }
}
const cfg = ['public/config.js', 'config.js'].find(f => fs.existsSync(f))
const ctx = { window: {} }
vm.runInNewContext(fs.readFileSync(cfg, 'utf8'), ctx)
const S = ctx.window.SITE, T = TIPURI[S.tip], F = S.firma

const lipsa = []
if (S.model) lipsa.push('model trebuie să fie false')
if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(S.email)) lipsa.push('email (aici ajung cererile)')
const cifre = String(S.telefon).replace(/\D/g, '')
if (cifre.length < 10 || /^0?700000/.test(cifre)) lipsa.push('telefon')
if (!S.oras) lipsa.push('oras')
if (S.tip === 'dentist') {
  if (!S.adresa) lipsa.push('adresa')
  if (!S.program.length) lipsa.push('program')
  if (!S.echipa.length || S.echipa.some(m => !m.nume)) lipsa.push('echipa (numele fiecărui medic; șterge rândurile în plus)')
  const faraPret = S.tarife.filter(([, p]) => !p).map(([n]) => n)
  if (faraPret.length) lipsa.push('tarife, prețul pentru: ' + faraPret.join(', '))
}
for (const k of ['denumire', 'cui', 'registru', 'sediu']) if (!F[k]) lipsa.push('firma.' + k)
if (S.tip === 'dentist' && !F.autorizatii) lipsa.push('firma.autorizatii (aviz CMSR și autorizație sanitară)')
if (!S.legal.furnizori) lipsa.push('legal.furnizori (cine găzduiește site-ul)')
if (lipsa.length) {
  console.error('Completează întâi în ' + cfg + ':\n- ' + lipsa.join('\n- '))
  process.exit(1)
}
if (!fs.existsSync(path.join(T.din, 'index.html'))) {
  console.error('Rulează întâi: npm install, apoi npm run build')
  process.exit(1)
}

if (fs.readFileSync(path.join(T.din, 'index.html'), 'utf8').includes('DE COMPLETAT')) {
  console.error('Site-ul construit are încă date lipsă. Rulează din nou: npm run build')
  process.exit(1)
}

const out = 'de-urcat'
fs.rmSync(out, { recursive: true, force: true })
fs.mkdirSync(out)
const sarite = /^(\.git.*|de-urcat|node_modules|tests|deploy|package.*\.json|pregateste\.cjs|.*\.md)$/
for (const f of fs.readdirSync(T.din)) if (!sarite.test(f)) fs.cpSync(path.join(T.din, f), path.join(out, f), { recursive: true })
fs.copyFileSync(cfg, path.join(out, 'config.js'))

const h = t => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const oras = S.oras || 'București'
const date = {
  '@context': 'https://schema.org', '@type': T.schema, name: S.nume, legalName: F.denumire, url: domeniu + '/', telephone: S.telefon, email: S.email, image: domeniu + '/og.jpg',
  ...(S.program && typeof S.program === 'string' ? { description: 'Program: ' + S.program } : {}),
  address: { '@type': 'PostalAddress', ...(S.adresa ? { streetAddress: S.adresa } : {}), addressLocality: oras, addressCountry: 'RO' }
}
const pagini = fs.readdirSync(out).filter(f => f.endsWith('.html'))
for (const f of pagini) {
  const p = path.join(out, f), url = domeniu + (f === 'index.html' ? '/' : '/' + f)
  let t = fs.readFileSync(p, 'utf8').replaceAll('content="og.jpg"', `content="${domeniu}/og.jpg"`)
  let cap = `<link rel="canonical" href="${url}">\n<meta property="og:url" content="${url}">\n`
  if (f === 'index.html') {
    const titlu = `${S.nume} · ${T.titlu}${oras}`
    t = t.replace(/<title>[^<]*<\/title>/, `<title>${h(titlu)}</title>`)
    const grafice = [date]
    if (S.intrebari?.length) grafice.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: S.intrebari.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) })
    for (const g of grafice) cap += `<script type="application/ld+json">${JSON.stringify(g).replace(/</g, '\\u003c')}</script>\n`
  }
  fs.writeFileSync(p, t.replace('</head>', cap + '</head>'))
}
fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${domeniu}/sitemap.xml\n`)
fs.writeFileSync(path.join(out, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  pagini.map(f => `<url><loc>${domeniu}/${f === 'index.html' ? '' : f}</loc></url>`).join('\n') + '\n</urlset>\n')
fs.writeFileSync(path.join(out, '.htaccess'), `RewriteEngine On
RewriteCond %{HTTPS} !=on
RewriteCond %{HTTP:X-Forwarded-Proto} !https
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
<IfModule mod_headers.c>
Header always set X-Content-Type-Options "nosniff"
Header always set Referrer-Policy "strict-origin-when-cross-origin"
Header always set X-Frame-Options "SAMEORIGIN"
Header always set Strict-Transport-Security "max-age=31536000"
Header always set Content-Security-Policy "${csp.antet}"
Header always set Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=()"
<FilesMatch "^config\\.js$">
Header set Cache-Control "no-cache"
</FilesMatch>
</IfModule>
<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/css application/javascript text/javascript image/svg+xml application/json
</IfModule>
<IfModule mod_expires.c>
ExpiresActive On
ExpiresByType image/webp "access plus 1 month"
ExpiresByType image/jpeg "access plus 1 month"
ExpiresByType font/woff2 "access plus 1 year"
</IfModule>
`)
console.log(`Gata. Urcă tot ce este în folderul ${out} pe găzduirea clientului, în public_html.`)
