import { createRoot } from 'react-dom/client';
import { App } from '../App';
import { appRoot } from '../lib/dom.js';

createRoot(appRoot()).render(<App />);
