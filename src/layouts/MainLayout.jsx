import { Link, Outlet } from 'react-router-dom';

function BrandMark() {
  return (
    <Link className="brand" to="/" aria-label="Quiz Room home">
      <span className="brand-mark" aria-hidden="true">
        <i /><i /><i /><i />
      </span>
      <span className="brand-name">QUIZ<span>/</span>ROOM</span>
    </Link>
  );
}

export default function MainLayout() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <BrandMark />
        <span className="header-note"><span className="header-note-dot" /> PHASE ONE · INTERACTIVE QUIZ ENGINE</span>
      </header>
      <main id="main-content" className="page-main">
        <Outlet />
      </main>
      <footer className="site-footer">
        <span>Made for curious minds.</span>
        <span className="footer-right">10 QUESTIONS <span>·</span> ONE GOOD FOCUS</span>
      </footer>
    </div>
  );
}