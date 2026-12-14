# Mateus Mattos — Portfolio

My personal portfolio, presenting my professional experience, selected software projects and technical background, with a focus on backend development, system integration and full-stack applications.

**[Visit the live website](https://portfolio-orcin-theta-11.vercel.app/)**

## About the project

The website takes inspiration from technical documentation and software wikis. I wanted a simple, readable interface that communicates effectively with both technical and non-technical audiences, without relying on elaborate animations or UI libraries.

The project also gave me an opportunity to revisit Vue and put my knowledge of Sass, responsive layouts and component-based development into practice.

## Features

- About, Projects, Experience, Skills and Contact sections.
- English and Brazilian Portuguese language switching.
- Responsive desktop layout with a sticky sidebar and mobile navigation drawer.
- Active section highlighting and anchor-based navigation.
- Keyboard navigation, focus indicators and reduced-motion support.

## Technologies

- Vue 3 — Composition API
- TypeScript
- Vite
- SCSS — shared design tokens, responsive mixins and component styles
- Vercel — deployment

## Selected projects

| Project | Description |
| --- | --- |
| [Integration Platform](https://github.com/MMattoss/integration-platform) | Configurable workflow orchestration and third-party system integration. Currently in development. |
| [GestãoClick Integration](https://github.com/MMattoss/erp-google-sheets-integration) | Historical freelance project for synchronizing ERP data with Google Sheets and MongoDB. |
| [Furniro](https://github.com/MMattoss/furniro-website) | Furniture storefront developed during the Compass UOL scholarship program. [Live demo](https://furniro-website-gold.vercel.app/). |
| [Project Manager](https://github.com/MVISHNU-BR/TI-REX-Desafio-02) | Collaborative scholarship project featuring authentication, Kanban cards and a responsive grid. |

## Project structure

```text
src/
├── assets/
│   └── scss/          # Global styles, variables, mixins and layout
├── components/
│   ├── Navbar.vue
│   ├── Sidebar.vue
│   └── sections/     # Individual portfolio sections
├── composables/
│   └── useLanguage.ts
├── locales/
│   ├── en.json
│   └── pt-BR.json
├── App.vue
└── main.ts
```

The language preference is shared through a Vue composable using reactive state and computed messages. Mobile navigation state is managed in the parent component. The application does not require an external state management library, a router, a backend or environment variables.

## Local development

Node.js 22.18.0 or later in the 22.x series, or Node.js 24.12.0 or later, is required by the project's declared engine range. Node.js 24 LTS is recommended.

```bash
git clone https://github.com/MMattoss/portfolio.git
cd portfolio
npm ci
npm run dev
```

Open the local URL printed by Vite.

### Production build

```bash
npm run build
npm run preview
```

The build includes TypeScript checking and generates static assets in `dist/`.

## Deployment

The portfolio is hosted on Vercel using the Vite framework preset, with `npm run build` as the build command and `dist` as the output directory.

## Contact

- [LinkedIn](https://linkedin.com/in/mateusmattosbarreto)
- [GitHub](https://github.com/MMattoss)
- [Email](mailto:mateus.mattoss@outlook.com)
