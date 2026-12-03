import { BOTTOM_CTA_DATA } from '../../data/homeData';
import { SmartLink } from '../layout/SmartLink';

export function BottomCtaBanner() {
  return (
    <section style={{ background: '#e9a800' }}>
      <div
        className="wrap"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '24px',
          paddingTop: '40px',
          paddingBottom: '40px',
        }}
      >
        <div style={{ maxWidth: '700px' }}>
          <h2 className="h2" style={{ color: '#1c2a20', fontSize: '36px' }}>
            {BOTTOM_CTA_DATA.heading}
          </h2>
          <p style={{ margin: '8px 0 0 0', color: '#1c2a20' }}>
            {BOTTOM_CTA_DATA.description}
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
          <SmartLink className="btn bs" href={BOTTOM_CTA_DATA.primaryHref}>
            {BOTTOM_CTA_DATA.primaryLabel}
          </SmartLink>
          <SmartLink
            className="btn bl"
            href={BOTTOM_CTA_DATA.secondaryHref}
            style={{ borderColor: '#1c2a20', color: '#1c2a20' }}
          >
            {BOTTOM_CTA_DATA.secondaryLabel}
          </SmartLink>
        </div>
      </div>
    </section>
  );
}
