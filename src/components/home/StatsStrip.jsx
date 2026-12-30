import { useEffect, useRef, useState } from 'react';
import { KEY_STATS } from '../../data/homeData';

function parseStatValue(rawValue) {
  const match = String(rawValue).match(/^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) {
    return { prefix: '', target: null, suffix: rawValue };
  }
  return {
    prefix: match[1],
    target: Number(match[2]),
    suffix: match[3],
  };
}

function AnimatedStatValue({ value, active }) {
  const { prefix, target, suffix } = parseStatValue(value);
  const [displayNumber, setDisplayNumber] = useState(0);

  useEffect(() => {
    if (!active || target === null) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      const id = window.requestAnimationFrame(() => setDisplayNumber(target));
      return () => window.cancelAnimationFrame(id);
    }

    const duration = 1100;
    let startTime = null;
    let frameId = null;

    const step = (timestamp) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayNumber(Math.round(eased * target));

      if (progress < 1) {
        frameId = window.requestAnimationFrame(step);
      }
    };

    frameId = window.requestAnimationFrame(step);
    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, [active, target]);

  if (target === null) {
    return value;
  }

  return `${prefix}${displayNumber}${suffix}`;
}

export function StatsStrip() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return undefined;

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      const id = window.requestAnimationFrame(() => setIsVisible(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        background: '#ffffff',
        borderBottom: '1px solid #d9d6ca',
      }}
    >
      <div className="wrap stats-strip-grid">
        {KEY_STATS.map((stat) => (
          <div key={stat.label} className="stats-strip-item">
            <div
              style={{
                fontFamily: 'Oswald, sans-serif',
                fontSize: '48px',
                fontWeight: 600,
                color: '#0c4a21',
                lineHeight: 1,
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              <AnimatedStatValue value={stat.value} active={isVisible} />
            </div>
            <div
              className="eb"
              style={{ fontSize: '14px', color: '#007a00', marginTop: '6px' }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
