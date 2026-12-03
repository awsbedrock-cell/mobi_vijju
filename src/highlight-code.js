import hljs from 'highlight.js/lib/core';
import css from 'highlight.js/lib/languages/css';
import javascript from 'highlight.js/lib/languages/javascript';
import xml from 'highlight.js/lib/languages/xml';
import { onDocumentReady, selectAll } from './lib/dom.js';

hljs.registerLanguage('css', css);
hljs.registerLanguage('javascript', javascript);
hljs.registerLanguage('xml', xml);

onDocumentReady(() => {
  for (const example of selectAll('deckgo-highlight-code')) {
    const code = example.querySelector('code');
    const language = example.getAttribute('language') || example.getAttribute('lang');
    if (!code || !language || !hljs.getLanguage(language)) continue;
    code.classList.add('language-' + language);
    hljs.highlightElement(code);
  }
});
