import { AWARD_CATEGORIES, SPECIAL_AWARDS } from '../../data/homeData';
import { SmartLink } from '../layout/SmartLink';

function CategoryIcon({ category }) {
  return (
    <svg
      aria-hidden="true"
      width="40"
      height="40"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#007a00"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {category.svgRects?.map((rect, idx) => (
        <rect
          key={idx}
          x={rect.x}
          y={rect.y}
          width={rect.width}
          height={rect.height}
        />
      ))}
      {category.svgPaths.map((d, idx) => (
        <path key={idx} d={d} />
      ))}
    </svg>
  );
}

export function CategoriesSection() {
  return (
    <section
      className="sec"
      id="categories"
      style={{ background: '#f6f2dc' }}
    >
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
              Award categories
            </div>
            <h2 className="h2" style={{ marginTop: '8px' }}>
              Five ways to be recognised
            </h2>
            <p style={{ margin: '12px 0 0 0' }}>
              Each category winner receives &#8377;5 lakh, a trophy and a
              citation. Every category is also a theme at the Roundtable, so
              winning work joins the conversation on the day.
            </p>
          </div>
          <SmartLink className="btn bs" href="/awards">
            All category details
          </SmartLink>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '16px',
          }}
        >
          {AWARD_CATEGORIES.map((category) => (
            <SmartLink
              key={category.id}
              href={category.href}
              style={{
                background: '#ffffff',
                border: '1px solid #d9d6ca',
                borderTop: '6px solid #5e7f2e',
                padding: '28px 24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                textDecoration: 'none',
                color: '#1c2a20',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                }}
              >
                <CategoryIcon category={category} />
                <span
                  style={{
                    fontFamily: 'Oswald, sans-serif',
                    fontSize: '30px',
                    color: '#0c4a21',
                    fontWeight: 600,
                  }}
                >
                  {category.number}
                </span>
              </div>
              <h3 className="h3" style={{ fontSize: '21px' }}>
                {category.title}
              </h3>
              <p className="cap" style={{ margin: 0, flexGrow: 1 }}>
                {category.description}
              </p>
              <span
                className="eb"
                style={{
                  fontSize: '14px',
                  color: '#007a00',
                  textDecoration: 'underline',
                }}
              >
                See the category
              </span>
            </SmartLink>
          ))}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '16px',
          }}
        >
          {SPECIAL_AWARDS.map((award) => (
            <div
              key={award.title}
              style={{
                background: '#0c4a21',
                color: '#ffffff',
                padding: '24px',
              }}
            >
              <div className="eb" style={{ color: '#e9a800', fontSize: '14px' }}>
                {award.eyebrow}
              </div>
              <div
                className="h3"
                style={{ color: '#ffffff', marginTop: '6px' }}
              >
                {award.title}
              </div>
              <p className="cap" style={{ margin: '8px 0 0 0' }}>
                {award.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
