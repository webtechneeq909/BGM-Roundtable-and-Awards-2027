import { ROUNDTABLE_OBJECTIVES_IMPACT_DATA } from '../../data/roundtableData';
import { SmartLink } from '../layout/SmartLink';

export function ObjectivesImpactSection() {
  const {
    objectivesEyebrow,
    objectivesHeading,
    objectives,
    impactEyebrow,
    impacts,
    inviteLabel,
    inviteHref,
    partnerLabel,
    partnerHref,
  } = ROUNDTABLE_OBJECTIVES_IMPACT_DATA;

  return (
    <section className="sec" style={{ background: '#1c2a20', color: '#ffffff' }}>
      <div
        className="wrap"
        style={{ display: 'flex', flexWrap: 'wrap', gap: '56px' }}
      >
        <div style={{ flex: '1 1 480px', minWidth: 0 }}>
          <div className="eb" style={{ color: '#e9a800' }}>
            {objectivesEyebrow}
          </div>
          <h2
            className="h2"
            style={{ color: '#ffffff', margin: '8px 0 16px 0' }}
          >
            {objectivesHeading}
          </h2>
          <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {objectives.map((item) => (
              <li
                key={item.number}
                style={{
                  display: 'flex',
                  gap: '14px',
                  padding: '12px 0',
                  borderBottom: '1px solid #3a4a3e',
                }}
              >
                <span
                  style={{
                    fontFamily: 'Oswald, sans-serif',
                    color: '#e9a800',
                    fontSize: '20px',
                    flex: '0 0 32px',
                  }}
                >
                  {item.number}
                </span>
                <span>{item.text}</span>
              </li>
            ))}
          </ol>
        </div>

        <div style={{ flex: '1 1 420px', minWidth: 0 }}>
          <div className="eb" style={{ color: '#e9a800' }}>
            {impactEyebrow}
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '20px',
              marginTop: '20px',
              color: '#ffffff',
            }}
          >
            {impacts.map((impact) => (
              <div
                key={impact.title}
                style={{
                  borderTop: '3px solid #e9a800',
                  paddingTop: '14px',
                }}
              >
                <div
                  className="eb"
                  style={{ color: '#c9d48c', fontSize: '15px' }}
                >
                  {impact.title}
                </div>
                <p className="cap" style={{ margin: '6px 0 0 0' }}>
                  {impact.description}
                </p>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: '32px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
            }}
          >
            <SmartLink className="btn bp" href={inviteHref}>
              {inviteLabel}
            </SmartLink>
            <SmartLink className="btn bo" href={partnerHref}>
              {partnerLabel}
            </SmartLink>
          </div>
        </div>
      </div>
    </section>
  );
}
