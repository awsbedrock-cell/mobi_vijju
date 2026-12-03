import hljs from 'highlight.js/lib/core';
import css from 'highlight.js/lib/languages/css';
import javascript from 'highlight.js/lib/languages/javascript';
import xml from 'highlight.js/lib/languages/xml';

hljs.registerLanguage('css', css);
hljs.registerLanguage('javascript', javascript);
hljs.registerLanguage('xml', xml);

document.addEventListener('DOMContentLoaded', () => {
  for (const example of document.querySelectorAll('deckgo-highlight-code')) {
    const code = example.querySelector('code');
    const language = example.getAttribute('language') || example.getAttribute('lang');
    if (!code || !language || !hljs.getLanguage(language)) continue;
    code.classList.add('language-' + language);
    hljs.highlightElement(code);
  }
});
