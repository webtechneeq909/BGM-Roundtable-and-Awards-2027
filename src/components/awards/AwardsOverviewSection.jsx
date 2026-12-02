import { AWARDS_OVERVIEW_DATA } from '../../data/awardsData';
import { SmartLink } from '../layout/SmartLink';

export function AwardsOverviewSection() {
  return (
    <section className="sec">
      <div
        className="wrap"
        style={{ display: 'flex', flexWrap: 'wrap', gap: '48px' }}
      >
        <div
          style={{
            flex: '2 1 560px',
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <p className="lead" style={{ margin: 0 }}>
            {AWARDS_OVERVIEW_DATA.lead}
          </p>
          <p style={{ margin: 0 }}>
            {AWARDS_OVERVIEW_DATA.bodyPrefix}
            <SmartLink href={AWARDS_OVERVIEW_DATA.judgingHref}>
              {AWARDS_OVERVIEW_DATA.judgingLabel}
            </SmartLink>
            .
          </p>
        </div>

        <div
          className="chamfer-lg"
          style={{
            flex: '1 1 300px',
            minWidth: 0,
            background: '#0c4a21',
            color: '#ffffff',
            padding: '32px',
          }}
        >
          <div className="eb" style={{ color: '#e9a800' }}>
            {AWARDS_OVERVIEW_DATA.calloutEyebrow}
          </div>
          <div
            style={{
              fontFamily: 'Oswald, sans-serif',
              fontSize: '64px',
              fontWeight: 600,
              lineHeight: 1,
              marginTop: '10px',
            }}
          >
            {AWARDS_OVERVIEW_DATA.calloutAmount}
          </div>
          <div
            className="eb"
            style={{ color: '#c9d48c', marginTop: '8px' }}
          >
            {AWARDS_OVERVIEW_DATA.calloutSub}
          </div>
        </div>
      </div>
    </section>
  );
}
