# Clinică stomatologică (D DENT)

Site de prezentare pentru o clinică stomatologică: servicii, echipă, tarife, articole și cerere de programare. Next.js, export static. Fonturile sunt locale.

- **Datele clinicii, echipa și tarifele:** `public/config.js`. Se pot schimba și după construire, fără programare. Datele lipsă apar pe site ca `[DE COMPLETAT]`; nu pune date inventate în locul lor.
- **Celelalte texte:** `lib/content.ts`. **Articolele:** `lib/articles.ts`.
- **Predarea la client:** `CUM-IL-PREDAU.md`.
- **Construire:** `npm install`, apoi `npm run build`. Rezultatul este în `artifact`.
- **Poze:** înlocuiește fișierul `.jpg` din `public/images`. Variantele WebP pentru telefon se fac singure la construire (`scripts/imagini.mjs`).
- **Scripturi:** Next.js face paginile la construire, iar în browser rulează doar componentele noastre, cu Preact (`client/index.tsx`), ca pagina să fie rapidă pe telefon. `npm run dev` folosește React.
- **Securitate (CSP):** regulile sunt în `scripts/csp.cjs` și ajung în fiecare pagină. Un serviciu extern (hartă, statistici) trebuie adăugat acolo, altfel browserul îl blochează.

Site-ul nu are recenzii, imagini înainte și după, reduceri sau promisiuni de rezultat, din cauza regulilor pentru publicitatea medicală. Nu le adăuga fără acordul clientului și verificarea regulilor CMSR.

**Publicarea site-ului model** (dentist.nexas.ro, pe calculatorul NEXAS): `git pull`, `npm ci`, apoi `powershell -ExecutionPolicy Bypass -File scripts/publica.ps1`. Scriptul construiește, păstrează versiunea veche, repornește serverul prezentărilor și revine singur dacă ceva nu merge.
