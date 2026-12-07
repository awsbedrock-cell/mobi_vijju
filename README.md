# MOBI Vijju

The static site lives in `mobi/`. Its entry page is `mobi/index.html`.

## Run and build

From the repository root, with Node.js, npm, and Python 3 available:

```sh
cd mobi
npm ci
npm run build
npm start
```

Open `http://127.0.0.1:8000/`. The build regenerates Tailwind CSS and the browser bundles. Run `npm run typecheck` from `mobi/` to check the TypeScript sources.

## Pages

Each `mobi/*.html` file maps to the same path on the local server. The main areas include the dashboard, POS, inventory, products, orders, purchase, customers, CRM, suppliers, staff, reports, and settings. The source directory also contains authentication pages, contact pages, and UI examples.

The React catalog preview uses the original mock records from the legacy screens. Categories stores edits in the current browser. Other catalog edits last until you leave the screen.

| Screen | Preview route |
| --- | --- |
| Categories | `/categories-react.html#/categories` |
| Units | `/categories-react.html#/units` |
| Variants | `/categories-react.html#/variants` |
| Warranties | `/categories-react.html#/warranties` |

## Build dependencies

| Package | Version | Purpose |
| --- | --- | --- |
| `tailwindcss`, `@tailwindcss/cli` | 4.3.5 | Compile Tailwind utilities and the site stylesheet |
| `esbuild` | 0.28.2 | Bundle browser scripts |
| `datatables.net` | 3.1.6 | Table behavior |
| `datatables.net-rowgroup` | 2.1.1 | Row grouping |
| `jquery` | 4.1.0 | Existing DataTables integration |
| `highlight.js` | 11.12.0 | Syntax highlighting in UI examples |
| `react`, `react-dom` | 19.2.0 | React components and browser rendering |
| `react-router` | 7.18.7 | Static-friendly hash routing |
| `typescript` | 5.9.3 | Type checking |
| `@types/react`, `@types/react-dom` | 19.2.2 | React type declarations |

## Static-site-creation gate

Run `git config core.hooksPath .githooks` from the repository root after cloning. Run `./validate.ps1` on Windows or `bash ./validate.sh` from `mobi/` to check the site manually.

The gate checks the repository structure and build. The legacy HTML screens still need a full React and typed entity migration before client onboarding.
