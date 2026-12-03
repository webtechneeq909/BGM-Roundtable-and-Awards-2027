import { WHO_CAN_PARTNER_DATA } from '../../data/sponsorsData';

export function WhoCanPartnerSection() {
  const { eyebrow, tags, cards } = WHO_CAN_PARTNER_DATA;

  return (
    <section className="sec">
      <div
        className="wrap"
        style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}
      >
        <div className="eb" style={{ color: '#007a00' }}>
          {eyebrow}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {tags.map((tag) => (
            <span
              key={tag}
              style={{
                background: '#ffffff',
                border: '1px solid #d9d6ca',
                padding: '10px 16px',
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns:
              'repeat(auto-fit, minmax(min(280px, 100%), 1fr))',
            gap: '16px',
          }}
        >
          {cards.map((card) =>
            card.variant === 'dark' ? (
              <div
                key={card.eyebrow}
                className="chamfer-lg"
                style={{
                  background: '#0c4a21',
                  color: '#ffffff',
                  padding: '28px',
                }}
              >
                <div className="eb" style={{ color: '#e9a800' }}>
                  {card.eyebrow}
                </div>
                <p style={{ margin: '8px 0 0 0' }}>{card.description}</p>
              </div>
            ) : (
              <div
                key={card.eyebrow}
                style={{
                  background: '#ffffff',
                  border: '1px solid #d9d6ca',
                  borderTop: '6px solid #5e7f2e',
                  padding: '28px',
                }}
              >
                <div className="eb" style={{ color: '#007a00' }}>
                  {card.eyebrow}
                </div>
                <p style={{ margin: '8px 0 0 0' }}>{card.description}</p>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
