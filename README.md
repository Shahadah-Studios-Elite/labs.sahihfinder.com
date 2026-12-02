# SahihFinder Labs

SahihFinder Labs is the research and experimentation hub for SahihFinder.

This repository contains a React and TypeScript website featuring:

- Experimental knowledge tools
- The Sahih Atlas interactive hadith geography and timeline
- Hackathon announcements and a community waitlist
- Information about future SahihFinder developer projects

## Live Site

[https://labs.sahihfinder.com](https://labs.sahihfinder.com)

## Featured Experiment

### Sahih Atlas

Sahih Atlas connects authenticated hadith records with historical geography.

It includes:

- Interactive Leaflet maps
- Historical timeline epochs
- Arabic hadith text
- English translations
- Narrator and compiler information
- Historical locations and context
- Event-to-location map navigation

## Technology

- React
- TypeScript
- JavaScript
- Vite
- Tailwind CSS
- Leaflet
- Lucide React
- GitHub Pages

## Getting Started

### Requirements

- Node.js 18 or newer
- npm

### Installation

```bash
git clone https://github.com/Shahadah-Studios-Elite/labs.sahihfinder.com.git
cd labs.sahihfinder.com
npm install
```

### Development

```bash
npm run dev
```

Vite will provide a local development URL, usually `http://localhost:5173`.

### Production Build

```bash
npm run build
```

The generated files will be placed in the `dist` directory.

## Project Structure

```text
.
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   ├── 404.html
│   ├── Logo.svg
│   └── logo.svg
├── src/
│   ├── App.tsx
│   ├── index.css
│   └── main.jsx
└── sahih-atlas/
    ├── index.html
    ├── main.tsx
    ├── SahihAtlas.tsx
    └── data.ts
```

## Contributing

Contributions are welcome. Please open an issue before submitting a large change or new experiment.

## License

No license has been specified for this project.
