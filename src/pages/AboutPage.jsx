import React from 'react';
import { Award, Compass, Gem, ShieldCheck, ArrowRight } from 'lucide-react';
import { ABOUT_MEDIA, BRAND_PILLARS, HERITAGE_TIMELINE } from '../data/watches';
import { useReveal } from '../hooks/useReveal';

const PILLAR_ICONS = [Compass, Award, Gem, ShieldCheck];

export function AboutPage({ onNavigate }) {
  useReveal('about');

  return (
    <div className="page-transition">
      <section className="page-hero">
        <div className="container">
          <div className="page-hero__inner page-hero__inner--center">
            <span className="eyebrow eyebrow-centered">Brand Heritage</span>
            <h1 className="heading-xl page-hero__title">
              More Than A Watch.
              <br />
              <span className="text-gold-light">It’s A Legacy.</span>
            </h1>
            <p className="page-hero__desc">
              Since 1894, LUXURY WATCH has practiced unhurried Swiss horology —
              uniting mechanical mastery with sculptural restraint for collectors
              across the globe.
            </p>
          </div>
        </div>
      </section>

      {/* FULL-BLEED CINEMATIC ATELIER BANNER */}
      <div className="about-banner">
        <img
          src={ABOUT_MEDIA.watchmaker}
          alt="Master watchmaker inside the LUXURY WATCH Geneva atelier"
          className="about-banner__img"
        />
        <div className="about-banner__scrim" />
      </div>

      {/* PHILOSOPHY SPLIT */}
      <section className="section">
        <div className="container">
          <div className="split-editorial split-editorial--reverse">
            <div className="split-editorial__content reveal">
              <span className="eyebrow">Our Philosophy</span>
              <h2 className="heading-lg" style={{ marginTop: 16 }}>
                Perfection In Every Micron
              </h2>
              <p>
                A truly extraordinary wristwatch whispers rather than shouts.
                Every angle of our cases, every brushed grain across an 18K gold
                bridge, and every whisper-quiet sweep of a second hand is tuned
                for the discerning eye that notices what others overlook.
              </p>
              <p>
                Unlike mass-produced luxury icons, our annual output remains
                deliberately intimate. Each watch carries the hallmark of a single
                master watchmaker who assembles, regulates, and certifies the
                caliber from raw plate to final case seal.
              </p>
              <div style={{ marginTop: 30 }}>
                <button
                  className="btn-gold"
                  onClick={() => onNavigate('collection')}
                >
                  Explore Timepieces
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>

            <div className="split-editorial__frame reveal reveal-delay-1">
              <img
                src={ABOUT_MEDIA.gears}
                alt="Macro composition of champagne gold hands, applied indices, and domed sapphire crystal"
                className="split-editorial__img"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FOUR PILLARS */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-header section-header--center reveal">
            <span className="eyebrow eyebrow-centered">Savoir-Faire</span>
            <h2 className="heading-lg section-header__title">
              Four Pillars Of Mastery
            </h2>
          </div>

          <div className="pillars-grid">
            {BRAND_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <article
                  key={pillar.index}
                  className={`pillar-card reveal reveal-delay-${idx + 1}`}
                >
                  <div className="pillar-card__index">{pillar.index}</div>
                  <div className="pillar-card__icon">
                    <Icon size={24} strokeWidth={1.3} />
                  </div>
                  <h3 className="pillar-card__title">{pillar.title}</h3>
                  <p className="pillar-card__desc">{pillar.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* HERITAGE TIMELINE */}
      <section className="section">
        <div className="container">
          <div className="section-header reveal">
            <div className="section-header__copy">
              <span className="eyebrow">Chronicle</span>
              <h2 className="heading-lg section-header__title">
                A Century Of Milestones
              </h2>
            </div>
          </div>

          <div className="timeline">
            {HERITAGE_TIMELINE.map((entry, idx) => (
              <div
                key={entry.year}
                className={`timeline__row reveal reveal-delay-${(idx % 3) + 1}`}
              >
                <div className="timeline__year">{entry.year}</div>
                <div>
                  <h3 className="timeline__title">{entry.title}</h3>
                  <p className="timeline__desc">{entry.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CASEBACK ARTISTRY SPLIT */}
      <section className="section section--alt">
        <div className="container">
          <div className="split-editorial">
            <div className="split-editorial__frame reveal">
              <img
                src={ABOUT_MEDIA.movement}
                alt="Editorial portrait of an 18K champagne gold dress timepiece on the wrist"
                className="split-editorial__img"
                loading="lazy"
              />
            </div>

            <div className="split-editorial__content reveal reveal-delay-1">
              <span className="eyebrow">Sartorial Presence</span>
              <h2 className="heading-lg" style={{ marginTop: 16 }}>
                Worn Quietly, Remembered Always
              </h2>
              <p>
                Every silhouette is weighted and sculpted to slip effortlessly
                beneath a tailored cuff while commanding unmistakable presence in
                any room. From hand-stitched alligator leather to chamfered gold
                lugs, every touchpoint honors enduring taste.
              </p>
              <div style={{ marginTop: 32 }}>
                <button
                  className="btn-outline-gold"
                  onClick={() => onNavigate('contact')}
                >
                  Schedule Atelier Visit
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
