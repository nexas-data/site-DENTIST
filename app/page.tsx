'use client';

import { motion } from 'framer-motion';
import Header from '../components/Header';
import { About, Hero, Services, Team } from '../components/Sections1';
import { Booking } from '../components/Sections2';
import { Blog, Cta, Faq, Footer, Pricing } from '../components/Sections3';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <a className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3" href="#continut">Sari la conținut</a>
      <Header />
      <main id="continut" className="flex-1">
        {/* fade-in la încărcarea paginii, ca în șablon */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: 'easeOut' }}>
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
        </motion.div>
      </main>
    </div>
  );
}
