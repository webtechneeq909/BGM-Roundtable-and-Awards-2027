import { AWARDS_CATEGORIES_SECTION_DATA } from '../../data/awardsData';
import { SmartLink } from '../layout/SmartLink';

function CategoryBadgeIcon({ category }) {
  return (
    <svg
      aria-hidden="true"
      width="30"
      height="30"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#c9d48c"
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

export function AwardCategoriesList() {
  return (
    <section
      className="sec"
      style={{ background: '#f6f2dc', paddingTop: '72px' }}
    >
      <div
        className="wrap"
        style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
      >
        <div className="eb" style={{ color: '#007a00' }}>
          {AWARDS_CATEGORIES_SECTION_DATA.eyebrow}
        </div>
        <h2 className="h2">{AWARDS_CATEGORIES_SECTION_DATA.heading}</h2>
        <p style={{ margin: '0 0 12px 0', maxWidth: '760px' }}>
          {AWARDS_CATEGORIES_SECTION_DATA.intro}
        </p>

        {AWARDS_CATEGORIES_SECTION_DATA.categories.map((category) => (
          <article
            key={category.id}
            id={category.id}
            style={{
              background: '#ffffff',
              border: '1px solid #d9d6ca',
              display: 'flex',
              flexWrap: 'wrap',
              gap: 0,
            }}
          >
            <div
              style={{
                flex: '0 1 340px',
                minWidth: '260px',
                minHeight: '280px',
                position: 'relative',
                background: '#0c4a21',
              }}
            >
              <img
                src={category.image}
                alt={category.imageAlt}
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  background: '#0c4a21',
                  padding: '12px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                }}
              >
                <span
                  style={{
                    fontFamily: 'Oswald, sans-serif',
                    fontSize: '36px',
                    fontWeight: 600,
                    color: '#e9a800',
                    lineHeight: 1,
                  }}
                >
                  {category.number}
                </span>
                <CategoryBadgeIcon category={category} />
              </div>
            </div>

            <div
              style={{
                flex: '1 1 480px',
                minWidth: 0,
                padding: '28px 32px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <h3 className="h3" style={{ fontSize: '28px' }}>
                {category.title}
              </h3>
              <p style={{ margin: 0 }}>{category.description}</p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '20px',
                  marginTop: '6px',
                }}
              >
                <div>
                  <div
                    className="eb"
                    style={{ fontSize: '14px', color: '#007a00' }}
                  >
                    At the Roundtable
                  </div>
                  <p className="cap" style={{ margin: '4px 0 0 0' }}>
                    {category.roundtableFocus}
                  </p>
                </div>
                <div>
                  <div
                    className="eb"
                    style={{ fontSize: '14px', color: '#007a00' }}
                  >
                    The prize
                  </div>
                  <p className="cap" style={{ margin: '4px 0 0 0' }}>
                    {category.prizeText}
                  </p>
                </div>
              </div>

              <div style={{ marginTop: '8px' }}>
                <SmartLink
                  className="btn bp"
                  href={AWARDS_CATEGORIES_SECTION_DATA.ctaHref}
                >
                  {AWARDS_CATEGORIES_SECTION_DATA.ctaLabel}
                </SmartLink>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
