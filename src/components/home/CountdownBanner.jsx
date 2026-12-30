import { useEffect, useState } from 'react';
import { COUNTDOWN_DATA } from '../../data/homeData';
import { SmartLink } from '../layout/SmartLink';

const TARGET_TIMESTAMP = Date.parse(COUNTDOWN_DATA.targetIso);

function computeTimeLeft() {
  const ms = Math.max(0, TARGET_TIMESTAMP - Date.now());
  const pad = (n) => (n < 10 ? `0${n}` : `${n}`);

  return {
    expired: ms === 0,
    days: String(Math.floor(ms / 864e5)),
    hours: pad(Math.floor((ms % 864e5) / 36e5)),
    minutes: pad(Math.floor((ms % 36e5) / 6e4)),
    seconds: pad(Math.floor((ms % 6e4) / 1000)),
  };
}

export function CountdownBanner() {
  const [timeLeft, setTimeLeft] = useState(computeTimeLeft);

  useEffect(() => {
    const update = () => setTimeLeft(computeTimeLeft());
    const intervalId = window.setInterval(update, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  const tiles = [
    { id: 'cdD', value: timeLeft.days, label: 'Days' },
    { id: 'cdH', value: timeLeft.hours, label: 'Hours' },
    { id: 'cdM', value: timeLeft.minutes, label: 'Minutes' },
    { id: 'cdS', value: timeLeft.seconds, label: 'Seconds' },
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
          gap: '14px',
          paddingTop: '16px',
          paddingBottom: '16px',
        }}
      >
        <div
          className="eb"
          style={{ fontSize: '15px', fontWeight: 500, whiteSpace: 'nowrap' }}
        >
          {timeLeft.expired ? 'Nominations closed' : COUNTDOWN_DATA.label}
        </div>

        <div style={{ display: 'flex', gap: '8px', alignItems: 'stretch' }}>
          {tiles.map((tile) => (
            <div
              key={tile.id}
              style={{
                background: '#1c2a20',
                color: '#ffffff',
                padding: '7px 11px',
                textAlign: 'center',
                minWidth: '62px',
              }}
            >
              <div
                style={{
                  fontFamily: 'Oswald, sans-serif',
                  fontSize: '28px',
                  fontWeight: 600,
                  lineHeight: 1,
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                <span id={tile.id}>{tile.value}</span>
              </div>
              <div className="eb" style={{ fontSize: '11px', color: '#c9d48c' }}>
                {tile.label}
              </div>
            </div>
          ))}
        </div>

        <div className="cap" style={{ fontSize: '14px' }}>
          {COUNTDOWN_DATA.lastDateText}
        </div>

        <SmartLink
          className="btn bs"
          href={COUNTDOWN_DATA.ctaHref}
          style={{
            whiteSpace: 'nowrap',
            padding: '0 20px',
            minHeight: '46px',
            fontSize: '14px',
          }}
        >
          {COUNTDOWN_DATA.ctaLabel}
        </SmartLink>
      </div>
    </section>
  );
}
