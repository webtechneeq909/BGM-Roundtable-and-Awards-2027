import { HOW_IT_WORKS_DATA } from '../../data/homeData';
import { SmartLink } from '../layout/SmartLink';

export function HowItWorksSection() {
  return (
    <section className="sec" id="how" style={{ background: '#f6f2dc' }}>
      <div
        className="wrap"
        style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}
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
              {HOW_IT_WORKS_DATA.eyebrow}
            </div>
            <h2 className="h2" style={{ marginTop: '8px' }}>
              {HOW_IT_WORKS_DATA.heading}
            </h2>
            <p style={{ margin: '12px 0 0 0' }}>
              {HOW_IT_WORKS_DATA.description}
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <a
              className="btn bs"
              href={HOW_IT_WORKS_DATA.guidebookHref}
              aria-label={HOW_IT_WORKS_DATA.guidebookAriaLabel}
            >
              {HOW_IT_WORKS_DATA.guidebookLabel}
            </a>
            <SmartLink className="btn bl" href={HOW_IT_WORKS_DATA.criteriaHref}>
              {HOW_IT_WORKS_DATA.criteriaLabel}
            </SmartLink>
          </div>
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
          {HOW_IT_WORKS_DATA.steps.map((step) => (
            <li
              key={step.number}
              style={{
                background: '#ffffff',
                border: '1px solid #d9d6ca',
                borderTop: '6px solid #007a00',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              <div
                style={{
                  fontFamily: 'Oswald, sans-serif',
                  fontSize: '34px',
                  color: '#e9a800',
                }}
              >
                {step.number}
              </div>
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
