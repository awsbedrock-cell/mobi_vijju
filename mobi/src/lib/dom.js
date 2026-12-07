export function onDocumentReady(callback) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', callback, { once: true });
    return;
  }

  callback();
}

export function selectAll(selector) {
  return document.querySelectorAll(selector);
}

export function appRoot() {
  const root = document.getElementById('root');
  if (!root) throw new Error('Missing React root');
  return root;
}
