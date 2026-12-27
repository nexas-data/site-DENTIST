/* Paginile legale. Textul se completează singur din config.js. */
(() => {
  const S = window.SITE, C = window.COMUN, F = S.firma || {}, G = S.legal || {}
  const id = document.body.dataset.pagina
  const TITLU = { confidentialitate: 'Politica de confidențialitate', 'cookie-uri': 'Politica de cookie-uri', termeni: 'Termeni și condiții' }
  document.title = TITLU[id] + ' · ' + S.nume
  const main = document.querySelector('main')
  const h = (tag, ...copii) => { const e = document.createElement(tag); e.append(...copii.flat().filter(c => c !== '' && c != null && c !== false)); return e }
  const a = (t, href) => { const e = h('a', t); e.href = href; if (/^https?:/.test(href)) { e.target = '_blank'; e.rel = 'noopener' } return e }
  const p = (...c) => h('p', ...c), ul = l => h('ul', l.map(x => h('li', x)))
  let nr = 0
  const parte = (titlu, ...corp) => main.append(h('h2', ++nr + '. ' + titlu), ...corp.filter(Boolean))
  const mailDate = F.emailDate || S.email
  const contact = () => {
    const l = [mailDate && a(mailDate, 'mailto:' + mailDate), S.telefon && a(S.telefon, C.telHref(S.telefon))].filter(Boolean)
    if (!l.length && S.model) return ['telefon ', C.marcaj(), ' sau e-mail ', C.marcaj()]
    return l.length === 2 ? [l[0], ' sau ', l[1]] : l.length ? l : ['formularul de pe site']
  }
  // Pe site-ul model datele lipsă se văd ca [DE COMPLETAT]; la client partea lipsă nu apare.
  const sau = (v, inainte = '') => v ? [inainte + v] : S.model ? [inainte, C.marcaj()] : []
  const operator = F.denumire || (S.model ? C.marcaj() : S.nume)
  const luni = G.pastrareLuni || 6
  const inapoi = a('← ' + S.nume, C.pagina('./index.html'))
  main.append(h('nav', inapoi), h('h1', TITLU[id]), p('Ultima actualizare: ' + (G.actualizat || '26 decembrie 2026')))
  if (S.model) {
    const n = p('Acesta este un site model realizat de NEXAS. Cererile trimise de aici ajung la NEXAS, sunt folosite doar ca să verificăm formularul și ca să îți răspundem și se șterg automat după 30 de zile. Textul de mai jos este cel pe care îl primește firma care preia site-ul.')
    n.className = 'nota'
    main.append(n)
  }
  const cine = () => p(h('strong', operator), ...sau(F.sediu, ', cu sediul în '), ...sau(F.cui, ', CUI '), ...sau(F.registru, ', înregistrată la Registrul Comerțului cu nr. '), ...sau(F.autorizatii, S.model && !F.autorizatii ? '. Aviz CMSR și autorizație sanitară: ' : '. '), '. Ne poți contacta la ', ...contact(), '.')

  if (id === 'confidentialitate') {
    parte('Cine răspunde de datele tale', cine())
    parte('Ce date primim și de ce',
      ul([
        'Formularul de pe site: ' + G.dateFormular + '. Le folosim ca să te contactăm și să stabilim lucrarea sau programarea. Temei: demersuri făcute la cererea ta înainte de un contract, art. 6 alin. (1) lit. b) GDPR.' + (G.nuTrimite ? ' ' + G.nuTrimite : ''),
        'Mesajele și apelurile tale directe: ce ne spui ca să îți răspundem. Temei: art. 6 alin. (1) lit. b) sau f) GDPR.',
        'Vizitarea site-ului: adresa IP, ora și tipul de browser, prelucrate de furnizorul de găzduire pentru funcționare și securitate. Temei: interesul legitim, art. 6 alin. (1) lit. f) GDPR.'
      ]),
      p('Câmpurile obligatorii sunt marcate în formular. Fără ele nu te putem contacta. Nu luăm decizii automate și nu facem profilare.'))
    parte('Cât timp păstrăm datele', p('Cererile din formular: ' + luni + ' luni de la primire, dacă nu devii client. Dacă devii client, păstrăm documentele lucrării cât cere legea contabilă și fiscală.'))
    parte('Cui le transmitem', p('Nu vindem și nu închiriem date. Au acces la ele doar persoanele care se ocupă de cereri și furnizorii care ne ajută tehnic: ', ...(G.furnizori || !S.model ? [G.furnizori || 'găzduirea site-ului și serviciul de e-mail'] : ['găzduirea site-ului și serviciul de e-mail ', C.marcaj()]), '. Dacă alegi WhatsApp, mesajul trece prin serviciul Meta, după regulile lui. Autorităților le transmitem date doar când legea ne obligă.'),
      p('Dacă un furnizor prelucrează date în afara Spațiului Economic European, transferul se face doar cu garanțiile cerute de GDPR: o decizie de adecvare sau clauzele contractuale standard.'))
    parte('Drepturile tale', p('Poți cere acces la date, corectarea, ștergerea sau restricționarea lor, portabilitatea lor și te poți opune prelucrării bazate pe interes legitim. Scrie-ne la ', ...contact(), '. Răspundem în cel mult o lună.'),
      p('Poți depune și plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (', a('dataprotection.ro', 'https://www.dataprotection.ro/'), ').'))
  } else if (id === 'cookie-uri') {
    parte('Pe scurt', p('Site-ul nu folosește cookie-uri de publicitate, de statistică sau de urmărire. Fonturile, imaginile și codul se încarcă de pe site, nu de la terți. De aceea nu vezi un banner de acord.'))
    if (G.stocare) parte('Ce ține minte browserul tău', p(G.stocare))
    parte('Verificări de securitate', p('Furnizorul de găzduire poate seta un cookie strict necesar ca să deosebească vizitatorii de roboți. Pentru acesta legea nu cere acordul (art. 4 alin. (6) din Legea 506/2004).'))
    parte('Linkuri către alte site-uri', p('WhatsApp, hărțile și rețelele sociale se deschid doar dacă apeși pe ele. Din acel moment se aplică regulile lor.'))
    parte('Cum controlezi cookie-urile', p('Le poți vedea, bloca sau șterge din setările browserului. Dacă vom adăuga vreodată statistici sau publicitate, îți vom cere acordul înainte, cu buton de refuz la fel de vizibil.'))
  } else {
    parte('Cine administrează site-ul', cine())
    parte('Ce face site-ul', p('Prezintă serviciile și primește cereri. Trimiterea formularului nu încheie un contract și nu rezervă o oră. Programarea este valabilă după ce o confirmăm noi. Pe site nu se fac plăți.'))
    parte('Prețuri', p(G.preturi || 'Prețurile de pe site sunt orientative, în lei, și includ TVA dacă se aplică. Prețul final se stabilește după ce vedem lucrarea și îl accepți înainte să începem.'))
    for (const [t, c] of G.termeni || []) parte(t, p(c))
    parte('Anulare', p(G.anulare || 'Dacă nu mai poți ajunge, anunță-ne cât mai devreme. Anularea nu costă nimic.'))
    parte('Reclamații', p('Scrie-ne sau sună-ne întâi pe noi: ', ...contact(), '. Răspundem în cel mult 30 de zile. Dacă nu ajungem la o înțelegere, te poți adresa ', a('ANPC', C.ANPC), ' sau poți folosi procedura de ', a('soluționare alternativă a litigiilor (SAL)', C.SAL), '.'))
    parte('Conținutul site-ului', p('Textele și imaginile aparțin firmei sau autorilor lor și nu pot fi folosite fără acord.' + (G.imagini ? ' ' + G.imagini : '')))
    parte('Legea aplicabilă', p('Se aplică legea română. Drepturile tale de consumator nu sunt limitate de acești termeni.'))
  }
  const jos = document.createElement('footer')
  jos.dataset.subsol = ''
  document.body.append(jos)
  C.subsol(jos)
})()
