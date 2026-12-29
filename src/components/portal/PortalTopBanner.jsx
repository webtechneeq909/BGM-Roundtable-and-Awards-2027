import { PORTAL_BANNER_META } from '../../data/nominationWizardData';

export function PortalTopBanner({
  currentStep,
  user,
  lastSavedTime,
  onOpenMyEntries,
  onLogout,
}) {
  const isLoggedIn = Boolean(user && user.verified && currentStep >= 2);

  return (
    <div className="portal-no-print">
      <div className="portal-status-bar">
        <div className="wrap portal-status-inner">
          <div className="cap" style={{ color: '#c9d48c' }}>
            BGM National Cattle and Dairy Awards 2027 &nbsp;|&nbsp; Nomination portal
          </div>
          <div
            className="cap"
            style={{
              color: '#c9d48c',
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px',
            }}
          >
            {isLoggedIn ? (
              <>
                <span>
                  Logged in as <strong style={{ color: '#ffffff' }}>{user.acc_full_name}</strong>
                  {' '}&nbsp;|&nbsp;{' '}
                  {lastSavedTime ? `Draft saved ${lastSavedTime}` : 'Draft ready'}
                </span>
                {onOpenMyEntries && (
                  <button
                    type="button"
                    onClick={onOpenMyEntries}
                    style={{
                      background: 'transparent',
                      border: '1px solid #5e7f2e',
                      color: '#e9a800',
                      padding: '2px 10px',
                      fontFamily: 'Oswald, sans-serif',
                      fontSize: '12px',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                    }}
                  >
                    My entries
                  </button>
                )}
                {onLogout && (
                  <button
                    type="button"
                    onClick={onLogout}
                    style={{
                      background: 'transparent',
                      border: 0,
                      color: '#c9d48c',
                      textDecoration: 'underline',
                      fontSize: '13px',
                      cursor: 'pointer',
                      padding: 0,
                    }}
                  >
                    Log out
                  </button>
                )}
              </>
            ) : (
              <span>Not logged in</span>
            )}
          </div>
        </div>
      </div>

      <section className="portal-hero">
        <svg
          aria-hidden="true"
          width="620"
          height="620"
          viewBox="0 0 620 620"
          style={{
            position: 'absolute',
            left: '-200px',
            top: '-220px',
            opacity: 0.18,
            pointerEvents: 'none',
          }}
        >
          <g fill="none" stroke="#c9d48c" strokeWidth="1">
            {PORTAL_BANNER_META.circleRadii.map((radius) => (
              <circle key={radius} cx="310" cy="310" r={radius} />
            ))}
          </g>
          <circle
            cx="310"
            cy="310"
            r={PORTAL_BANNER_META.accentRadius}
            fill="none"
            stroke="#e9a800"
            strokeWidth="2"
          />
        </svg>

        <div
          className="wrap"
          style={{
            paddingTop: '34px',
            paddingBottom: '36px',
            position: 'relative',
          }}
        >
          <div
            className="cap"
            style={{ color: '#c9d48c', marginBottom: '14px' }}
          >
            {PORTAL_BANNER_META.breadcrumb}
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '16px 24px',
            }}
          >
            <div>
              <div
                className="eb"
                style={{ color: '#e9a800', marginBottom: '6px' }}
              >
                {PORTAL_BANNER_META.brandEyebrow}
              </div>
              <h1
                className="h1"
                style={{
                  color: '#ffffff',
                  fontSize: 'clamp(34px, 4.4vw, 52px)',
                }}
              >
                {PORTAL_BANNER_META.title}
              </h1>
            </div>

            <div className="portal-schedule-strip">
              {PORTAL_BANNER_META.scheduleBanner}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
