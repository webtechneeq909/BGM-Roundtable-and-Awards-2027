import { KEY_DATES } from '../../data/homeData';

function getTopBorderColor(status) {
  if (status === 'milestone') return '#e9a800';
  if (status === 'pending') return '#a3b88f';
  return '#007a00';
}

export function KeyDatesSection() {
  return (
    <section
      className="sec"
      id="dates"
      style={{ background: '#ffffff', borderTop: '1px solid #d9d6ca' }}
    >
      <div
        className="wrap"
        style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}
      >
        <div>
          <div className="eb" style={{ color: '#007a00' }}>
            Key dates
          </div>
          <h2 className="h2" style={{ marginTop: '8px' }}>
            Your road to Mumbai
          </h2>
        </div>

        <ol
          style={{
            listStyle: 'none',
            margin: 0,
            padding: 0,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 0,
          }}
        >
          {KEY_DATES.map((item) => (
            <li
              key={item.date}
              style={{
                borderTop: `6px solid ${getTopBorderColor(item.status)}`,
                padding: '18px 16px 0 0',
              }}
            >
              <div
                style={{
                  fontFamily: 'Oswald, sans-serif',
                  fontSize: '22px',
                  color: item.status === 'pending' ? '#4f5557' : '#0c4a21',
                  fontStyle: item.status === 'pending' ? 'italic' : undefined,
                }}
              >
                {item.date}
              </div>
              <div className="cap">{item.label}</div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
