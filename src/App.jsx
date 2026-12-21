import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { CollectionPage } from './pages/CollectionPage';
import { AboutPage } from './pages/AboutPage';
import { WatchDetailPage } from './pages/WatchDetailPage';
import { ContactPage } from './pages/ContactPage';
import { WATCHES } from './data/watches';

function parseHash() {
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  if (!hash || hash === 'home') return { page: 'home', slug: WATCHES[0].slug };
  if (hash === 'collection') return { page: 'collection', slug: WATCHES[0].slug };
  if (hash === 'about' || hash === 'heritage') return { page: 'about', slug: WATCHES[0].slug };
  if (hash === 'contact') return { page: 'contact', slug: WATCHES[0].slug };
  if (hash.startsWith('watch/')) {
    const slug = hash.slice(6);
    const exists = WATCHES.some((w) => w.slug === slug);
    return { page: 'watch-detail', slug: exists ? slug : WATCHES[0].slug };
  }
  if (hash === 'details') {
    return { page: 'watch-detail', slug: WATCHES[0].slug };
  }
  return { page: 'home', slug: WATCHES[0].slug };
}

export function App() {
  const initial = parseHash();
  const [activePage, setActivePage] = useState(initial.page);
  const [selectedSlug, setSelectedSlug] = useState(initial.slug);
  const [prefilledWatch, setPrefilledWatch] = useState('');

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash();
      setActivePage(next.page);
      setSelectedSlug(next.slug);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const titles = {
      home: 'LUXURY WATCH — Timeless Elegance. Unmatched Precision.',
      collection: 'Watch Collection — LUXURY WATCH',
      about: 'Brand Heritage — LUXURY WATCH',
      'watch-detail': `${WATCHES.find((w) => w.slug === selectedSlug)?.modelTitle || 'Watch Details'} — LUXURY WATCH`,
      contact: 'Private Concierge — LUXURY WATCH',
    };
    document.title = titles[activePage] || titles.home;
  }, [activePage, selectedSlug]);

  const navigate = (pageKey) => {
    if (pageKey === 'details') {
      window.location.hash = `/watch/${selectedSlug}`;
    } else if (pageKey === 'home') {
      window.location.hash = '/';
    } else {
      window.location.hash = `/${pageKey}`;
    }
    setActivePage(pageKey === 'details' ? 'watch-detail' : pageKey);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const exploreWatch = (slug) => {
    setSelectedSlug(slug);
    window.location.hash = `/watch/${slug}`;
    setActivePage('watch-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInquire = (modelTitle) => {
    setPrefilledWatch(modelTitle);
    window.location.hash = '/contact';
    setActivePage('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="top" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar activePage={activePage} onNavigate={navigate} />

      <main style={{ flex: 1 }}>
        {activePage === 'home' && (
          <HomePage onNavigate={navigate} onExploreWatch={exploreWatch} />
        )}
        {activePage === 'collection' && (
          <CollectionPage onExploreWatch={exploreWatch} onNavigate={navigate} />
        )}
        {activePage === 'about' && <AboutPage onNavigate={navigate} />}
        {activePage === 'watch-detail' && (
          <WatchDetailPage
            watchSlug={selectedSlug}
            onSelectWatch={exploreWatch}
            onNavigate={navigate}
            onInquire={handleInquire}
          />
        )}
        {activePage === 'contact' && (
          <ContactPage prefilledWatch={prefilledWatch} />
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}

export default App;
