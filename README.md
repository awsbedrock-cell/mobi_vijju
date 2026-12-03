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

Open `http://127.0.0.1:8000/`. The build regenerates Tailwind CSS and the script bundle used when opening pages directly from the filesystem.

## Pages

Each `mobi/*.html` file maps to the same path on the local server. The main areas include the dashboard, POS, inventory, products, orders, purchase, customers, CRM, suppliers, staff, reports, and settings. The source directory also contains authentication pages, contact pages, and UI examples.

## Build dependencies

| Package | Version | Purpose |
| --- | --- | --- |
| `tailwindcss`, `@tailwindcss/cli` | 4.3.5 | Compile Tailwind utilities and the site stylesheet |
| `esbuild` | 0.28.2 | Bundle browser scripts |
| `datatables.net` | 3.1.6 | Table behavior |
| `datatables.net-rowgroup` | 2.1.1 | Row grouping |
| `jquery` | 4.1.0 | Existing DataTables integration |
| `highlight.js` | 11.12.0 | Syntax highlighting in UI examples |

## Static-site-creation gate

Run `git config core.hooksPath .githooks` from the repository root after cloning. Run `./validate.ps1` on Windows or `bash ./validate.sh` from `mobi/` to check the site manually.

The gate checks the repository structure and build. The legacy HTML screens still need a full React and typed entity migration before client onboarding.
