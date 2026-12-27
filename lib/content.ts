'use client';

// Textele site-ului. Datele clientului (nume, contact, echipă, tarife) sunt în public/config.js.
import { useEffect, useState } from 'react';
import initial from './site.json';

export type Site = Omit<typeof initial, 'program'> & { program: string[] };
type Comun = {
  marcaj(): Node | string; telHref(n: string): string; wa(t?: string): string; pagina(h: string): string; telefonValid(v: string): boolean;
  trimite(c: Record<string, string>, capcana?: string): Promise<boolean>; text(c: Record<string, string>): string;
  mesajReusit: string; mesajEsuat: string; subsol(e: Element | null): void;
};
declare global { interface Window { SITE: Site; COMUN: Comun } }

/** Apare în locul datelor lipsă, doar pe site-ul model. Componenta Text îl afișează ca marcaj. */
export const DE_COMPLETAT = '[DE COMPLETAT]';

const tel = (n: string) => 'tel:' + n.replace(/[^\d+]/g, '');

export const SERVICE_ITEMS = [
  { title: 'Estetică dentară', image: 'images/hero/home-marquee/02.jpg', icon: 'sparkle', text: 'Fațete, bonding și refaceri estetice, după ce discutăm ce îți dorești și ce se potrivește dinților tăi.' },
  { title: 'Implanturi dentare', image: 'images/clinic/white-tablet-computer.jpg', icon: 'kit', text: 'Înlocuim dinții lipsă. La consultație vedem pe radiografie dacă osul permite și îți spunem ce alternative ai.' },
  { title: 'Urgențe dentare', image: 'images/hero/home-marquee/01.jpg', icon: 'kit', text: 'Durere, dinte rupt sau plombă căzută. Sună-ne și căutăm prima oră liberă.' },
  { title: 'Ortodonție', image: 'images/hero/home-marquee/03.jpg', icon: 'smiley', text: 'Aparate fixe și gutiere transparente, pentru copii și adulți.' },
  { title: 'Prevenție', image: 'images/blog/healthy-teeth.jpg', icon: 'shield', text: 'Controale și igienizări regulate, ca problemele mici să fie găsite devreme.' },
  { title: 'Albire dentară', image: 'images/clinic/zambet.jpg', icon: 'sun', text: 'Verificăm întâi dinții și gingiile, apoi alegem metoda potrivită. Nuanța obținută diferă de la om la om.' },
] as const;

function build(s: Site) {
  const gol = s.model ? DE_COMPLETAT : '';
  const adresa = [s.adresa, s.oras].filter(Boolean).join(', ') || gol;
  const telefon = s.telefon || gol;
  const email = s.email || gol;
  const program = s.program.length || !gol ? s.program : [gol];
  const echipa = s.echipa.map((m) => ({ ...m, nume: m.nume || gol }));
  return {
    site: s,
    BRAND: s.nume,
    CONTACT: { phoneDisplay: telefon, phoneHref: s.telefon && tel(s.telefon), email, emailHref: s.email && `mailto:${s.email}`, address: adresa, weekdayHours: s.program[0] ?? (gol && `Program: ${gol}`) },
    HOURS: program,
    SOCIAL: { facebook: s.facebook, instagram: s.instagram },
    NAV: {
      links: [{ label: 'Acasă', href: '#acasa' }, { label: 'Despre noi', href: '#despre' }],
      services: { label: 'Servicii', items: SERVICE_ITEMS.map((i) => ({ label: i.title, href: '#servicii' })) },
      pages: {
        label: 'Informații',
        items: [
          { label: 'Echipa', href: '#echipa' },
          { label: 'Tarife', href: '#tarife' },
          { label: 'Articole', href: '#articole' },
          { label: 'Întrebări frecvente', href: '#intrebari' },
        ],
      },
      contact: { label: 'Contact', href: '#contact' },
      cta: 'Programează-te',
    },
    HERO: {
      eyebrow: 'CLINICĂ STOMATOLOGICĂ', title: 'Zâmbete sănătoase, fără grabă și fără emoții',
      subtitle: 'Îți explicăm fiecare pas, îți spunem costul înainte și alegem împreună tratamentul.',
      primary: 'Programează-te',
      images: [
        { src: 'images/hero/home-marquee/01.jpg', alt: 'Cabinet stomatologic' },
        { src: 'images/hero/home-marquee/02.jpg', alt: 'Unit dentar cu piese de mână' },
        { src: 'images/hero/home-marquee/03.jpg', alt: 'Model dentar și periuță de dinți' },
        { src: 'images/hero/home-marquee/04.jpg', alt: 'Tavă cu instrumente stomatologice' },
      ],
    },
    MISSION: {
      eyebrow: 'CUM LUCRĂM',
      text: 'Vrem să știi mereu ce urmează. De aceea întâi ascultăm, apoi îți arătăm ce am găsit și abia după aceea vorbim despre tratament.',
      name: echipa[0]?.nume ?? '', role: s.echipa[0]?.rol ?? '', avatar: s.echipa[0]?.imagine ?? '',
      images: [
        { src: 'images/clinic/white-tablet-computer.jpg', alt: 'Radiografie dentară panoramică' },
        { src: 'images/clinic/checking-woman-teeth.jpg', alt: 'Instrumente sterilizate lângă scaunul stomatologic' },
      ],
    },
    ABOUT: {
      eyebrow: 'DESPRE NOI', title: 'Un cabinet în care ai timp să întrebi',
      paragraphs: [
        'Prima întâlnire începe cu o discuție. Ne spui ce te supără, facem consultația și, dacă este nevoie, o radiografie. Îți arătăm pe ecran ce am găsit.',
        'Primești un plan de tratament cu pașii, costurile și alternativele. Îl iei acasă și hotărăști fără presiune. Tratăm adulți și copii, de la controale la lucrări mai complicate.',
      ],
      points: ['Plan de tratament scris', 'Costuri spuse înainte', 'Instrumente sterilizate pentru fiecare pacient', 'Radiografii digitale', 'Adulți și copii', 'Programări la ore fixe'],
      cta: 'Vezi serviciile',
      image: { src: 'images/clinic/dental-tool.jpg', alt: 'Model dentar și clepsidră pentru periajul de două minute' },
    },
    SERVICES: {
      eyebrow: 'SERVICII', title: 'De la primul control la tratamente complete', cta: 'Vezi tarifele', items: SERVICE_ITEMS, link: 'Programează o consultație',
      banner: { title: 'Te așteptăm la o consultație', image: 'images/clinic/video-thumbnail.jpg', alt: 'Recepția clinicii' },
    },
    TEAM: { eyebrow: 'ECHIPA', title: 'Medicii care te tratează', members: echipa },
    BOOKING: {
      eyebrow: 'PROGRAMARE', title: 'Alege ziua și ora',
      text: 'Trimite cererea, iar noi te sunăm ca să confirmăm. Programarea este valabilă după confirmare.',
      image: { src: 'images/clinic/dentist-checking.jpg', alt: 'Cabinet stomatologic' },
      times: s.ore,
    },
    PRICING: { eyebrow: 'TARIFE', title: 'Cât costă', rows: s.tarife.map(([nume, pret]) => [nume, pret || gol]).filter(([, pret]) => pret), note: 'Tarife orientative, în lei. Costul exact îl afli după consultație, în planul de tratament.', cta: 'Programează o consultație' },
    BLOG: { eyebrow: 'ARTICOLE', title: 'Pe înțelesul tuturor', link: 'Citește articolul' },
    FAQ: {
      eyebrow: 'ÎNTREBĂRI', title: 'Întrebări frecvente',
      image: { src: 'images/clinic/faq-image.jpg', alt: 'Unit dentar cu piese de mână' },
      items: [
        { q: 'Când sunteți deschiși?', a: program.length ? program.join('. ') + '.' : '' },
        { q: 'Unde vă găsesc?', a: adresa && `${adresa}. Dacă nu știi drumul, sună-ne${telefon && ` la ${telefon}`} și te îndrumăm.` },
        { q: 'Ce se întâmplă la prima vizită?', a: 'Discutăm, facem consultația și, dacă este nevoie, o radiografie. La final primești planul de tratament și costurile. Adu radiografiile recente și lista medicamentelor pe care le iei.' },
        { q: 'Primiți pacienți noi?', a: 'Da, adulți și copii. Trimite formularul sau sună-ne.' },
        { q: 'Mi-e teamă de dentist. Ce fac?', a: 'Spune-ne când te programezi. Mergem mai încet, îți explicăm ce facem și ne oprim oricând ridici mâna. Medicul discută cu tine și despre anestezie.' },
        { q: 'Pot plăti în rate?', a: 'La tratamentele mai lungi plătești pe etape, așa cum scrie în planul de tratament. Întreabă-ne la consultație.' },
      ].filter((i) => i.a),
    },
    CTA: { eyebrow: 'PRIMUL PAS', title: 'Hai să vedem de ce ai nevoie', text: 'O consultație îți spune clar ce merge bine, ce trebuie tratat și cât costă.', button: 'Programează-te' },
    FOOTER: {
      connect: 'Vorbește cu noi',
      about: 'Stomatologie pentru adulți și copii, cu plan de tratament și costuri spuse înainte.',
      quickLinksTitle: 'Pe site', servicesTitle: 'Servicii', contactTitle: 'Contact', hoursTitle: 'Program',
      quickLinks: [{ label: 'Acasă', href: '#acasa' }, { label: 'Despre noi', href: '#despre' }, { label: 'Tarife', href: '#tarife' }, { label: 'Articole', href: '#articole' }, { label: 'Programare', href: '#programare' }],
    },
  };
}

// Pagina construită folosește datele de la build; în browser se aplică imediat config.js.
const server = build(initial as Site);
// Dacă datele nu s-au schimbat de la build, pagina nu se mai desenează a doua oară (comun.js adaugă numeConfig).
const schimbat = () => window.SITE && JSON.stringify({ ...window.SITE, numeConfig: undefined }) !== JSON.stringify(initial);
let client: typeof server | null = null;
export function useContent() {
  // întâi datele de la build, ca pagina să se potrivească cu HTML-ul, apoi cele din config.js
  const [c, setC] = useState(server);
  useEffect(() => setC((client ??= schimbat() ? build(window.SITE) : server)), []);
  return c;
}
