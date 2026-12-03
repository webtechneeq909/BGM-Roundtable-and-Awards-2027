import { SPONSORSHIP_TIERS_DATA } from '../../data/sponsorsData';

export function SponsorshipTiersSection() {
  const { eyebrow, heading, intro, ctaLabel, ctaHref, contributionNote, tiers } =
    SPONSORSHIP_TIERS_DATA;

  const handleScrollToPartner = (event) => {
    event.preventDefault();
    const target = document.getElementById('partner');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      className="sec"
      id="sponsorship"
      style={{ background: '#ffffff', borderTop: '1px solid #d9d6ca' }}
    >
      <div
        className="wrap"
        style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
      >
        <div className="eb" style={{ color: '#007a00' }}>
          {eyebrow}
        </div>
        <h2 className="h2">{heading}</h2>
        <p style={{ margin: 0, maxWidth: '780px' }}>{intro}</p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns:
              'repeat(auto-fit, minmax(min(300px, 100%), 1fr))',
            gap: '16px',
          }}
        >
          {tiers.map((tier) => (
            <div
              key={tier.title}
              style={{
                background: '#ffffff',
                border: '1px solid #d9d6ca',
                borderTop: `6px solid ${tier.borderColor}`,
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              <div className="h3" style={{ fontSize: '22px' }}>
                {tier.title}
              </div>
              <div className="eb" style={{ fontSize: '13px', color: '#4f5557' }}>
                {tier.slots}
              </div>
              <p className="cap" style={{ margin: 0 }}>
                {tier.description}
              </p>
              <div className="cap pend" style={{ marginTop: 'auto' }}>
                {contributionNote}
              </div>
            </div>
          ))}
        </div>

        <div>
          <a
            className="btn bp"
            href={ctaHref}
            onClick={handleScrollToPartner}
          >
            {ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
