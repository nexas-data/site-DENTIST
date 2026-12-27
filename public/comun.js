/* Partea comună a site-urilor NEXAS: numele firmei, trimiterea cererilor, subsolul legal.
   Se încarcă imediat după config.js. Datele se schimbă doar în config.js. */
(() => {
  const S = window.SITE
  S.numeConfig = S.nume
  // Doar pe site-ul model: ?firma=Nume arată site-ul cu numele unui posibil client.
  const cerut = S.model && new URLSearchParams(location.search).get('firma')?.trim().slice(0, 40)
  if (cerut) S.nume = cerut
  // Datele lipsă: pe site-ul model apar ca [DE COMPLETAT], la client nu apar deloc.
  const GOL = S.model ? '[DE COMPLETAT]' : ''
  const marcaj = () => Object.assign(document.createElement('span'), { className: 'de-completat', textContent: GOL })
  const cifre = v => String(v || '').replace(/\D/g, '')

  const telHref = nr => 'tel:' + String(nr || '').replace(/[^\d+]/g, '')
  const wa = text => S.whatsapp ? 'https://wa.me/' + cifre(S.whatsapp) + (text ? '?text=' + encodeURIComponent(text) : '') : ''
  // Păstrează numele cerut și pe paginile legale.
  const pagina = href => cerut ? href + (href.includes('?') ? '&' : '?') + 'firma=' + encodeURIComponent(cerut) : href

  const telefonValid = v => { const n = cifre(v).replace(/^00/, ''); return /^(0[237]\d{8}|40[237]\d{8})$/.test(n) || (/^\s*(\+|00)/.test(v) && !/^40/.test(n) && n.length >= 8 && n.length <= 15) }
  const emailValid = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).trim())
  const text = campuri => Object.entries(campuri).filter(([, v]) => v).map(([k, v]) => k + ': ' + v).join('\n')

  /* Trimite cererea la adresa din config.js (formular). Întoarce true dacă a ajuns. */
  async function trimite(campuri, capcana = '') {
    if (!S.formular) return false
    const oprire = new AbortController(), ceas = setTimeout(() => oprire.abort(), 15000)
    try {
      const r = await fetch(S.formular, {
        method: 'POST', signal: oprire.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ site: S.tip, campuri, website: capcana })
      })
      return r.ok && (await r.json()).ok === true
    } catch { return false } finally { clearTimeout(ceas) }
  }
  const mesajReusit = 'Mulțumim, cererea a fost trimisă.' + (S.model
    ? ' Acesta este un site model, așa că cererea a ajuns la NEXAS.'
    : ' Te contactăm cât mai repede ca să confirmăm.')
  const mesajEsuat = 'Cererea nu a plecat. Verifică internetul și încearcă din nou' + (S.telefon ? ' sau sună-ne la ' + S.telefon : '') + '.'

  const LEGAL = [['Confidențialitate', 'confidentialitate.html'], ['Cookie-uri', 'cookie-uri.html'], ['Termeni', 'termeni.html']]
  const SAL = 'https://reclamatiisal.anpc.ro/', ANPC = 'https://anpc.ro/'
  const F = S.firma || {}
  const identitate = [['Firma', F.denumire], ['Sediul social', F.sediu], ['CUI', F.cui], ['Nr. registrul comerțului', F.registru], ['Aviz CMSR și autorizație sanitară', F.autorizatii]]
    .filter(([, v]) => v || GOL)

  function subsol(loc) {
    if (!loc || loc.dataset.gata) return
    loc.dataset.gata = '1'
    const nav = document.createElement('nav')
    nav.setAttribute('aria-label', 'Informații legale')
    const leg = (t, href, afara) => {
      const a = document.createElement('a')
      a.textContent = t
      a.href = afara ? href : pagina(href)
      if (afara) { a.target = '_blank'; a.rel = 'noopener' }
      nav.append(a)
    }
    for (const [t, href] of LEGAL) leg(t, './' + href)
    leg('ANPC', ANPC, true)
    leg('', SAL, true)
    nav.lastElementChild.append(Object.assign(new Image(250, 50), { loading: 'lazy', src: './anpc.png', alt: 'ANPC – Soluționarea alternativă a litigiilor' }))
    loc.append(nav)
    if (identitate.length) {
      const dl = document.createElement('dl')
      dl.className = 'date-firma'
      for (const [t, v] of identitate) {
        const rand = document.createElement('div'), dd = document.createElement('dd')
        dd.append(v || marcaj())
        rand.append(Object.assign(document.createElement('dt'), { textContent: t }), dd)
        dl.append(rand)
      }
      loc.append(dl)
    }
    if (S.model) {
      const p = document.createElement('p'), a = document.createElement('a')
      a.href = 'https://nexas.ro/'
      a.textContent = 'Model realizat de NEXAS'
      p.append(a)
      loc.append(p)
    }
  }
  window.COMUN = { telHref, wa, pagina, telefonValid, emailValid, text, trimite, mesajReusit, mesajEsuat, subsol, marcaj: GOL ? marcaj : () => '', SAL, ANPC, cerut: cerut || '' }
  const porneste = () => document.querySelectorAll('[data-subsol]').forEach(subsol)
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', porneste) : porneste()
})()
