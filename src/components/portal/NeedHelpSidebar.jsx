export function NeedHelpSidebar() {
  return (
    <aside className="portal-help-card" aria-label="Need help">
      <div
        className="eb"
        style={{ color: '#0c4a21', fontWeight: 600, fontSize: '15px' }}
      >
        NEED HELP?
      </div>
      <p className="cap" style={{ margin: 0, color: '#1c2a20' }}>
        Write to{' '}
        <a
          href="mailto:info@bgmfoundation.org?subject=Nomination%20query"
          style={{ color: '#007a00', fontWeight: 600 }}
        >
          info@bgmfoundation.org
        </a>{' '}
        with the subject &ldquo;Nomination query&rdquo;, or call{' '}
        <a
          href="tel:02247508002"
          style={{ color: '#007a00', fontWeight: 600, textDecoration: 'none' }}
        >
          022-47508002
        </a>
        .
      </p>
      <p
        className="cap"
        style={{
          margin: 0,
          color: '#1c2a20',
          fontWeight: 600,
          paddingTop: '6px',
          borderTop: '1px solid #d9d6ca',
        }}
      >
        Free to enter. No nomination fee.
      </p>
    </aside>
  );
}
