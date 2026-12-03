import { FORM_CHECKLIST_DATA, PORTAL_STEPS_DATA } from '../../data/nominateData';

export function StepsAndChecklistSection() {
  return (
    <section className="sec" style={{ background: '#f6f2dc' }}>
      <div
        className="wrap"
        style={{ display: 'flex', flexWrap: 'wrap', gap: '56px' }}
      >
        <div style={{ flex: '1 1 480px', minWidth: 0 }}>
          <div className="eb" style={{ color: '#007a00' }}>
            {PORTAL_STEPS_DATA.eyebrow}
          </div>
          <h2 className="h2" style={{ marginTop: '8px', marginBottom: '16px' }}>
            {PORTAL_STEPS_DATA.heading}
          </h2>
          <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {PORTAL_STEPS_DATA.steps.map((step) => (
              <li
                key={step.number}
                style={{
                  display: 'flex',
                  gap: '18px',
                  alignItems: 'flex-start',
                  padding: '22px 0',
                  borderTop: '1px solid #d9d6ca',
                }}
              >
                <span
                  style={{
                    flex: '0 0 56px',
                    height: '56px',
                    background: '#0c4a21',
                    color: '#e9a800',
                    fontFamily: 'Oswald, sans-serif',
                    fontSize: '26px',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {step.number}
                </span>
                <div>
                  <div className="h3" style={{ fontSize: '22px' }}>
                    {step.title}
                  </div>
                  <p className="cap" style={{ margin: '4px 0 0 0' }}>
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div style={{ flex: '1 1 420px', minWidth: 0 }}>
          <div className="eb" style={{ color: '#007a00' }}>
            {FORM_CHECKLIST_DATA.eyebrow}
          </div>
          <h2 className="h2" style={{ marginTop: '8px', marginBottom: '16px' }}>
            {FORM_CHECKLIST_DATA.heading}
          </h2>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {FORM_CHECKLIST_DATA.items.map((item) => (
              <li
                key={item}
                style={{
                  display: 'flex',
                  gap: '12px',
                  padding: '10px 0',
                  borderBottom: '1px solid #d9d6ca',
                }}
              >
                <svg
                  aria-hidden="true"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#007a00"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ flex: '0 0 22px', marginTop: '3px' }}
                >
                  <path d="M4 12.5l5 5L20 6.5" />
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
