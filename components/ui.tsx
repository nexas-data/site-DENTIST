'use client';

import { ArrowRightIcon } from '@phosphor-icons/react';
import { Fragment, type ComponentProps, type ReactNode } from 'react';
import { DE_COMPLETAT } from '../lib/content';
import latimi from '../lib/imagini.json';

const base =
  'inline-flex items-center justify-center gap-4 rounded-full font-ui font-medium transition-all duration-normal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';

const variants = {
  primary: 'bg-primary text-white hover:bg-primary-dark h-13 px-8 text-sm',
  dark: 'bg-foreground text-background hover:bg-foreground/90 h-11 px-6 text-sm',
  ghost: 'text-foreground hover:bg-foreground/5 h-13 px-8 text-sm',
  outline: 'border-2 border-primary text-primary hover:bg-primary/10 h-13 px-8 text-sm',
} as const;

export function btn(variant: keyof typeof variants, extra = '') {
  return `${base} ${variants[variant]} ${extra}`;
}

/** Buton-link cu săgeată (ca în șablon: „Text →”). */
export function ArrowButton({ href, children, variant = 'primary', className = '', onClick }: {
  href: string; children: ReactNode; variant?: keyof typeof variants; className?: string; onClick?: () => void;
}) {
  return (
    <a href={href} onClick={onClick} className={btn(variant, className)}>
      {children}
      <ArrowRightIcon size={20} weight="bold" aria-hidden />
    </a>
  );
}

/** Imagine cu variantele WebP făcute la build din public/images (scripts/imagini.mjs). O poză fără variante se încarcă direct. */
export function Img({ src, sizes = '(min-width: 768px) 50vw, 100vw', alt, ...rest }: ComponentProps<'img'> & { src: string; alt: string }) {
  const l = (latimi as Record<string, number[]>)[src];
  const srcSet = l?.map((w) => `${src.replace(/\.\w+$/, '')}-${w}.webp ${w}w`).join(', ');
  // loading și sizes înainte de src: altfel unele browsere pornesc descărcarea prea devreme
  return <img alt={alt} {...rest} sizes={srcSet && sizes} srcSet={srcSet} src={src} />;
}

/** Text din config.js: datele lipsă apar ca marcaj vizibil. */
export function Text({ children }: { children: string }) {
  return children.split(DE_COMPLETAT).map((t, i) => <Fragment key={i}>{i > 0 && <span className="de-completat">{DE_COMPLETAT}</span>}{t}</Fragment>);
}

/** Link de contact. Fără adresă (date lipsă) rămâne text simplu, ca să nu ducă nicăieri. */
export function ContactLink({ href, className, children, ...rest }: { href: string; className: string; children: ReactNode; 'aria-label'?: string }) {
  return href ? <a className={className} href={href} {...rest}>{children}</a> : <span className={className}>{children}</span>;
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`text-primary-dark text-xs font-ui font-semibold uppercase tracking-wide ${className}`}>{children}</div>;
}

export const H2 = 'text-4xl md:text-5xl lg:text-6xl font-heading leading-tight md:leading-tight lg:leading-tight tracking-tight text-foreground';

/** Marquee infinit (echivalent react-fast-marquee): două copii ale conținutului care se deplasează. */
export function Marquee({ children, animation, pauseOnHover = false, gradient }: {
  children: ReactNode; animation: string; pauseOnHover?: boolean; gradient?: { color: string; width: number };
}) {
  return (
    <div className={`marquee relative ${pauseOnHover ? 'pause-on-hover' : ''}`}>
      {gradient && (
        <>
          <div className="pointer-events-none absolute inset-y-0 left-0 z-[2]" style={{ width: gradient.width, background: `linear-gradient(to right, ${gradient.color}, transparent)` }} />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-[2]" style={{ width: gradient.width, background: `linear-gradient(to left, ${gradient.color}, transparent)` }} />
        </>
      )}
      <div className={`marquee-track ${animation}`}>{children}</div>
      <div className={`marquee-track ${animation}`} aria-hidden>{children}</div>
    </div>
  );
}
