import type { dict } from '../i18n';
import { EMAIL, GITHUB_URL, GITHUB_USER, SIGNAL_URL, SIGNAL_USER } from '../config';

type T = (typeof dict)['en'];

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4 12L12 4M6 4h6v6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Contact({ t }: { t: T }) {
  const tiles = [
    { label: t.emailLabel, value: EMAIL, href: `mailto:${EMAIL}`, wide: false },
    { label: 'GitHub', value: `github.com/${GITHUB_USER}`, href: GITHUB_URL, wide: false },
    { label: 'Signal', value: SIGNAL_USER, href: SIGNAL_URL, wide: true },
  ];

  return (
    <section id="contact" aria-labelledby="h-contact" className="section">
      <h2 id="h-contact" className="mono label center">
        {t.contact}
      </h2>
      <div className="tiles">
        {tiles.map((tile) => (
          <a key={tile.label} className={`tile${tile.wide ? ' wide' : ''}`} href={tile.href}>
            <span className="tile-top">
              <span className="mono label">{tile.label}</span>
              <Arrow />
            </span>
            <span className="tile-value">{tile.value}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
