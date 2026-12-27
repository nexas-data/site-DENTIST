// Toate datele site-ului. Se schimbă aici, fără programare: salvezi fișierul și reîncarci pagina.
// Un câmp gol ('') apare ca [DE COMPLETAT] cât timp model este true. La client (model: false) nu mai apare deloc.
// Nu pune parole aici, fișierul este public.
window.SITE = {
  tip: 'dentist',
  model: true,                      // la client: false (dispare „Model realizat de NEXAS”)
  domeniu: '',                      // ex. 'https://www.cabinet.ro'

  nume: 'D DENT',
  telefon: '',                      // ex. '0722 123 456'
  whatsapp: '',                     // cu prefix, fără +: '40722123456'. Gol = fără buton WhatsApp
  email: '',                        // aici ajung cererile de programare
  adresa: '',                       // ex. 'Strada Florilor nr. 10'
  oras: '',                         // ex. 'București'
  program: [],                      // ex. ['Luni–Vineri: 9:00–18:00', 'Sâmbătă: 9:00–14:00', 'Duminică: închis']
  ore: ['9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'], // orele din formular, după program
  facebook: '',                     // link complet
  instagram: '',                    // link complet
  formular: 'trimite.php',          // nu se schimbă

  // Echipa. Numele: ex. 'Dr. Prenume Nume'. Poza: pune fișierul în images/team și schimbă calea. Primul medic apare și sus, lângă misiune.
  echipa: [
    { nume: '', rol: 'Medic stomatolog, implantologie', imagine: 'images/team/dr-james.svg' },
    { nume: '', rol: 'Medic stomatolog, estetică dentară', imagine: 'images/team/dr-emily.svg' },
    { nume: '', rol: 'Medic stomatolog, ortodonție', imagine: 'images/team/dr-sophia.svg' }
  ],

  // Tarife în lei: ['serviciu', 'preț'], ex. '150' sau 'de la 250'
  tarife: [
    ['Consultație și plan de tratament', ''],
    ['Radiografie dentară', ''],
    ['Igienizare profesională', ''],
    ['Obturație (plombă)', ''],
    ['Tratament de canal', ''],
    ['Extracție simplă', ''],
    ['Coroană ceramică', ''],
    ['Albire dentară în cabinet', ''],
    ['Implant dentar, fără coroană', ''],
    ['Consultație ortodontică', '']
  ],

  // Datele cabinetului, pentru subsol și paginile legale
  // autorizatii: ex. 'Aviz CMSR nr. ..., autorizație sanitară nr. ...'
  firma: { denumire: '', cui: '', registru: '', sediu: '', autorizatii: '', emailDate: '' },
  legal: {
    actualizat: '26 decembrie 2026',
    pastrareLuni: 6,
    dateFormular: 'numele, telefonul, e-mailul (opțional), serviciul, ziua și ora preferate',
    nuTrimite: 'Serviciul ales poate spune ceva despre sănătatea ta, de aceea îl folosim doar pentru programare, în temeiul art. 9 alin. (2) lit. h) GDPR. Te rugăm să nu scrii în formular diagnostice sau istoricul medical.',
    furnizori: '',                  // ex. 'găzduire: Firma X (România)'
    preturi: 'Tarifele de pe site sunt în lei și orientative. Costul exact îl afli după consultație, în planul de tratament, pe care îl accepți înainte să începem.',
    termeni: [
      ['Informații medicale', 'Textele de pe site sunt generale și nu înlocuiesc consultația. Tratamentul potrivit, riscurile și alternativele le discuți cu medicul. Rezultatele diferă de la un pacient la altul.'],
      ['Urgențe', 'Formularul nu este pentru urgențe. Pentru durere puternică sau umflătură sună la cabinet în timpul programului. Dacă respiri sau înghiți greu ori sângerarea nu se oprește, sună la 112.'],
      ['Datele medicale', 'Fișa pacientului se completează la cabinet și este protejată de secretul profesional. Nu trece prin site.']
    ],
    anulare: 'Dacă nu mai poți ajunge, anunță-ne cu cel puțin 24 de ore înainte. Anularea nu costă nimic.',
    imagini: 'Imaginile sunt ilustrative și nu arată pacienți tratați la cabinet.'
  }
}
