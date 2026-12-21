import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { LuxuryWatchEmblem } from './Icons';

const NAV_ITEMS = [
  { key: 'home', label: 'Home' },
  { key: 'collection', label: 'Collection' },
  { key: 'about', label: 'Heritage' },
  { key: 'details', label: 'Details' },
  { key: 'contact', label: 'Contact' },
];

export function Navbar({ activePage, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleSelect = (key) => {
    setMenuOpen(false);
    onNavigate(key);
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <button
            className="navbar__brand"
            onClick={() => handleSelect('home')}
            aria-label="LUXURY WATCH Home"
          >
            <LuxuryWatchEmblem size={36} />
            <span className="navbar__brand-text">
              <span className="navbar__brand-name">LUXURY WATCH</span>
              <span className="navbar__brand-sub">Geneva · Est. 1894</span>
            </span>
          </button>

          <nav aria-label="Primary navigation">
            <ul className="navbar__links">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  activePage === item.key ||
                  (item.key === 'details' && activePage === 'watch-detail');
                return (
                  <li key={item.key}>
                    <button
                      className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                      onClick={() => handleSelect(item.key)}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            className="btn-outline-gold navbar__cta"
            onClick={() => handleSelect('contact')}
          >
            Private Inquiry
          </button>

          <button
            className="navbar__toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`}>
        <LuxuryWatchEmblem size={46} />
        {NAV_ITEMS.map((item) => {
          const isActive =
            activePage === item.key ||
            (item.key === 'details' && activePage === 'watch-detail');
          return (
            <button
              key={item.key}
              className={`mobile-menu__link ${isActive ? 'mobile-menu__link--active' : ''}`}
              onClick={() => handleSelect(item.key)}
            >
              {item.label}
            </button>
          );
        })}
        <button
          className="btn-gold"
          style={{ marginTop: 12 }}
          onClick={() => handleSelect('contact')}
        >
          Book Private Viewing
        </button>
        <div className="mobile-menu__meta">
          Rue du Rhône 42 · Geneva · Switzerland
        </div>
      </div>
    </>
  );
}
