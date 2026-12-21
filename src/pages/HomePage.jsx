import React from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { HERO_MEDIA, ABOUT_MEDIA, WATCHES } from '../data/watches';
import { WatchCard } from '../components/WatchCard';
import { useReveal } from '../hooks/useReveal';

export function HomePage({ onNavigate, onExploreWatch }) {
  useReveal('home');
  const featured = WATCHES.slice(0, 3);

  const scrollToShowcase = () => {
    const el = document.getElementById('signature-showcase');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="page-transition">
      {/* FULL-SCREEN CINEMATIC HERO */}
      <section className="hero" aria-label="Luxury Watch Hero">
        <div className="hero__media">
          <img
            src={HERO_MEDIA.image}
            alt={HERO_MEDIA.alt}
            className="hero__image"
          />
        </div>
        <div className="hero__scrim" />

        <div className="container hero__content">
          <div className="hero__copy">
            <div className="hero__brand-tag">
              <span className="eyebrow">LUXURY WATCH · GENEVA</span>
            </div>

            <h1 className="heading-xl hero__title">
              Timeless Elegance.
              <span className="hero__title-accent">Unmatched Precision.</span>
            </h1>

            <p className="lead hero__subtitle">
              Where craftsmanship meets timeless luxury.
            </p>

            <div className="hero__actions">
              <button
                className="btn-gold"
                onClick={() => onNavigate('collection')}
              >
                Explore Collection
                <ArrowRight size={15} />
              </button>
              <button
                className="btn-outline-gold"
                onClick={() => onNavigate('about')}
              >
                Our Heritage
              </button>
            </div>
          </div>
        </div>

        <button
          className="hero__scroll"
          onClick={scrollToShowcase}
          aria-label="Scroll to signature collection"
        >
          <span className="hero__scroll-label">Discover</span>
          <span className="hero__scroll-line" />
          <ArrowDown size={13} color="#C6A15B" />
        </button>

        <div className="hero__metrics">
          <div>
            <div className="hero__metric-val">1894</div>
            <div className="hero__metric-label">Founded in Geneva</div>
          </div>
          <div>
            <div className="hero__metric-val">346</div>
            <div className="hero__metric-label">Hand-Finished Parts</div>
          </div>
          <div>
            <div className="hero__metric-val">1,800</div>
            <div className="hero__metric-label">Annual Production</div>
          </div>
        </div>
      </section>

      {/* MAISON PILLARS STRIP */}
      <section className="maison-strip">
        <div className="container">
          <div className="maison-strip__grid">
            <div className="maison-strip__item reveal">
              <div className="maison-strip__num">01</div>
              <div className="maison-strip__label">Swiss Certified</div>
              <div className="maison-strip__sub">Six-position chronometer rating</div>
            </div>
            <div className="maison-strip__item reveal reveal-delay-1">
              <div className="maison-strip__num">18K</div>
              <div className="maison-strip__label">Noble Alloys</div>
              <div className="maison-strip__sub">Proprietary champagne & rose gold</div>
            </div>
            <div className="maison-strip__item reveal reveal-delay-2">
              <div className="maison-strip__num">80h</div>
              <div className="maison-strip__label">Power Reserve</div>
              <div className="maison-strip__sub">Twin-barrel automatic architecture</div>
            </div>
            <div className="maison-strip__item reveal reveal-delay-3">
              <div className="maison-strip__num">∞</div>
              <div className="maison-strip__label">Heirloom Service</div>
              <div className="maison-strip__sub">Lifetime Geneva atelier care</div>
            </div>
          </div>
        </div>
      </section>

      {/* SIGNATURE TIMEPIECES PREVIEW */}
      <section className="section" id="signature-showcase">
        <div className="container">
          <div className="section-header reveal">
            <div className="section-header__copy">
              <span className="eyebrow">Signature Icons</span>
              <h2 className="heading-lg section-header__title">
                Curated Creations
              </h2>
              <p className="section-header__desc">
                Six distinctive silhouettes uniting noble metallurgy, hand-turned
                dials, and enduring mechanical purity.
              </p>
            </div>
            <button
              className="btn-text-gold"
              onClick={() => onNavigate('collection')}
            >
              View All Six Timepieces
              <ArrowRight size={15} />
            </button>
          </div>

          <div className="watch-grid">
            {featured.map((watch, idx) => (
              <WatchCard
                key={watch.id}
                watch={watch}
                onExplore={onExploreWatch}
                delayClass={`reveal-delay-${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* EDITORIAL STORY SPLIT */}
      <section className="section section--alt">
        <div className="container">
          <div className="split-editorial">
            <div className="split-editorial__frame reveal">
              <img
                src={ABOUT_MEDIA.watchmaker}
                alt="Master watchmaker assembling a gold mechanical movement in Geneva"
                className="split-editorial__img"
                loading="lazy"
              />
            </div>

            <div className="split-editorial__content reveal reveal-delay-1">
              <span className="eyebrow">The Atelier</span>
              <h2 className="heading-lg" style={{ marginTop: 18 }}>
                More Than A Watch.
                <br />
                <span className="text-gold-light">It’s A Legacy.</span>
              </h2>
              <p>
                Inside our quiet Rue du Rhône workshops, master horologists spend
                months shaping, beveling, and balancing every micro-component by
                hand. True luxury is never hurried — it is measured in patient
                generations.
              </p>
              <p>
                From hand-lacquered obsidian dials to solid 18K oscillating
                rotors, every creation carries the quiet signature of its maker.
              </p>
              <div style={{ marginTop: 34 }}>
                <button
                  className="btn-outline-gold"
                  onClick={() => onNavigate('about')}
                >
                  Discover Our Story
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL QUOTE */}
      <section className="section">
        <div className="container">
          <div className="quote-band reveal">
            <div className="divider-gold-center" />
            <blockquote className="quote-band__text">
              “We do not build timepieces to chase the passing hour. We forge
              instruments worthy of every milestone a family remembers.”
            </blockquote>
            <cite className="quote-band__cite">
              — Henri Laurent, Founder · Geneva 1894
            </cite>
          </div>
        </div>
      </section>

      {/* PRIVATE CONCIERGE CTA */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-band reveal">
            <div className="cta-band__copy">
              <span className="eyebrow">Private Salon</span>
              <h2 className="heading-md" style={{ marginTop: 16 }}>
                Request A Private Viewing
              </h2>
              <p>
                Speak discreetly with our Geneva concierge to arrange an intimate
                appointment or inquire about limited collector allocations.
              </p>
            </div>
            <button
              className="btn-gold"
              onClick={() => onNavigate('contact')}
            >
              Contact Concierge
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
