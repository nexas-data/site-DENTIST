'use client';

import { ArrowLeftIcon } from '@phosphor-icons/react';
import { useEffect, useRef } from 'react';
import { ARTICLES } from '../lib/articles';
import { useContent } from '../lib/content';
import { Logo } from './Header';
import { ArrowButton, Img } from './ui';

export default function Articol({ slug }: { slug: string }) {
  const { BRAND } = useContent();
  const legal = useRef<HTMLDivElement>(null);
  useEffect(() => window.COMUN.subsol(legal.current), []);
  const a = ARTICLES.find((x) => x.slug === slug)!;
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="border-b border-foreground/10">
        <div className="container mx-auto flex items-center justify-between gap-4 py-4">
          <Logo href="index.html" />
          <a className="inline-flex items-center gap-2 py-3 font-body text-sm font-medium text-primary-dark hover:underline" href="index.html#articole"><ArrowLeftIcon size={16} aria-hidden />Toate articolele</a>
        </div>
      </header>
      <main className="flex-1 py-10 md:py-16">
        <article className="container mx-auto max-w-3xl">
          <p className="font-body text-xs font-semibold uppercase text-primary-dark">{a.topic} · {a.read}</p>
          <h1 className="mt-3 font-heading text-4xl leading-tight text-foreground md:text-5xl md:leading-tight">{a.title}</h1>
          <Img fetchPriority="high" sizes="(min-width: 768px) 736px, 100vw" className="mt-8 aspect-16/10 w-full rounded-2xl object-cover" src={a.image} alt={a.alt} />
          {a.body.map(([titlu, text]) => (
            <section key={titlu} className="mt-9">
              <h2 className="font-heading text-2xl text-foreground md:text-3xl">{titlu}</h2>
              <p className="mt-3 font-body text-lg leading-relaxed text-foreground/80">{text}</p>
            </section>
          ))}
          <p className="mt-10 rounded-xl bg-background-secondary p-5 font-body text-base text-foreground/80">Informații generale. Pentru cazul tău, vorbește cu medicul la consultație.</p>
          <div className="mt-8"><ArrowButton href="index.html#programare">Programează o consultație</ArrowButton></div>
        </article>
      </main>
      <footer className="bg-[#e1eafe]">
        <div className="container mx-auto px-4 py-6 font-body text-sm text-foreground/80"><p>© {new Date().getFullYear()} {BRAND}</p><div className="legal-links" ref={legal} /></div>
      </footer>
    </div>
  );
}
