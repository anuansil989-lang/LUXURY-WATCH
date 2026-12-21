import React, { useState } from 'react';
import { LuxuryWatchEmblem } from './Icons';

export function Footer({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setFeedback('Please enter a valid email address.');
      return;
    }
    setFeedback('Thank you. You are invited to receive private releases.');
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <button
              className="navbar__brand"
              onClick={() => onNavigate('home')}
              aria-label="LUXURY WATCH Home"
            >
              <LuxuryWatchEmblem size={38} />
              <span className="navbar__brand-text">
                <span className="navbar__brand-name">LUXURY WATCH</span>
                <span className="navbar__brand-sub">Haute Horlogerie</span>
              </span>
            </button>
            <p className="footer__desc">
              Handcrafted in Geneva since 1894. Each mechanical timepiece is
              individually assembled, regulated, and numbered to endure across
              generations.
            </p>
          </div>

          <div>
            <h4 className="footer__heading">Maison</h4>
            <ul className="footer__links">
              <li>
                <button className="footer__link" onClick={() => onNavigate('home')}>
                  Home
                </button>
              </li>
              <li>
                <button className="footer__link" onClick={() => onNavigate('collection')}>
                  Watch Collection
                </button>
              </li>
              <li>
                <button className="footer__link" onClick={() => onNavigate('about')}>
                  Brand Heritage
                </button>
              </li>
              <li>
                <button className="footer__link" onClick={() => onNavigate('details')}>
                  Timepiece Details
                </button>
              </li>
              <li>
                <button className="footer__link" onClick={() => onNavigate('contact')}>
                  Private Concierge
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer__heading">Global Salons</h4>
            <ul className="footer__links">
              <li className="text-muted" style={{ fontSize: '0.86rem' }}>
                Geneva · Rue du Rhône 42
              </li>
              <li className="text-muted" style={{ fontSize: '0.86rem' }}>
                Paris · Place Vendôme 18
              </li>
              <li className="text-muted" style={{ fontSize: '0.86rem' }}>
                London · New Bond Street 112
              </li>
              <li className="text-muted" style={{ fontSize: '0.86rem' }}>
                Dubai · Gate Village 05
              </li>
              <li className="text-muted" style={{ fontSize: '0.86rem' }}>
                Tokyo · Ginza Six
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer__heading">Private Journal</h4>
            <p className="text-muted" style={{ fontSize: '0.84rem', lineHeight: 1.7 }}>
              Receive discreet invitations to limited atelier editions and
              collector salons worldwide.
            </p>
            <form className="footer__newsletter" onSubmit={handleSubscribe} noValidate>
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (feedback) setFeedback('');
                }}
                aria-label="Email address for private journal"
              />
              <button type="submit">Join</button>
            </form>
            {feedback && <p className="footer__msg">{feedback}</p>}
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} LUXURY WATCH GENEVA. All Rights Reserved.</span>
          <span>Swiss Made · Certified Chronometer · Lifetime Warranty</span>
        </div>
      </div>
    </footer>
  );
}
