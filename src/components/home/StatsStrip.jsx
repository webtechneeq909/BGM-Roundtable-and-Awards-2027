import { KEY_STATS } from '../../data/homeData';

export function StatsStrip() {
  return (
    <section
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
              }}
            >
              {stat.value}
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
