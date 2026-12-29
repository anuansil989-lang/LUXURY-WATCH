import React, { useState } from 'react';
import {
  CRAFTSMANSHIP_DISCIPLINES,
  CRAFT_TRIPTYCH,
} from '../data/collection';

export function CraftsmanshipSection() {
  const [activeId, setActiveId] = useState(CRAFTSMANSHIP_DISCIPLINES[0].id);

  const active =
    CRAFTSMANSHIP_DISCIPLINES.find((item) => item.id === activeId) ||
    CRAFTSMANSHIP_DISCIPLINES[0];

  return (
    <section
      id="craftsmanship"
      className="craft"
      aria-label="The Art of Craftsmanship"
    >
      <div className="container">
        <div className="craft__header">
          <div className="reveal">
            <span className="eyebrow">The Art of Craftsmanship</span>
            <h2 className="serif-display craft__title">
              Perfection Is Never <em>An Accident.</em>
            </h2>
          </div>

          <div className="craft__lead reveal reveal-delay-1">
            <p className="body-editorial">
              Every detail reflects a commitment to precision, craftsmanship and
              timeless design.
            </p>
          </div>
        </div>

        {/* Discipline Selector Tabs */}
        <div className="craft__tabs reveal" role="tablist" aria-label="Craftsmanship disciplines">
          {CRAFTSMANSHIP_DISCIPLINES.map((item) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`craft__tab${isActive ? ' is-active' : ''}`}
                onClick={() => setActiveId(item.id)}
              >
                <span>{item.label}</span>
                <span className="craft__tab-num">{item.num}</span>
              </button>
            );
          })}
        </div>

        {/* Featured Interactive Macro Stage */}
        <div className="craft__feature reveal">
          <div className="craft__feature-frame">
            <img
              key={active.id}
              src={active.image}
              alt={active.alt}
              className="craft__feature-img"
              loading="lazy"
            />
          </div>

          <div key={`copy-${active.id}`} className="craft__feature-copy">
            <div className="craft__feature-kicker">{active.kicker}</div>
            <h3 className="craft__feature-title">{active.title}</h3>
            <p className="body-editorial">{active.description}</p>

            <div className="craft__feature-metric">
              <strong>{active.metric}</strong>
              <span>{active.metricSub}</span>
            </div>
          </div>
        </div>

        {/* Supporting Macro Triptych */}
        <div className="craft__triptych">
          {CRAFT_TRIPTYCH.map((tile, idx) => (
            <button
              key={tile.title}
              type="button"
              className={`craft__tile reveal reveal-delay-${idx + 1}`}
              data-cursor="INSPECT"
              style={{ textAlign: 'left' }}
              onClick={() => setActiveId(tile.disciplineId)}
            >
              <div className="craft__tile-frame">
                <img
                  src={tile.image}
                  alt={tile.alt}
                  className="craft__tile-img"
                  loading="lazy"
                />
              </div>
              <div className="craft__tile-caption">
                <span className="craft__tile-title">{tile.title}</span>
                <span className="craft__tile-tag">{tile.tag}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
