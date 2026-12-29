import React, { useCallback, useState } from 'react';
import { IntroCurtain } from './components/IntroCurtain';
import { LuxuryCursor } from './components/LuxuryCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SignatureCollection } from './components/SignatureCollection';
import { BrandStorySection } from './components/BrandStorySection';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { LegacyBanner } from './components/LegacyBanner';
import { ContactFooter } from './components/ContactFooter';
import { WatchMonograph } from './components/WatchMonograph';
import { useActiveSection, useExhibitionMotion } from './hooks/useExhibition';

const SECTION_IDS = ['home', 'collections', 'story', 'craftsmanship', 'contact'];

export function App() {
  const [heroReady, setHeroReady] = useState(false);
  const [selectedWatch, setSelectedWatch] = useState(null);
  const [inquiryInterest, setInquiryInterest] = useState('');

  useExhibitionMotion();
  const activeSection = useActiveSection(SECTION_IDS);

  const handleIntroComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  const scrollToSection = useCallback((sectionId) => {
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleInquireFromMonograph = useCallback(
    (watchName) => {
      setSelectedWatch(null);
      setInquiryInterest(watchName);
      window.setTimeout(() => {
        scrollToSection('contact');
      }, 120);
    },
    [scrollToSection]
  );

  return (
    <>
      <div className="film-grain" aria-hidden="true" />
      <div className="scroll-progress" aria-hidden="true">
        <div className="scroll-progress__bar" />
      </div>

      <IntroCurtain onComplete={handleIntroComplete} />
      <LuxuryCursor />
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main>
        <HeroSection isReady={heroReady} onNavigate={scrollToSection} />
        <SignatureCollection onSelectWatch={setSelectedWatch} />
        <BrandStorySection />
        <CraftsmanshipSection />
        <LegacyBanner onExploreMore={() => scrollToSection('contact')} />
        <ContactFooter
          preselectedInterest={inquiryInterest}
          onNavigate={scrollToSection}
        />
      </main>

      <WatchMonograph
        watch={selectedWatch}
        onClose={() => setSelectedWatch(null)}
        onSelectWatch={setSelectedWatch}
        onInquire={handleInquireFromMonograph}
      />
    </>
  );
}

export default App;
