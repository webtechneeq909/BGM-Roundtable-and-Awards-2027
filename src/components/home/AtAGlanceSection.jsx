import { AT_A_GLANCE_DATA } from '../../data/homeData';

export function AtAGlanceSection() {
  return (
    <section
      className="sec"
      id="at-a-glance"
      style={{ background: '#ffffff', borderTop: '1px solid #d9d6ca' }}
    >
      <div
        className="wrap"
        style={{ display: 'flex', flexWrap: 'wrap', gap: '48px' }}
      >
        <div style={{ flex: '1 1 300px', minWidth: 0 }}>
          <div className="eb" style={{ color: '#007a00' }}>
            {AT_A_GLANCE_DATA.eyebrow}
          </div>
          <h2 className="h2" style={{ marginTop: '8px' }}>
            {AT_A_GLANCE_DATA.heading}
          </h2>
          <p style={{ margin: '14px 0 0 0' }}>{AT_A_GLANCE_DATA.intro}</p>
        </div>

        <dl
          style={{
            flex: '2 1 600px',
            minWidth: 0,
            margin: 0,
            borderTop: '1px solid #d9d6ca',
          }}
        >
          {AT_A_GLANCE_DATA.rows.map((row) => (
            <div
              key={row.term}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '4px 24px',
                padding: '14px 0',
                borderBottom: '1px solid #d9d6ca',
              }}
            >
              <dt
                className="eb"
                style={{
                  flex: '0 0 180px',
                  color: '#007a00',
                  fontSize: '15px',
                }}
              >
                {row.term}
              </dt>
              <dd style={{ margin: 0, flex: '1 1 420px' }}>
                {row.description}
                {row.pendingSuffix && (
                  <span className="pend">{row.pendingSuffix}</span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
