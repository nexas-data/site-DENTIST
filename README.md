# Clinică stomatologică (D DENT)

Site de prezentare pentru o clinică stomatologică: servicii, echipă, tarife, articole și cerere de programare. Next.js, export static. Fonturile sunt locale.

- **Datele clinicii, echipa și tarifele:** `public/config.js`. Se pot schimba și după construire, fără programare. Datele lipsă apar pe site ca `[DE COMPLETAT]`; nu pune date inventate în locul lor.
- **Celelalte texte:** `lib/content.ts`. **Articolele:** `lib/articles.ts`.
- **Predarea la client:** `CUM-IL-PREDAU.md`.
- **Construire:** `npm install`, apoi `npm run build`. Rezultatul este în `artifact`.

Site-ul nu are recenzii, imagini înainte și după, reduceri sau promisiuni de rezultat, din cauza regulilor pentru publicitatea medicală. Nu le adăuga fără acordul clientului și verificarea regulilor CMSR.
