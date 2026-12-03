import { SELECTION_PROCESS_DATA } from '../../data/juryData';

export function SelectionProcessSection() {
  return (
    <section className="sec" style={{ background: '#f6f2dc' }}>
      <div
        className="wrap"
        style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}
      >
        <div>
          <div className="eb" style={{ color: '#007a00' }}>
            {SELECTION_PROCESS_DATA.eyebrow}
          </div>
          <h2 className="h2" style={{ marginTop: '8px' }}>
            {SELECTION_PROCESS_DATA.heading}
          </h2>
        </div>

        <ol
          style={{
            listStyle: 'none',
            margin: 0,
            padding: 0,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '16px',
          }}
        >
          {SELECTION_PROCESS_DATA.steps.map((step) => (
            <li
              key={step.number}
              style={{
                background: '#ffffff',
                border: '1px solid #d9d6ca',
                padding: '28px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <span
                style={{
                  fontFamily: 'Oswald, sans-serif',
                  fontSize: '44px',
                  fontWeight: 600,
                  color: '#0c4a21',
                  lineHeight: 1,
                  borderBottom: '3px solid #e9a800',
                  alignSelf: 'flex-start',
                  paddingBottom: '6px',
                }}
              >
                {step.number}
              </span>
              <div className="h3" style={{ fontSize: '21px' }}>
                {step.title}
              </div>
              <p className="cap" style={{ margin: 0 }}>
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
