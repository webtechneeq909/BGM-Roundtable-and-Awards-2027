import { FOOTER_DATA } from '../../data/homeData';
import { SmartLink } from './SmartLink';

export function Footer() {
  return (
    <footer style={{ background: '#1c2a20', color: '#ffffff' }}>
      <div
        className="wrap"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '40px',
          paddingTop: '64px',
          paddingBottom: '40px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <img
            src={FOOTER_DATA.logoSrc}
            alt={FOOTER_DATA.logoAlt}
            style={{ width: '80px', height: '80px', display: 'block' }}
          />
          <p className="cap" style={{ margin: 0, color: '#c9d48c' }}>
            {FOOTER_DATA.aboutText}
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div className="eb" style={{ color: '#e9a800' }}>
            Key dates
          </div>
          {FOOTER_DATA.keyDates.map((dateText) => (
            <div key={dateText} className="cap">
              {dateText}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div className="eb" style={{ color: '#e9a800' }}>
            Explore
          </div>
          {FOOTER_DATA.exploreLinks.map((link) => (
            <SmartLink
              key={link.href}
              className="cap"
              href={link.href}
              style={{ color: '#ffffff' }}
            >
              {link.label}
            </SmartLink>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div className="eb" style={{ color: '#e9a800' }}>
            Contact
          </div>
          <a
            className="cap"
            href={`mailto:${FOOTER_DATA.email}`}
            style={{ color: '#ffffff' }}
          >
            {FOOTER_DATA.email}
          </a>
          <div className="cap">{FOOTER_DATA.phone}</div>
          <div className="cap" style={{ color: '#c9d48c' }}>
            {FOOTER_DATA.hashtags}
          </div>
        </div>
      </div>

      <div
        className="wrap"
        style={{
          borderTop: '1px solid #3a4a3e',
          paddingTop: '18px',
          paddingBottom: '22px',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: '8px',
        }}
      >
        <div className="cap" style={{ color: '#c9d48c' }}>
          {FOOTER_DATA.copyright} {'\u00A0'} {FOOTER_DATA.craftedByPrefix}
          <a
            href={FOOTER_DATA.craftedByLinks[0].href}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#c9d48c' }}
          >
            {FOOTER_DATA.craftedByLinks[0].label}
          </a>{' '}
          and{' '}
          <a
            href={FOOTER_DATA.craftedByLinks[1].href}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#c9d48c' }}
          >
            {FOOTER_DATA.craftedByLinks[1].label}
          </a>
        </div>
        <a
          className="cap"
          href={FOOTER_DATA.backLinkHref}
          style={{ color: '#c9d48c' }}
        >
          {FOOTER_DATA.backLinkLabel}
        </a>
      </div>
    </footer>
  );
}
