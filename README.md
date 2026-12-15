# maikpleines.com

Persönliche Website von Maik Pleines. React, React Three Fiber und [Vite+](https://viteplus.dev).

## Entwickeln

Voraussetzung: Node.js 22.18 oder neuer.

```sh
npm install
npm run dev      # Entwicklungsserver (vp dev)
npm run build    # Produktions-Build nach dist/ (vp build)
npm run preview  # Build lokal ansehen
```

## Aufbau

- `src/App.tsx`: Seite, Sprachwahl (EN/DE, wird im Browser gemerkt)
- `src/i18n.ts`: alle Texte in Englisch und Deutsch
- `src/config.ts`: E-Mail, GitHub und Signal
- `src/components/CubeLattice.tsx`: 3D-Würfelgitter (React Three Fiber, wird nachgeladen)
- `src/components/GridBackground.tsx`: animiertes Raster im Hintergrund
- `src/styles.css`: Farben, Schriften, Layout

## Schriften

Libron (OFL) und JetBrains Mono kommen über `@fontsource`. MonoLisa ist kommerziell und
nicht enthalten: Mit Lizenz die Webfont-Dateien nach `public/fonts/` legen und per
`@font-face` in `src/styles.css` einbinden, der Font-Stack greift dann automatisch.

## Deployment

Vercel: Repo importieren, Framework "Vite", Build `npm run build`, Output `dist`
(steht auch in `vercel.json`).
