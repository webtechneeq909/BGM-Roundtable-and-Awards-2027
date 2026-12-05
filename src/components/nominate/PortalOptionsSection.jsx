import { PORTAL_OPTIONS_DATA } from '../../data/nominateData';
import { SmartLink } from '../layout/SmartLink';

export function PortalOptionsSection() {
  const { primaryCard, shortEntryCard } = PORTAL_OPTIONS_DATA;

  return (
    <section className="sec">
      <div
        className="wrap"
        style={{
          display: 'grid',
          gridTemplateColumns:
            'repeat(auto-fit, minmax(min(340px, 100%), 1fr))',
          gap: '24px',
        }}
      >
        <div
          className="chamfer-lg card-pad-md"
          style={{
            background: '#0c4a21',
            color: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          <div className="eb" style={{ color: '#e9a800' }}>
            {primaryCard.eyebrow}
          </div>
          <h2 className="h2" style={{ color: '#ffffff', fontSize: '34px' }}>
            {primaryCard.heading}
          </h2>
          <p style={{ margin: 0 }}>{primaryCard.description}</p>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              alignItems: 'center',
            }}
          >
            <SmartLink className="btn bp" href={primaryCard.registerHref}>
              {primaryCard.registerLabel}
            </SmartLink>
            <a className="btn bo" href={primaryCard.guidebookHref}>
              {primaryCard.guidebookLabel}
            </a>
            <SmartLink className="btn bo" href={primaryCard.loginHref}>
              {primaryCard.loginLabel}
            </SmartLink>
          </div>
        </div>

        <div
          id={shortEntryCard.id}
          className="card-pad-md"
          style={{
            background: '#ffffff',
            border: '1px solid #d9d6ca',
            borderTop: '6px solid #e9a800',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          <div className="eb" style={{ color: '#007a00' }}>
            {shortEntryCard.eyebrow}
          </div>
          <h2 className="h2" style={{ fontSize: '34px' }}>
            {shortEntryCard.heading}
          </h2>
          <p style={{ margin: 0 }}>{shortEntryCard.description}</p>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              alignItems: 'center',
            }}
          >
            <SmartLink className="btn bs" href={shortEntryCard.ctaHref}>
              {shortEntryCard.ctaLabel}
            </SmartLink>
          </div>
        </div>
      </div>
    </section>
  );
}
