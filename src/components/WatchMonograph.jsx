import React, { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { SIGNATURE_COLLECTION } from '../data/collection';

export function WatchMonograph({ watch, onClose, onSelectWatch, onInquire }) {
  useEffect(() => {
    if (!watch) return undefined;

    document.body.classList.add('modal-open');
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [watch, onClose]);

  if (!watch) return null;

  return (
    <div
      className="monograph-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="monograph-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="monograph">
        <div className="monograph__top">
          <div className="monograph__crumb">
            Signature Collection · {watch.ref}
          </div>
          <button
            type="button"
            className="monograph__close"
            onClick={onClose}
            aria-label="Close timepiece details"
          >
            <span>Close</span>
            <X size={14} />
          </button>
        </div>

        <div className="monograph__grid">
          <div className="monograph__visual">
            <img src={watch.image} alt={watch.alt} />
          </div>

          <div>
            <div className="watch-plate__category">{watch.category}</div>
            <h2 id="monograph-title" className="monograph__title">
              {watch.name}
            </h2>
            <div className="monograph__tagline">{watch.tagline}</div>

            <p className="body-editorial monograph__desc">
              {watch.longDescription}
            </p>

            <div className="monograph__specs">
              {watch.specs.map((spec) => (
                <div key={spec.label} className="monograph__spec-row">
                  <span className="monograph__spec-label">{spec.label}</span>
                  <span className="monograph__spec-val">{spec.value}</span>
                </div>
              ))}
              <div className="monograph__spec-row">
                <span className="monograph__spec-label">Valuation</span>
                <span className="monograph__spec-val" style={{ color: '#C6A15B' }}>
                  {watch.price}
                </span>
              </div>
            </div>

            <div className="monograph__footer-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => onInquire(watch.name)}
              >
                <span>Inquire Privately</span>
                <ArrowRight size={14} />
              </button>
              <button type="button" className="btn-secondary" onClick={onClose}>
                <span>Return To Gallery</span>
              </button>
            </div>
          </div>
        </div>

        <div className="monograph__switch" aria-label="Switch timepiece">
          {SIGNATURE_COLLECTION.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`monograph__switch-btn${item.id === watch.id ? ' is-active' : ''}`}
              onClick={() => onSelectWatch(item)}
            >
              {item.roman}. {item.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
