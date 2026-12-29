import React, { useEffect, useState } from 'react';
import { BrandMark } from './BrandMark';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', num: '01' },
  { id: 'collections', label: 'Collections', num: '02' },
  { id: 'story', label: 'Our Story', num: '03' },
  { id: 'craftsmanship', label: 'Craftsmanship', num: '04' },
  { id: 'contact', label: 'Contact', num: '05' },
];

export function Navbar({ activeSection, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add('modal-open');
    } else {
      document.body.classList.remove('modal-open');
    }
    return () => document.body.classList.remove('modal-open');
  }, [menuOpen]);

  const handleLink = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className={`nav-shell${scrolled ? ' is-scrolled' : ''}`}>
        <nav className="nav-bar" aria-label="Primary Navigation">
          <a
            href="#home"
            className="nav-logo"
            onClick={(e) => handleLink(e, 'home')}
            aria-label="LUXURY WATCH Home"
          >
            <BrandMark className="nav-logo__mark" />
            <span className="nav-logo__text">LUXURY WATCH</span>
          </a>

          <ul className="nav-links">
            {NAV_ITEMS.map((item, idx) => (
              <li key={item.id} className="nav-links__item">
                {idx > 0 && (
                  <span className="nav-links__divider" aria-hidden="true" />
                )}
                <a
                  href={`#${item.id}`}
                  className={`nav-link${activeSection === item.id ? ' is-active' : ''}`}
                  onClick={(e) => handleLink(e, item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
            <span className="nav-toggle__lines" aria-hidden="true">
              <span
                style={{
                  transform: menuOpen ? 'translateY(3.5px) rotate(45deg)' : 'none',
                }}
              />
              <span
                style={{
                  transform: menuOpen ? 'translateY(-3.5px) rotate(-45deg)' : 'none',
                }}
              />
            </span>
          </button>
        </nav>
      </header>

      <div
        className={`mobile-menu${menuOpen ? ' is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <ul className="mobile-menu__list">
          {NAV_ITEMS.map((item) => (
            <li key={item.id} className="mobile-menu__item">
              <a
                href={`#${item.id}`}
                className={`mobile-menu__link${activeSection === item.id ? ' is-active' : ''}`}
                onClick={(e) => handleLink(e, item.id)}
                tabIndex={menuOpen ? 0 : -1}
              >
                <span>{item.label}</span>
                <span className="mobile-menu__num">{item.num}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mobile-menu__foot">Swiss-Inspired Precision</div>
      </div>
    </>
  );
}
