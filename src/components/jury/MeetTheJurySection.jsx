import { MEET_THE_JURY_DATA } from '../../data/juryData';

export function MeetTheJurySection() {
  return (
    <section className="sec" id="jury">
      <div
        className="wrap"
        style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '48px',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              flex: '1 1 560px',
              minWidth: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            <div className="eb" style={{ color: '#007a00' }}>
              {MEET_THE_JURY_DATA.eyebrow}
            </div>
            <h2 className="h2">{MEET_THE_JURY_DATA.heading}</h2>
            <p style={{ margin: 0 }}>{MEET_THE_JURY_DATA.intro}</p>
          </div>

          <p className="cap" style={{ flex: '0 1 360px', margin: 0 }}>
            {MEET_THE_JURY_DATA.supportPrefix}
            <a href={`mailto:${MEET_THE_JURY_DATA.supportEmail}`}>
              {MEET_THE_JURY_DATA.supportEmail}
            </a>
            {MEET_THE_JURY_DATA.supportSuffix}
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
            gap: '16px',
          }}
        >
          {MEET_THE_JURY_DATA.members.map((member, index) => (
            <div
              key={`${member.name}-${index}`}
              style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}
            >
              <div
                className="cap"
                style={{
                  position: 'relative',
                  aspectRatio: '1',
                  background: '#a3b88f',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  padding: '6px',
                  color: '#0c4a21',
                }}
              >
                {member.isChair && (
                  <span
                    className="eb"
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      background: '#e9a800',
                      color: '#1c2a20',
                      fontSize: '12px',
                      padding: '4px 8px',
                    }}
                  >
                    {member.badgeLabel}
                  </span>
                )}
                {member.photoLabel}
              </div>
              <div className="cap pend" style={{ fontWeight: 600 }}>
                {member.name}
              </div>
              <div className="cap pend" style={{ fontSize: '13px' }}>
                {member.designation}
              </div>
            </div>
          ))}
        </div>

        <p className="cap pend" style={{ margin: 0 }}>
          {MEET_THE_JURY_DATA.footnote}
        </p>
      </div>
    </section>
  );
}
