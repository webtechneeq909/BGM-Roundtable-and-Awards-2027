import { SmartLink } from '../layout/SmartLink';

export function SubmissionConfirmationSection() {
  const handleScrollToEntry = (event) => {
    event.preventDefault();
    const entryEl = document.getElementById('entry');
    if (entryEl) {
      entryEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="sec">
      <div
        className="wrap"
        style={{ display: 'flex', justifyContent: 'center' }}
      >
        <div
          className="chamfer-lg card-pad-lg"
          style={{
            maxWidth: '760px',
            width: '100%',
            background: '#0c4a21',
            color: '#ffffff',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            alignItems: 'center',
          }}
        >
          <svg
            aria-hidden="true"
            width="64"
            height="64"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#e9a800"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M7.5 12.5l3 3 6-6.5" />
          </svg>

          <div className="eb" style={{ color: '#e9a800' }}>
            Entry submitted
          </div>
          <h2 className="h2" style={{ color: '#ffffff' }}>
            Thank you for your nomination
          </h2>
          <p className="lead" style={{ margin: 0 }}>
            Your entry ID is <strong>BGM27-0142</strong>. We&apos;ve emailed you
            a copy. You can still edit your entry until 16 January 2027.
          </p>

          <div
            style={{
              display: 'flex',
              gap: '12px',
              flexWrap: 'wrap',
              justifyContent: 'center',
              marginTop: '8px',
            }}
          >
            <a
              className="btn bp"
              href="#entry"
              onClick={handleScrollToEntry}
            >
              Nominate someone else
            </a>
            <SmartLink className="btn bo" href="/">
              Back to the awards
            </SmartLink>
          </div>
        </div>
      </div>
    </section>
  );
}
