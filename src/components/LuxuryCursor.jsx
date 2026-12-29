import React, { useEffect, useRef, useState } from 'react';

export function LuxuryCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [hoverState, setHoverState] = useState({ active: false, label: '' });

  useEffect(() => {
    const isFinePointer =
      window.matchMedia &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (!isFinePointer) return undefined;

    document.body.classList.add('custom-cursor-active');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target;
      const labeledEl = target?.closest?.('[data-cursor]');
      const interactiveEl = target?.closest?.('a, button, select, input, textarea');

      if (labeledEl) {
        setHoverState({
          active: true,
          label: labeledEl.getAttribute('data-cursor') || '',
        });
      } else if (interactiveEl) {
        setHoverState({ active: true, label: '' });
      } else {
        setHoverState({ active: false, label: '' });
      }
    };

    const onMouseLeave = () => {
      setVisible(false);
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0)`;
      }

      rafId = window.requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = window.requestAnimationFrame(animateRing);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const ringClass = [
    'luxury-cursor-ring',
    visible ? 'is-visible' : '',
    hoverState.label ? 'is-labeled' : hoverState.active ? 'is-hover' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <div
        ref={dotRef}
        className={`luxury-cursor-dot${visible ? ' is-visible' : ''}`}
        aria-hidden="true"
      />
      <div ref={ringRef} className={ringClass} aria-hidden="true">
        <span className="luxury-cursor-label">{hoverState.label}</span>
      </div>
    </>
  );
}
