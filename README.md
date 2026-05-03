# Next.js App Router - ProsatioN Platform Migration

This is the Next.js port of the original Vite + React application.

## Project Structure

```
pn-app-next/
├── app/
│   ├── layout.jsx        (Root layout)
│   └── page.jsx          (Home page)
├── src/
│   ├── components/       (Shared UI components - placeholder)
│   ├── screens/          (Page screen components - to be migrated)
│   ├── templates/        (Reusable layout templates - e.g., Template.jsx)
│   ├── data/             (Category data, constants - e.g., DiscoFashion.jsx)
│   └── styles/           (Global CSS - e.g., globals.css)
├── public/               (Static assets - to be mirrored from Vite app)
├── next.config.js        (Next.js configuration)
├── jsconfig.json         (Path aliases)
├── package.json
└── .eslintrc.json
```

## Getting Started

```bash
npm install
npm run dev
```

## Migration Status

- [x] Next.js App Router setup
- [ ] Migrate screen components
- [ ] Migrate data modules
- [ ] Migrate template component
- [ ] Copy public assets
- [ ] Update routing
- [ ] Visual parity testing

## Notes

- All styles are currently inline in JSX components (preserved as-is)
- No Tailwind CSS or styling libraries
- No TypeScript
- App Router (not Pages Router)
