import React from 'react';
import { ArrowRight } from 'lucide-react';

export function WatchCard({ watch, onExplore, delayClass = '' }) {
  return (
    <article className={`watch-card reveal ${delayClass}`}>
      <div
        className="watch-card__media"
        onClick={() => onExplore(watch.slug)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onExplore(watch.slug)}
        aria-label={`Explore ${watch.name}`}
      >
        <img
          src={watch.image}
          alt={watch.name}
          className="watch-card__img"
          loading="lazy"
        />
        <div className="watch-card__vignette" />
        <span className="watch-card__badge">{watch.badge}</span>
        <span className="watch-card__ref">{watch.reference}</span>
      </div>

      <div className="watch-card__body">
        <span className="watch-card__category">{watch.category}</span>
        <h3 className="watch-card__name">{watch.name}</h3>
        <p className="watch-card__desc">{watch.shortDescription}</p>

        <div className="watch-card__footer">
          <span className="watch-card__price">{watch.priceFormatted}</span>
          <button
            className="btn-text-gold"
            onClick={() => onExplore(watch.slug)}
          >
            Explore Details
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </article>
  );
}
