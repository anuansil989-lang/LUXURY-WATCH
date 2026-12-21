import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { WATCHES, WATCH_CATEGORIES } from '../data/watches';
import { WatchCard } from '../components/WatchCard';
import { useReveal } from '../hooks/useReveal';

export function CollectionPage({ onExploreWatch, onNavigate }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredWatches = useMemo(() => {
    if (selectedCategory === 'All') return WATCHES;
    return WATCHES.filter((w) => w.category === selectedCategory);
  }, [selectedCategory]);

  useReveal(`collection-${selectedCategory}`);

  return (
    <div className="page-transition">
      <section className="page-hero">
        <div className="container">
          <div className="page-hero__inner">
            <span className="eyebrow">Maison Portfolio</span>
            <h1 className="heading-xl page-hero__title">Watch Collection</h1>
            <p className="page-hero__desc">
              Explore six signature mechanical timepieces crafted in noble gold,
              platinum, brushed 904L steel, and stealth DLC titanium.
            </p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 56 }}>
        <div className="container">
          <div className="filter-bar">
            <div className="filter-tabs" role="tablist" aria-label="Filter watch collection">
              {WATCH_CATEGORIES.map((category) => (
                <button
                  key={category}
                  role="tab"
                  aria-selected={selectedCategory === category}
                  className={`filter-tab ${selectedCategory === category ? 'filter-tab--active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="filter-count">
              Showing {filteredWatches.length}{' '}
              {filteredWatches.length === 1 ? 'Timepiece' : 'Timepieces'}
            </div>
          </div>

          <div className="watch-grid">
            {filteredWatches.map((watch, index) => (
              <WatchCard
                key={watch.id}
                watch={watch}
                onExplore={onExploreWatch}
                delayClass={`reveal-delay-${(index % 3) + 1}`}
              />
            ))}
          </div>

          <div className="cta-band reveal" style={{ marginTop: 84 }}>
            <div className="cta-band__copy">
              <span className="eyebrow">Bespoke Commissions</span>
              <h2 className="heading-md" style={{ marginTop: 14 }}>
                Seeking A Rare Reference?
              </h2>
              <p>
                Our private client directors assist collectors with custom
                engravings, rare dial editions, and salon allocations worldwide.
              </p>
            </div>
            <button
              className="btn-outline-gold"
              onClick={() => onNavigate('contact')}
            >
              Inquire Privately
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
