import { ROUNDTABLE_HERO_DATA } from '../../data/roundtableData';

export function RoundtableHero() {
  return (
    <section
      style={{
        background: '#0c4a21',
        color: '#ffffff',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <svg
        aria-hidden="true"
        width="620"
        height="620"
        viewBox="0 0 620 620"
        style={{
          position: 'absolute',
          left: '-200px',
          top: '-220px',
          opacity: 0.18,
        }}
      >
        <g fill="none" stroke="#c9d48c" strokeWidth="1">
          {ROUNDTABLE_HERO_DATA.circleRadii.map((radius) => (
            <circle key={radius} cx="310" cy="310" r={radius} />
          ))}
        </g>
        <circle
          cx="310"
          cy="310"
          r={ROUNDTABLE_HERO_DATA.accentRadius}
          fill="none"
          stroke="#e9a800"
          strokeWidth="2"
        />
      </svg>

      <div
        className="wrap"
        style={{
          paddingTop: '48px',
          paddingBottom: '56px',
          position: 'relative',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '40px',
          alignItems: 'center',
        }}
      >
        <div style={{ flex: '1 1 560px', minWidth: 0 }}>
          <div
            className="cap"
            style={{ color: '#c9d48c', marginBottom: '20px' }}
          >
            {ROUNDTABLE_HERO_DATA.breadcrumb}
          </div>
          <div
            className="eb"
            style={{ color: '#e9a800', marginBottom: '10px' }}
          >
            {ROUNDTABLE_HERO_DATA.eyebrow}
          </div>
          <h1
            className="h1"
            style={{ color: '#ffffff', maxWidth: '760px' }}
          >
            {ROUNDTABLE_HERO_DATA.heading}
          </h1>
          <p
            className="lead"
            style={{
              color: '#ffffff',
              maxWidth: '680px',
              margin: '18px 0 0 0',
            }}
          >
            {ROUNDTABLE_HERO_DATA.lead}
          </p>
        </div>

        <div
          className="hidem"
          style={{ flex: '0 1 440px', minWidth: 0, position: 'relative' }}
        >
          <img
            src={ROUNDTABLE_HERO_DATA.imageSrc}
            alt={ROUNDTABLE_HERO_DATA.imageAlt}
            className="chamfer-lg"
            style={{
              width: '100%',
              height: '320px',
              objectFit: 'cover',
              objectPosition: 'center 40%',
              display: 'block',
            }}
          />
        </div>
      </div>
    </section>
  );
}
