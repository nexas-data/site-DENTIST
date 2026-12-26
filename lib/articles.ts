// Articolele de pe site. Un articol nou se adaugă aici și primește singur pagina lui.
export const ARTICLES = [
  {
    slug: 'periaj-corect', title: 'Cum îți speli corect dinții', topic: 'Prevenție', read: '2 minute', image: 'images/blog/healthy-teeth.jpg', alt: 'Periuță de dinți și produse de igienă orală',
    excerpt: 'Două minute, de două ori pe zi, cu pastă cu fluor. Restul ține de cum ții periuța.',
    body: [
      ['Cât și când', 'Spală-te pe dinți de două ori pe zi, câte două minute. Periajul de seară contează cel mai mult, pentru că noaptea ai mai puțină salivă, iar ea te apără de carii.'],
      ['Cum ții periuța', 'Înclin-o spre gingie, la aproximativ 45 de grade, și fă mișcări scurte și blânde. Treci pe rând peste fața din afară, fața dinspre limbă și suprafața de mestecat. Dacă apeși tare, poți răni gingia și uza smalțul.'],
      ['Pasta de dinți', 'Folosește pastă cu fluor. La final scuipă excesul și nu clăti gura cu multă apă, ca fluorul să rămână pe dinți.'],
      ['Între dinți', 'Periuța nu ajunge între dinți. Folosește o dată pe zi ață dentară sau periuțe interdentare. Dacă gingiile sângerează mai mult de câteva zile, vino la un control.'],
      ['Periuța', 'Alege una cu peri moi și schimb-o la trei luni sau mai devreme, dacă perii s-au desfăcut.'],
    ],
  },
  {
    slug: 'implant-dentar', title: 'Ce să știi înainte de un implant dentar', topic: 'Implanturi', read: '3 minute', image: 'images/blog/dental-implants.jpg', alt: 'Model dentar folosit pentru explicarea unui implant',
    excerpt: 'Cui i se potrivește, cât durează și ce întrebări să pui la consultație.',
    body: [
      ['Ce este', 'Implantul este un șurub mic, de obicei din titan, pus în os în locul rădăcinii dintelui. Peste el se montează o coroană, partea care se vede.'],
      ['Cui i se potrivește', 'Ai nevoie de gingii sănătoase și de suficient os. Medicul verifică asta pe radiografie. Spune-i ce boli ai și ce medicamente iei, mai ales pentru diabet, osteoporoză sau subțierea sângelui.'],
      ['Cât durează', 'Osul are nevoie de timp ca să se prindă de implant, de regulă câteva luni. În această perioadă poți primi o lucrare provizorie.'],
      ['Ce riscuri există', 'Pot apărea infecții, vindecare lentă sau, mai rar, implantul nu se prinde. Fumatul și igiena slabă cresc riscul.'],
      ['Ce alternative ai', 'Puntea și proteza sunt alte variante. Întreabă care se potrivește cazului tău, cât costă fiecare și cum se îngrijește.'],
    ],
  },
  {
    slug: 'primul-control-copil', title: 'Când vine copilul prima dată la dentist', topic: 'Copii', read: '2 minute', image: 'images/blog/pediatric-dentistry.jpg', alt: 'Cabinet pregătit pentru consultația unui copil',
    excerpt: 'Cel mai bine pe la un an, chiar dacă nu îl doare nimic.',
    body: [
      ['Când', 'Primul control este recomandat după apariția primului dinte, cel târziu în jurul vârstei de un an. Vizita este scurtă: medicul se uită la dinți și îți arată cum să îi cureți.'],
      ['De ce atât de devreme', 'Cariile pot apărea și la dinții de lapte. Dacă dor sau se infectează, copilul mănâncă și doarme greu, iar dinții definitivi pot fi afectați.'],
      ['Cum îl pregătești', 'Spune-i simplu că doctorul îi numără dinții. Nu folosi cuvinte ca „doare” sau „injecție” și nu promite că nu va simți nimic.'],
      ['Acasă', 'Spală-i dinții de la primul dinte, cu foarte puțină pastă cu fluor: cât un bob de orez până la 3 ani, apoi cât un bob de mazăre. Evită biberonul cu lapte sau suc în timpul nopții.'],
    ],
  },
] as const;
