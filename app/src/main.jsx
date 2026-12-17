import 'react-dom/client'; // loaded first: React draws a random number at startup, so tests see the same random sequence
import { createRoot } from 'react-dom/client';
import './styles.css';
import './badges/definitions'; // the badge list
import './badges/check';       // badges earned after each save
import { applyScheme } from './settings/schemes';
import { startCapabilities } from './state/sync';
import { installListeners } from './app/listeners';
import { onShow } from './app/nav';
import { onShow as todayOnShow } from './today/session';
import { App } from './app/App';

applyScheme();
installListeners();
onShow(t => { if (t === 'today') todayOnShow(); }); // coming back to Today: a session in progress carries on
todayOnShow();
createRoot(document.getElementById('app')).render(<App />);
startCapabilities();
