const fs = require('node:fs/promises');
const path = require('node:path');
const esbuild = require('esbuild');

const root = path.resolve(__dirname, '..');
const assetReference = /^\.\/assets\/[\w./-]+\.js$/;

async function build() {
  await Promise.all([
    ['datatables.js', 'datatables.js'],
    ['highlight-code.js', 'highlight-code.init-BnNdgSNA.js'],
    ['data/category.ts', 'category-data.js'],
  ].map(([source, output]) => esbuild.build({
    entryPoints: [path.join(root, 'src', source)],
    outfile: path.join(root, 'assets', output),
    bundle: true,
    minify: true,
    format: 'esm',
    target: 'es2022',
    legalComments: 'inline',
  })));

  const entries = new Set();
  const updates = new Map();

  for (const page of await fs.readdir(root)) {
    if (!page.endsWith('.html')) continue;
    const file = path.join(root, page);
    const html = await fs.readFile(file, 'utf8');
    const modules = [...html.matchAll(/<script type="module"(?: crossorigin)? src="([^"]+)"><\/script>/g)];
    const preloads = [...html.matchAll(/<link rel="modulepreload"(?: crossorigin)? href="([^"]+)">/g)];
    const scripts = modules.map(match => match[1]);
    const preloadPaths = preloads.map(match => match[1]);
    const migrated = html.match(/data-entries="([^"]+)"(?: data-preloads="([^"]+)")?/);
    const paths = migrated ? migrated[1].split(' ') : scripts;

    for (const reference of [...paths, ...preloadPaths, ...(migrated?.[2]?.split(' ') || [])]) {
      if (!assetReference.test(reference)) throw new Error(page + ' has an unsupported module path: ' + reference);
      await fs.access(path.resolve(root, reference));
    }
    for (const entry of paths) entries.add(entry);

    let updated = html.replace(/(<link\b[^>]*rel="stylesheet") crossorigin(?= href="\.\/assets\/)/g, '$1');
    if (modules.length) {
      const preloadAttribute = preloadPaths.length ? ' data-preloads="' + preloadPaths.join(' ') + '"' : '';
      const loader = '<script src="./assets/page-scripts.js" data-entries="' + scripts.join(' ') + '"' + preloadAttribute + '></script>';
      updated = updated.replace(modules[0][0], loader);
      for (const [tag] of [...modules.slice(1), ...preloads]) updated = updated.replace(tag, '');
    }
    if (updated !== html) updates.set(file, updated);
  }

  const cases = [...entries].sort().map(entry =>
    'case ' + JSON.stringify(entry) + ': require(' + JSON.stringify(entry) + '); break;'
  );
  const languages = {};
  const langDirectory = path.join(root, 'assets', 'lang');
  for (const file of await fs.readdir(langDirectory)) {
    if (file.endsWith('.json')) languages[path.basename(file, '.json')] = JSON.parse(await fs.readFile(path.join(langDirectory, file), 'utf8'));
  }

  await esbuild.build({
    stdin: {
      contents: 'for (const entry of document.currentScript.dataset.entries.split(" ")) { switch (entry) {\n' + cases.join('\n') + '\n} }',
      resolveDir: root,
      sourcefile: 'file-page-entry.js',
    },
    outfile: path.join(root, 'assets', 'file-page-bundle.js'),
    bundle: true,
    minify: true,
    format: 'iife',
    target: 'es2022',
    plugins: [{
      name: 'file-page-assets',
      setup(builder) {
        builder.onLoad({ filter: /main-B7Jkv9i9\.js$/ }, async ({ path: file }) => {
          const source = await fs.readFile(file, 'utf8');
          const translationRequest = 'await fetch(`assets/lang/` + t + `.json`)';
          if (!source.includes(translationRequest)) throw new Error('Could not locate the language request.');
          const contents = 'const fileLanguages = ' + JSON.stringify(languages) + ';\n' +
            source.replace(translationRequest, '{ ok: Object.hasOwn(fileLanguages, t), json: () => fileLanguages[t] }');
          return { contents };
        });
      },
    }],
  });

  for (const [file, html] of updates) await fs.writeFile(file, html);
  console.log('Bundled ' + entries.size + ' script entries and updated ' + updates.size + ' pages.');
}

build().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
