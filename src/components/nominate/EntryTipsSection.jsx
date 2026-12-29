import { ENTRY_TIPS_DATA } from '../../data/nominateData';

export function EntryTipsSection() {
  return (
    <section className="sec">
      <div
        className="wrap"
        style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
      >
        <div className="eb" style={{ color: '#007a00' }}>
          {ENTRY_TIPS_DATA.eyebrow}
        </div>
        <h2 className="h2">{ENTRY_TIPS_DATA.heading}</h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '16px',
          }}
        >
          {ENTRY_TIPS_DATA.tips.map((tip) => (
            <div
              key={tip.title}
              style={{
                background: '#ffffff',
                border: '1px solid #d9d6ca',
                padding: '24px',
              }}
            >
              <div className="h3" style={{ fontSize: '20px' }}>
                {tip.title}
              </div>
              <p className="cap" style={{ margin: '8px 0 0 0' }}>
                {tip.email ? (
                  <>
                    {tip.emailPrefix}
                    <a href={`mailto:${tip.email}`}>{tip.email}</a>
                    {tip.emailSuffix}
                  </>
                ) : (
                  tip.description
                )}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
