import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { LEGACY_ASSET } from '../data/collection';

export function LegacyBanner({ onExploreMore }) {
  const sectionRef = useRef(null);
  const mediaRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    let rafId = 0;

    const updateParallax = () => {
      if (sectionRef.current && mediaRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const vh = window.innerHeight;
        if (rect.bottom > 0 && rect.top < vh) {
          const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
          const shift = progress * -42;
          mediaRef.current.style.setProperty('--legacy-py', `${shift.toFixed(2)}px`);
        }
      }
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateParallax);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateParallax();

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="legacy"
      aria-label="Exclusive Watch Experience"
    >
      <div ref={mediaRef} className="legacy__media" aria-hidden="true">
        <img
          src={LEGACY_ASSET.image}
          alt={LEGACY_ASSET.alt}
          className="legacy__img"
          loading="lazy"
        />
      </div>
      <div className="legacy__glow" aria-hidden="true" />

      <div className="container">
        <div className="legacy__content reveal">
          <span className="eyebrow">Exclusive Watch Experience</span>
          <h2 className="serif-display legacy__title">
            Wear Your <em>Legacy.</em>
          </h2>
          <p className="body-editorial legacy__sub">
            Reserved for those who measure distinction not in volume, but in
            permanence, presence, and quiet mastery.
          </p>
          <div className="legacy__action">
            <button
              type="button"
              className="btn-primary"
              data-cursor="DISCOVER"
              onClick={onExploreMore}
            >
              <span>Explore More</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
