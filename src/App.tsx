import { lazy, Suspense, useEffect, useState } from 'react';
import { dict, initialLang, type Lang } from './i18n';
import { SIGNAL_URL, EMAIL } from './config';
import GridBackground from './components/GridBackground';
import Contact from './components/Contact';
import Timeline from './components/Timeline';
import LangToggle from './components/LangToggle';

// three.js ist gross: der 3D-Teil wird erst nach dem ersten Rendern geladen.
const CubeLattice = lazy(() => import('./components/CubeLattice'));

function LogoMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="9" height="9" stroke="currentColor" strokeWidth="1.5" />
      <rect x="12" y="1" width="9" height="9" stroke="currentColor" strokeWidth="1.5" />
      <rect x="1" y="12" width="9" height="9" stroke="currentColor" strokeWidth="1.5" />
      <rect x="12" y="12" width="9" height="9" fill="var(--accent)" />
    </svg>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang);
  const t = dict[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.docTitle;
    try {
      localStorage.setItem('lang', lang);
    } catch {
      /* ignorieren */
    }
  }, [lang, t.docTitle]);

  return (
    <div className="page" id="top">
      <GridBackground />

      <header className="site-header">
        <a href="#top" className="brand">
          <LogoMark />
          <span>Maik Pleines</span>
        </a>
        <nav aria-label={t.navLabel} className="site-nav">
          <a className="nav" href="#top">
            {t.navHome}
          </a>
          <a className="nav" href="#now">
            {t.navNow}
          </a>
          <a className="nav" href="#contact">
            {t.navContact}
          </a>
        </nav>
      </header>

      <main className="main">
        <section aria-label={t.introLabel} className="hero">
          <div className="stage" role="img" aria-label={t.stageLabel}>
            <Suspense fallback={null}>
              <CubeLattice />
            </Suspense>
          </div>
          <h1 className="intro">
            {t.intro}
            <span className="reach">
              {t.reachPre}{' '}
              <a className="ul" href={`mailto:${EMAIL}`}>
                {t.reachEmail}
              </a>{' '}
              {t.reachOr}{' '}
              <a className="ul" href={SIGNAL_URL}>
                Signal
              </a>
              .
            </span>
          </h1>
        </section>

        <Contact t={t} />
        <Timeline t={t} />
      </main>

      <footer className="site-footer mono">
        <span>© 2026 Maik Pleines</span>
        <LangToggle lang={lang} onChange={setLang} label={t.langLabel} />
      </footer>
    </div>
  );
}
