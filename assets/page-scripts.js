(() => {
  const loader = document.currentScript;
  const entries = loader.dataset.entries.split(' ');
  if (location.protocol === 'file:') {
    document.write(
      '<script defer src="./assets/file-page-bundle.js" data-entries="' +
      loader.dataset.entries + '"><\/script>'
    );
    return;
  }

  for (const href of (loader.dataset.preloads || '').split(' ').filter(Boolean)) {
    document.write('<link rel="modulepreload" crossorigin href="' + href + '">');
  }
  for (const src of entries) {
    document.write('<script type="module" crossorigin src="' + src + '"><\/script>');
  }
})();
