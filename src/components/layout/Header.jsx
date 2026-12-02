import { HEADER_DATA } from '../../data/homeData';
import { SmartLink } from './SmartLink';

export function Header() {
  return (
    <header style={{ background: '#ffffff', borderBottom: '1px solid #d9d6ca' }}>
      <div
        className="wrap"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          paddingTop: '14px',
          paddingBottom: '14px',
        }}
      >
        <SmartLink
          href={HEADER_DATA.homeHref}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            textDecoration: 'none',
          }}
        >
          <img
            src={HEADER_DATA.logoSrc}
            alt={HEADER_DATA.logoAlt}
            style={{ width: '72px', height: '72px', display: 'block' }}
          />
          <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            <span
              style={{
                fontFamily: 'Oswald, sans-serif',
                fontSize: '13px',
                letterSpacing: '0.22em',
                color: '#007a00',
              }}
            >
              {HEADER_DATA.brandOverline}
            </span>
            <span
              style={{
                fontFamily: 'Oswald, sans-serif',
                fontSize: '22px',
                fontWeight: 600,
                color: '#0c4a21',
                textTransform: 'uppercase',
              }}
            >
              {HEADER_DATA.brandTitle}
            </span>
            <span
              style={{
                fontFamily: 'Oswald, sans-serif',
                fontSize: '15px',
                letterSpacing: '0.1em',
                color: '#5e7f2e',
                textTransform: 'uppercase',
              }}
            >
              {HEADER_DATA.brandSubtitle}
            </span>
          </span>
        </SmartLink>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            alignItems: 'center',
          }}
        >
          <span className="eb hidem" style={{ fontSize: '14px', color: '#4f5557' }}>
            {HEADER_DATA.eventMeta}
          </span>
          <a className="btn bl" href={HEADER_DATA.inviteHref}>
            {HEADER_DATA.inviteLabel}
          </a>
          <a className="btn bp" href={HEADER_DATA.nominateHref}>
            {HEADER_DATA.nominateLabel}
          </a>
        </div>
      </div>
    </header>
  );
}
