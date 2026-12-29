import { ROUNDTABLE_DATA } from '../../data/homeData';
import { SmartLink } from '../layout/SmartLink';

export function RoundtableBanner() {
  return (
    <section className="sec" style={{ background: '#1c2a20', color: '#ffffff' }}>
      <div
        className="wrap"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '48px',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            flex: '1 1 520px',
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
          }}
        >
          <div className="eb" style={{ color: '#e9a800' }}>
            {ROUNDTABLE_DATA.eyebrow}
          </div>
          <h2 className="h2" style={{ color: '#ffffff' }}>
            {ROUNDTABLE_DATA.heading}
          </h2>
          <p style={{ margin: 0 }}>{ROUNDTABLE_DATA.description}</p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {ROUNDTABLE_DATA.topics.map((topic) => (
              <span
                key={topic}
                style={{
                  border: '1px solid #c9d48c',
                  color: '#ffffff',
                  padding: '8px 14px',
                  fontSize: '16px',
                }}
              >
                {topic}
              </span>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              marginTop: '6px',
            }}
          >
            <SmartLink className="btn bp" href={ROUNDTABLE_DATA.inviteHref}>
              {ROUNDTABLE_DATA.inviteLabel}
            </SmartLink>
            <SmartLink className="btn bo" href={ROUNDTABLE_DATA.programmeHref}>
              {ROUNDTABLE_DATA.programmeLabel}
            </SmartLink>
          </div>
        </div>

        <div style={{ flex: '1 1 360px', minWidth: 0 }}>
          <img
            src={ROUNDTABLE_DATA.imageSrc}
            alt={ROUNDTABLE_DATA.imageAlt}
            className="chamfer-lg"
            style={{ width: '100%', display: 'block' }}
          />
        </div>
      </div>
    </section>
  );
}
