'use client';

import Header from './Header';
import { About, Hero, Services, Team } from './Sections1';
import { Booking } from './Sections2';
import { Animatii } from './motion';
import { Blog, Cta, Faq, Footer, Pricing } from './Sections3';

export default function Acasa() {
  return (
    <div className="flex min-h-screen flex-col">
      <a className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3" href="#continut">Sari la conținut</a>
      <Header />
      <main id="continut" className="flex-1">
        {/* intrarea nu ascunde textul, ca pagina să se vadă imediat */}
        <div className="intrare">
          <Hero />
          <About />
          <Services />
          <Team />
          <Booking />
          <Pricing />
          <Blog />
          <Faq />
          <Cta />
          <Footer />
        </div>
        <Animatii />
      </main>
    </div>
  );
}
