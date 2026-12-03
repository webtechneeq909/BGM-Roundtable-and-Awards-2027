import { PARTNERS_DATA } from '../../data/homeData';
import { SmartLink } from '../layout/SmartLink';

export function PartnersSection() {
  return (
    <section className="sec" id="partners">
      <div
        className="wrap"
        style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '20px',
          }}
        >
          <div style={{ maxWidth: '720px' }}>
            <div className="eb" style={{ color: '#007a00' }}>
              {PARTNERS_DATA.eyebrow}
            </div>
            <h2 className="h2" style={{ marginTop: '8px' }}>
              {PARTNERS_DATA.heading}
            </h2>
            <p style={{ margin: '12px 0 0 0' }}>{PARTNERS_DATA.description}</p>
          </div>
          <SmartLink className="btn bs" href={PARTNERS_DATA.ctaHref}>
            {PARTNERS_DATA.ctaLabel}
          </SmartLink>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: '16px',
          }}
        >
          {PARTNERS_DATA.slots.map((slot) => (
            <div
              key={slot}
              className="pend cap"
              style={{
                height: '96px',
                border: '1px dashed #a3b88f',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: '8px',
              }}
            >
              {slot}
            </div>
          ))}
        </div>

        <p className="cap pend" style={{ margin: 0 }}>
          {PARTNERS_DATA.note}
        </p>
      </div>
    </section>
  );
}
