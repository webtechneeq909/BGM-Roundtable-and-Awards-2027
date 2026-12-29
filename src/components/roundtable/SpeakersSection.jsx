import { ROUNDTABLE_SPEAKERS_DATA } from '../../data/roundtableData';

export function SpeakersSection() {
  const { eyebrow, heading, intro, members, footnote } =
    ROUNDTABLE_SPEAKERS_DATA;

  return (
    <section
      className="sec"
      id="speakers"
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
        <p style={{ margin: 0, maxWidth: '760px' }}>{intro}</p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
            gap: '16px',
          }}
        >
          {members.map((member, index) => (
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
                {member.isKeynote && (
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
          {footnote}
        </p>
      </div>
    </section>
  );
}
