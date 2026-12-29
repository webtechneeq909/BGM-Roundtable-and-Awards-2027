import { useEffect, useRef, useState } from 'react';
import { MAIN_SITE_LINKS } from '../../data/homeData';

function ChevronIcon({ rotated }) {
  return (
    <svg
      aria-hidden="true"
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        transform: rotated ? 'rotate(180deg)' : 'rotate(0deg)',
        transition: 'transform 150ms ease',
      }}
    >
      <path d="M2 3.5L5 6.5L8 3.5" />
    </svg>
  );
}

export function MainSiteNav() {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenMenu(null);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  const closeSidebar = () => {
    setMobileOpen(false);
  };

  return (
    <div
      ref={navRef}
      role="navigation"
      aria-label="BGM Foundation main navigation"
      style={{
        background: '#fbfaf4',
        borderBottom: '1px solid #d9d6ca',
        position: 'relative',
        zIndex: 20,
      }}
    >
      <div className="wrap site-nav-desktop">
        {MAIN_SITE_LINKS.map((link) => {
          const hasChildren = Boolean(link.children?.length);
          const isOpen = openMenu === link.label;

          if (!hasChildren) {
            return (
              <a key={link.label} className="site-nav-link" href={link.href}>
                {link.label}
              </a>
            );
          }

          return (
            <div
              key={link.label}
              className={`site-nav-item${isOpen ? ' is-open' : ''}`}
              onMouseEnter={() => setOpenMenu(link.label)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                className="site-nav-link"
                aria-haspopup="true"
                aria-expanded={isOpen}
                onClick={() =>
                  setOpenMenu((prev) => (prev === link.label ? null : link.label))
                }
              >
                <span>{link.label}</span>
                <ChevronIcon rotated={isOpen} />
              </button>

              {isOpen && (
                <div className="site-nav-dropdown" role="menu">
                  {link.children.map((child) => (
                    <a
                      key={child.label}
                      className="site-nav-dropdown-link"
                      href={child.href}
                      role="menuitem"
                      onClick={() => setOpenMenu(null)}
                    >
                      {child.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="wrap site-nav-mobile-bar">
        <span
          className="eb"
          style={{ fontSize: '14px', color: '#0c4a21', fontWeight: 500 }}
        >
          BGM Foundation
        </span>
        <button
          type="button"
          className="site-nav-toggle"
          aria-label="Open main navigation menu"
          aria-expanded={mobileOpen}
          aria-controls="main-site-sidebar"
          onClick={() => setMobileOpen(true)}
        >
          <svg
            aria-hidden="true"
            width="16"
            height="14"
            viewBox="0 0 16 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <path d="M1 2h14M1 7h14M1 12h14" />
          </svg>
          <span>Menu</span>
        </button>
      </div>

      <div
        className={`site-sidebar-backdrop${mobileOpen ? ' is-open' : ''}`}
        onClick={closeSidebar}
        aria-hidden="true"
      />

      <aside
        id="main-site-sidebar"
        aria-label="BGM Foundation sidebar menu"
        aria-hidden={!mobileOpen}
        className={`site-sidebar-drawer${mobileOpen ? ' is-open' : ''}`}
      >
        <div
          style={{
            background: '#0c4a21',
            color: '#ffffff',
            padding: '16px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '3px solid #e9a800',
          }}
        >
          <span
            className="eb"
            style={{ color: '#e9a800', fontSize: '15px', fontWeight: 500 }}
          >
            BGM Foundation
          </span>
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={closeSidebar}
            style={{
              background: 'transparent',
              border: '1px solid #c9d48c',
              color: '#ffffff',
              width: '34px',
              height: '34px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              fontSize: '20px',
              lineHeight: 1,
            }}
          >
            &times;
          </button>
        </div>

        <div style={{ overflowY: 'auto', flex: 1 }}>
          {MAIN_SITE_LINKS.map((link) => {
            const hasChildren = Boolean(link.children?.length);
            const isExpanded = mobileAccordion === link.label;

            if (!hasChildren) {
              return (
                <a
                  key={link.label}
                  className="site-sidebar-link"
                  href={link.href}
                  onClick={closeSidebar}
                >
                  {link.label}
                </a>
              );
            }

            return (
              <div key={link.label}>
                <button
                  type="button"
                  className="site-sidebar-trigger"
                  aria-expanded={isExpanded}
                  onClick={() =>
                    setMobileAccordion((prev) =>
                      prev === link.label ? null : link.label
                    )
                  }
                >
                  <span>{link.label}</span>
                  <ChevronIcon rotated={isExpanded} />
                </button>
                {isExpanded && (
                  <div>
                    {link.children.map((child) => (
                      <a
                        key={child.label}
                        className="site-sidebar-sublink"
                        href={child.href}
                        onClick={closeSidebar}
                      >
                        {child.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </aside>
    </div>
  );
}
