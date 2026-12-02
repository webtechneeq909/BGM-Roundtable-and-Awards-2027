import { KEY_STATS } from '../../data/homeData';

export function StatsStrip() {
  return (
    <section
      style={{
        background: '#ffffff',
        borderBottom: '1px solid #d9d6ca',
      }}
    >
      <div
        className="wrap"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
          gap: 0,
          paddingTop: '8px',
          paddingBottom: '8px',
        }}
      >
        {KEY_STATS.map((stat, index) => (
          <div
            key={stat.label}
            style={{
              padding: '24px 16px',
              borderRight:
                index < KEY_STATS.length - 1 ? '1px solid #d9d6ca' : undefined,
            }}
          >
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
