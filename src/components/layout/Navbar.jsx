import { useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../../data/homeData';
import { SmartLink } from './SmartLink';

export function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav
      aria-label="Event sections"
      style={{
        background: '#0c4a21',
        position: 'sticky',
        top: 0,
        zIndex: 5,
      }}
    >
      <div className="wrap nav-scroll">
        {NAV_LINKS.map((item) => {
          const isPortalRoute =
            pathname === '/nomination-portal' ||
            pathname === '/register' ||
            pathname === '/login';
          const isActive =
            pathname === item.href ||
            (isPortalRoute && item.href === '/how-to-nominate');

          return (
            <SmartLink
              key={item.href}
              className={isActive ? 'tab tabon' : 'tab'}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
            >
              {item.label}
            </SmartLink>
          );
        })}
      </div>
    </nav>
  );
}
