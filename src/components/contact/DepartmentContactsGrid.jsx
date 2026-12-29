import { DEPARTMENT_CONTACTS_DATA } from '../../data/contactData';

export function DepartmentContactsGrid() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '16px',
      }}
    >
      {DEPARTMENT_CONTACTS_DATA.map((dept) => (
        <div
          key={dept.title}
          style={{
            background: '#ffffff',
            border: '1px solid #d9d6ca',
            borderTop: '6px solid #5e7f2e',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <div className="h3" style={{ fontSize: '21px' }}>
            {dept.title}
          </div>
          <p className="cap" style={{ margin: 0 }}>
            {dept.description}
          </p>
          <div
            style={{
              fontFamily: 'Oswald, sans-serif',
              color: '#4f5557',
              fontStyle: 'italic',
            }}
          >
            {dept.contactRole}
          </div>
          <div
            className="cap"
            style={{ color: '#4f5557', fontStyle: 'italic' }}
          >
            {dept.phone}
          </div>
          <a className="cap" href={`mailto:${dept.email}`}>
            {dept.email}
          </a>
        </div>
      ))}
    </div>
  );
}
