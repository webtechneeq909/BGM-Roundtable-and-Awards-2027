import { HERO_DATA } from '../../data/homeData';
import { SmartLink } from '../layout/SmartLink';

export function HeroSection() {
  return (
    <section
      style={{
        background: '#0c4a21',
        color: '#ffffff',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <svg
        aria-hidden="true"
        width="900"
        height="900"
        viewBox="0 0 900 900"
        style={{
          position: 'absolute',
          right: '-180px',
          top: '-140px',
          opacity: 0.25,
        }}
      >
        <g fill="none" stroke="#c9d48c" strokeWidth="1">
          {HERO_DATA.circleRadii.map((radius) => (
            <circle key={radius} cx="450" cy="450" r={radius} />
          ))}
        </g>
      </svg>

      <div
        className="wrap"
        style={{
          position: 'relative',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '40px',
          paddingTop: '64px',
          paddingBottom: '64px',
        }}
      >
        <div
          style={{
            flex: '1 1 560px',
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          <div className="eb" style={{ color: '#e9a800' }}>
            {HERO_DATA.eyebrow}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {HERO_DATA.badges.map((badge) =>
              badge.variant === 'primary' ? (
                <span
                  key={badge.label}
                  className="eb"
                  style={{
                    background: '#e9a800',
                    color: '#1c2a20',
                    padding: '6px 14px',
                    fontSize: '14px',
                  }}
                >
                  {badge.label}
                </span>
              ) : (
                <span
                  key={badge.label}
                  className="eb"
                  style={{
                    border: '1px solid #c9d48c',
                    color: '#c9d48c',
                    padding: '5px 14px',
                    fontSize: '14px',
                  }}
                >
                  {badge.label}
                </span>
              )
            )}
          </div>

          <h1 className="h1" style={{ color: '#ffffff' }}>
            {HERO_DATA.titlePrefix}
            <span style={{ color: '#e9a800' }}>{HERO_DATA.titleAccent}</span>
          </h1>

          <p
            className="lead"
            style={{ margin: 0, fontStyle: 'italic', color: '#c9d48c' }}
          >
            {HERO_DATA.subtitle}
          </p>

          <p style={{ margin: 0, maxWidth: '620px' }}>{HERO_DATA.description}</p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 0,
              border: '1px solid #5e7f2e',
              maxWidth: '640px',
            }}
          >
            {HERO_DATA.details.map((detail, index) => (
              <div
                key={detail.label}
                style={{
                  padding: '14px 20px',
                  borderRight:
                    index < HERO_DATA.details.length - 1
                      ? '1px solid #5e7f2e'
                      : undefined,
                }}
              >
                <div className="eb" style={{ fontSize: '13px', color: '#c9d48c' }}>
                  {detail.label}
                </div>
                {detail.pending ? (
                  <div
                    style={{
                      fontSize: '18px',
                      color: '#c9d48c',
                      fontStyle: 'italic',
                    }}
                  >
                    {detail.value}
                  </div>
                ) : (
                  <div
                    style={{
                      fontFamily: 'Oswald, sans-serif',
                      fontSize: '22px',
                    }}
                  >
                    {detail.value}
                  </div>
                )}
              </div>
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
            <SmartLink className="btn bp" href={HERO_DATA.primaryCta.href}>
              {HERO_DATA.primaryCta.label}
            </SmartLink>
            <SmartLink className="btn bo" href={HERO_DATA.secondaryCta.href}>
              {HERO_DATA.secondaryCta.label}
            </SmartLink>
          </div>
        </div>

        <div
          style={{
            flex: '1 1 380px',
            minWidth: 0,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div style={{ position: 'relative', width: '100%', maxWidth: '460px' }}>
            <img
              src={HERO_DATA.imageSrc}
              alt={HERO_DATA.imageAlt}
              style={{ width: '100%', display: 'block' }}
            />
            <div
              className="chamfer-badge"
              style={{
                position: 'absolute',
                left: '-12px',
                bottom: '24px',
                background: '#ffffff',
                color: '#0c4a21',
                padding: '16px 20px',
              }}
            >
              <div
                style={{
                  fontFamily: 'Oswald, sans-serif',
                  fontSize: '20px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  lineHeight: 1.2,
                }}
              >
                {HERO_DATA.badgeLine1}
                <br />
                {HERO_DATA.badgeLine2}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
