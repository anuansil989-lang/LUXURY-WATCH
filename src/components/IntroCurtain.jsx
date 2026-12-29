import React, { useEffect, useState } from 'react';
import { BrandMark } from './BrandMark';

export function IntroCurtain({ onComplete }) {
  const [leaving, setLeaving] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setRemoved(true);
      onComplete?.();
      return undefined;
    }

    const leaveTimer = window.setTimeout(() => {
      setLeaving(true);
      onComplete?.();
    }, 1250);

    const removeTimer = window.setTimeout(() => {
      setRemoved(true);
    }, 2150);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(removeTimer);
    };
  }, [onComplete]);

  if (removed) return null;

  return (
    <div
      className={`intro-curtain${leaving ? ' is-leaving' : ''}`}
      aria-hidden="true"
    >
      <BrandMark />
      <div className="intro-curtain__wordmark">LUXURY WATCH</div>
      <div className="intro-curtain__line" />
      <div className="intro-curtain__sub">Dark Horology · The Art of Time</div>
    </div>
  );
}
