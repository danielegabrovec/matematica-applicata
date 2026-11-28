import { createRoot } from 'react-dom/client';
import '@fontsource-variable/source-sans-3';
import '@fontsource/stix-two-text/400.css';
import '@fontsource/stix-two-text/500.css';
import '@fontsource/stix-two-text/600.css';
import 'katex/dist/katex.min.css';
import './styles.css';
import './study.css';
import './practice.css';
import App from './App';

createRoot(document.getElementById('root')!).render(<App />);

import './practice/bank.css';
