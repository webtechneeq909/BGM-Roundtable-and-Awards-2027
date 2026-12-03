import { TERMS_OF_ENTRY_DATA } from '../../data/faqsAndTermsData';

export function TermsOfEntrySection() {
  const { eyebrow, heading, draftNote, rules } = TERMS_OF_ENTRY_DATA;

  return (
    <div style={{ flex: '2 1 380px', minWidth: 0 }} id="terms">
      <div className="eb" style={{ color: '#007a00' }}>
        {eyebrow}
      </div>
      <h2 className="h2" style={{ margin: '8px 0 8px 0' }}>
        {heading}
      </h2>
      <p className="cap pend" style={{ margin: '0 0 12px 0' }}>
        {draftNote}
      </p>

      <ol
        style={{
          listStyle: 'none',
          margin: 0,
          padding: 0,
          borderTop: '1px solid #d9d6ca',
          fontSize: '16px',
        }}
      >
        {rules.map((rule) => (
          <li
            key={rule.number}
            style={{
              padding: '12px 0',
              borderBottom: '1px solid #d9d6ca',
              display: 'flex',
              gap: '14px',
            }}
          >
            <span
              style={{
                fontFamily: 'Oswald, sans-serif',
                color: '#0c4a21',
                flex: '0 0 30px',
              }}
            >
              {rule.number}
            </span>
            <span>{rule.text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
