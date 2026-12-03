import { JURY_PLACEHOLDERS, SPEAKER_PLACEHOLDERS } from '../../data/homeData';
import { SmartLink } from '../layout/SmartLink';

function PeopleGrid({ people }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '16px',
      }}
    >
      {people.map((person, index) => (
        <div
          key={`${person.name}-${index}`}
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
            {person.photoLabel}
          </div>
          <div className="cap pend" style={{ fontWeight: 600 }}>
            {person.name}
          </div>
          <div className="cap pend" style={{ fontSize: '13px' }}>
            {person.designation}
          </div>
        </div>
      ))}
    </div>
  );
}

export function PeopleSection() {
  return (
    <section
      className="sec"
      id="people"
      style={{ background: '#ffffff', borderTop: '1px solid #d9d6ca' }}
    >
      <div
        className="wrap"
        style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '20px',
          }}
        >
          <div style={{ maxWidth: '720px' }}>
            <div className="eb" style={{ color: '#007a00' }}>
              Jury and speakers
            </div>
            <h2 className="h2" style={{ marginTop: '8px' }}>
              The people in the room
            </h2>
            <p style={{ margin: '12px 0 0 0' }}>
              An independent jury of leading experts reads every entry, and
              voices from research, industry and policy lead the Roundtable.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <SmartLink className="btn bs" href="/jury-and-judging#jury">
              Meet the jury
            </SmartLink>
            <SmartLink className="btn bl" href="/roundtable#speakers">
              See the speakers
            </SmartLink>
          </div>
        </div>

        <div className="eb" style={{ fontSize: '14px', color: '#4f5557' }}>
          Jury
        </div>
        <PeopleGrid people={JURY_PLACEHOLDERS} />

        <div className="eb" style={{ fontSize: '14px', color: '#4f5557' }}>
          Speakers
        </div>
        <PeopleGrid people={SPEAKER_PLACEHOLDERS} />
      </div>
    </section>
  );
}
