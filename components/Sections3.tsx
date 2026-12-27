'use client';

import { ArrowRightIcon, EnvelopeIcon, FacebookLogoIcon, InstagramLogoIcon, MapPinIcon, MinusIcon, PhoneIcon, PlusIcon, SparkleIcon } from '@phosphor-icons/react';
import { useEffect, useRef, useState } from 'react';
import { ARTICLES } from '../lib/articles';
import { SERVICE_ITEMS, useContent } from '../lib/content';
import { Logo } from './Header';
import { PhoneButton } from './Sections1';
import { ArrowButton, ContactLink, Eyebrow, H2, Text } from './ui';
import { CurtainImage, Reveal, RevealGroup, SplitHeading } from './motion';

/* 9. TARIFE */
export function Pricing() {
  const { PRICING } = useContent();
  return (
    <section id="tarife" className="relative overflow-hidden bg-background-secondary py-20 md:py-24 lg:py-32">
      <div className="container mx-auto grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-16">
        <div className="lg:col-span-2">
          <Reveal><Eyebrow>{PRICING.eyebrow}</Eyebrow></Reveal>
          <SplitHeading text={PRICING.title} className={`mt-4 ${H2}`} />
          <Reveal delay={0.15}><p className="mt-6 max-w-md font-body text-base leading-relaxed text-foreground/75">{PRICING.note}</p></Reveal>
          <Reveal delay={0.2} className="mt-8 hidden lg:block"><ArrowButton href="#programare">{PRICING.cta}</ArrowButton></Reveal>
        </div>
        <Reveal className="lg:col-span-3" y={40}>
          <dl className="rounded-2xl border border-border bg-background px-5 sm:px-8">
            {PRICING.rows.map(([nume, pret]) => (
              <div key={nume} className="flex items-baseline justify-between gap-6 border-b border-border py-5 last:border-0">
                <dt className="font-body text-base text-foreground">{nume}</dt>
                <dd className="shrink-0 font-heading text-xl text-foreground sm:text-2xl"><Text>{pret}</Text> lei</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal className="lg:hidden"><ArrowButton href="#programare">{PRICING.cta}</ArrowButton></Reveal>
      </div>
    </section>
  );
}

/* 10. ARTICOLE */
export function Blog() {
  const { BLOG } = useContent();
  return (
    <section id="articole" className="relative overflow-hidden bg-background-tertiary py-20 md:py-24 lg:py-32">
      <div className="container mx-auto">
        <div className="mb-12 lg:mb-16">
          <Reveal><Eyebrow>{BLOG.eyebrow}</Eyebrow></Reveal>
          <SplitHeading text={BLOG.title} className={`mt-4 ${H2}`} />
        </div>
        <RevealGroup className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" itemClassName="h-full" stagger={0.12}>
          {ARTICLES.map((b, i) => (
            <article key={b.slug} className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-background transition-all duration-normal hover:shadow-md">
              <CurtainImage src={b.image} alt="" delay={0.1 + i * 0.12} className="aspect-16/10" imgClassName="transition-transform duration-500 group-hover:scale-105" />
              <div className="flex grow flex-col p-5 sm:p-6">
                <p className="mb-3 font-body text-xs font-semibold uppercase text-primary-dark">{b.topic} · {b.read}</p>
                <h3 className="mb-2 font-heading text-2xl leading-snug text-foreground transition-colors duration-normal group-hover:text-primary">
                  <a className="after:absolute after:inset-0" href={`${b.slug}.html`}>{b.title}</a>
                </h3>
                <p className="mb-4 font-body text-sm leading-relaxed text-foreground/75">{b.excerpt}</p>
                <span className="mt-auto inline-flex items-center gap-2 font-body text-sm font-medium text-primary-dark" aria-hidden>{BLOG.link}<ArrowRightIcon size={16} weight="bold" /></span>
              </div>
            </article>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

/* 11. FAQ */
export function Faq() {
  const { FAQ } = useContent();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="intrebari" className="relative overflow-hidden bg-background-secondary pb-20 pt-20 md:pb-24 md:pt-24 lg:pb-32 lg:pt-32">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <CurtainImage src={FAQ.image.src} alt={FAQ.image.alt} from="bottom" className="order-2 h-[400px] rounded-2xl lg:order-1 lg:h-auto" />
          <div className="order-1 lg:order-2">
            <div className="mb-8 lg:mb-10">
              <Reveal><Eyebrow>{FAQ.eyebrow}</Eyebrow></Reveal>
              <SplitHeading text={FAQ.title} className={`mt-4 ${H2}`} />
            </div>
            <RevealGroup className="space-y-3" stagger={0.08} y={24}>
              {FAQ.items.map((f, i) => {
                const isOpen = open === i;
                return (
                  <div key={f.q} className={`rounded-xl border bg-background transition-all duration-300 ${isOpen ? 'border-primary' : 'border-border hover:border-primary/50'}`}>
                    <h3>
                      <button id={`faq-q-${i}`} aria-controls={`faq-a-${i}`} aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between gap-4 p-4 text-left sm:p-5">
                        <span className="font-heading text-base text-foreground sm:text-lg">{f.q}</span>
                        <div className="shrink-0 text-primary transition-colors duration-300">{isOpen ? <MinusIcon size={20} aria-hidden /> : <PlusIcon size={20} aria-hidden />}</div>
                      </button>
                    </h3>
                    <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className={`overflow-hidden transition-all duration-300 `} hidden={!isOpen}>
                      <div className="px-4 pb-4 sm:px-5 sm:pb-5">
                        <p className="font-body text-sm leading-relaxed text-foreground/70 sm:text-base"><Text>{f.a}</Text></p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 12. CTA */
export function Cta() {
  const { CTA } = useContent();
  return (
    <section className="relative overflow-hidden bg-background-secondary pb-20 md:pb-24 lg:pb-32">
      <div className="container mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-primary/10 to-background-secondary px-6 py-16 sm:px-8 lg:p-32">
          <div className="space-y-8 text-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-background py-1 pl-1 pr-4 font-ui text-xs font-semibold uppercase tracking-wide text-primary">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10"><SparkleIcon size={16} weight="fill" aria-hidden /></div>
                {CTA.eyebrow}
              </div>
              <SplitHeading text={CTA.title} className={`mx-auto max-w-3xl ${H2}`} />
              <Reveal delay={0.2}><p className="mx-auto max-w-2xl font-body text-lg leading-relaxed text-foreground/75">{CTA.text}</p></Reveal>
            </div>
            <Reveal delay={0.3} className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ArrowButton href="#programare">{CTA.button}</ArrowButton>
              <PhoneButton />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 13. FOOTER (bandă „Ne găsești și pe” + footer) */
export function Footer() {
  const { CONTACT, FOOTER, HOURS, SOCIAL, BRAND } = useContent();
  const legal = useRef<HTMLDivElement>(null);
  useEffect(() => window.COMUN.subsol(legal.current), []);
  const linkCls = 'inline-block py-1 text-sm font-medium text-foreground/75 transition-colors duration-fast hover:text-primary';
  const socials = [
    { href: SOCIAL.facebook, label: 'Facebook', Icon: FacebookLogoIcon },
    { href: SOCIAL.instagram, label: 'Instagram', Icon: InstagramLogoIcon },
  ].filter((x) => x.href);
  return (
    <>
      <section id="contact" className="relative overflow-hidden bg-primary">
        <div className="container mx-auto py-12">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:gap-6">
            <h2 className="font-heading text-xl text-white sm:text-2xl">{FOOTER.connect}</h2>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-8">
              {CONTACT.phoneDisplay && <ContactLink className="flex items-center gap-3 text-white transition-colors duration-normal hover:text-white/80" href={CONTACT.phoneHref}>
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10"><PhoneIcon size={16} weight="fill" aria-hidden /></div>
                <span className="font-heading text-xl"><Text>{CONTACT.phoneDisplay}</Text></span>
              </ContactLink>}
              {CONTACT.email && <ContactLink className="flex items-center gap-3 text-white transition-colors duration-normal hover:text-white/80" href={CONTACT.emailHref}>
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10"><EnvelopeIcon size={16} weight="fill" aria-hidden /></div>
                <span className="font-heading text-xl"><Text>{CONTACT.email}</Text></span>
              </ContactLink>}
            </div>
          </div>
        </div>
      </section>
      <footer className="bg-[#e8effe] text-foreground/70">
        <div className="container mx-auto px-4 py-12 lg:py-16">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="mb-4 flex items-center gap-2"><Logo /></div>
              <p className="mb-4 text-sm leading-relaxed text-foreground/75">{FOOTER.about}</p>
              <div className="flex gap-2">
                {socials.map(({ href, label, Icon }) => (
                  <a key={label} className="flex h-10 w-10 items-center justify-center rounded-full border border-transparent bg-background text-primary transition-all duration-fast hover:bg-primary hover:text-white" href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                    <Icon size={18} weight="fill" aria-hidden />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-4 font-heading text-xl text-foreground sm:text-2xl">{FOOTER.quickLinksTitle}</h3>
              <ul className="space-y-2">{FOOTER.quickLinks.map((l) => <li key={l.label}><a className={linkCls} href={l.href}>{l.label}</a></li>)}</ul>
            </div>
            <div>
              <h3 className="mb-4 font-heading text-xl text-foreground sm:text-2xl">{FOOTER.servicesTitle}</h3>
              <ul className="space-y-2">{SERVICE_ITEMS.map((s) => <li key={s.title}><a className={linkCls} href="#servicii">{s.title}</a></li>)}</ul>
            </div>
            <div>
              <h3 className="mb-4 font-heading text-xl text-foreground sm:text-2xl">{FOOTER.contactTitle}</h3>
              <ul className="space-y-3 text-sm font-medium text-foreground/75">
                {CONTACT.address && <li className="flex items-start gap-2"><MapPinIcon size={16} weight="fill" className="mt-0.5 shrink-0 text-primary" aria-hidden /><span><Text>{CONTACT.address}</Text></span></li>}
                {CONTACT.phoneDisplay && <li className="flex items-center gap-2"><PhoneIcon size={16} weight="fill" className="shrink-0 text-primary" aria-hidden /><ContactLink className="transition-colors duration-fast hover:text-primary" href={CONTACT.phoneHref}><Text>{CONTACT.phoneDisplay}</Text></ContactLink></li>}
                {CONTACT.email && <li className="flex items-center gap-2"><EnvelopeIcon size={16} weight="fill" className="shrink-0 text-primary" aria-hidden /><ContactLink className="transition-colors duration-fast hover:text-primary" href={CONTACT.emailHref}><Text>{CONTACT.email}</Text></ContactLink></li>}
              </ul>
              <div className="mt-6">
                <h4 className="mb-2 font-heading text-xl text-foreground sm:text-2xl">{FOOTER.hoursTitle}</h4>
                <p className="text-sm font-medium text-foreground/75">{HOURS.map((h, i) => <span key={h}><Text>{h}</Text>{i < HOURS.length - 1 && <br />}</span>)}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-foreground/10 bg-[#e1eafe]">
          <div className="container mx-auto px-4 py-6 text-sm text-foreground/80">
            <p>© {new Date().getFullYear()} {BRAND}</p>
            <div className="legal-links" ref={legal} />
          </div>
        </div>
      </footer>
    </>
  );
}
