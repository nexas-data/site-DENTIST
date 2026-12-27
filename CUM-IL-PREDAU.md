# Cum îl predau

1. Deschide `public/config.js` și completează datele clientului. Tot ce vezi pe site ca **[DE COMPLETAT]** este un câmp gol de aici. La final pune `model: false`: marcajele dispar, iar un câmp rămas gol nu mai apare pe site.
2. Înlocuiește pozele cu ale clientului, dacă are.
3. Rulează npm install, apoi npm run build (o singură dată).
4. Rulează `node pregateste.cjs https://domeniul-clientului.ro`. Dacă lipsește ceva, îți spune ce.
5. Urcă tot din folderul `de-urcat` în `public_html`. Găzduirea trebuie să aibă PHP și HTTPS.
6. Trimite o cerere de probă și verifică dacă ajunge pe e-mail, inclusiv în Spam.

Cererile pleacă de la `site@domeniul-clientului.ro`. Dacă ajung în Spam, clientul creează această adresă în cPanel și activează SPF și DKIM.

**De știut:** Pozele medicilor: public/images/team. Numele și tarifele: echipa și tarife. Fără poze înainte și după, reduceri sau recenzii: publicitatea medicală are reguli stricte. Textele se trimit clientului spre aprobare.

După predare, clientul schimbă singur prețuri, program sau telefon în `config.js`, din File Manager.
