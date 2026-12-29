import React from 'react';
import { STORY_ASSETS, STORY_PILLARS } from '../data/collection';

export function BrandStorySection() {
  return (
    <section
      id="story"
      className="story"
      aria-label="Our Story — Created To Outlast Time"
    >
      <div className="story__watermark" aria-hidden="true">
        HOROLOGY
      </div>

      <div className="container story__inner">
        <div className="story__head reveal">
          <span className="eyebrow">Our Story</span>
          <h2 className="serif-display story__title">
            Created To <em>Outlast Time.</em>
          </h2>
          <blockquote className="story__quote">
            “True sophistication never raises its voice. It lives in balanced
            proportion, quiet weight, and the conviction to endure.”
          </blockquote>
        </div>

        <div className="story__grid">
          <div className="story__col-left">
            <div className="story__frame-main img-reveal">
              <div className="img-reveal__inner">
                <img
                  src={STORY_ASSETS.primary}
                  alt={STORY_ASSETS.primaryAlt}
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          <div className="story__col-right reveal reveal-delay-1">
            <div className="story__frame-secondary img-reveal">
              <div className="img-reveal__inner">
                <img
                  src={STORY_ASSETS.secondary}
                  alt={STORY_ASSETS.secondaryAlt}
                  loading="lazy"
                />
              </div>
            </div>

            <div className="story__paragraphs">
              <p className="body-editorial">
                LUXURY WATCH was conceived around a solitary discipline: strip
                away distraction until only pure elegance, honest metallurgy,
                and architectural balance remain. Every dial is composed like a
                silent gallery room where light and shadow negotiate across
                warm metallic surfaces.
              </p>
              <p className="body-editorial">
                Rather than chasing fleeting seasons, each timepiece embraces
                restraint — deep obsidian depths punctuated by measured touches
                of champagne gold. The result is an intimate object designed to
                feel as composed decades from now as the evening it is first
                fastened to the wrist.
              </p>
            </div>

            <div className="story__pillars">
              {STORY_PILLARS.map((pillar) => (
                <div key={pillar.title}>
                  <div className="story__pillar-num" aria-hidden="true">
                    {pillar.num}
                  </div>
                  <div className="story__pillar-title">{pillar.title}</div>
                  <p className="story__pillar-text">{pillar.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
