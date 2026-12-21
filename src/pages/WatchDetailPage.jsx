import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Maximize2,
  X,
  ShieldCheck,
} from 'lucide-react';
import { WATCHES } from '../data/watches';
import { useReveal } from '../hooks/useReveal';

export function WatchDetailPage({
  watchSlug,
  onSelectWatch,
  onNavigate,
  onInquire,
}) {
  const currentIndex = Math.max(
    0,
    WATCHES.findIndex((w) => w.slug === watchSlug)
  );
  const watch = WATCHES[currentIndex];
  const prevWatch = WATCHES[(currentIndex - 1 + WATCHES.length) % WATCHES.length];
  const nextWatch = WATCHES[(currentIndex + 1) % WATCHES.length];

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveImageIdx(0);
    setLightboxOpen(false);
  }, [watch.slug]);

  useReveal(`detail-${watch.slug}`);

  const activePhoto = watch.gallery[activeImageIdx] || watch.gallery[0];

  return (
    <div className="page-transition">
      <section className="detail-section">
        <div className="container">
          <button
            className="detail-breadcrumb"
            onClick={() => onNavigate('collection')}
          >
            <ArrowLeft size={14} />
            Back To Watch Collection
          </button>

          <div className="detail-layout">
            {/* MULTI-VIEW GALLERY */}
            <div className="detail-gallery">
              <div
                className="detail-gallery__stage"
                onClick={() => setLightboxOpen(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setLightboxOpen(true)}
                aria-label="Open full-screen watch photography"
              >
                <img
                  key={activePhoto.src}
                  src={activePhoto.src}
                  alt={`${watch.modelTitle} — ${activePhoto.label}`}
                  className="detail-gallery__img"
                />
                <span className="detail-gallery__zoom">
                  <Maximize2 size={12} />
                  Zoom View
                </span>
              </div>

              <div className="detail-gallery__thumbs">
                {watch.gallery.map((photo, idx) => (
                  <button
                    key={photo.label}
                    className={`detail-thumb ${idx === activeImageIdx ? 'detail-thumb--active' : ''}`}
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View ${photo.label}`}
                  >
                    <img src={photo.src} alt={photo.label} />
                    <span className="detail-thumb__label">{photo.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* PRODUCT INFORMATION */}
            <div className="detail-info">
              <div className="detail-info__ref">
                REF. {watch.reference} · {watch.category}
              </div>
              <h1 className="heading-lg detail-info__title">
                {watch.modelTitle}
              </h1>
              <p className="detail-info__subtitle">{watch.badge}</p>

              <div className="detail-info__price-row">
                <span className="detail-info__price">{watch.priceFormatted}</span>
                <span className="detail-info__availability">
                  {watch.availability}
                </span>
              </div>

              <p className="detail-info__desc">{watch.fullDescription}</p>

              <div className="detail-info__actions">
                <button
                  className="btn-gold"
                  onClick={() => onInquire(watch.modelTitle)}
                >
                  Request Private Allocation
                  <ArrowRight size={15} />
                </button>
                <button
                  className="btn-outline-gold"
                  onClick={() => onNavigate('contact')}
                >
                  Book Viewing
                </button>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  marginTop: 22,
                  color: '#A6A6A6',
                  fontSize: '0.78rem',
                  letterSpacing: '0.06em',
                }}
              >
                <ShieldCheck size={16} color="#C6A15B" />
                <span>Includes Geneva Seal Certificate &amp; Lifetime Servicing</span>
              </div>

              {/* Quick Switcher Across All 6 Timepieces */}
              <div className="detail-selector">
                <div className="detail-selector__label">Switch Timepiece</div>
                <div className="detail-selector__chips">
                  {WATCHES.map((item) => (
                    <button
                      key={item.id}
                      className={`watch-chip ${item.slug === watch.slug ? 'watch-chip--active' : ''}`}
                      onClick={() => onSelectWatch(item.slug)}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* SPECIFICATIONS & MATERIAL/MOVEMENT PANELS */}
          <div className="detail-panels">
            <div className="reveal">
              <span className="eyebrow">Technical Dossier</span>
              <h2 className="heading-md" style={{ marginTop: 14 }}>
                Specifications
              </h2>
              <div className="specs-table">
                {watch.specifications.map((spec) => (
                  <div className="specs-table__row" key={spec.key}>
                    <span className="specs-table__key">{spec.key}</span>
                    <span className="specs-table__val">{spec.val}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal reveal-delay-1">
              <div className="craft-box">
                <h3 className="craft-box__title">Material &amp; Finishing</h3>
                <p>{watch.materialDetail}</p>
              </div>

              <div className="craft-box">
                <h3 className="craft-box__title">Caliber &amp; Movement</h3>
                <p>{watch.movementDetail}</p>
              </div>

              <div className="craft-box">
                <h3 className="craft-box__title">Distinguishing Features</h3>
                <ul className="features-list">
                  {watch.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* PREV / NEXT WATCH NAVIGATION */}
          <div className="detail-nav-bar">
            <button
              className="detail-nav-btn"
              onClick={() => onSelectWatch(prevWatch.slug)}
            >
              <span className="detail-nav-btn__dir">
                <ArrowLeft size={13} />
                Previous Timepiece
              </span>
              <span className="detail-nav-btn__name">{prevWatch.name}</span>
            </button>

            <button
              className="detail-nav-btn detail-nav-btn--right"
              onClick={() => onSelectWatch(nextWatch.slug)}
            >
              <span className="detail-nav-btn__dir" style={{ justifyContent: 'flex-end' }}>
                Next Timepiece
                <ArrowRight size={13} />
              </span>
              <span className="detail-nav-btn__name">{nextWatch.name}</span>
            </button>
          </div>
        </div>
      </section>

      {lightboxOpen && (
        <div
          className="lightbox"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged watch photograph"
        >
          <button
            className="lightbox__close"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close zoom preview"
          >
            <X size={20} />
          </button>
          <img
            src={activePhoto.src}
            alt={`${watch.modelTitle} enlarged view`}
            className="lightbox__img"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
