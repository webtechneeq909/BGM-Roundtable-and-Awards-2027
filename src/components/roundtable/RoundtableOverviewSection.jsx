import { ROUNDTABLE_OVERVIEW_DATA } from '../../data/roundtableData';

export function RoundtableOverviewSection() {
  const { lead, body, visionEyebrow, visionText, stats } =
    ROUNDTABLE_OVERVIEW_DATA;

  return (
    <section className="sec">
      <div
        className="wrap"
        style={{ display: 'flex', flexWrap: 'wrap', gap: '56px' }}
      >
        <div
          style={{
            flex: '3 1 560px',
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <p className="lead" style={{ margin: 0 }}>
            {lead}
          </p>
          <p style={{ margin: 0 }}>{body}</p>
          <div
            style={{
              background: '#f6f2dc',
              padding: '24px',
              marginTop: '8px',
            }}
          >
            <div className="eb" style={{ color: '#007a00' }}>
              {visionEyebrow}
            </div>
            <p className="lead" style={{ margin: '6px 0 0 0' }}>
              {visionText}
            </p>
          </div>
        </div>

        <div
          style={{
            flex: '2 1 360px',
            minWidth: 0,
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: '12px',
            alignContent: 'start',
          }}
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              style={{
                background: '#0c4a21',
                color: '#ffffff',
                padding: '22px',
              }}
            >
              <div
                style={{
                  fontFamily: 'Oswald, sans-serif',
                  fontSize: '44px',
                  fontWeight: 600,
                  lineHeight: 1,
                }}
              >
                {stat.value}
              </div>
              <div
                className="eb"
                style={{ color: '#c9d48c', fontSize: '14px' }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
