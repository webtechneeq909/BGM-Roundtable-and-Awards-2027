import { Fragment } from 'react';
import { FAQ_ACCORDION_DATA } from '../../data/faqsAndTermsData';

export function FaqAccordionSection() {
  const { eyebrow, heading, groups } = FAQ_ACCORDION_DATA;

  return (
    <div style={{ flex: '3 1 560px', minWidth: 0 }}>
      <div className="eb" style={{ color: '#007a00' }}>
        {eyebrow}
      </div>
      <h2 className="h2" style={{ margin: '8px 0 20px 0' }}>
        {heading}
      </h2>

      <div style={{ borderTop: '1px solid #d9d6ca' }}>
        {groups.map((group) => (
          <Fragment key={group.title}>
            <div
              className="eb"
              style={{
                color: '#ffffff',
                background: '#0c4a21',
                display: 'inline-block',
                padding: '6px 12px',
                margin: '22px 0 6px 0',
                fontSize: '14px',
              }}
            >
              {group.title}
            </div>

            {group.items.map((item) => (
              <details
                key={item.question}
                style={{ borderBottom: '1px solid #d9d6ca' }}
              >
                <summary
                  style={{
                    minHeight: '60px',
                    padding: '16px 0',
                    cursor: 'pointer',
                    fontFamily: 'Oswald, sans-serif',
                    fontSize: '20px',
                    textTransform: 'uppercase',
                    color: '#0c4a21',
                  }}
                >
                  {item.question}
                </summary>
                <p style={{ margin: '0 0 18px 0', maxWidth: '760px' }}>
                  {item.answer}
                </p>
              </details>
            ))}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
