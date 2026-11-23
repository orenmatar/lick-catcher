/* Per-device settings, kept in localStorage (never in the Gist, except clientId). */
import { LS } from './util.js';

export const settings = Object.assign(
  { clientId:'', ghToken:'', gistId:'', len:10, gap:'same', reps:'0', deviceId:'' },
  LS.get('settings', {})
);
// One-time switch of the break default to "same length as lick" (v2); later choices stick.
if (!settings.gapV2) { settings.gap = 'same'; settings.gapV2 = true; LS.set('settings', settings); }
export const saveSettings = () => LS.set('settings', settings);

export const REDIRECT = location.origin + location.pathname;
export const QUICK = location.hash === '#quick';
