import type { dict } from '../i18n';

type T = (typeof dict)['en'];

function HollowMarker() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="var(--bg)" aria-hidden="true">
      <path
        d="M11 2 C16 2 20 6 20 11 C19 16 15 20 10 20 C5 19 2 15 2 10 C3 5 6 2 11 2Z"
        stroke="var(--accent)"
        strokeWidth="2"
      />
    </svg>
  );
}

function FilledMarker() {
  return (
    <svg width="24" height="24" viewBox="0 0 22 22" aria-hidden="true">
      <path
        d="M11 1 C17 1 21 6 21 11 C21 17 16 21 11 21 C5 21 1 16 1 11 C1 5 5 1 11 1Z"
        fill="var(--accent)"
      />
    </svg>
  );
}

export default function Timeline({ t }: { t: T }) {
  const stations = [
    { label: '2016', text: t.st1 },
    { label: '2016 – 2025', text: t.st2 },
    { label: '2025', text: t.st3 },
    { label: t.today, text: t.st4, current: true },
  ];

  return (
    <section id="now" aria-labelledby="h-now" className="section">
      <div className="section-head">
        <h2 id="h-now">{t.now}</h2>
        <span className="mono label">{t.asOf}</span>
      </div>
      <ol className="timeline">
        <svg
          className="tl-line"
          aria-hidden="true"
          viewBox="0 0 24 400"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M12 0 C4 40 20 70 12 110 C4 150 20 190 12 230 C4 270 20 310 12 350 C8 375 14 390 12 400"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="2 7"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        {stations.map((s) => (
          <li key={s.label} className="station">
            <span className="marker">{s.current ? <FilledMarker /> : <HollowMarker />}</span>
            <span className="mono label">{s.label}</span>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
