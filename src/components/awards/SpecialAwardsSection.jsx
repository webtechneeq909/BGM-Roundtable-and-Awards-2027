import { SPECIAL_AWARDS_DATA } from '../../data/awardsData';
import { SmartLink } from '../layout/SmartLink';

export function SpecialAwardsSection() {
  const { featured, secondary, footnote } = SPECIAL_AWARDS_DATA;

  return (
    <section className="sec">
      <div
        className="wrap"
        style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}
      >
        <div>
          <div className="eb" style={{ color: '#007a00' }}>
            {SPECIAL_AWARDS_DATA.eyebrow}
          </div>
          <h2 className="h2" style={{ marginTop: '8px' }}>
            {SPECIAL_AWARDS_DATA.heading}
          </h2>
        </div>

        <div
          id={featured.id}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 0,
            background: '#ffffff',
            border: '1px solid #d9d6ca',
          }}
        >
          <img
            src={featured.imageSrc}
            alt={featured.imageAlt}
            style={{
              flex: '0 1 420px',
              width: '420px',
              maxWidth: '100%',
              minHeight: '320px',
              objectFit: 'cover',
              display: 'block',
            }}
          />
          <div
            style={{
              flex: '1 1 420px',
              minWidth: 0,
              padding: '32px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <div className="eb" style={{ color: '#007a00' }}>
              {featured.eyebrow}
            </div>
            <h3 className="h3" style={{ fontSize: '30px' }}>
              {featured.title}
            </h3>
            <p style={{ margin: 0 }}>{featured.description}</p>
            <div>
              <SmartLink className="btn bp" href={featured.ctaHref}>
                {featured.ctaLabel}
              </SmartLink>
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '16px',
          }}
        >
          {secondary.map((item) => (
            <div
              key={item.title}
              style={{
                background: '#ffffff',
                border: '1px solid #d9d6ca',
                borderTop: `6px solid ${item.borderColor}`,
                padding: '28px',
              }}
            >
              <h3 className="h3">{item.title}</h3>
              <p style={{ margin: '10px 0 0 0' }}>{item.description}</p>
            </div>
          ))}
        </div>

        <p className="cap" style={{ margin: 0, color: '#4f5557' }}>
          {footnote}
        </p>
      </div>
    </section>
  );
}
