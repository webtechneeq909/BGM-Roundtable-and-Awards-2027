import { FAQ_PREVIEW } from '../../data/homeData';
import { SmartLink } from '../layout/SmartLink';

export function FaqPreviewSection() {
  return (
    <section className="sec" style={{ background: '#f6f2dc' }}>
      <div
        className="wrap"
        style={{ display: 'flex', flexWrap: 'wrap', gap: '48px' }}
      >
        <div style={{ flex: '1 1 340px', minWidth: 0 }}>
          <div className="eb" style={{ color: '#007a00' }}>
            Quick answers
          </div>
          <h2 className="h2" style={{ marginTop: '8px' }}>
            Before you nominate
          </h2>
          <SmartLink
            className="btn bl"
            href="/faqs-and-terms"
            style={{ marginTop: '20px' }}
          >
            All FAQs and terms
          </SmartLink>
        </div>

        <div
          style={{
            flex: '2 1 560px',
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: 0,
          }}
        >
          {FAQ_PREVIEW.map((item, index) => (
            <div
              key={item.question}
              style={{
                borderTop: '1px solid #d9d6ca',
                borderBottom:
                  index === FAQ_PREVIEW.length - 1
                    ? '1px solid #d9d6ca'
                    : undefined,
                padding: '18px 0',
              }}
            >
              <h3 className="h3" style={{ fontSize: '20px' }}>
                {item.question}
              </h3>
              <p className="cap" style={{ margin: '6px 0 0 0' }}>
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
