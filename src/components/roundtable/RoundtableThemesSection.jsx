import { ROUNDTABLE_THEMES_DATA } from '../../data/roundtableData';

function ThemeIcon({ theme }) {
  return (
    <svg
      aria-hidden="true"
      width="34"
      height="34"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#007a00"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {theme.svgRects?.map((rect, idx) => (
        <rect
          key={idx}
          x={rect.x}
          y={rect.y}
          width={rect.width}
          height={rect.height}
        />
      ))}
      {theme.svgPaths.map((d, idx) => (
        <path key={idx} d={d} />
      ))}
    </svg>
  );
}

export function RoundtableThemesSection() {
  const { eyebrow, heading, themes, panelFormatTitle, panelFormatBody } =
    ROUNDTABLE_THEMES_DATA;

  return (
    <section className="sec" style={{ background: '#f6f2dc' }}>
      <div
        className="wrap"
        style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
      >
        <div className="eb" style={{ color: '#007a00' }}>
          {eyebrow}
        </div>
        <h2 className="h2">{heading}</h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '16px',
          }}
        >
          {themes.map((theme) => (
            <div
              key={theme.title}
              style={{
                background: '#ffffff',
                border: '1px solid #d9d6ca',
                borderTop: '6px solid #5e7f2e',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <ThemeIcon theme={theme} />
              <div className="h3" style={{ fontSize: '20px' }}>
                {theme.title}
              </div>
              <p className="cap" style={{ margin: 0 }}>
                {theme.description}
              </p>
            </div>
          ))}
        </div>

        <div
          style={{
            background: '#ffffff',
            border: '1px solid #d9d6ca',
            padding: '28px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '24px',
            alignItems: 'center',
          }}
        >
          <div className="h3" style={{ flex: '1 1 220px', minWidth: 0 }}>
            {panelFormatTitle}
          </div>
          <p style={{ margin: 0, flex: '2 1 460px', minWidth: 0 }}>
            {panelFormatBody}
          </p>
        </div>
      </div>
    </section>
  );
}
