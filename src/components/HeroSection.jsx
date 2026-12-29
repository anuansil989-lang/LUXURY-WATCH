import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_ASSET } from '../data/collection';

export function HeroSection({ isReady, onNavigate }) {
  const mediaRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    let pointerX = 0;
    let pointerY = 0;
    let scrollY = window.scrollY;
    let rafId = 0;

    const applyTransform = () => {
      if (mediaRef.current) {
        const clampedScroll = Math.min(scrollY, window.innerHeight);
        const scrollShift = clampedScroll * 0.14;
        const scale = 1 + clampedScroll * 0.00018;
        mediaRef.current.style.setProperty('--hero-px', `${pointerX.toFixed(2)}px`);
        mediaRef.current.style.setProperty(
          '--hero-py',
          `${(pointerY + scrollShift).toFixed(2)}px`
        );
        mediaRef.current.style.setProperty('--hero-scale', scale.toFixed(4));
      }
      rafId = 0;
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(applyTransform);
    };

    const onMouseMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      pointerX = -nx * 18;
      pointerY = -ny * 14;
      schedule();
    };

    const onScroll = () => {
      scrollY = window.scrollY;
      schedule();
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    schedule();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="home"
      className={`hero${isReady ? ' is-ready' : ''}`}
      aria-label="Dark Horology Hero Exhibition"
    >
      <div className="hero__stage" aria-hidden="true">
        <div ref={mediaRef} className="hero__media">
          <img
            src={HERO_ASSET.image}
            alt={HERO_ASSET.alt}
            className="hero__img"
            fetchPriority="high"
          />
        </div>
        <div className="hero__spotlight" />
        <div className="hero__sheen" />
      </div>

      <span className="hero__frame-line hero__frame-line--left" aria-hidden="true" />
      <span className="hero__frame-line hero__frame-line--right" aria-hidden="true" />

      <div className="container hero__content">
        <div className="hero__copy">
          <div className="hero__eyebrow-wrap">
            <span className="eyebrow">Dark Horology · The Art of Time</span>
          </div>

          <h1 className="hero__headline">
            <span className="hero__line-mask">
              <span className="hero__line">Time Is The</span>
            </span>
            <span className="hero__line-mask">
              <span className="hero__line">Ultimate</span>
            </span>
            <span className="hero__line-mask">
              <span className="hero__line hero__line--accent">Luxury.</span>
            </span>
          </h1>

          <div className="hero__divider" aria-hidden="true" />

          <p className="hero__sub">
            Beyond timekeeping. A statement of timeless sophistication.
          </p>

          <div className="hero__actions">
            <button
              type="button"
              className="btn-primary"
              data-cursor="EXPLORE"
              onClick={() => onNavigate('collections')}
            >
              <span>Discover the Collection</span>
              <ArrowRight size={14} />
            </button>
            <button
              type="button"
              className="btn-secondary"
              data-cursor="READ"
              onClick={() => onNavigate('story')}
            >
              <span>Explore Our Story</span>
            </button>
          </div>
        </div>
      </div>

      <div className="hero__vertical-tag" aria-label="Swiss-inspired precision">
        SWISS-INSPIRED PRECISION.
      </div>

      <div className="hero__bottom">
        <button
          type="button"
          className="hero__scroll-btn"
          onClick={() => onNavigate('collections')}
          aria-label="Scroll to Signature Collection"
        >
          <span className="hero__scroll-track" aria-hidden="true" />
          <span>Scroll To Enter</span>
        </button>

        <div className="hero__index" aria-hidden="true">
          I <span>/ IV</span>
        </div>
      </div>
    </section>
  );
}
