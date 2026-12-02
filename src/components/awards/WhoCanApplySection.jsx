import { WHO_CAN_APPLY_DATA } from '../../data/awardsData';

export function WhoCanApplySection() {
  return (
    <section
      className="sec"
      style={{ background: '#ffffff', borderTop: '1px solid #d9d6ca' }}
    >
      <div
        className="wrap"
        style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
      >
        <div className="eb" style={{ color: '#007a00' }}>
          {WHO_CAN_APPLY_DATA.eyebrow}
        </div>
        <h2 className="h2">{WHO_CAN_APPLY_DATA.heading}</h2>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {WHO_CAN_APPLY_DATA.tags.map((tag) => (
            <span
              key={tag}
              style={{
                background: '#ffffff',
                border: '1px solid #d9d6ca',
                padding: '10px 16px',
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <p style={{ margin: 0 }}>{WHO_CAN_APPLY_DATA.closing}</p>
      </div>
    </section>
  );
}
