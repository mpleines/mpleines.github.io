export type Lang = 'en' | 'de';

const en = {
  docTitle: 'Maik Pleines – Software Developer',
  navLabel: 'Main navigation',
  navHome: 'Home',
  navNow: 'Now',
  navContact: 'Contact',
  introLabel: 'Introduction',
  stageLabel: 'Interactive 3D grid of 27 cubes. Drag to rotate, click to fill a cube.',
  intro: "Hi! I'm Maik and I've been building websites and apps for about 10 years.",
  reachPre: 'Feel free to reach out by',
  reachEmail: 'email',
  reachOr: 'or',
  contact: 'Contact',
  emailLabel: 'Email',
  now: 'Now',
  asOf: 'As of December 15, 2026',
  st1: 'Started building websites and apps.',
  st2: 'Nearly a decade of shipping: many projects, teams and stacks, too many to list here.',
  st3: 'I built ResuGenie, an AI-powered resume creator.',
  today: 'Today',
  st4: 'Lots of agentic coding, plus personal projects I build in my free time.',
  langLabel: 'Language',
};

type Dict = Record<keyof typeof en, string>;

const de: Dict = {
  docTitle: 'Maik Pleines – Softwareentwickler',
  navLabel: 'Hauptnavigation',
  navHome: 'Start',
  navNow: 'Zurzeit',
  navContact: 'Kontakt',
  introLabel: 'Vorstellung',
  stageLabel: 'Interaktives 3D-Raster aus 27 Würfeln. Ziehen zum Drehen, Klick füllt einen Würfel.',
  intro: 'Hi! Ich bin Maik und entwickle seit etwa 10 Jahren Websites und Apps.',
  reachPre: 'Schreib mir gern per',
  reachEmail: 'E-Mail',
  reachOr: 'oder',
  contact: 'Kontakt',
  emailLabel: 'E-Mail',
  now: 'Zurzeit',
  asOf: 'Stand 15. Dezember 2026',
  st1: 'Ich habe angefangen, Websites und Apps zu bauen.',
  st2: 'Fast ein Jahrzehnt Auslieferung: viele Projekte, Teams und Stacks, zu viele für diese Seite.',
  st3: 'Ich habe ResuGenie entwickelt, einen Resume Creator mit AI.',
  today: 'Heute',
  st4: 'Viel Agentic Coding und eigene Projekte, die ich privat umsetze.',
  langLabel: 'Sprache',
};

export const dict: Record<Lang, Dict> = { en, de };

export function initialLang(): Lang {
  try {
    const saved = localStorage.getItem('lang');
    if (saved === 'en' || saved === 'de') return saved;
  } catch {
    /* localStorage kann blockiert sein */
  }
  return navigator.language?.toLowerCase().startsWith('de') ? 'de' : 'en';
}
