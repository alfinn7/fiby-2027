// Dual-mode config:
// - On localhost / 127.0.0.1: uses local Node server.mjs ('')
// - On HTTPS static hosting (GitHub Pages / Firebase Spark / Cloudflare Pages):
//   uses the deployed zero-cost Google Apps Script Web App API.
const GAS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbzzRT9kK_m9X-MpUbKGgwDKUb64UibcD_Vztu8InOtV1kOhvdWgmUY75F-mILje8MAKWw/exec';

const isLocal =
  typeof window !== 'undefined' &&
  (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost');

export const API_BASE = isLocal ? '' : GAS_WEB_APP_URL;
