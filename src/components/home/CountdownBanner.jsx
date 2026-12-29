import { useEffect, useState } from 'react';
import { COUNTDOWN_DATA } from '../../data/homeData';
import { SmartLink } from '../layout/SmartLink';

const TARGET_TIMESTAMP = Date.parse(COUNTDOWN_DATA.targetIso);

function computeTimeLeft() {
  const ms = Math.max(0, TARGET_TIMESTAMP - Date.now());
  const pad = (n) => (n < 10 ? `0${n}` : `${n}`);

  return {
    days: String(Math.floor(ms / 864e5)),
    hours: pad(Math.floor((ms % 864e5) / 36e5)),
    minutes: pad(Math.floor((ms % 36e5) / 6e4)),
  };
}

export function CountdownBanner() {
  const [timeLeft, setTimeLeft] = useState(computeTimeLeft);

  useEffect(() => {
    const update = () => setTimeLeft(computeTimeLeft());
    update();
    const intervalId = window.setInterval(update, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  const tiles = [
    { id: 'cdD', value: timeLeft.days, label: 'Days' },
    { id: 'cdH', value: timeLeft.hours, label: 'Hours' },
    { id: 'cdM', value: timeLeft.minutes, label: 'Minutes' },
  ];

  return (
    <section
      aria-label="Countdown to the last date for nominations"
      style={{ background: '#e9a800', color: '#1c2a20' }}
    >
      <div
        className="wrap"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '20px',
          paddingTop: '18px',
          paddingBottom: '18px',
        }}
      >
        <div className="eb" style={{ fontSize: '17px', fontWeight: 500 }}>
          {COUNTDOWN_DATA.label}
        </div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'stretch' }}>
          {tiles.map((tile) => (
            <div
              key={tile.id}
              style={{
                background: '#1c2a20',
                color: '#ffffff',
                padding: '8px 16px',
                textAlign: 'center',
                minWidth: '72px',
              }}
            >
              <div
                style={{
                  fontFamily: 'Oswald, sans-serif',
                  fontSize: '32px',
                  fontWeight: 600,
                  lineHeight: 1,
                }}
              >
                <span id={tile.id}>{tile.value}</span>
              </div>
              <div className="eb" style={{ fontSize: '12px', color: '#c9d48c' }}>
                {tile.label}
              </div>
            </div>
          ))}
        </div>

        <div className="cap" style={{ fontSize: '16px' }}>
          {COUNTDOWN_DATA.lastDateText}
        </div>

        <SmartLink className="btn bs" href={COUNTDOWN_DATA.ctaHref}>
          {COUNTDOWN_DATA.ctaLabel}
        </SmartLink>
      </div>
    </section>
  );
}
