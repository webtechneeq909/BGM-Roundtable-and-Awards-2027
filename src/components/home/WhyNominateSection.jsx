import { WHY_NOMINATE_DATA } from '../../data/homeData';

export function WhyNominateSection() {
  return (
    <section className="sec" id="why">
      <div
        className="wrap"
        style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '40px',
            alignItems: 'center',
          }}
        >
          <div style={{ flex: '1 1 420px', minWidth: 0 }}>
            <div className="eb" style={{ color: '#007a00' }}>
              {WHY_NOMINATE_DATA.eyebrow}
            </div>
            <h2 className="h2" style={{ marginTop: '8px' }}>
              {WHY_NOMINATE_DATA.heading}
            </h2>
            <p className="lead" style={{ margin: '16px 0 0 0' }}>
              {WHY_NOMINATE_DATA.lead}
            </p>
          </div>
          <img
            src={WHY_NOMINATE_DATA.imageSrc}
            alt={WHY_NOMINATE_DATA.imageAlt}
            className="chamfer-lg"
            style={{
              flex: '1 1 420px',
              minWidth: 0,
              width: '100%',
              height: '340px',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '24px',
          }}
        >
          {WHY_NOMINATE_DATA.pillars.map((pillar) => (
            <div
              key={pillar.title}
              style={{
                borderTop: '3px solid #e9a800',
                paddingTop: '18px',
              }}
            >
              <div className="h3" style={{ fontSize: '20px' }}>
                {pillar.title}
              </div>
              <p className="cap" style={{ margin: '8px 0 0 0' }}>
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
