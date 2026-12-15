import type { Lang } from '../i18n';

type Props = { lang: Lang; onChange: (lang: Lang) => void; label: string };

export default function LangToggle({ lang, onChange, label }: Props) {
  return (
    <div role="group" aria-label={label} className="lang-group">
      {(['en', 'de'] as const).map((l) => (
        <button
          key={l}
          type="button"
          className={`lang${lang === l ? ' on' : ''}`}
          aria-pressed={lang === l}
          onClick={() => onChange(l)}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
