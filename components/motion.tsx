'use client';

/* Animații la scroll pentru D DENT, fără librărie: aspectul este în app/globals.css, iar
   componenta Animatii (o singură dată pe pagină) pune clasa „vazut” când elementul ajunge pe ecran.
   - Reveal / RevealGroup: apariție cu ridicare, în cascadă.
   - SplitHeading: titlurile urcă cuvânt cu cuvânt dintr-o „mască”. Cu onLoad pornesc fără JavaScript.
   - CurtainImage: o cortină albastră se retrage, iar imaginea face zoom-out 1.3 → 1.
   - ScrollHighlight: textul misiunii se „aprinde” cuvânt cu cuvânt pe măsură ce derulezi.
   - ExpandOnScroll: banda pornește îngustă și se lărgește până la toată lățimea, cu parallax.
   Toate respectă „prefers-reduced-motion”, iar fără JavaScript conținutul rămâne vizibil. */
import { Children, createElement, useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { Img } from './ui';

const cssVars = (v: Record<string, string | number>) => v as CSSProperties;
const faraMiscare = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Așază pe rând secțiunile amânate din CSS, ca prima afișare să fie rapidă. La un link din pagină le așază pe toate odată. */
function aseaza() {
  const rest = [...document.querySelectorAll<HTMLElement>('.tarziu, .intrare > * + *')];
  let ceas = 0;
  const una = () => { rest.shift()?.classList.add('asezat'); if (rest.length) ceas = window.setTimeout(una, 100); };
  const toate = () => { clearTimeout(ceas); rest.splice(0).forEach((e) => e.classList.add('asezat')); };
  document.addEventListener('click', toate, { once: true, capture: true });
  if (location.hash.length > 1) {
    toate();
    document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ behavior: 'instant' });
  } else ceas = window.setTimeout(una, 100);
  return () => { clearTimeout(ceas); document.removeEventListener('click', toate, { capture: true }); };
}

/** Urmărește toate elementele cu data-anim. Valoarea este cât din element trebuie să fie pe ecran (0–1). */
export function Animatii() {
  useEffect(() => {
    const io = new IntersectionObserver((intrari) => {
      for (const { target, isIntersecting, intersectionRatio } of intrari) {
        if (!isIntersecting || intersectionRatio < Number((target as HTMLElement).dataset.anim)) continue;
        target.classList.add('vazut');
        io.unobserve(target);
      }
    }, { threshold: [0.15, 0.25, 0.3, 0.5] });
    document.querySelectorAll('[data-anim]').forEach((e) => io.observe(e));
    const opreste = aseaza();
    return () => { io.disconnect(); opreste(); };
  }, []);
  return null;
}

/** Cheamă pas(dreptunghi, înălțimea ecranului) la derulare, doar cât timp elementul este aproape de ecran. */
function useScrollStep(pas: (el: HTMLElement, r: DOMRect, vh: number) => void) {
  const ref = useRef<HTMLDivElement & HTMLHeadingElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || faraMiscare()) return;
    let cadru = 0;
    const ruleaza = () => { cadru = 0; pas(el, el.getBoundingClientRect(), window.innerHeight); };
    const cere = () => { cadru ||= requestAnimationFrame(ruleaza); };
    const io = new IntersectionObserver(([i]) => {
      const f = i.isIntersecting ? 'addEventListener' : 'removeEventListener';
      window[f]('scroll', cere, { passive: true });
      window[f]('resize', cere);
      if (i.isIntersecting) cere();
    }, { rootMargin: '20% 0px' });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(cadru);
      window.removeEventListener('scroll', cere);
      window.removeEventListener('resize', cere);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return ref;
}
const intre01 = (n: number) => Math.min(1, Math.max(0, n));

/* ---------- Reveal ---------- */
export function Reveal({ children, delay = 0, y = 32, className = '' }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return <div className={`apare ${className}`} data-anim="0.25" style={cssVars({ '--y': `${y}px`, '--d': `${delay}s` })}>{children}</div>;
}

/** Copiii apar unul după altul. Fiecare copil direct e învelit într-un element animat. */
export function RevealGroup({ children, className = '', itemClassName = '', stagger = 0.1, y = 40, as = 'div', itemAs = 'div' }: {
  children: ReactNode; className?: string; itemClassName?: string; stagger?: number; y?: number; as?: 'div' | 'ul'; itemAs?: 'div' | 'li';
}) {
  return createElement(as, { className: `grup ${className}`, 'data-anim': 0.15, style: cssVars({ '--y': `${y}px` }) },
    Children.toArray(children).map((c, i) => createElement(itemAs, { key: i, className: itemClassName, style: cssVars({ '--d': `${(i * stagger).toFixed(2)}s` }) }, c)));
}

/* ---------- Titluri cu mască ---------- */
export function SplitHeading({ text, className = '', as = 'h2', onLoad = false }: { text: string; className?: string; as?: 'h1' | 'h2'; onLoad?: boolean }) {
  const words = text.split(' ');
  return createElement(as, { className: `titlu ${onLoad ? 'la-incarcare' : ''} ${className}`, 'aria-label': text, 'data-anim': onLoad ? undefined : 0.5 },
    words.map((w, i) => (
      // pb/-mb lasă loc pentru diacriticele de jos (ș, ț) și literele cu „coadă”
      <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top">
        <span className="cuvant" style={cssVars({ '--d': `${(i * 0.06).toFixed(2)}s` })}>{w}</span>
        {i < words.length - 1 && '\u00A0'}
      </span>
    )));
}

/* ---------- Cortină + zoom pe imagini ---------- */
export function CurtainImage({ src, alt, sizes, className = '', imgClassName = '', delay = 0, from = 'left' }: {
  src: string; alt: string; sizes?: string; className?: string; imgClassName?: string; delay?: number; from?: 'left' | 'bottom';
}) {
  return (
    <div className={`cortina ${from === 'bottom' ? 'de-jos' : ''} relative overflow-hidden ${className}`} data-anim="0.3" style={cssVars({ '--d': `${delay}s` })}>
      <div className="absolute inset-0">
        <Img className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`} src={src} alt={alt} sizes={sizes} loading="lazy" />
      </div>
    </div>
  );
}

/* ---------- Text care se „aprinde” la scroll ---------- */
export function ScrollHighlight({ text, className = '' }: { text: string; className?: string }) {
  const words = text.split(' ');
  const ref = useScrollStep((el, r, vh) => {
    // 0 când partea de sus trece de 85% din ecran, 1 când partea de jos ajunge la 45%
    const p = intre01((0.85 * vh - r.top) / (0.4 * vh + r.height)) * el.children.length;
    for (let i = 0; i < el.children.length; i++) (el.children[i] as HTMLElement).style.opacity = String(0.15 + 0.85 * intre01(p - i));
  });
  return (
    <h2 ref={ref} className={`aprinde ${className}`} aria-label={text}>
      {words.map((w, i) => <span key={i} aria-hidden>{w}{i < words.length - 1 && ' '}</span>)}
    </h2>
  );
}

/* ---------- Bandă care se lărgește la scroll ---------- */
export function ExpandOnScroll({ children, background, className = '' }: { children: ReactNode; background: ReactNode; className?: string }) {
  const ref = useScrollStep((el, r, vh) => {
    const p = intre01((vh - r.top) / (0.8 * vh));
    el.style.clipPath = `inset(0 ${12 * (1 - p)}% round ${48 - 32 * p}px)`;
    const trecut = intre01((vh - r.top) / (vh + r.height));
    (el.firstElementChild as HTMLElement).style.transform = `translateY(${-8 + 16 * trecut}%)`;
  });
  return (
    <div ref={ref} className={`relative overflow-hidden rounded-2xl ${className}`}>
      <div className="absolute inset-x-0 -inset-y-[10%]">{background}</div>
      {children}
    </div>
  );
}
