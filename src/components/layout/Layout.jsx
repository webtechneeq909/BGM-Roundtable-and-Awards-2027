import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { TopBar } from './TopBar';
import { MainSiteNav } from './MainSiteNav';
import { Header } from './Header';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

const SHOW_MAIN_SITE_NAV = false;

export function Layout({ title, children }) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (title) {
      document.title = title;
    }
  }, [title]);

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const timer = window.setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 40);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    return undefined;
  }, [pathname, hash]);

  return (
    <div className="app-shell">
      <TopBar />
      {SHOW_MAIN_SITE_NAV && <MainSiteNav />}
      <Header />
      <Navbar />
      <main key={pathname} className="page-transition">
        {children}
      </main>
      <Footer />
    </div>
  );
}
