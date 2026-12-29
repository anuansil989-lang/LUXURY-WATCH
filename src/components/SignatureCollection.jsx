import React from 'react';
import { SIGNATURE_COLLECTION } from '../data/collection';

export function SignatureCollection({ onSelectWatch }) {
  return (
    <section
      id="collections"
      className="collection"
      aria-label="Signature Watch Collection"
    >
      <div className="container">
        <div className="section-intro">
          <div className="reveal">
            <span className="eyebrow">Signature Collection</span>
            <h2 className="serif-display section-intro__title">
              Four Studies In <em>Shadow &amp; Gold.</em>
            </h2>
          </div>

          <div className="section-intro__aside reveal reveal-delay-1">
            <p className="body-editorial">
              An intimate exhibition of four distinct silhouettes. Each piece is
              conceived with architectural restraint, luminous contrast, and
              enduring mechanical poise.
            </p>
          </div>
        </div>

        <div className="gold-rule" aria-hidden="true" />

        {SIGNATURE_COLLECTION.map((watch, idx) => {
          const isReverse = watch.layout === 'reverse';
          const proportionClass =
            idx % 2 === 0 ? 'watch-plate--tall' : 'watch-plate--wide';

          return (
            <React.Fragment key={watch.id}>
              <article
                className={`watch-plate ${isReverse ? 'watch-plate--reverse' : ''} ${proportionClass}`}
              >
                <div className="watch-plate__visual">
                  <div
                    className="watch-plate__frame img-reveal"
                    data-cursor="VIEW"
                    role="button"
                    tabIndex={0}
                    aria-label={`View monograph for ${watch.name}`}
                    onClick={() => onSelectWatch(watch)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectWatch(watch);
                      }
                    }}
                  >
                    <div className="img-reveal__inner">
                      <img
                        src={watch.image}
                        alt={watch.alt}
                        className="watch-plate__img"
                        loading="lazy"
                      />
                    </div>
                    <span className="watch-plate__ref-badge">{watch.ref}</span>
                  </div>
                </div>

                <div className="watch-plate__info reveal reveal-delay-1">
                  <div className="watch-plate__roman" aria-hidden="true">
                    {watch.roman}
                  </div>
                  <div className="watch-plate__category">{watch.category}</div>
                  <h3 className="watch-plate__name">{watch.name}</h3>

                  <div className="gold-rule-short watch-plate__rule" aria-hidden="true" />

                  <p className="body-editorial watch-plate__desc">
                    {watch.shortDescription}
                  </p>

                  <div className="watch-plate__meta">
                    <span className="watch-plate__price-label">Valuation</span>
                    <span className="watch-plate__price">{watch.price}</span>
                  </div>

                  <div className="watch-plate__action">
                    <button
                      type="button"
                      className="btn-editorial-link"
                      data-cursor="OPEN"
                      onClick={() => onSelectWatch(watch)}
                    >
                      <span>View Collection</span>
                      <span className="btn-editorial-link__line" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>

              {idx < SIGNATURE_COLLECTION.length - 1 && (
                <div className="gold-rule" aria-hidden="true" />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </section>
  );
}
