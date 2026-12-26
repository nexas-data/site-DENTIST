'use client';

import { CalendarBlankIcon, ClockIcon, EnvelopeIcon, PhoneIcon, UserIcon, WhatsappLogoIcon } from '@phosphor-icons/react';
import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { SERVICE_ITEMS, useContent } from '../lib/content';
import { btn, Eyebrow, H2 } from './ui';
import { CurtainImage, Reveal, SplitHeading } from './motion';

/* 8. PROGRAMARE */
const input = 'w-full py-3 rounded-lg bg-foreground/5 border border-foreground/45 text-foreground placeholder:text-foreground/65 font-body text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-fast';

function Field({ id, label, icon, optional, children, top }: { id: string; label: string; icon?: ReactNode; optional?: boolean; children: ReactNode; top?: boolean }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-body text-xs uppercase text-foreground">
        {label}
        {optional ? <span className="text-foreground/75"> (opțional)</span> : <span className="ml-0.5 text-primary">*</span>}
      </label>
      <div className="relative">
        {icon && <span className={`pointer-events-none absolute left-3 text-foreground/65 ${top ? 'top-3' : 'top-1/2 -translate-y-1/2'}`}>{icon}</span>}
        {children}
      </div>
    </div>
  );
}

const azi = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Bucharest' }).format(new Date());

export function Booking() {
  const { BOOKING, site } = useContent();
  const [stare, setStare] = useState<'gol' | 'trimite' | 'reusit' | 'esuat'>('gol');
  const [eroare, setEroare] = useState('');
  const [min, setMin] = useState('');
  const [wa, setWa] = useState('');
  const [politica, setPolitica] = useState('confidentialitate.html');
  useEffect(() => { setMin(azi()); setPolitica(window.COMUN.pagina('confidentialitate.html')); }, []);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (stare === 'trimite') return;
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (!window.COMUN.telefonValid(d.phone)) {
      setEroare('Scrie un număr de telefon corect, ca să te putem suna.');
      form.querySelector<HTMLInputElement>('#phone')?.focus();
      return;
    }
    if (d.date < azi()) {
      setEroare('Alege o zi de azi înainte.');
      form.querySelector<HTMLInputElement>('#date')?.focus();
      return;
    }
    setEroare('');
    setStare('trimite');
    const campuri = { Nume: d.name.trim(), Telefon: d.phone.trim(), 'E-mail': d.email.trim(), Serviciu: d.service, Data: d.date.split('-').reverse().join('.'), Ora: d.time };
    const ok = await window.COMUN.trimite(campuri, d.website);
    setStare(ok ? 'reusit' : 'esuat');
    if (ok) form.reset();
    else if (site.whatsapp) setWa(window.COMUN.wa('Bună ziua! Aș dori o programare.\n' + window.COMUN.text(campuri)));
  };

  return (
    <section id="programare" className="relative overflow-hidden bg-background-tertiary py-20 md:py-24 lg:py-32">
      <div className="container mx-auto">
        <div className="mb-12 flex flex-col justify-between gap-4 lg:mb-16 lg:flex-row lg:items-end">
          <div>
            <Reveal><Eyebrow>{BOOKING.eyebrow}</Eyebrow></Reveal>
            <SplitHeading text={BOOKING.title} className={`mt-4 max-w-md ${H2}`} />
          </div>
          <Reveal delay={0.15}><p className="max-w-md font-body text-base leading-relaxed text-foreground/75">{BOOKING.text}</p></Reveal>
        </div>
        <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-0">
          <div className="relative z-10 order-2 mx-0 -mt-16 flex items-center sm:mx-6 sm:-mt-24 lg:order-1 lg:-mr-12 lg:mx-0 lg:mt-0 lg:py-8">
            <Reveal className="w-full rounded-2xl border border-foreground/5 bg-background p-6 sm:p-8 lg:p-10" y={60} delay={0.2}>
              <form className="space-y-5" onSubmit={onSubmit} aria-label="Formular de programare">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field id="name" label="Nume" icon={<UserIcon size={16} aria-hidden />}>
                    <input className={`${input} pl-10 pr-4`} type="text" id="name" name="name" required maxLength={80} autoComplete="name" />
                  </Field>
                  <Field id="phone" label="Telefon" icon={<PhoneIcon size={16} aria-hidden />}>
                    <input className={`${input} pl-10 pr-4`} type="tel" inputMode="tel" placeholder="07xx xxx xxx" id="phone" name="phone" required maxLength={20} autoComplete="tel" aria-describedby={eroare ? 'eroare-form' : undefined} />
                  </Field>
                </div>
                <Field id="email" label="E-mail" optional icon={<EnvelopeIcon size={16} aria-hidden />}>
                  <input className={`${input} pl-10 pr-4`} type="email" id="email" name="email" maxLength={120} autoComplete="email" />
                </Field>
                <Field id="service" label="Serviciu">
                  <select className={`${input} cursor-pointer px-4`} id="service" name="service" required defaultValue="">
                    <option value="" disabled>Alege serviciul</option>
                    <option>Consultație</option>
                    {SERVICE_ITEMS.map((s) => <option key={s.title}>{s.title}</option>)}
                  </select>
                </Field>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field id="date" label="Ziua preferată" icon={<CalendarBlankIcon size={16} aria-hidden />}>
                    <input className={`${input} min-h-[50px] appearance-none pl-10 pr-4`} type="date" id="date" name="date" required min={min} />
                  </Field>
                  <Field id="time" label="Ora preferată" icon={<ClockIcon size={16} aria-hidden />}>
                    <select className={`${input} cursor-pointer pl-10 pr-4`} id="time" name="time" required defaultValue="">
                      <option value="" disabled>Alege ora</option>
                      {BOOKING.times.map((t) => <option key={t}>{t}</option>)}
                    </select>
                  </Field>
                </div>
                <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden><label>Nu completa <input name="website" tabIndex={-1} autoComplete="off" /></label></div>
                {eroare && <p id="eroare-form" role="alert" className="font-body text-sm font-medium text-[#b42318]">{eroare}</p>}
                <button className={btn('primary', 'w-full')} type="submit" disabled={!min || stare === 'trimite'}>{stare === 'trimite' ? 'Se trimite…' : 'Trimite cererea'}</button>
                <div role="status">
                  {stare === 'reusit' && <p className="rounded-lg bg-primary/10 p-4 font-body text-sm text-primary-dark">{window.COMUN.mesajReusit}</p>}
                  {stare === 'esuat' && <p className="rounded-lg bg-[#fdecea] p-4 font-body text-sm text-[#8f1d14]">{window.COMUN.mesajEsuat}</p>}
                </div>
                {wa && stare === 'esuat' && <a className={btn('outline', 'w-full')} href={wa} target="_blank" rel="noopener"><WhatsappLogoIcon size={20} aria-hidden />Trimite pe WhatsApp</a>}
                <p className="font-body text-sm text-foreground/75">Nu scrie diagnostice sau alte detalii medicale. Folosim datele doar pentru programare: <a className="underline underline-offset-2 hover:text-primary" href={politica}>Politica de confidențialitate</a>.</p>
              </form>
            </Reveal>
          </div>
          <CurtainImage src={BOOKING.image.src} alt={BOOKING.image.alt} className="order-1 h-[300px] rounded-2xl sm:h-[400px] lg:order-2 lg:-my-2 lg:h-auto" />
        </div>
      </div>
    </section>
  );
}
