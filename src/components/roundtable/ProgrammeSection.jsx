import { ROUNDTABLE_PROGRAMME_DATA } from '../../data/roundtableData';

export function ProgrammeSection() {
  const { eyebrow, heading, note, rows } = ROUNDTABLE_PROGRAMME_DATA;

  return (
    <section className="sec" id="programme">
      <div
        className="wrap"
        style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
      >
        <div className="eb" style={{ color: '#007a00' }}>
          {eyebrow}
        </div>
        <h2 className="h2">{heading}</h2>
        <p className="cap" style={{ margin: 0, color: '#4f5557' }}>
          {note}
        </p>

        <div style={{ borderTop: '1px solid #d9d6ca' }}>
          {rows.map((row) => (
            <div key={row.time} className="programme-row">
              <div className="programme-time">{row.time}</div>
              <div className="programme-activity">{row.activity}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
