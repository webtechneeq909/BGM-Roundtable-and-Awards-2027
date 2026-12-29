import { TOP_BAR_DATA } from '../../data/homeData';

export function TopBar() {
  return (
    <div style={{ background: '#1c2a20', color: '#c9d48c' }}>
      <div
        className="wrap"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: '8px',
          paddingTop: '8px',
          paddingBottom: '8px',
          fontSize: '14px',
        }}
      >
        <div className="cap" style={{ color: '#c9d48c' }}>
          {TOP_BAR_DATA.breadcrumb}
        </div>
        <div className="cap hidem" style={{ color: '#c9d48c' }}>
          {TOP_BAR_DATA.contact}
        </div>
      </div>
    </div>
  );
}
