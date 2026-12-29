import { ABOUT_DATA } from '../../data/homeData';
import { SmartLink } from '../layout/SmartLink';

function getCardStyle(variant) {
  if (variant === 'dark') {
    return {
      background: '#0c4a21',
      color: '#ffffff',
      padding: '28px',
    };
  }
  if (variant === 'sand') {
    return {
      background: '#f6f2dc',
      padding: '28px',
    };
  }
  return {
    background: '#ffffff',
    border: '1px solid #d9d6ca',
    padding: '28px',
  };
}

export function AboutSection() {
  return (
    <section className="sec" id="about">
      <div
        className="wrap"
        style={{ display: 'flex', flexWrap: 'wrap', gap: '56px' }}
      >
        <div
          style={{
            flex: '1 1 460px',
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
          }}
        >
          <div className="eb" style={{ color: '#007a00' }}>
            {ABOUT_DATA.eyebrow}
          </div>
          <h2 className="h2">{ABOUT_DATA.heading}</h2>
          <p className="lead" style={{ margin: 0 }}>
            {ABOUT_DATA.lead}
          </p>
          <p style={{ margin: 0 }}>{ABOUT_DATA.body}</p>
        </div>

        <div
          style={{
            flex: '1 1 460px',
            minWidth: 0,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
          }}
        >
          {ABOUT_DATA.cards.map((card) => (
            <div
              key={card.eyebrow}
              className={card.variant === 'dark' ? 'chamfer-lg' : undefined}
              style={getCardStyle(card.variant)}
            >
              <div
                className="eb"
                style={{
                  color: card.variant === 'dark' ? '#e9a800' : '#007a00',
                }}
              >
                {card.eyebrow}
              </div>
              <p style={{ margin: '10px 0 0 0' }}>{card.description}</p>
              {card.linkLabel && card.linkHref && (
                <SmartLink
                  href={card.linkHref}
                  className="eb"
                  style={{
                    display: 'inline-block',
                    marginTop: '14px',
                    fontSize: '14px',
                    color: card.variant === 'dark' ? '#e9a800' : undefined,
                  }}
                >
                  {card.linkLabel}
                </SmartLink>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
