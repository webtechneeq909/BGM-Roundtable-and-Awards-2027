import { JUDGING_CRITERIA_DATA } from '../../data/juryData';

export function JudgingCriteriaSection() {
  const { scoreCard, eyebrow, heading, criteria } = JUDGING_CRITERIA_DATA;

  return (
    <section className="sec">
      <div
        className="wrap"
        style={{ display: 'flex', flexWrap: 'wrap', gap: '48px' }}
      >
        <div
          className="chamfer-lg card-pad-md"
          style={{
            flex: '1 1 320px',
            minWidth: 0,
            background: '#0c4a21',
            color: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <div className="eb" style={{ color: '#e9a800' }}>
            {scoreCard.eyebrow}
          </div>
          <div
            style={{
              fontFamily: 'Oswald, sans-serif',
              fontSize: '120px',
              fontWeight: 700,
              lineHeight: 0.9,
            }}
          >
            {scoreCard.totalScore}
          </div>
          <p style={{ margin: '10px 0 0 0' }}>{scoreCard.note}</p>
        </div>

        <div
          style={{
            flex: '2 1 520px',
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '28px',
          }}
        >
          <div>
            <div className="eb" style={{ color: '#007a00' }}>
              {eyebrow}
            </div>
            <h2 className="h2" style={{ marginTop: '8px' }}>
              {heading}
            </h2>
          </div>

          {criteria.map((item) => (
            <div
              key={item.name}
              style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                }}
              >
                <span className="h3">{item.name}</span>
                <span
                  style={{
                    fontFamily: 'Oswald, sans-serif',
                    fontSize: '34px',
                    fontWeight: 600,
                    color: '#0c4a21',
                  }}
                >
                  {item.points}
                </span>
              </div>
              <div style={{ height: '14px', background: '#e6e3d6' }}>
                <div
                  style={{
                    height: '14px',
                    width: item.barWidth,
                    background: item.barColor,
                  }}
                />
              </div>
              <p className="cap" style={{ margin: 0 }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
