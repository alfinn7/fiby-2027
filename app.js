import { detectInitialLang, formatCompactMoney, formatMoney, formatMoneyInput, parseMoneyInput, saveLang, tr } from './i18n.js?v=4.11';
import { API_BASE } from './config.js?v=4.11';
import { analyzeCreditCards, formatMonthOffset, recommendPaymentMethod, simulateDebtPayoff } from './sim.js?v=4.11';

const SIDEBAR_KEY = 'fiby_2027_sidebar_collapsed';
const THEME_KEY = 'color-scheme';
const TOKEN_KEY = 'fiby_2027_session_token';
const BOOT_CACHE_KEY = 'fiby_2027_boot_cache_v1';
const GAS_MODE = Boolean(API_BASE);

const ICONS = {
  home: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>',
  debt: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>',
  income: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5"/><path d="M5 12l7-7 7 7"/></svg>',
  expense: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M4 12h10M4 17h7"/><circle cx="18" cy="15" r="3"/></svg>',
  sub: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-9-9"/><path d="M21 3v6h-6"/></svg>',
  data: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  bell: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
  dots: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>',
  menu: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  collapse: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/></svg>',
  close: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>',
  lock: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  sun: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>',
  moon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  camera: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h3l2-2h6l2 2h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z"/><circle cx="12" cy="13" r="3.5"/></svg>',
  upload: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
  download: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  logout: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
  alert: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  external: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>'
};

const NAV_IDS = [
  { id: 'overview', icon: 'home' },
  { id: 'debts', icon: 'debt' },
  { id: 'income', icon: 'income' },
  { id: 'expenses', icon: 'expense' },
  { id: 'subs', icon: 'sub' },
  { id: 'data', icon: 'data' }
];

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => (crypto?.randomUUID ? crypto.randomUUID() : 'id-' + Math.random().toString(36).slice(2));
const todayIso = () => new Date().toISOString().slice(0, 10);

let lang = detectInitialLang();
let authInfo = {
  authenticated: false,
  user: null,
  slots: { alfinLocked: false, rubyLocked: false, alfinHasPassword: false, rubyHasPassword: false },
  sheetUrl: '',
  ocrConfigured: false
};
let state = null;
let activeView = 'overview';
let txFilter = 'all';
let txVisibleLimit = 25;
let notifFilter = 'all';
let simBudgetMode = 'total'; // 'total' | 'ccOnly' | 'extra'
let simBudgetAmount = 5800000;
let simStrategy = 'snowball';
let simIncludeInterest = true;
let simBriOps = 2750000;
let advisorAmount = 500000;
let advisorIsReimburse = false;
let popoverOwner = null;
let deferredInstallPrompt = null;

// Auth flow: email -> (password | otp -> set-password)
let loginStep = 'email';
let loginEmail = '';
let loginSetupToken = '';
let loginDevOtp = '';
let loginError = '';
let loginBusy = false;

const t = (key, vars) => tr(lang, key, vars);
const money = (v) => formatMoney(v, lang);
const moneyShort = (v) => formatCompactMoney(v, lang);

// --- Theme ---
const darkMql = window.matchMedia('(prefers-color-scheme: dark)');

function getStoredScheme() {
  try {
    const v = localStorage.getItem(THEME_KEY);
    return v === 'light' || v === 'dark' ? v : null;
  } catch { return null; }
}
function getSystemScheme() { return darkMql.matches ? 'dark' : 'light'; }
function getRenderedScheme() { return getStoredScheme() ?? getSystemScheme(); }

function applySchemeMeta(stored) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) meta.content = stored ?? 'light dark';
  const tc = document.getElementById('fiby-theme-color');
  const rendered = stored ?? getSystemScheme();
  if (tc) tc.content = rendered === 'dark' ? '#141517' : '#F4EFE6';
}

function setThemeMode(mode) {
  try {
    if (mode === 'system') localStorage.removeItem(THEME_KEY);
    else localStorage.setItem(THEME_KEY, mode);
  } catch {}
  applySchemeMeta(mode === 'system' ? null : mode);
  updateThemeIcons();
  if (activeView === 'data' && authInfo.authenticated) render();
}

function toggleQuickTheme() {
  const target = getRenderedScheme() === 'dark' ? 'light' : 'dark';
  setThemeMode(target === getSystemScheme() ? 'system' : target);
}

function updateThemeIcons() {
  const rendered = getRenderedScheme();
  const icon = rendered === 'dark' ? ICONS.sun : ICONS.moon;
  const label = rendered === 'dark' ? 'Mode terang' : 'Mode gelap';
  const sbBtn = document.getElementById('sbThemeBtn');
  if (sbBtn) { sbBtn.innerHTML = icon; sbBtn.title = label; sbBtn.setAttribute('aria-label', label); }
}

darkMql.addEventListener('change', () => {
  applySchemeMeta(getStoredScheme());
  updateThemeIcons();
  if (activeView === 'data' && authInfo.authenticated) render();
});

// --- API helper (dual-mode: Apps Script OR local/Cloud Run server.mjs) ---
function getStoredToken() {
  try { return localStorage.getItem(TOKEN_KEY) || ''; } catch { return ''; }
}
function setStoredToken(tok) {
  try {
    if (tok) localStorage.setItem(TOKEN_KEY, tok);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {}
}

const GAS_ACTION_MAP = {
  '/api/boot': () => ({ action: 'boot' }),
  '/api/auth/me': () => ({ action: 'authMe' }),
  '/api/auth/check-email': () => ({ action: 'checkEmail' }),
  '/api/auth/login-password': () => ({ action: 'loginPassword' }),
  '/api/auth/request-otp': () => ({ action: 'requestOtp' }),
  '/api/auth/verify-otp': () => ({ action: 'verifyOtp' }),
  '/api/auth/set-password': () => ({ action: 'setPassword' }),
  '/api/auth/change-password': () => ({ action: 'changePassword' }),
  '/api/auth/logout': () => ({ action: 'logout' }),
  '/api/state': (m) => ({ action: m === 'PUT' ? 'saveState' : 'getState' }),
  '/api/balances': () => ({ action: 'updateBalances' }),
  '/api/transactions': () => ({ action: 'addTransaction' }),
  '/api/transactions/update': () => ({ action: 'updateTransaction' }),
  '/api/transactions/batch': () => ({ action: 'addBatch' }),
  '/api/guardrails': () => ({ action: 'updateGuardrails' }),
  '/api/mandatory-budgets': () => ({ action: 'saveMandatoryBudgets' }),
  '/api/parse-screenshot': () => ({ action: 'parseScreenshot' }),
  '/api/apply-snapshot': () => ({ action: 'applySnapshot' }),
  '/api/reset': () => ({ action: 'resetBaseline' })
};

async function api(path, options = {}) {
  if (GAS_MODE) {
    const method = (options.method || 'GET').toUpperCase();
    let payload = {};
    if (options.body) {
      try { payload = JSON.parse(options.body); } catch {}
    }
    let meta = GAS_ACTION_MAP[path] ? GAS_ACTION_MAP[path](method) : null;
    if (!meta && path.startsWith('/api/debts/') && path.endsWith('/pay')) {
      meta = { action: 'payDebt' };
      payload.debtId = decodeURIComponent(path.split('/')[3]);
    }
    if (!meta) return { ok: false, status: 404, data: { error: 'Unknown action' } };

    try {
      const res = await fetch(API_BASE, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ ...payload, action: meta.action, token: getStoredToken() })
      });
      const data = await res.json().catch(() => ({ ok: false, error: 'Invalid server response' }));
      if (data.token) setStoredToken(data.token);
      if (meta.action === 'logout') setStoredToken('');
      if (data.code === 'UNAUTHORIZED' && !path.startsWith('/api/auth/')) {
        setStoredToken('');
        authInfo.authenticated = false;
        authInfo.user = null;
        renderRoot();
        return { ok: false, status: 401, data };
      }
      return { ok: Boolean(data.ok), status: data.ok ? 200 : 400, data };
    } catch (err) {
      return { ok: false, status: 503, data: { ok: false, error: err.message || 'Network error' } };
    }
  }

  const res = await fetch(path, {
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && !path.startsWith('/api/auth/')) {
    authInfo.authenticated = false;
    authInfo.user = null;
    renderRoot();
  }
  return { ok: res.ok, status: res.status, data };
}

function readBootCache() {
  try {
    const raw = localStorage.getItem(BOOT_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.state && (parsed.state.dataRev || 0) < 7) return null;
    return parsed;
  } catch { return null; }
}

function writeBootCache() {
  try {
    if (authInfo?.authenticated && state) {
      localStorage.setItem(BOOT_CACHE_KEY, JSON.stringify({ authInfo, state, ts: Date.now() }));
    }
  } catch {}
}

function clearBootCache() {
  try { localStorage.removeItem(BOOT_CACHE_KEY); } catch {}
}

function setSyncing(flag) {
  const chip = document.getElementById('syncChip');
  if (chip) chip.hidden = !flag;
}

function toast(msg, tone = 'default') {
  const el = document.getElementById('toast');
  el.classList.remove('is-success', 'is-error');
  if (tone === 'success') {
    el.classList.add('is-success');
    el.innerHTML = `${ICONS.check}<span>${esc(msg)}</span>`;
  } else if (tone === 'error') {
    el.classList.add('is-error');
    el.textContent = msg;
  } else {
    el.textContent = msg;
  }
  el.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('show'), 2600);
}

async function withBusyButton(btn, busyLabel, fn) {
  if (!btn || btn.disabled) return;
  const origHtml = btn.innerHTML;
  btn.disabled = true;
  btn.classList.add('is-loading');
  btn.innerHTML = `<span class="btn-spinner" aria-hidden="true"></span><span>${esc(busyLabel)}</span>`;
  setSyncing(true);
  try {
    return await fn();
  } catch (err) {
    toast(err?.message || 'Error', 'error');
  } finally {
    setSyncing(false);
    if (btn.isConnected) {
      btn.disabled = false;
      btn.classList.remove('is-loading');
      btn.innerHTML = origHtml;
    }
  }
}

// --- Popovers & Notification Sheet ---
function closePopover() {
  const pop = document.getElementById('popover');
  const bd = document.getElementById('notifBackdrop');
  pop.hidden = true;
  pop.classList.remove('notif-sheet');
  pop.innerHTML = '';
  bd.hidden = true;
  popoverOwner = null;
}

function openPopoverAt(anchorEl, html, isNotif = false) {
  const pop = document.getElementById('popover');
  const bd = document.getElementById('notifBackdrop');
  if (popoverOwner === anchorEl && !pop.hidden) {
    closePopover();
    return;
  }
  popoverOwner = anchorEl;
  pop.innerHTML = html;
  pop.hidden = false;

  const isMobileSheet = isNotif && window.innerWidth <= 767;
  pop.classList.toggle('notif-sheet', isMobileSheet);
  bd.hidden = !isMobileSheet;

  if (isMobileSheet) {
    pop.style.left = '';
    pop.style.top = '';
    pop.style.width = '';
    return;
  }

  pop.style.width = isNotif ? 'min(380px, calc(100vw - 24px))' : '';
  pop.style.left = '0px';
  pop.style.top = '0px';
  const rect = anchorEl.getBoundingClientRect();
  const pRect = pop.getBoundingClientRect();
  const margin = 12;
  let left = Math.max(margin, Math.min(rect.right - pRect.width, window.innerWidth - pRect.width - margin));
  let top = rect.bottom + 6;
  let originY = 'top';
  if (top + pRect.height > window.innerHeight - margin) {
    top = Math.max(margin, rect.top - pRect.height - 6);
    originY = 'bottom';
  }
  pop.style.transformOrigin = `${originY} right`;
  pop.style.left = `${left}px`;
  pop.style.top = `${top}px`;
}

const moneyVal = (v, dec = false) => (v === '' || v === null || v === undefined ? '' : formatMoneyInput(Number(v), lang, { allowDecimal: dec }));
const parseAmt = (elOrVal) => parseMoneyInput(typeof elOrVal === 'string' ? elOrVal : elOrVal?.value, lang);

function bindMoneyInputs(root) {
  if (!root) return;
  root.querySelectorAll('[data-money-input]').forEach((el) => {
    if (el.dataset.moneyBound === '1') return;
    el.dataset.moneyBound = '1';
    const allowDecimal = el.dataset.moneyInput === 'dec';
    const decSep = lang === 'en' ? '.' : ',';
    el.addEventListener('input', (e) => {
      if (e.isComposing) return;
      const raw = el.value;
      const caret = el.selectionStart ?? raw.length;
      const leftRaw = raw.slice(0, caret);
      const tokenCount = (leftRaw.match(/\d/g) || []).length + (allowDecimal && leftRaw.includes(decSep) ? 1 : 0);
      const formatted = formatMoneyInput(raw, lang, { allowDecimal });
      if (formatted === raw) return;
      el.value = formatted;
      if (document.activeElement === el && typeof el.setSelectionRange === 'function') {
        let seen = 0;
        let pos = 0;
        while (pos < formatted.length && seen < tokenCount) {
          const ch = formatted[pos];
          if (/\d/.test(ch) || (allowDecimal && ch === decSep)) seen += 1;
          pos += 1;
        }
        el.setSelectionRange(pos, pos);
      }
    });
  });
}

function openModal(title, bodyHtml, footHtml, onBind) {
  const modal = document.getElementById('modal');
  modal.innerHTML = `
    <div class="modal-head">
      <h3 id="modalTitle" tabindex="-1">${esc(title)}</h3>
      <button type="button" class="icon-ghost tap" data-close-modal aria-label="${esc(t('common.cancel'))}">${ICONS.close}</button>
    </div>
    <div class="modal-body">${bodyHtml}</div>
    <div class="modal-foot">${footHtml}</div>
  `;
  modal.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', () => modal.close()));
  bindMoneyInputs(modal);
  if (onBind) onBind(modal);
  if (!modal.open) modal.showModal();
  modal.querySelector('#modalTitle')?.focus({ preventScroll: true });
}

const modalEl = document.getElementById('modal');
if (!('closedBy' in HTMLDialogElement.prototype)) {
  modalEl.addEventListener('click', (event) => {
    if (event.target !== modalEl) return;
    const r = modalEl.getBoundingClientRect();
    const inside = r.top <= event.clientY && event.clientY <= r.top + r.height && r.left <= event.clientX && event.clientX <= r.left + r.width;
    if (!inside) modalEl.close();
  });
}

// --- Metrics ---
function computeMetrics() {
  const bcaNet = Math.max(0, state.accounts.bcaGross - state.accounts.opaEscrowLocked);
  const safeCash = bcaNet + state.accounts.mandiriDebit;
  const ccDebts = state.debts.filter((d) => d.type === 'cc');
  const instDebts = state.debts.filter((d) => d.type === 'installment');
  const totalCC = ccDebts.reduce((s, d) => s + d.balance, 0);
  const totalInst = instDebts.reduce((s, d) => s + d.balance, 0);
  const totalDebt = totalCC + totalInst;
  const totalInitialDebt = state.debts.reduce((s, d) => s + d.initialBalance, 0);
  const paidOffTotal = Math.max(0, totalInitialDebt - totalDebt);
  const minPayCC = ccDebts.reduce((s, d) => s + (d.minPay || 0), 0);
  const monthlyInst = instDebts.reduce((s, d) => s + (d.monthly || 0), 0);
  const minMonthlyDebt = minPayCC + monthlyInst;
  const activeSubsMonthly = state.subscriptions.filter((s) => s.status !== 'Kill').reduce((a, s) => a + s.amount, 0);
  const totalSubsMonthly = state.subscriptions.reduce((a, s) => a + s.amount, 0);
  const killSavingsMonthly = state.subscriptions.filter((s) => s.status === 'Kill').reduce((a, s) => a + s.amount, 0);

  const grossPendingReimburse = state.transactions
    .filter((tx) => tx.ruleTag === 'REIMBURSE_PENDING' || (tx.category === 'Medis' && (tx.reimburseStatus === 'Belum Klaim' || tx.reimburseStatus === 'Proses CAR/Kantor')))
    .reduce((s, tx) => s + tx.amount, 0);
  const paidMedicalReimburse = state.incomes
    .filter((i) => i.status === 'Paid' && i.stream === 'Reimburse (Medical Claim)')
    .reduce((s, i) => s + i.amount, 0);
  const pendingReimburse = Math.max(0, Number((grossPendingReimburse - paidMedicalReimburse).toFixed(2)));

  const rekanGiftSpent = state.transactions
    .filter((tx) => tx.ruleTag === 'ZERO_BUDGET_BREACH' || tx.category === 'Kado Rekan')
    .reduce((s, tx) => s + tx.amount, 0);

  const kidsGiftSpent = state.transactions
    .filter((tx) => tx.category === 'Kado Anak')
    .reduce((s, tx) => s + tx.amount, 0);

  const isIncomeNeedsReview = (i) => i.reviewStatus === 'NEEDS_REVIEW' || i.stream === 'Perlu Review';
  const isReimburseOrTravel = (i) => i.stream === 'Reimburse (Medical Claim)' || i.stream === 'Uang Dinas Perjalanan';
  const paidIncomeTotal = state.incomes.filter((i) => i.status === 'Paid').reduce((s, i) => s + i.amount, 0);
  const pipelineIncomeTotal = state.incomes.filter((i) => i.status !== 'Paid').reduce((s, i) => s + i.amount, 0);
  const needsReviewIncomeCount = state.incomes.filter(isIncomeNeedsReview).length;
  const needsReviewIncomeTotal = state.incomes.filter(isIncomeNeedsReview).reduce((s, i) => s + i.amount, 0);
  const reimburseTravelIncomeTotal = state.incomes.filter((i) => i.status === 'Paid' && isReimburseOrTravel(i)).reduce((s, i) => s + i.amount, 0);
  const realExpenseTotal = state.transactions
    .filter((tx) => !['INTERNAL_TRANSFER', 'PASS_THROUGH', 'PASS_THROUGH_ESCROW', 'DEBT_PAYMENT'].includes(tx.ruleTag))
    .reduce((s, tx) => s + tx.amount, 0);

  const mandatoryList = Array.isArray(state.mandatoryBudgets) ? state.mandatoryBudgets : [];
  const mandatoryTotal = mandatoryList.reduce((s, x) => s + (Number(x.amount) || 0), 0);
  const mandatoryPendingCount = mandatoryList.filter((x) => !x.funded).length;
  const noNewDebtDays = Math.max(0, Math.floor((Date.now() - new Date(state.guardrails.noNewDebtSince).getTime()) / 86400000));
  const actorName = authInfo.user?.displayName || 'Alfin';
  const unreadCount = state.notifications.filter((n) => !n.readBy?.includes(actorName)).length;

  return {
    bcaNet, safeCash, totalCC, totalInst, totalDebt, totalInitialDebt, paidOffTotal,
    minPayCC, monthlyInst, minMonthlyDebt, activeSubsMonthly, totalSubsMonthly, killSavingsMonthly,
    pendingReimburse, grossPendingReimburse, paidMedicalReimburse, rekanGiftSpent, kidsGiftSpent, paidIncomeTotal, pipelineIncomeTotal,
    needsReviewIncomeCount, needsReviewIncomeTotal, reimburseTravelIncomeTotal,
    mandatoryTotal, mandatoryPendingCount,
    realExpenseTotal, noNewDebtDays, unreadCount,
    opaBreached: state.accounts.bcaGross < state.accounts.opaEscrowLocked
  };
}

// --- Login Gate (Email -> Password OR OTP once -> Create permanent password) ---
function renderLogin() {
  const gate = document.getElementById('loginGate');
  const rendered = getRenderedScheme();
  const slotBadge = (label, hasPwd, locked) => {
    const active = hasPwd || locked;
    return `<span class="chip ${active ? 'sage' : ''}">${ICONS.lock} ${esc(label)}: ${esc(active ? t('login.slotActive') : t('login.slotOpen'))}</span>`;
  };

  let bodyHtml = '';
  if (loginStep === 'email') {
    bodyHtml = `
      <form id="emailForm" style="display:flex;flex-direction:column;gap:12px;">
        <div class="field">
          <label for="loginEmailIn">${esc(t('login.emailLabel'))}</label>
          <input id="loginEmailIn" type="email" required autocomplete="email" value="${esc(loginEmail)}" placeholder="${esc(t('login.emailPlaceholder'))}" />
        </div>
        ${loginError ? `<div class="error-text" role="alert">${esc(loginError)}</div>` : ''}
        <button type="submit" class="btn btn-primary btn-lg full tap" ${loginBusy ? 'disabled' : ''}>
          ${esc(loginBusy ? t('login.checking') : t('login.continueBtn'))}
        </button>
      </form>
    `;
  } else if (loginStep === 'password') {
    bodyHtml = `
      <form id="pwdForm" style="display:flex;flex-direction:column;gap:12px;">
        <div class="meta">${esc(loginEmail)}</div>
        <div class="field">
          <label for="loginPwdIn">${esc(t('login.passwordLabel'))}</label>
          <input id="loginPwdIn" type="password" required autocomplete="current-password" placeholder="${esc(t('login.passwordPlaceholder'))}" />
        </div>
        ${loginError ? `<div class="error-text" role="alert">${esc(loginError)}</div>` : ''}
        <button type="submit" class="btn btn-primary btn-lg full tap" ${loginBusy ? 'disabled' : ''}>
          ${esc(loginBusy ? t('login.signingIn') : t('login.signInBtn'))}
        </button>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <button type="button" class="link-btn" id="backEmailBtn">${esc(t('login.changeEmail'))}</button>
          <button type="button" class="link-btn" id="forgotOtpBtn">${esc(t('login.forgotBtn'))}</button>
        </div>
      </form>
    `;
  } else if (loginStep === 'otp') {
    bodyHtml = `
      <form id="otpForm" style="display:flex;flex-direction:column;gap:12px;">
        <div class="meta">${esc(t('login.sentHint', { email: loginEmail }))}</div>
        ${loginDevOtp ? `
          <div class="dev-otp-box">
            <span>${esc(t('login.devOtpTitle'))}</span>
            <strong class="mono" style="font-size:15px;">${esc(loginDevOtp)}</strong>
          </div>
        ` : ''}
        <div class="field">
          <label for="loginOtpIn">${esc(t('login.otpLabel'))}</label>
          <input id="loginOtpIn" class="otp-input" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" required placeholder="000000" />
        </div>
        ${loginError ? `<div class="error-text" role="alert">${esc(loginError)}</div>` : ''}
        <button type="submit" class="btn btn-primary btn-lg full tap" ${loginBusy ? 'disabled' : ''}>
          ${esc(loginBusy ? t('login.verifying') : t('login.verifyOtpBtn'))}
        </button>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <button type="button" class="link-btn" id="backEmailBtn">${esc(t('login.changeEmail'))}</button>
          <button type="button" class="link-btn" id="resendOtpBtn">${esc(t('login.resendCode'))}</button>
        </div>
      </form>
    `;
  } else if (loginStep === 'set-password') {
    bodyHtml = `
      <form id="setPwdForm" style="display:flex;flex-direction:column;gap:12px;">
        <div class="meta">${esc(t('login.setupDesc', { email: loginEmail }))}</div>
        <div class="field">
          <label for="newPwdIn">${esc(t('login.newPasswordLabel'))}</label>
          <input id="newPwdIn" type="password" required minlength="8" autocomplete="new-password" />
        </div>
        <div class="field">
          <label for="confirmPwdIn">${esc(t('login.confirmPasswordLabel'))}</label>
          <input id="confirmPwdIn" type="password" required minlength="8" autocomplete="new-password" />
        </div>
        ${loginError ? `<div class="error-text" role="alert">${esc(loginError)}</div>` : ''}
        <button type="submit" class="btn btn-primary btn-lg full tap" ${loginBusy ? 'disabled' : ''}>
          ${esc(loginBusy ? t('login.savingPassword') : t('login.savePasswordBtn'))}
        </button>
      </form>
    `;
  }

  gate.innerHTML = `
    <div class="login-card">
      <div class="login-head">
        <div style="display:flex;align-items:center;gap:10px;">
          <div class="brand-mark" aria-hidden="true">F</div>
          <div>
            <strong style="font-size:14px;">FIBY 2027</strong>
            <div class="meta">${esc(t('brandSub'))}</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <div class="sb-seg">
            <button type="button" class="sb-seg-btn tap ${lang === 'id' ? 'active' : ''}" data-login-lang="id">ID</button>
            <button type="button" class="sb-seg-btn tap ${lang === 'en' ? 'active' : ''}" data-login-lang="en">EN</button>
          </div>
          <button type="button" class="sb-icon-btn tap" id="loginThemeBtn" aria-label="Theme">${rendered === 'dark' ? ICONS.sun : ICONS.moon}</button>
        </div>
      </div>

      <div>
        <h1 class="login-title">${esc(loginStep === 'set-password' ? t('login.setupTitle') : t('login.title'))}</h1>
        <p class="meta" style="margin-top:4px;">${esc(t('login.desc'))}</p>
      </div>

      <div class="login-slots">
        ${slotBadge(t('login.slotAlfin'), authInfo.slots.alfinHasPassword, authInfo.slots.alfinLocked)}
        ${slotBadge(t('login.slotRuby'), authInfo.slots.rubyHasPassword, authInfo.slots.rubyLocked)}
      </div>

      ${bodyHtml}
    </div>
  `;

  gate.querySelectorAll('[data-login-lang]').forEach((b) => b.addEventListener('click', () => {
    lang = b.dataset.loginLang;
    saveLang(lang);
    document.documentElement.lang = lang;
    renderLogin();
  }));
  gate.querySelector('#loginThemeBtn').addEventListener('click', () => { toggleQuickTheme(); renderLogin(); });

  const backBtn = gate.querySelector('#backEmailBtn');
  if (backBtn) backBtn.addEventListener('click', () => {
    loginStep = 'email';
    loginDevOtp = '';
    loginError = '';
    renderLogin();
  });

  const emailForm = gate.querySelector('#emailForm');
  if (emailForm) {
    emailForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      loginEmail = gate.querySelector('#loginEmailIn').value.trim();
      loginError = '';
      loginBusy = true;
      renderLogin();

      const res = await api('/api/auth/check-email', {
        method: 'POST',
        body: JSON.stringify({ email: loginEmail })
      });
      if (!res.ok) {
        loginBusy = false;
        loginError = res.data.error || 'Email rejected.';
        renderLogin();
        return;
      }

      if (res.data.hasPassword) {
        loginBusy = false;
        loginStep = 'password';
        renderLogin();
        gate.querySelector('#loginPwdIn')?.focus();
        return;
      }

      // First-time user: send OTP right away to lock slot & create custom password
      const otpRes = await api('/api/auth/request-otp', {
        method: 'POST',
        body: JSON.stringify({ email: loginEmail, lang })
      });
      loginBusy = false;
      if (!otpRes.ok) {
        loginError = otpRes.data.error || 'Failed to send OTP.';
        renderLogin();
        return;
      }
      loginDevOtp = otpRes.data.devOtp || '';
      loginStep = 'otp';
      renderLogin();
      gate.querySelector('#loginOtpIn')?.focus();
    });
  }

  const pwdForm = gate.querySelector('#pwdForm');
  if (pwdForm) {
    pwdForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const password = gate.querySelector('#loginPwdIn').value;
      loginError = '';
      loginBusy = true;
      renderLogin();
      const res = await api('/api/auth/login-password', {
        method: 'POST',
        body: JSON.stringify({ email: loginEmail, password })
      });
      loginBusy = false;
      if (!res.ok) {
        loginError = res.data.error || 'Wrong password.';
        renderLogin();
        return;
      }
      loginStep = 'email';
      await bootstrapSession();
    });

    gate.querySelector('#forgotOtpBtn').addEventListener('click', async () => {
      loginError = '';
      loginBusy = true;
      renderLogin();
      const otpRes = await api('/api/auth/request-otp', {
        method: 'POST',
        body: JSON.stringify({ email: loginEmail, lang })
      });
      loginBusy = false;
      if (!otpRes.ok) {
        loginError = otpRes.data.error || 'Failed to send OTP.';
        renderLogin();
        return;
      }
      loginDevOtp = otpRes.data.devOtp || '';
      loginStep = 'otp';
      renderLogin();
      gate.querySelector('#loginOtpIn')?.focus();
    });
  }

  const otpForm = gate.querySelector('#otpForm');
  if (otpForm) {
    otpForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const code = gate.querySelector('#loginOtpIn').value.trim();
      loginError = '';
      loginBusy = true;
      renderLogin();
      const res = await api('/api/auth/verify-otp', {
        method: 'POST',
        body: JSON.stringify({ email: loginEmail, code })
      });
      loginBusy = false;
      if (!res.ok) {
        loginError = res.data.error || 'Invalid OTP.';
        renderLogin();
        return;
      }
      loginDevOtp = '';
      loginSetupToken = res.data.setupToken || '';
      loginStep = 'set-password';
      renderLogin();
      gate.querySelector('#newPwdIn')?.focus();
    });

    gate.querySelector('#resendOtpBtn').addEventListener('click', async () => {
      loginError = '';
      const otpRes = await api('/api/auth/request-otp', {
        method: 'POST',
        body: JSON.stringify({ email: loginEmail, lang })
      });
      if (!otpRes.ok) loginError = otpRes.data.error || 'Failed to resend OTP.';
      else {
        loginDevOtp = otpRes.data.devOtp || '';
        toast(t('login.sentHint', { email: loginEmail }));
      }
      renderLogin();
    });
  }

  const setPwdForm = gate.querySelector('#setPwdForm');
  if (setPwdForm) {
    setPwdForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const password = gate.querySelector('#newPwdIn').value;
      const confirmPassword = gate.querySelector('#confirmPwdIn').value;
      if (password.length < 8) { loginError = t('login.passwordShort'); renderLogin(); return; }
      if (password !== confirmPassword) { loginError = t('login.passwordMismatch'); renderLogin(); return; }
      loginError = '';
      loginBusy = true;
      renderLogin();
      const res = await api('/api/auth/set-password', {
        method: 'POST',
        body: JSON.stringify({ setupToken: loginSetupToken, password, confirmPassword })
      });
      loginBusy = false;
      if (!res.ok) {
        loginError = res.data.error || 'Could not save password.';
        renderLogin();
        return;
      }
      loginSetupToken = '';
      loginStep = 'email';
      await bootstrapSession();
    });
  }
}

// --- Chrome & Views ---
function renderChrome(m) {
  document.documentElement.lang = lang;
  document.getElementById('brandSub').textContent = t('brandSub');
  document.getElementById('collapseLabel').textContent = t('collapseSidebar');
  document.getElementById('screenshotBtn').innerHTML = `${ICONS.camera}<span>${esc(t('addScreenshot'))}</span>`;
  document.getElementById('screenshotIconBtn').innerHTML = ICONS.camera;
  document.getElementById('pageTitle').textContent = t(`nav.${activeView}`);
  updateThemeIcons();
  updateInstallButton();

  document.querySelectorAll('#sbLangSeg [data-lang-set]').forEach((b) => {
    b.classList.toggle('active', b.dataset.langSet === lang);
  });

  const sideNav = document.getElementById('sideNav');
  sideNav.innerHTML = NAV_IDS.map((item) => {
    let badge = '';
    if (item.id === 'debts') badge = `<span class="nav-badge">${state.debts.length}</span>`;
    if (item.id === 'income' && m.needsReviewIncomeCount > 0) badge = `<span class="nav-badge muted">${m.needsReviewIncomeCount}</span>`;
    if (item.id === 'expenses' && m.pendingReimburse > 0) badge = '<span class="nav-badge muted">CAR</span>';
    return `
      <button type="button" class="nav-item tap ${activeView === item.id ? 'active' : ''}" data-nav="${item.id}" title="${esc(t(`nav.${item.id}`))}">
        <span class="nav-icon">${ICONS[item.icon]}</span>
        <span class="nav-label">${esc(t(`nav.${item.id}`))}</span>
        ${badge}
      </button>
    `;
  }).join('');
  sideNav.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeMobileDrawer();
      switchView(btn.dataset.nav);
    });
  });

  const bottomNav = document.getElementById('bottomNav');
  bottomNav.innerHTML = NAV_IDS.slice(0, 4).map((item) => `
    <button type="button" class="bnav-item tap ${activeView === item.id ? 'active' : ''}" data-bnav="${item.id}">
      <span>${ICONS[item.icon]}</span>
      <span>${esc(t(`navShort.${item.id}`))}</span>
    </button>
  `).join('');
  bottomNav.querySelectorAll('[data-bnav]').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.bnav));
  });

  const user = authInfo.user || { displayName: 'Alfin', email: '' };
  document.getElementById('sidebarUser').innerHTML = `
    <div class="sb-user-meta">
      <strong>${esc(user.displayName)}</strong>
      <span>${esc(user.email)}</span>
    </div>
    <button type="button" class="icon-ghost tap" id="logoutBtn" title="${esc(t('signOut'))}" aria-label="${esc(t('signOut'))}">${ICONS.logout}</button>
  `;
  document.getElementById('logoutBtn').addEventListener('click', async () => {
    closeMobileDrawer();
    clearBootCache();
    await api('/api/auth/logout', { method: 'POST' });
    setStoredToken('');
    authInfo.authenticated = false;
    authInfo.user = null;
    state = null;
    loginStep = 'email';
    renderRoot();
  });

  const badge = document.getElementById('bellBadge');
  badge.textContent = m.unreadCount > 9 ? '9+' : String(m.unreadCount);
  badge.hidden = m.unreadCount === 0;
}

function renderOverview(m) {
  const liquidityGap = m.minPayCC - m.safeCash;
  const pctPaid = m.totalInitialDebt > 0 ? (m.paidOffTotal / m.totalInitialDebt) * 100 : 0;

  return `
    ${m.opaBreached ? `
      <div class="banner">
        <span class="banner-icon">${ICONS.lock}</span>
        <div>
          <strong>${esc(t('overview.opaBreachTitle'))}</strong>
          ${esc(t('overview.opaBreachBody', { bca: money(state.accounts.bcaGross), opa: money(state.accounts.opaEscrowLocked) }))}
        </div>
      </div>
    ` : ''}

    ${liquidityGap > 0 ? `
      <div class="banner">
        <span class="banner-icon">${ICONS.alert}</span>
        <div>
          <strong>${esc(t('overview.liquidityTitle'))}</strong>
          ${esc(t('overview.liquidityBody', { minPay: money(m.minPayCC), gap: money(liquidityGap), cash: money(m.safeCash) }))}
        </div>
      </div>
    ` : ''}

    <div class="grid grid-hero">
      <div class="card hero-card">
        <div class="card-head">
          <span class="card-label">${esc(t('overview.safeCash'))}</span>
          <button class="btn btn-sm btn-hero tap" data-action="edit-balances">${esc(t('overview.editBalance'))}</button>
        </div>
        <div class="kpi-val">${esc(money(m.safeCash))}</div>
        <div class="meta">${esc(t('overview.bcaNet'))} ${esc(money(m.bcaNet))} • ${esc(t('overview.mandiriDebit'))} ${esc(money(state.accounts.mandiriDebit))}</div>
        <div class="chip-row">
          <span class="chip">${ICONS.lock} ${esc(t('overview.opaLocked'))} ${esc(moneyShort(state.accounts.opaEscrowLocked))}</span>
          <span class="chip">${esc(t('overview.bcaGross'))} ${esc(moneyShort(state.accounts.bcaGross))}</span>
        </div>
      </div>

      <div class="grid-hero-sub">
        <div class="card alert-border">
          <div class="card-head">
            <span class="card-label">${esc(t('overview.totalDebt'))}</span>
            <span class="chip burgundy desktop-only">${esc(t('overview.debtChip'))}</span>
          </div>
          <div class="kpi-val">${esc(money(m.totalDebt))}</div>
          <div class="meta">${esc(t('overview.ccShort'))} ${esc(moneyShort(m.totalCC))} • HP ${esc(moneyShort(m.totalInst))}</div>
          <div class="bar-track"><div class="bar-fill" data-pct="${pctPaid.toFixed(2)}"></div></div>
          <div class="meta">${esc(t('overview.paidOffProgress', { pct: pctPaid.toFixed(1), total: moneyShort(m.totalInitialDebt) }))}</div>
        </div>

        <div class="card">
          <div class="card-head">
            <span class="card-label">${esc(t('overview.monthlyRequired'))}</span>
            <span class="chip amber desktop-only">${esc(t('overview.dueDaysChip'))}</span>
          </div>
          <div class="kpi-val">${esc(money(m.minMonthlyDebt))}</div>
          <div class="meta">${esc(t('overview.minPayCcShort'))} ${esc(moneyShort(m.minPayCC))} • HP ${esc(moneyShort(m.monthlyInst))}</div>
          <div class="meta">${esc(t('overview.subActiveLine', { active: moneyShort(m.activeSubsMonthly), saved: moneyShort(m.killSavingsMonthly) }))}</div>
          ${m.mandatoryTotal > 0 ? `<div class="meta">${esc(t('overview.mandatoryLine', { total: moneyShort(m.mandatoryTotal), pending: m.mandatoryPendingCount }))}</div>` : ''}
        </div>
      </div>
    </div>

    <div class="grid grid-kpi">
      <div class="card">
        <div class="card-head">
          <span class="card-label">${esc(t('overview.omaQTitle'))}</span>
          <button type="button" class="card-mini-btn tap" data-action="edit-guardrails">${esc(t('common.edit'))}</button>
        </div>
        <div class="kpi-sm">${esc(money(state.guardrails.omaQMonthlyBudget))}</div>
        <div class="chip-row"><span class="chip ${state.guardrails.omaQFunded ? 'sage' : 'amber'}">${esc(state.guardrails.omaQFunded ? t('overview.omaQFunded') : t('overview.omaQPending'))}</span></div>
        <div class="meta">${esc(t('overview.omaQNote', { amt: money(state.guardrails.omaQMonthlyBudget) }))}</div>
      </div>

      <div class="card">
        <span class="card-label">${esc(t('overview.reimburseTitle'))}</span>
        <div class="kpi-sm">${esc(money(m.pendingReimburse))}</div>
        <div class="meta">${m.paidMedicalReimburse > 0
          ? esc(t('overview.reimburseBreakdown', { gross: moneyShort(m.grossPendingReimburse), paid: moneyShort(m.paidMedicalReimburse) }))
          : esc(t('overview.reimburseNote'))}</div>
      </div>

      <div class="card">
        <span class="card-label">${esc(t('overview.rekanGiftTitle'))}</span>
        <div class="kpi-sm">${esc(money(m.rekanGiftSpent))}</div>
        <div class="chip-row"><span class="chip ${m.rekanGiftSpent > 0 ? 'burgundy' : 'sage'}">${esc(m.rekanGiftSpent > 0 ? t('overview.breach') : t('overview.safe'))}</span></div>
        <div class="meta">${esc(t('overview.kidsGiftNote', { spent: money(m.kidsGiftSpent), limit: money(state.guardrails.kidsGiftMonthlyBudget) }))}</div>
      </div>

      <div class="card">
        <span class="card-label">${esc(t('overview.streakTitle'))}</span>
        <div class="kpi-sm">${esc(t('overview.streakUnit', { days: m.noNewDebtDays }))}</div>
        <div class="meta">${esc(t('overview.streakSince', { date: state.guardrails.noNewDebtSince }))}</div>
      </div>
    </div>

    <div class="section-head">
      <h2 class="section-title">${esc(t('overview.debtTracker'))}</h2>
      <button class="btn btn-secondary btn-sm tap" data-goto="debts">${esc(t('overview.manageDebts'))}</button>
    </div>
    <div class="grid grid-2">
      ${state.debts.map((d) => renderDebtCard(d, true)).join('')}
    </div>

    <div class="section-head">
      <h2 class="section-title">${esc(t('mandatory.title'))}</h2>
      <button type="button" class="btn btn-secondary btn-sm tap" data-action="add-mandatory">${esc(t('mandatory.addBtn'))}</button>
    </div>
    ${renderMandatoryList(m)}
  `;
}

function renderMandatoryList(m) {
  const list = Array.isArray(state.mandatoryBudgets) ? state.mandatoryBudgets : [];
  if (list.length === 0) return `<div class="card meta">${esc(t('mandatory.empty'))}</div>`;
  return `
    <div class="meta">${esc(t('mandatory.totalSummary', { total: money(m.mandatoryTotal), pending: m.mandatoryPendingCount }))}</div>
    <div class="list">
      ${list.map((it) => `
        <div class="mb-row ${it.funded ? 'is-funded' : ''}">
          <div class="mb-left">
            <input type="checkbox" class="mb-check" data-toggle-mb="${esc(it.id)}" ${it.funded ? 'checked' : ''} aria-label="${esc(it.name)}" />
            <div class="mb-meta">
              <div class="mb-title">
                <span>${esc(it.name)}</span>
                <span class="chip ${it.funded ? 'sage' : 'amber'}">${esc(it.funded ? t('mandatory.fundedChip') : t('mandatory.pendingChip'))}</span>
              </div>
              <div class="meta">${esc(t('mandatory.duePrefix', { day: it.dueDay || 1 }))}${it.note ? ` • ${esc(it.note)}` : ''}</div>
            </div>
          </div>
          <div class="mb-right">
            <strong class="mono" style="font-size:0.8125rem;">${esc(money(it.amount))}</strong>
            <button type="button" class="icon-ghost tap" data-menu-mb="${esc(it.id)}" aria-label="${esc(it.name)}">${ICONS.dots}</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderDebtCard(d, compact = false) {
  const pctPaid = d.initialBalance > 0 ? ((d.initialBalance - d.balance) / d.initialBalance) * 100 : 0;
  const utilPct = d.limit ? (d.balance / d.limit) * 100 : 0;
  const leftLimit = d.limit ? Math.max(0, d.limit - d.balance) : 0;
  const isDone = d.balance <= 0;

  return `
    <div class="card ${!isDone && d.type === 'cc' && utilPct > 90 ? 'alert-border' : ''}">
      <div class="card-head">
        <div style="min-width:0;">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <strong style="font-size:0.875rem;">${esc(d.name)}</strong>
            ${isDone
              ? `<span class="chip sage">${esc(t('debts.paidChip'))}</span>`
              : d.type === 'cc'
                ? `<span class="chip burgundy">${esc(t('debts.utilChip', { pct: utilPct.toFixed(1) }))}</span>`
                : `<span class="chip amber">${esc(t('debts.installmentChip', { paid: d.paidCount, total: d.totalCount }))}</span>`
            }
          </div>
          <div class="meta" style="margin-top:2px;">${esc(t('debts.dueOn', { day: d.dueDay, date: d.nextDue }))}</div>
        </div>
        <button class="icon-ghost tap" data-menu-debt="${d.id}" aria-label="${esc(d.name)}">${ICONS.dots}</button>
      </div>

      <div style="display:flex;align-items:baseline;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div class="kpi-sm">${esc(money(d.balance))}</div>
        <div class="meta">${esc(t('debts.ofTotal', { total: money(d.initialBalance) }))}</div>
      </div>

      <div class="bar-track">
        <div class="bar-fill ${isDone ? 'sage' : d.type === 'cc' ? '' : 'ink'}" data-pct="${pctPaid.toFixed(1)}"></div>
      </div>

      ${d.type === 'cc'
        ? `<div class="meta">${esc(t('debts.ccDetails', { limit: moneyShort(d.limit), left: money(leftLimit), min: money(d.minPay) }))}</div>`
        : `<div class="meta">${esc(t('debts.phoneDetails', { monthly: money(d.monthly), left: Math.max(0, d.totalCount - d.paidCount) }))}</div>`
      }

      ${!compact && d.subInstallments?.length ? `
        <div class="sub-list">
          <div style="font-weight:600;color:var(--ink);">${esc(t('debts.subInstallments'))}</div>
          ${d.subInstallments.map((s) => `
            <div class="sub-line">
              <span>${esc(s.name)} (${s.paidCount}/${s.totalCount})</span>
              <span class="mono">${esc(money(s.monthly))}/bln</span>
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${!compact ? `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:2px;">
          <span class="meta">${esc(d.note || '')}</span>
          <button class="btn btn-primary btn-sm tap" data-pay-debt="${d.id}" ${isDone ? 'disabled' : ''}>${esc(t('debts.payBtn'))}</button>
        </div>
      ` : ''}
    </div>
  `;
}

function resolveSimBudget() {
  const ccDebts = state.debts.filter((d) => d.type === 'cc');
  const instDebts = state.debts.filter((d) => d.type === 'installment');
  const minPayCC = ccDebts.reduce((s, d) => s + (Number(d.minPay) || 0), 0);
  const instTotal = instDebts.reduce((s, d) => s + (Number(d.monthly) || 0), 0);
  const baseRequired = minPayCC + instTotal;
  if (simBudgetMode === 'total') {
    return {
      extraMonthly: Math.max(0, simBudgetAmount - baseRequired),
      shortfall: Math.max(0, baseRequired - simBudgetAmount),
      minRequired: baseRequired,
      baseRequired
    };
  }
  if (simBudgetMode === 'ccOnly') {
    return {
      extraMonthly: Math.max(0, simBudgetAmount - minPayCC),
      shortfall: Math.max(0, minPayCC - simBudgetAmount),
      minRequired: minPayCC,
      baseRequired
    };
  }
  return { extraMonthly: Math.max(0, simBudgetAmount), shortfall: 0, minRequired: 0, baseRequired };
}

function getSimPresets() {
  if (simBudgetMode === 'total') return [4500000, 5800000, 7000000, 8500000, 10000000, 12000000];
  if (simBudgetMode === 'ccOnly') return [2000000, 4000000, 5800000, 7000000, 8000000, 10000000];
  return [0, 1000000, 2500000, 4000000, 6000000, 8000000];
}

function buildSimulatorOutputHtml() {
  const { extraMonthly, shortfall, minRequired } = resolveSimBudget();
  const sim = simulateDebtPayoff(state.debts, {
    extraMonthly,
    strategy: simStrategy,
    includeInterest: simIncludeInterest,
    briOpsMonthly: simBriOps
  });
  const maxM = Math.max(1, sim.months);
  const sortedTl = [...sim.timeline].sort((a, b) => {
    const am = a.paidOffMonth === null ? 999 : a.paidOffMonth;
    const bm = b.paidOffMonth === null ? 999 : b.paidOffMonth;
    return am - bm;
  });

  const payoffText = sim.capped
    ? t('debts.simKpiMonthsPlus', { n: sim.months })
    : t('debts.simKpiMonths', { n: sim.months });
  const payoffDate = sim.capped ? '' : formatMonthOffset(sim.months, lang);

  const shortfallHtml = shortfall > 0
    ? `<div class="sim-callout danger">${esc(t('debts.simShortfallWarn', { gap: money(shortfall), min: money(minRequired) }))}</div>`
    : '';
  const calloutHtml = sim.briStalled
    ? `<div class="sim-callout danger">${esc(t('debts.simBriStallWarn', { delta: money(Math.abs(sim.briMonth1Delta)) }))}</div>`
    : (sim.noBriOpsComparison && (sim.noBriOpsComparison.monthsSaved > 0 || sim.noBriOpsComparison.interestSaved > 0)
      ? `<div class="sim-callout">${esc(t('debts.simBriOpsTip', {
          ops: moneyShort(simBriOps),
          m: sim.noBriOpsComparison.monthsSaved,
          intr: moneyShort(sim.noBriOpsComparison.interestSaved)
        }))}</div>`
      : '');

  const planTotal = sim.month1Payments.reduce((s, r) => s + r.paid, 0);

  return {
    savedMonths: sim.monthsSaved,
    html: `
      ${shortfallHtml}
      <div class="meta">${esc(t('debts.estimateNote', { total: money(sim.totalMonthlyBudget), base: moneyShort(sim.baseRequired), extra: moneyShort(extraMonthly) }))}</div>
      <div class="sim-metrics">
        <div class="sim-metric">
          <span class="card-label">${esc(t('debts.simKpiPayoff'))}</span>
          <strong>${esc(payoffText)}</strong>
          <span class="meta">${esc(payoffDate)}</span>
        </div>
        <div class="sim-metric">
          <span class="card-label">${esc(t('debts.simKpiSaved'))}</span>
          <strong style="color:var(--sage-text);">${esc(t('debts.savedMonths', { n: sim.monthsSaved }))}</strong>
          <span class="meta">${sim.interestSaved > 0 ? esc(t('debts.simInterestSaved', { amt: moneyShort(sim.interestSaved) })) : '—'}</span>
        </div>
        <div class="sim-metric">
          <span class="card-label">${esc(t('debts.simKpiInterest'))}</span>
          <strong>${esc(moneyShort(sim.totalInterest))}</strong>
          <span class="meta">${simIncludeInterest ? '1,75%/bln' : '0%'}</span>
        </div>
      </div>

      <div class="sim-plan">
        <div class="card-label">${esc(t('debts.simPlanTitle'))}</div>
        ${sim.month1Payments.map((r) => {
          const tag = r.paidOffMonth1
            ? `<span class="chip sage">${esc(t('debts.simPlanPaidOff'))}</span>`
            : (r.extra > 0 ? `<span class="chip amber">${esc(t('debts.simPlanPlusExtra'))}</span>` : `<span class="chip">${esc(t('debts.simPlanMin'))}</span>`);
          return `
            <div class="sim-plan-row">
              <span style="min-width:0;display:flex;align-items:center;gap:6px;flex-wrap:wrap;"><span>${esc(r.name)}</span>${tag}</span>
              <strong class="mono">${esc(money(r.paid))}</strong>
            </div>
          `;
        }).join('')}
        <div class="sim-plan-row is-total">
          <span>${esc(t('debts.simPlanTotal'))}</span>
          <span class="mono">${esc(money(planTotal))}</span>
        </div>
      </div>

      ${calloutHtml}
      <div class="sim-timeline">
        <div class="card-label">${esc(t('debts.simTimelineTitle'))}</div>
        ${sortedTl.map((row) => {
          const pct = row.paidOffMonth === 0 ? 100 : (row.paidOffMonth === null ? 100 : Math.max(8, Math.round((row.paidOffMonth / maxM) * 100)));
          const badge = row.paidOffMonth === 0
            ? t('debts.simPaidNow')
            : (row.paidOffMonth === null
              ? t('debts.simCappedBadge')
              : t('debts.simMonthBadge', { n: row.paidOffMonth, date: formatMonthOffset(row.paidOffMonth, lang) }));
          const barTone = row.paidOffMonth === null ? '' : (row.type === 'cc' ? 'sage' : 'ink');
          return `
            <div class="sim-tl-row">
              <div class="sim-tl-top">
                <span style="font-weight:600;">${esc(row.name)}</span>
                <span class="mono meta">${esc(badge)}</span>
              </div>
              <div class="bar-track"><div class="bar-fill ${barTone}" style="width:${pct}%"></div></div>
            </div>
          `;
        }).join('')}
      </div>
    `
  };
}

function getSimPromptText() {
  if (simBudgetMode === 'total') return t('debts.simPromptTotal');
  if (simBudgetMode === 'ccOnly') return t('debts.simPromptCcOnly');
  return t('debts.simPromptExtra');
}

function updateSimulatorDom(refreshPresets = false) {
  const out = document.getElementById('simOutput');
  if (!out || !state) return;
  const built = buildSimulatorOutputHtml();
  out.innerHTML = built.html;
  const chip = document.getElementById('simSavedChip');
  if (chip) chip.textContent = t('debts.savedMonths', { n: built.savedMonths });
  const promptEl = document.getElementById('simPromptLabel');
  if (promptEl) promptEl.textContent = getSimPromptText();
  const range = document.getElementById('extraRange');
  if (range && Number(range.value) !== simBudgetAmount) range.value = String(Math.min(15000000, simBudgetAmount));
  const numIn = document.getElementById('simAmountIn');
  if (numIn && document.activeElement !== numIn) numIn.value = moneyVal(simBudgetAmount);
  if (refreshPresets) {
    const pWrap = document.getElementById('simPresetsWrap');
    if (pWrap) {
      const presets = getSimPresets();
      pWrap.innerHTML = presets.map((p) => `<button type="button" class="sim-chip tap ${simBudgetAmount === p ? 'active' : ''}" data-sim-preset="${p}">${esc(moneyShort(p))}</button>`).join('');
      pWrap.querySelectorAll('[data-sim-preset]').forEach((b) => b.addEventListener('click', () => {
        simBudgetAmount = Number(b.dataset.simPreset) || 0;
        updateSimulatorDom();
      }));
    }
  } else {
    document.querySelectorAll('[data-sim-preset]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.simPreset) === simBudgetAmount);
    });
  }
  document.querySelectorAll('[data-sim-mode]').forEach((b) => {
    b.classList.toggle('active', b.dataset.simMode === simBudgetMode);
  });
  document.querySelectorAll('[data-sim-strategy]').forEach((b) => {
    b.classList.toggle('active', b.dataset.simStrategy === simStrategy);
  });
  document.querySelectorAll('[data-sim-briops]').forEach((b) => {
    b.classList.toggle('active', Number(b.dataset.simBriops) === simBriOps);
  });
}

function buildAdvisorVerdictHtml(safeCash) {
  const rec = recommendPaymentMethod({ amount: advisorAmount, isReimburse: advisorIsReimburse }, state.debts, safeCash);
  const vars = rec.card
    ? { card: rec.card.name, left: money(rec.card.leftLimit), day: rec.card.bestSwipeDay }
    : {};
  const tone = rec.mode === 'hold' ? 'is-stop' : (rec.mode === 'cc-safe' ? 'is-amber' : '');
  const warn = rec.tightCards.length
    ? `<div class="meta" style="margin-top:4px;">${esc(t('debts.adviseTightWarn', { cards: rec.tightCards.map((c) => c.name).join(', ') }))}</div>`
    : '';
  return `<div class="advisor-verdict ${tone}"><strong>${esc(t(rec.reasonKey, vars))}</strong>${warn}</div>`;
}

function updateAdvisorDom() {
  const box = document.getElementById('advisorVerdict');
  if (!box || !state) return;
  const safeCash = Math.max(0, state.accounts.bcaGross - state.accounts.opaEscrowLocked) + state.accounts.mandiriDebit;
  box.innerHTML = buildAdvisorVerdictHtml(safeCash);
}

function renderDebts(m) {
  const built = buildSimulatorOutputHtml();
  const cards = analyzeCreditCards(state.debts);
  const safeCash = m ? m.safeCash : (Math.max(0, state.accounts.bcaGross - state.accounts.opaEscrowLocked) + state.accounts.mandiriDebit);
  const presets = getSimPresets();
  const opsPresets = [
    { val: 0, label: t('debts.simMoveDebit') },
    { val: 2500000, label: moneyShort(2500000) },
    { val: 2750000, label: moneyShort(2750000) },
    { val: 3000000, label: moneyShort(3000000) }
  ];

  return `
    <div class="card">
      <h2 class="section-title">${esc(t('debts.advisorTitle'))}</h2>
      <div class="advisor-cards">
        ${cards.map((c) => {
          const cls = c.status === 'stop' ? 'is-stop' : (c.status === 'safe' ? 'is-safe' : '');
          const chipCls = c.status === 'stop' ? 'burgundy' : (c.status === 'safe' ? 'sage' : 'amber');
          const chipTxt = c.status === 'stop' ? t('debts.advisorStatusStop') : (c.status === 'safe' ? t('debts.advisorStatusSafe') : t('debts.advisorStatusCaution'));
          return `
            <div class="advisor-card ${cls}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong style="font-size:0.8125rem;">${esc(c.name)}</strong>
                <span class="chip ${chipCls}">${esc(chipTxt)}</span>
              </div>
              <div class="meta">${c.utilPct.toFixed(1)}% • ${esc(moneyShort(c.leftLimit))}</div>
              <div class="meta">${c.isGraceActive ? esc(t('debts.advisorBestDay', { day: c.bestSwipeDay })) : esc(t('debts.advisorNoGrace'))}</div>
            </div>
          `;
        }).join('')}
      </div>
      <div class="grid grid-2" style="align-items:end;">
        <div class="field">
          <label for="advAmountIn">${esc(t('debts.advisorCheckLabel'))}</label>
          <input id="advAmountIn" class="money-input" type="text" inputmode="numeric" data-money-input="int" value="${esc(moneyVal(advisorAmount))}" />
        </div>
        <label class="switch-row">
          <span>${esc(t('debts.advisorReimburseLabel'))}</span>
          <input id="advReimburseToggle" class="switch-input" type="checkbox" ${advisorIsReimburse ? 'checked' : ''} />
        </label>
      </div>
      <div id="advisorVerdict">${buildAdvisorVerdictHtml(safeCash)}</div>
    </div>

    <div class="card subtle sim-card" id="simCard">
      <div class="card-head">
        <h2 class="section-title">${esc(t('debts.snowballTitle'))}</h2>
        <span class="chip sage" id="simSavedChip">${esc(t('debts.savedMonths', { n: built.savedMonths }))}</span>
      </div>

      <div class="segmented" role="group" aria-label="Budget mode">
        <button type="button" class="seg-btn tap ${simBudgetMode === 'total' ? 'active' : ''}" data-sim-mode="total">${esc(t('debts.simModeTotal'))}</button>
        <button type="button" class="seg-btn tap ${simBudgetMode === 'ccOnly' ? 'active' : ''}" data-sim-mode="ccOnly">${esc(t('debts.simModeCcOnly'))}</button>
        <button type="button" class="seg-btn tap ${simBudgetMode === 'extra' ? 'active' : ''}" data-sim-mode="extra">${esc(t('debts.simModeExtra'))}</button>
      </div>

      <div class="segmented" role="group" aria-label="Strategy">
        <button type="button" class="seg-btn tap ${simStrategy === 'bri4m' ? 'active' : ''}" data-sim-strategy="bri4m">${esc(t('debts.simStrategyBri4m'))}</button>
        <button type="button" class="seg-btn tap ${simStrategy === 'snowball' ? 'active' : ''}" data-sim-strategy="snowball">${esc(t('debts.simStrategySnowball'))}</button>
        <button type="button" class="seg-btn tap ${simStrategy === 'avalanche' ? 'active' : ''}" data-sim-strategy="avalanche">${esc(t('debts.simStrategyAvalanche'))}</button>
      </div>

      <div class="meta" id="simPromptLabel">${esc(getSimPromptText())}</div>
      <div class="sim-stepper">
        <button type="button" class="btn btn-secondary btn-sm tap" id="simDecBtn">-500rb</button>
        <input id="simAmountIn" class="sim-amount-input money-input" type="text" inputmode="numeric" data-money-input="int" value="${esc(moneyVal(simBudgetAmount))}" aria-label="Monthly budget" />
        <button type="button" class="btn btn-secondary btn-sm tap" id="simIncBtn">+500rb</button>
      </div>

      <input id="extraRange" type="range" min="0" max="15000000" step="100000" value="${Math.min(15000000, simBudgetAmount)}" style="width:100%;" />

      <div class="sim-presets" id="simPresetsWrap">
        ${presets.map((p) => `<button type="button" class="sim-chip tap ${simBudgetAmount === p ? 'active' : ''}" data-sim-preset="${p}">${esc(moneyShort(p))}</button>`).join('')}
      </div>

      <div style="display:flex;flex-direction:column;gap:6px;">
        <span class="card-label">${esc(t('debts.simBriOpsLabel'))}</span>
        <div class="sim-presets">
          ${opsPresets.map((o) => `<button type="button" class="sim-chip tap ${simBriOps === o.val ? 'active' : ''}" data-sim-briops="${o.val}">${esc(o.label)}</button>`).join('')}
        </div>
      </div>

      <label class="switch-row">
        <span>${esc(t('debts.simInterestLabel'))}</span>
        <input id="simInterestToggle" class="switch-input" type="checkbox" ${simIncludeInterest ? 'checked' : ''} />
      </label>

      <div id="simOutput" style="display:flex;flex-direction:column;gap:10px;">
        ${built.html}
      </div>
    </div>

    <div class="grid grid-2">
      ${state.debts.map((d) => renderDebtCard(d, false)).join('')}
    </div>
  `;
}

function renderIncome(m) {
  const stages = ['Deal', 'Invoiced', 'Paid'];
  const reviewChoices = [
    { value: 'Gaji', label: t('income.labelSalary') },
    { value: 'Reimburse (Medical Claim)', label: t('income.labelReimburse') },
    { value: 'Uang Dinas Perjalanan', label: t('income.labelTravel') }
  ];
  const needsReview = (inc) => inc.reviewStatus === 'NEEDS_REVIEW' || inc.stream === 'Perlu Review';
  const streamChipClass = (inc) => {
    if (needsReview(inc)) return 'amber';
    if (inc.stream === 'Reimburse (Medical Claim)' || inc.stream === 'Uang Dinas Perjalanan') return 'burgundy';
    return '';
  };

  return `
    ${m.needsReviewIncomeCount > 0 ? `
      <div class="banner amber">
        <span class="banner-icon">${ICONS.alert}</span>
        <div>
          <strong>${esc(t('income.reviewBannerTitle', { count: m.needsReviewIncomeCount }))}</strong>
          ${esc(t('income.reviewBannerBody', { total: money(m.needsReviewIncomeTotal) }))}
        </div>
      </div>
    ` : ''}

    <div class="grid grid-3">
      <div class="card">
        <span class="card-label">${esc(t('income.activeCash'))}</span>
        <div class="kpi-val">${esc(money(m.paidIncomeTotal))}</div>
        <div class="meta">${esc(t('income.activeCashNote'))}</div>
        ${m.reimburseTravelIncomeTotal > 0 ? `<div class="meta">${esc(t('income.reimburseTravelNote', { amt: money(m.reimburseTravelIncomeTotal) }))}</div>` : ''}
        ${m.needsReviewIncomeTotal > 0 ? `<div class="meta">${esc(t('income.pendingReviewNote', { amt: money(m.needsReviewIncomeTotal) }))}</div>` : ''}
      </div>
      <div class="card">
        <span class="card-label">${esc(t('income.pipeline'))}</span>
        <div class="kpi-val">${esc(money(m.pipelineIncomeTotal))}</div>
        <div class="meta">${esc(t('income.pipelineNote'))}</div>
      </div>
      <div class="card" style="justify-content:center;align-items:flex-start;">
        <span class="card-label">${esc(t('income.addTitle'))}</span>
        <button class="btn btn-primary btn-sm tap" data-action="add-income">${esc(t('income.addBtn'))}</button>
      </div>
    </div>

    <div class="list">
      ${[...state.incomes].sort((a, b) => String(b.date).localeCompare(String(a.date))).map((inc) => {
        const flagged = needsReview(inc);
        return `
          <div class="row ${flagged ? 'amber-border' : ''}">
            <div class="row-main">
              <div class="row-title">
                <span>${esc(inc.source)}</span>
                <span class="chip ${inc.status === 'Paid' ? 'sage' : 'amber'}">${esc(inc.status)}</span>
                ${flagged
                  ? `<span class="chip amber">${esc(t('income.needsReviewChip'))}</span>`
                  : `<span class="chip ${streamChipClass(inc)}">${esc(inc.stream)}</span>`
                }
                <span class="chip">${esc(inc.owner)}</span>
              </div>
              <div class="row-meta">
                <span>${esc(inc.date)}</span>
                ${inc.note ? `<span>• ${esc(inc.note)}</span>` : ''}
              </div>
              ${flagged ? `
                <div class="review-actions" role="group" aria-label="${esc(t('income.changeCategory'))}">
                  ${reviewChoices.map((c) => `
                    <button type="button" class="review-pill tap" data-classify-income="${inc.id}" data-classify-stream="${esc(c.value)}">${esc(c.label)}</button>
                  `).join('')}
                </div>
              ` : ''}
            </div>
            <div class="row-right">
              <strong class="mono">${esc(money(inc.amount))}</strong>
              <select class="btn btn-secondary btn-sm" data-income-status="${inc.id}" aria-label="${esc(inc.source)}">
                ${stages.map((s) => `<option value="${s}" ${inc.status === s ? 'selected' : ''}>${s}</option>`).join('')}
              </select>
              <button class="icon-ghost tap" data-menu-income="${inc.id}" aria-label="${esc(inc.source)}">${ICONS.dots}</button>
            </div>
          </div>
        `;
      }).join('') || `<div class="card meta">${esc(t('income.empty'))}</div>`}
    </div>
  `;
}

function renderExpenses(m) {
  const filterKeys = ['all', 'medis', 'cash', 'internal', 'Alfin', 'Ruby'];
  const filtered = state.transactions
    .map((tx, idx) => ({ tx, idx }))
    .filter(({ tx }) => {
      if (txFilter === 'all') return true;
      if (txFilter === 'medis') return tx.category === 'Medis' || tx.ruleTag === 'REIMBURSE_PENDING' || tx.ruleTag === 'PROTECTED_100%';
      if (txFilter === 'cash') return tx.ruleTag === 'CASH_NEED_SPLIT';
      if (txFilter === 'internal') return ['INTERNAL_TRANSFER', 'PASS_THROUGH', 'PASS_THROUGH_ESCROW'].includes(tx.ruleTag);
      return tx.actor === txFilter;
    })
    .sort((a, b) => {
      const cmp = String(b.tx.date || '').localeCompare(String(a.tx.date || ''));
      return cmp !== 0 ? cmp : a.idx - b.idx;
    })
    .map((x) => x.tx);

  const tagChip = (tx) => {
    if (tx.ruleTag === 'PROTECTED_100%') return '<span class="chip sage">Oma Q 100%</span>';
    if (tx.ruleTag === 'DEBT_PAYMENT') return '<span class="chip sage">Bayar utang</span>';
    if (tx.ruleTag === 'ZERO_BUDGET_BREACH' || tx.ruleTag === 'FREEZE_VIOLATION') return `<span class="chip burgundy">${esc(tx.ruleTag)}</span>`;
    if (['REIMBURSE_PENDING', 'NEEDS_REVIEW', 'CASH_NEED_SPLIT'].includes(tx.ruleTag)) return `<span class="chip amber">${esc(tx.ruleTag)}</span>`;
    if (['INTERNAL_TRANSFER', 'PASS_THROUGH', 'PASS_THROUGH_ESCROW'].includes(tx.ruleTag)) return `<span class="chip">${esc(tx.ruleTag)}</span>`;
    return '';
  };

  return `
    <div class="grid grid-3">
      <div class="card amber-border">
        <span class="card-label">${esc(t('expenses.pendingReimburse'))}</span>
        <div class="kpi-val">${esc(money(m.pendingReimburse))}</div>
        <div class="meta">${m.paidMedicalReimburse > 0
          ? esc(t('overview.reimburseBreakdown', { gross: moneyShort(m.grossPendingReimburse), paid: moneyShort(m.paidMedicalReimburse) }))
          : esc(t('expenses.pendingNote'))}</div>
      </div>
      <div class="card">
        <span class="card-label">${esc(t('expenses.realSpent'))}</span>
        <div class="kpi-val">${esc(money(m.realExpenseTotal))}</div>
        <div class="meta">${esc(t('expenses.realSpentNote'))}</div>
      </div>
      <div class="card" style="justify-content:center;align-items:flex-start;">
        <span class="card-label">${esc(t('expenses.quickInput'))}</span>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm tap" data-action="add-expense">${esc(t('expenses.addManualBtn'))}</button>
          <button class="btn btn-secondary btn-sm tap" data-action="screenshot-open">${ICONS.camera}<span>${esc(t('expenses.quickBtn'))}</span></button>
        </div>
      </div>
    </div>

    <div class="filter-row">
      ${filterKeys.map((fk) => `<button type="button" class="filter-chip tap ${txFilter === fk ? 'active' : ''}" data-tx-filter="${fk}">${esc(t(`expenses.filters.${fk}`))}</button>`).join('')}
    </div>

    <div class="list">
      ${filtered.slice(0, txVisibleLimit).map((tx) => `
        <div class="row">
          <div class="row-main">
            <div class="row-title">
              <span>${esc(tx.merchant)}</span>
              ${tagChip(tx)}
              <span class="chip">${esc(tx.actor)}</span>
            </div>
            <div class="row-meta">
              <span>${esc(tx.date)}</span>
              <span>• ${esc(tx.account)}</span>
              <span>• ${esc(tx.category)}</span>
              ${tx.reimburseStatus && tx.reimburseStatus !== 'N/A' ? `<span>• <strong>${esc(tx.reimburseStatus)}</strong></span>` : ''}
              ${tx.note ? `<span>• ${esc(tx.note)}</span>` : ''}
            </div>
          </div>
          <div class="row-right">
            <strong class="mono">${esc(money(tx.amount))}</strong>
            <button class="icon-ghost tap" data-menu-tx="${tx.id}" aria-label="${esc(tx.merchant)}">${ICONS.dots}</button>
          </div>
        </div>
      `).join('') || `<div class="card meta">${esc(t('expenses.empty'))}</div>`}
      ${filtered.length > txVisibleLimit ? `
        <button type="button" class="btn btn-secondary full tap" id="loadMoreTxBtn">${esc(t('expenses.loadMore', { n: filtered.length - txVisibleLimit }))}</button>
      ` : ''}
    </div>
  `;
}

function renderSubs(m) {
  return `
    <div class="grid grid-3">
      <div class="card">
        <span class="card-label">${esc(t('subs.totalMonthly'))}</span>
        <div class="kpi-val">${esc(money(m.totalSubsMonthly))}</div>
        <div class="meta">${esc(t('subs.perYear', { amt: money(m.totalSubsMonthly * 12) }))}</div>
      </div>
      <div class="card">
        <span class="card-label">${esc(t('subs.potentialSave'))}</span>
        <div class="kpi-val" style="color:var(--sage-text);">${esc(money(m.killSavingsMonthly))}</div>
        <div class="meta">${esc(t('subs.redirectHint', { amt: money(m.killSavingsMonthly * 12) }))}</div>
      </div>
      <div class="card" style="justify-content:center;align-items:flex-start;">
        <span class="card-label">${esc(t('subs.activeNow'))}</span>
        <div class="kpi-sm">${esc(money(m.activeSubsMonthly))}</div>
        <button class="btn btn-secondary btn-sm tap" data-action="add-sub">${esc(t('subs.addBtn'))}</button>
      </div>
    </div>

    <div class="list">
      ${state.subscriptions.map((s) => `
        <div class="row">
          <div class="row-main">
            <div class="row-title">
              <span>${esc(s.name)}</span>
              <span class="chip ${s.status === 'Kill' ? 'burgundy' : s.status === 'Downgrade' ? 'amber' : 'sage'}">${esc(s.status)}</span>
              <span class="chip">${esc(s.card)}</span>
            </div>
            <div class="row-meta">
              <span>${esc(t('subs.chargeDay', { day: s.chargeDay }))}</span>
              <span>• ${esc(t('subs.perYear', { amt: money(s.amount * 12) }))}</span>
              <span>• ${esc(s.owner)}</span>
              ${s.note ? `<span>• ${esc(s.note)}</span>` : ''}
            </div>
          </div>
          <div class="row-right">
            <strong class="mono">${esc(money(s.amount))}</strong>
            <select class="btn btn-secondary btn-sm" data-sub-status="${s.id}" aria-label="${esc(s.name)}">
              <option value="Keep" ${s.status === 'Keep' ? 'selected' : ''}>Keep</option>
              <option value="Downgrade" ${s.status === 'Downgrade' ? 'selected' : ''}>Downgrade</option>
              <option value="Kill" ${s.status === 'Kill' ? 'selected' : ''}>Kill</option>
            </select>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderData() {
  const stored = getStoredScheme();
  const sysName = getSystemScheme() === 'dark' ? t('data.currentDark') : t('data.currentLight');
  const currentMode = stored ?? 'system';

  return `
    <div class="grid grid-2">
      <div class="card">
        <h2 class="section-title">${esc(t('data.appearanceTitle'))}</h2>
        <div class="segmented" role="group" aria-label="Theme">
          <button type="button" class="seg-btn tap ${currentMode === 'system' ? 'active' : ''}" data-theme-set="system">${esc(t('data.themeSystem', { cur: sysName }))}</button>
          <button type="button" class="seg-btn tap ${currentMode === 'light' ? 'active' : ''}" data-theme-set="light">${esc(t('data.themeLight'))}</button>
          <button type="button" class="seg-btn tap ${currentMode === 'dark' ? 'active' : ''}" data-theme-set="dark">${esc(t('data.themeDark'))}</button>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:4px;">
          <span class="meta">${esc(t('data.langLabel'))}</span>
          <div class="sb-seg">
            <button type="button" class="sb-seg-btn tap ${lang === 'id' ? 'active' : ''}" data-lang-set="id">ID (Rp)</button>
            <button type="button" class="sb-seg-btn tap ${lang === 'en' ? 'active' : ''}" data-lang-set="en">EN (IDR)</button>
          </div>
        </div>
      </div>

      <div class="card">
        <h2 class="section-title">${esc(t('data.sheetTitle'))}</h2>
        <div class="meta">${esc(t('data.sheetDesc'))}</div>
        <div>
          <a class="btn btn-secondary btn-sm tap" href="${esc(authInfo.sheetUrl)}" target="_blank" rel="noopener noreferrer">
            ${ICONS.external}<span>${esc(t('data.openSheet'))}</span>
          </a>
        </div>
      </div>

      <div class="card">
        <h2 class="section-title">${esc(t('data.balancesTitle'))}</h2>
        <div class="meta">${esc(t('overview.bcaGross'))}: <strong>${esc(money(state.accounts.bcaGross))}</strong></div>
        <div class="meta">${esc(t('overview.opaLocked'))}: <strong>${esc(money(state.accounts.opaEscrowLocked))}</strong></div>
        <div class="meta">${esc(t('overview.mandiriDebit'))}: <strong>${esc(money(state.accounts.mandiriDebit))}</strong></div>
        <div><button class="btn btn-primary btn-sm tap" data-action="edit-balances">${esc(t('data.updateBalances'))}</button></div>
      </div>

      <div class="card">
        <div class="card-head">
          <h2 class="section-title">${esc(t('mandatory.title'))}</h2>
          <button type="button" class="btn btn-primary btn-sm tap" data-action="add-mandatory">${esc(t('mandatory.addBtn'))}</button>
        </div>
        ${renderMandatoryList(computeMetrics())}
        <div><button class="btn btn-secondary btn-sm tap" data-action="edit-guardrails">${esc(t('mandatory.otherLimitsBtn'))}</button></div>
      </div>

      <div class="card">
        <h2 class="section-title">${esc(t('data.securityTitle'))}</h2>
        <div class="meta">${esc(t('data.securityDesc'))}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm tap" data-action="change-password">${esc(t('data.changePwdBtn'))}</button>
          <button class="btn btn-secondary btn-sm tap" data-action="forgot-password">${esc(t('data.forgotPwdBtn'))}</button>
        </div>
      </div>

      <div class="card">
        <h2 class="section-title">${esc(t('data.backupTitle'))}</h2>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-secondary btn-sm tap" data-action="export-csv">${ICONS.download}<span>${esc(t('data.exportCsv'))}</span></button>
          <button class="btn btn-secondary btn-sm tap" data-action="export-json">${ICONS.download}<span>${esc(t('data.exportJson'))}</span></button>
        </div>
      </div>
    </div>

    <div class="card">
      <h2 class="section-title">${esc(t('data.pwaTitle'))}</h2>
      <div class="meta">${esc(t('data.pwaDesc'))}</div>
    </div>

    <div class="card alert-border">
      <h2 class="section-title">${esc(t('data.resetTitle'))}</h2>
      <div class="meta">${esc(t('data.resetDesc'))}</div>
      <div><button class="btn btn-danger btn-sm tap" data-action="reset-baseline">${esc(t('data.resetBtn'))}</button></div>
    </div>
  `;
}

// --- Modals ---
function openEditBalancesModal() {
  openModal(
    t('overview.editBalance'),
    `
      <div class="field"><label>${esc(t('overview.bcaGross'))}</label><input id="inBca" class="money-input" type="text" inputmode="decimal" data-money-input="dec" value="${esc(moneyVal(state.accounts.bcaGross, true))}" /></div>
      <div class="field"><label>${esc(t('overview.opaLocked'))}</label><input id="inOpa" class="money-input" type="text" inputmode="decimal" data-money-input="dec" value="${esc(moneyVal(state.accounts.opaEscrowLocked, true))}" /></div>
      <div class="field"><label>${esc(t('overview.mandiriDebit'))}</label><input id="inMandiri" class="money-input" type="text" inputmode="decimal" data-money-input="dec" value="${esc(moneyVal(state.accounts.mandiriDebit, true))}" /></div>
    `,
    `<button class="btn btn-secondary tap" data-close-modal>${esc(t('common.cancel'))}</button><button class="btn btn-primary tap" id="saveBalBtn">${esc(t('common.save'))}</button>`,
    (modal) => {
      const btn = modal.querySelector('#saveBalBtn');
      btn.addEventListener('click', () => withBusyButton(btn, t('common.saving'), async () => {
        const res = await api('/api/balances', {
          method: 'POST',
          body: JSON.stringify({
            bcaGross: Math.max(0, parseAmt(modal.querySelector('#inBca'))),
            opaEscrowLocked: Math.max(0, parseAmt(modal.querySelector('#inOpa'))),
            mandiriDebit: Math.max(0, parseAmt(modal.querySelector('#inMandiri')))
          })
        });
        if (res.ok) {
          state = res.data.state;
          modal.close();
          render();
          toast(res.data.sheetSync?.synced ? t('common.sheetSynced') : t('common.saved'), 'success');
        } else {
          toast(res.data.error || 'Error', 'error');
        }
      }));
    }
  );
}

function openMandatoryBudgetModal(existing = null) {
  const isEdit = Boolean(existing);
  const item = existing || { id: '', name: '', amount: 0, dueDay: 1, funded: false, note: '' };
  openModal(
    isEdit ? t('mandatory.editTitle') : t('mandatory.addTitle'),
    `
      <div class="field"><label for="mbName">${esc(t('mandatory.nameLabel'))}</label><input id="mbName" value="${esc(item.name)}" placeholder="${esc(t('mandatory.namePlaceholder'))}" /></div>
      <div class="grid grid-2">
        <div class="field"><label for="mbAmt">${esc(t('mandatory.amountLabel'))}</label><input id="mbAmt" class="money-input" type="text" inputmode="numeric" data-money-input="int" value="${esc(Number(item.amount) > 0 ? moneyVal(item.amount) : '')}" /></div>
        <div class="field"><label for="mbDue">${esc(t('mandatory.dueDayLabel'))}</label><input id="mbDue" type="number" inputmode="numeric" min="1" max="31" value="${Number(item.dueDay) || 1}" /></div>
      </div>
      <label class="switch-row">
        <span>${esc(t('mandatory.fundedLabel'))}</span>
        <input id="mbFunded" class="switch-input" type="checkbox" ${item.funded ? 'checked' : ''} />
      </label>
      <div class="field"><label for="mbNote">${esc(t('common.note'))}</label><input id="mbNote" value="${esc(item.note || '')}" /></div>
    `,
    `<button class="btn btn-secondary tap" data-close-modal>${esc(t('common.cancel'))}</button><button class="btn btn-primary tap" id="saveMbBtn">${esc(t('common.save'))}</button>`,
    (modal) => {
      const btn = modal.querySelector('#saveMbBtn');
      btn.addEventListener('click', () => withBusyButton(btn, t('common.saving'), async () => {
        const name = modal.querySelector('#mbName').value.trim();
        const amount = Math.max(0, parseAmt(modal.querySelector('#mbAmt')));
        if (!name || amount <= 0) {
          toast(`${t('mandatory.nameLabel')} & ${t('mandatory.amountLabel')}`, 'error');
          return;
        }
        const dueDay = Math.max(1, Math.min(31, Number(modal.querySelector('#mbDue').value) || 1));
        const funded = modal.querySelector('#mbFunded').checked;
        const note = modal.querySelector('#mbNote').value.trim();
        const cur = Array.isArray(state.mandatoryBudgets) ? [...state.mandatoryBudgets] : [];
        if (isEdit) {
          const idx = cur.findIndex((x) => x.id === item.id);
          if (idx >= 0) cur[idx] = { ...cur[idx], name, amount, dueDay, funded, note };
        } else {
          cur.push({ id: `mb-${uid().slice(0, 8)}`, name, amount, dueDay, funded, note });
        }
        const res = await api('/api/mandatory-budgets', { method: 'POST', body: JSON.stringify({ items: cur }) });
        if (res.ok) {
          state = res.data.state;
          modal.close();
          render();
          toast(t('common.saved'), 'success');
        } else {
          toast(res.data.error || 'Error', 'error');
        }
      }));
    }
  );
}

function openEditGuardrailsModal() {
  const g = state.guardrails || {};
  openModal(
    t('data.guardrailsTitle'),
    `
      <div class="field"><label for="grOmaAmt">${esc(t('data.omaQBudgetLabel'))}</label><input id="grOmaAmt" class="money-input" type="text" inputmode="numeric" data-money-input="int" value="${esc(moneyVal(g.omaQMonthlyBudget || 0))}" /></div>
      <label class="switch-row">
        <span>${esc(t('data.omaQFundedLabel'))}</span>
        <input id="grOmaFunded" class="switch-input" type="checkbox" ${g.omaQFunded ? 'checked' : ''} />
      </label>
      <div class="grid grid-2">
        <div class="field"><label for="grKidsAmt">${esc(t('data.kidsGiftLabel'))}</label><input id="grKidsAmt" class="money-input" type="text" inputmode="numeric" data-money-input="int" value="${esc(moneyVal(g.kidsGiftMonthlyBudget || 0))}" /></div>
        <div class="field"><label for="grRekanLim">${esc(t('data.rekanLimitLabel'))}</label><input id="grRekanLim" class="money-input" type="text" inputmode="numeric" data-money-input="int" value="${esc(moneyVal(g.rekanGiftLimit || 0))}" /></div>
      </div>
      <div class="field"><label for="grStreak">${esc(t('data.streakDateLabel'))}</label><input id="grStreak" type="date" value="${esc(g.noNewDebtSince || '2026-12-01')}" /></div>
    `,
    `<button class="btn btn-secondary tap" data-close-modal>${esc(t('common.cancel'))}</button><button class="btn btn-primary tap" id="saveGrBtn">${esc(t('common.save'))}</button>`,
    (modal) => {
      const btn = modal.querySelector('#saveGrBtn');
      btn.addEventListener('click', () => withBusyButton(btn, t('common.saving'), async () => {
        const res = await api('/api/guardrails', {
          method: 'POST',
          body: JSON.stringify({
            omaQMonthlyBudget: Math.max(0, parseAmt(modal.querySelector('#grOmaAmt'))),
            omaQFunded: modal.querySelector('#grOmaFunded').checked,
            kidsGiftMonthlyBudget: Math.max(0, parseAmt(modal.querySelector('#grKidsAmt'))),
            rekanGiftLimit: Math.max(0, parseAmt(modal.querySelector('#grRekanLim'))),
            noNewDebtSince: modal.querySelector('#grStreak').value || '2026-12-01'
          })
        });
        if (res.ok) {
          state = res.data.state;
          modal.close();
          render();
          toast(t('common.saved'), 'success');
        } else {
          toast(res.data.error || 'Error', 'error');
        }
      }));
    }
  );
}

function openEditTxModal(tx) {
  if (!tx) return;
  const defaultAdjust = tx.source !== 'Baseline' && !['PASS_THROUGH', 'PASS_THROUGH_ESCROW', 'DEBT_PAYMENT'].includes(tx.ruleTag);
  openModal(
    t('expenses.editTxTitle'),
    `
      <div class="field"><label>${esc(t('common.merchant'))}</label><input id="etMerchant" value="${esc(tx.merchant)}" /></div>
      <div class="grid grid-2">
        <div class="field"><label>${esc(t('common.amount'))}</label><input id="etAmount" class="money-input" type="text" inputmode="decimal" data-money-input="dec" value="${esc(moneyVal(tx.amount || 0, true))}" /></div>
        <div class="field"><label>${esc(t('income.dateLabel'))}</label><input id="etDate" type="date" value="${esc(tx.date || todayIso())}" /></div>
      </div>
      <div class="grid grid-2">
        <div class="field">
          <label>${esc(t('common.account'))}</label>
          <select id="etAcc">
            ${ALL_ACCOUNTS.concat(['Eksternal']).map((a) => `<option value="${esc(a)}" ${tx.account === a ? 'selected' : ''}>${esc(a)}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>${esc(t('common.category'))}</label>
          <select id="etCat">
            ${ALL_CATEGORIES.concat(['Pelunasan Utang', 'Rumah Tangga', 'Escrow', 'Titipan']).filter((v, i, arr) => arr.indexOf(v) === i).map((c) => `<option value="${esc(c)}" ${tx.category === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="field"><label>${esc(t('common.note'))}</label><input id="etNote" value="${esc(tx.note || '')}" /></div>
      <label class="switch-row">
        <span>${esc(t('expenses.adjustBalanceLabel'))}</span>
        <input id="etAdjustBal" class="switch-input" type="checkbox" ${defaultAdjust ? 'checked' : ''} />
      </label>
    `,
    `<button class="btn btn-secondary tap" data-close-modal>${esc(t('common.cancel'))}</button><button class="btn btn-primary tap" id="saveTxEditBtn">${esc(t('common.save'))}</button>`,
    (modal) => {
      const btn = modal.querySelector('#saveTxEditBtn');
      btn.addEventListener('click', () => withBusyButton(btn, t('common.saving'), async () => {
        const merchant = modal.querySelector('#etMerchant').value.trim();
        const amount = Math.max(0, parseAmt(modal.querySelector('#etAmount')));
        if (!merchant || amount <= 0) {
          toast(`${t('common.merchant')} & ${t('common.amount')}`, 'error');
          return;
        }
        const res = await api('/api/transactions/update', {
          method: 'POST',
          body: JSON.stringify({
            id: tx.id,
            merchant,
            amount,
            date: modal.querySelector('#etDate').value || tx.date,
            account: modal.querySelector('#etAcc').value,
            category: modal.querySelector('#etCat').value,
            note: modal.querySelector('#etNote').value.trim(),
            adjustBalance: modal.querySelector('#etAdjustBal').checked
          })
        });
        if (res.ok) {
          state = res.data.state;
          modal.close();
          render();
          toast(res.data.sheetSync?.synced ? t('common.sheetSynced') : t('common.saved'), 'success');
        } else {
          toast(res.data.error || 'Error', 'error');
        }
      }));
    }
  );
}

function openEditDebtModal(d) {
  if (!d) return;
  openModal(
    d.name,
    `
      <div class="field"><label>${esc(t('debts.currentBalance'))}</label><input id="edBal" class="money-input" type="text" inputmode="decimal" data-money-input="dec" value="${esc(moneyVal(d.balance, true))}" /></div>
      <div class="grid grid-2">
        <div class="field"><label>${esc(d.type === 'cc' ? t('debts.minPayLabel') : t('debts.monthlyPlanLabel'))}</label><input id="edReq" class="money-input" type="text" inputmode="numeric" data-money-input="int" value="${esc(moneyVal(d.type === 'cc' ? (d.minPay || 0) : (d.monthly || 0)))}" /></div>
        <div class="field"><label>${esc(t('debts.dueDayLabel'))}</label><input id="edDueDay" type="number" min="1" max="31" value="${d.dueDay || 1}" /></div>
      </div>
      ${d.type === 'cc' ? `<div class="field"><label>${esc(t('debts.limitLabel'))}</label><input id="edLim" class="money-input" type="text" inputmode="numeric" data-money-input="int" value="${esc(moneyVal(d.limit || 0))}" /></div>` : ''}
      <div class="field"><label>${esc(t('common.note'))}</label><input id="edNote" value="${esc(d.note || '')}" /></div>
    `,
    `<button class="btn btn-secondary tap" data-close-modal>${esc(t('common.cancel'))}</button><button class="btn btn-primary tap" id="okEd">${esc(t('common.save'))}</button>`,
    (modal) => {
      const btn = modal.querySelector('#okEd');
      btn.addEventListener('click', () => withBusyButton(btn, t('common.saving'), async () => {
        d.balance = Math.max(0, parseAmt(modal.querySelector('#edBal')));
        const reqVal = Math.max(0, parseAmt(modal.querySelector('#edReq')));
        if (d.type === 'cc') {
          d.minPay = reqVal;
          d.limit = Math.max(0, parseAmt(modal.querySelector('#edLim')));
        } else {
          d.monthly = reqVal;
        }
        d.dueDay = Math.max(1, Math.min(31, Number(modal.querySelector('#edDueDay').value) || 1));
        d.note = modal.querySelector('#edNote').value.trim();
        await persistFullState();
        modal.close();
        render();
        toast(t('common.saved'), 'success');
      }));
    }
  );
}

function openPayDebtModal(debtId) {
  const d = state.debts.find((x) => x.id === debtId);
  if (!d) return;
  const suggested = d.type === 'cc' ? (d.minPay || 0) : d.monthly;
  openModal(
    t('debts.payModalTitle', { name: d.name }),
    `
      <div class="meta">${esc(t('debts.currentBalance'))} <strong>${esc(money(d.balance))}</strong></div>
      <div class="field"><label for="payAmt">${esc(t('debts.payAmountLabel'))}</label><input id="payAmt" class="money-input" type="text" inputmode="numeric" data-money-input="int" value="${esc(moneyVal(suggested))}" /></div>
      <div class="field">
        <label for="payFee">${esc(t('debts.payFeeLabel'))}</label>
        <input id="payFee" class="money-input" type="text" inputmode="numeric" data-money-input="int" value="${esc(moneyVal(0))}" />
        <div class="sim-presets">
          ${[0, 2500, 5000, 6500].map((f) => `<button type="button" class="sim-chip tap ${f === 0 ? 'active' : ''}" data-fee-chip="${f}">${esc(money(f))}</button>`).join('')}
        </div>
      </div>
      <div class="field">
        <label for="paySrc">${esc(t('debts.paySourceLabel'))}</label>
        <select id="paySrc">
          <option value="bcaGross">BCA Debit (${esc(money(Math.max(0, state.accounts.bcaGross - state.accounts.opaEscrowLocked)))})</option>
          <option value="mandiriDebit">Mandiri Debit (${esc(money(state.accounts.mandiriDebit))})</option>
          <option value="external">${esc(t('debts.paySourceExt'))}</option>
        </select>
      </div>
      <div class="pay-summary-line" id="paySummaryLine"></div>
    `,
    `<button class="btn btn-secondary tap" data-close-modal>${esc(t('common.cancel'))}</button><button class="btn btn-primary tap" id="confirmPayBtn">${esc(t('debts.recordPay'))}</button>`,
    (modal) => {
      const amtIn = modal.querySelector('#payAmt');
      const feeIn = modal.querySelector('#payFee');
      const srcSel = modal.querySelector('#paySrc');
      const sumLine = modal.querySelector('#paySummaryLine');
      const btn = modal.querySelector('#confirmPayBtn');

      function updatePaySummary() {
        const amt = Math.max(0, parseAmt(amtIn));
        const fee = Math.max(0, parseAmt(feeIn));
        const total = srcSel.value === 'external' ? 0 : amt + fee;
        sumLine.innerHTML = `<span>${esc(t('debts.payCardDrop'))}: <strong>${esc(money(amt))}</strong></span><span>${esc(t('debts.payDebitDrop'))}: <strong>${esc(money(total))}</strong></span>`;
        modal.querySelectorAll('[data-fee-chip]').forEach((c) => c.classList.toggle('active', Number(c.dataset.feeChip) === fee));
      }
      amtIn.addEventListener('input', updatePaySummary);
      feeIn.addEventListener('input', updatePaySummary);
      srcSel.addEventListener('change', updatePaySummary);
      modal.querySelectorAll('[data-fee-chip]').forEach((c) => c.addEventListener('click', () => {
        feeIn.value = moneyVal(Number(c.dataset.feeChip) || 0);
        updatePaySummary();
      }));
      updatePaySummary();

      btn.addEventListener('click', () => withBusyButton(btn, t('common.processing'), async () => {
        const amount = Math.max(0, parseAmt(amtIn));
        const adminFee = Math.max(0, parseAmt(feeIn));
        const source = srcSel.value;
        if (!amount) { toast(t('debts.payAmountLabel'), 'error'); return; }
        const res = await api(`/api/debts/${encodeURIComponent(d.id)}/pay`, {
          method: 'POST',
          body: JSON.stringify({ amount, adminFee, source })
        });
        if (res.ok) {
          state = res.data.state;
          modal.close();
          render();
          toast(res.data.sheetSync?.synced ? t('common.sheetSynced') : t('common.saved'), 'success');
        } else {
          toast(res.data.error || 'Error', 'error');
        }
      }));
    }
  );
}

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read image'));
    reader.readAsDataURL(file);
  });
}

let tesseractLoadPromise = null;
function loadTesseractCdn() {
  if (window.Tesseract) return Promise.resolve(window.Tesseract);
  if (!tesseractLoadPromise) {
    tesseractLoadPromise = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
      s.async = true;
      s.onload = () => (window.Tesseract ? resolve(window.Tesseract) : reject(new Error('OCR engine unavailable')));
      s.onerror = () => { tesseractLoadPromise = null; reject(new Error('Offline — gagal memuat OCR lokal')); };
      document.head.appendChild(s);
    });
  }
  return tesseractLoadPromise;
}

async function runBrowserOcr(file, onProgress) {
  const Tess = await loadTesseractCdn();
  const objUrl = URL.createObjectURL(file);
  try {
    const res = await Tess.recognize(objUrl, 'eng', {
      logger: (m) => {
        if (m && m.status === 'recognizing text' && typeof m.progress === 'number') {
          onProgress(Math.round(m.progress * 100));
        }
      }
    });
    return String(res?.data?.text || '').trim();
  } finally {
    URL.revokeObjectURL(objUrl);
  }
}

const ALL_ACCOUNTS = ['BCA Debit', 'Mandiri Debit', 'CC BRI', 'CC Mandiri', 'CC Bank Mega'];
const ALL_CATEGORIES = ['Harian', 'Belanja', 'Transport', 'Langganan', 'Medis', 'Obat Oma Q', 'Kado Rekan', 'Kado Anak', 'Cicilan Baru', 'Transfer', 'Cash', 'Biaya Bank', 'Gaji'];

function openScreenshotModal() {
  let batchItems = [];
  let pendingDupRow = null;
  let detectedSnapshot = null;

  openModal(
    t('screenshot.modalTitle'),
    `
      <div class="dropzone" id="ssDropzone" tabindex="0" role="button">
        ${ICONS.upload}
        <strong style="font-size:0.8125rem;">${esc(t('screenshot.dropTitle'))}</strong>
        <span class="meta">${esc(t('screenshot.dropSub'))}</span>
        <input id="ssFileInput" type="file" accept="image/*" hidden />
      </div>

      <div id="ssStatus" class="meta">${esc(t('screenshot.privacyNote'))}</div>
      <div id="ssBankMeta" class="chip-row" hidden></div>
      <div id="ssSnapshotWrap" hidden></div>
      <div class="meta">${esc(t('screenshot.osNote'))}</div>

      <div class="field">
        <label for="ssOcrText">${esc(t('screenshot.pasteLabel'))}</label>
        <textarea id="ssOcrText" rows="3" placeholder="${esc(t('screenshot.pastePlaceholder'))}"></textarea>
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" class="btn btn-secondary btn-sm tap" id="ssParseTextBtn">${esc(t('screenshot.parseTextBtn'))}</button>
        </div>
      </div>

      <div id="ssBatchWrap" hidden>
        <div id="ssBatchSummary" class="meta" style="font-weight:600;margin-bottom:4px;"></div>
        <div id="ssReviewHint" class="meta" style="margin-bottom:6px;" hidden></div>
        <div id="ssBatchList" class="batch-list"></div>
      </div>

      <div id="ssDupPrompt" hidden></div>

      <label class="switch-row">
        <span>${esc(t('screenshot.autoCommitLabel'))}</span>
        <input id="ssAutoCommit" class="switch-input" type="checkbox" checked />
      </label>

      <div class="field">
        <label>${esc(t('screenshot.presetLabel'))}</label>
        <select id="scPreset">
          <option value="">${esc(t('screenshot.presetNone'))}</option>
          <option value="batch">${esc(t('screenshot.presetBatch'))}</option>
          <option value="medis">${esc(t('screenshot.presetMedis'))}</option>
          <option value="omaq">${esc(t('screenshot.presetOmaQ'))}</option>
          <option value="rekan">${esc(t('screenshot.presetRekan'))}</option>
          <option value="cicilan">${esc(t('screenshot.presetCicilan'))}</option>
        </select>
      </div>

      <div class="field"><label>${esc(t('common.merchant'))}</label><input id="scMerchant" placeholder="Wahdah Farma" /></div>
      <div class="grid grid-2">
        <div class="field"><label>${esc(t('common.amount'))}</label><input id="scAmount" class="money-input" type="text" inputmode="numeric" data-money-input="int" placeholder="${esc(moneyVal(150000))}" /></div>
        <div class="field"><label>${esc(t('income.dateLabel'))}</label><input id="scDate" type="date" value="${todayIso()}" /></div>
      </div>
      <div class="grid grid-2">
        <div class="field">
          <label>${esc(t('common.category'))}</label>
          <select id="scCat">
            ${ALL_CATEGORIES.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>${esc(t('common.account'))}</label>
          <select id="scAcc">
            ${ALL_ACCOUNTS.map((a) => `<option value="${esc(a)}">${esc(a)}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="grid grid-2">
        <div class="field"><label>${esc(t('screenshot.refNoLabel'))}</label><input id="scRefNo" placeholder="REF12345" /></div>
        <div class="field"><label>${esc(t('common.note'))}</label><input id="scNote" /></div>
      </div>
    `,
    `<button class="btn btn-secondary tap" data-close-modal>${esc(t('common.cancel'))}</button><button class="btn btn-primary tap" id="scSaveBtn">${esc(t('screenshot.saveToAppAndSheet'))}</button>`,
    (modal) => {
      const drop = modal.querySelector('#ssDropzone');
      const fileInput = modal.querySelector('#ssFileInput');
      const statusEl = modal.querySelector('#ssStatus');
      const bankMeta = modal.querySelector('#ssBankMeta');
      const snapWrap = modal.querySelector('#ssSnapshotWrap');
      const batchWrap = modal.querySelector('#ssBatchWrap');
      const batchSummary = modal.querySelector('#ssBatchSummary');
      const reviewHint = modal.querySelector('#ssReviewHint');
      const batchList = modal.querySelector('#ssBatchList');
      const dupPrompt = modal.querySelector('#ssDupPrompt');
      const saveBtn = modal.querySelector('#scSaveBtn');

      function updateSaveBtn() {
        if (batchItems.length > 0) {
          const count = batchItems.filter((it) => it.checked).length;
          saveBtn.textContent = t('screenshot.batchSaveBtn', { n: count });
          saveBtn.disabled = count === 0;
        } else {
          saveBtn.textContent = t('screenshot.saveToAppAndSheet');
          saveBtn.disabled = false;
        }
      }

      function renderSnapshot(snap) {
        detectedSnapshot = snap || null;
        if (!snap || !snap.balance) { snapWrap.hidden = true; snapWrap.innerHTML = ''; return; }
        snapWrap.hidden = false;
        snapWrap.innerHTML = `
          <div class="snapshot-bar">
            <span><strong>${esc(t('screenshot.snapshotFound', { bank: snap.account, amt: money(snap.balance) }))}</strong></span>
            <button type="button" class="btn btn-secondary btn-sm tap" id="applySnapBtn">${esc(t('screenshot.applySnapshotBtn'))}</button>
          </div>
        `;
        snapWrap.querySelector('#applySnapBtn').addEventListener('click', async () => {
          const res = await api('/api/apply-snapshot', {
            method: 'POST',
            body: JSON.stringify({ account: snap.account, balance: snap.balance })
          });
          if (res.ok) {
            state = res.data.state;
            render();
            snapWrap.hidden = true;
            toast(t('screenshot.snapshotAppliedToast', { bank: snap.account, amt: money(snap.balance) }));
          }
        });
      }

      function renderBatch() {
        if (batchItems.length === 0) {
          batchWrap.hidden = true;
          reviewHint.hidden = true;
          updateSaveBtn();
          return;
        }
        batchWrap.hidden = false;
        const newCount = batchItems.filter((x) => x.dupStatus === 'new').length;
        const dupCount = batchItems.filter((x) => x.dupStatus === 'exact').length;
        const simCount = batchItems.filter((x) => x.dupStatus === 'similar').length;
        const revCount = batchItems.filter((x) => x.needsReview || x.dupStatus !== 'new' || x.kind === 'income').length;
        batchSummary.textContent = t('screenshot.batchSummary', { total: batchItems.length, newCount, dupCount, simCount });
        reviewHint.hidden = revCount === 0;
        reviewHint.textContent = t('screenshot.reviewPerRowHint');

        batchList.innerHTML = batchItems.map((it, idx) => {
          const chipClass = it.dupStatus === 'exact' ? 'burgundy' : (it.dupStatus === 'similar' || it.needsReview) ? 'amber' : 'sage';
          const chipLabel = it.dupStatus === 'exact' ? t('screenshot.dupExact') : it.dupStatus === 'similar' ? t('screenshot.dupSimilar') : t('screenshot.dupNew');
          const rowTone = it.dupStatus === 'exact' ? 'dup-exact' : it.dupStatus === 'similar' ? 'dup-similar' : (it.needsReview ? 'needs-review' : '');
          const matchLine = it.matchedTx
            ? `<div class="meta">${esc(t('screenshot.dupMatched', { merchant: it.matchedTx.merchant, date: it.matchedTx.date, amt: money(it.matchedTx.amount) }))}</div>`
            : '';
          const reasonLine = it.needsReview && it.reviewReason
            ? `<span class="chip amber">${esc(t('screenshot.needsReviewChip'))}: ${esc(it.reviewReason)}</span>`
            : (it.needsReview ? `<span class="chip amber">${esc(t('screenshot.needsReviewChip'))}</span>` : '');
          const kindChip = it.kind === 'income'
            ? `<span class="chip sage">${esc(t('screenshot.kindIncome'))}</span>`
            : '';
          return `
            <div class="batch-row ${rowTone}">
              <input type="checkbox" data-bidx="${idx}" ${it.checked ? 'checked' : ''} aria-label="Select row ${idx + 1}" />
              <div class="batch-row-main">
                <div class="meta" style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;">
                  <span class="chip ${chipClass}">${esc(chipLabel)}</span>
                  ${kindChip}
                  ${reasonLine}
                </div>
                <div class="review-edit-grid">
                  <input class="span-2" type="text" data-bfield="merchant" data-ridx="${idx}" value="${esc(it.merchant)}" aria-label="Merchant" />
                  <input class="money-input" type="text" inputmode="numeric" data-money-input="int" data-bfield="amount" data-ridx="${idx}" value="${esc(moneyVal(it.amount || 0))}" aria-label="Amount" />
                  <input type="date" data-bfield="date" data-ridx="${idx}" value="${esc(it.date)}" aria-label="Date" />
                  <select data-bfield="account" data-ridx="${idx}" aria-label="Account">
                    ${ALL_ACCOUNTS.map((a) => `<option value="${esc(a)}" ${it.account === a ? 'selected' : ''}>${esc(a)}</option>`).join('')}
                  </select>
                  <select data-bfield="category" data-ridx="${idx}" aria-label="Category">
                    ${ALL_CATEGORIES.map((c) => `<option value="${esc(c)}" ${it.category === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
                  </select>
                  <select class="span-2" data-bfield="kind" data-ridx="${idx}" aria-label="Type">
                    <option value="expense" ${it.kind !== 'income' ? 'selected' : ''}>${esc(t('screenshot.kindExpense'))}</option>
                    <option value="income" ${it.kind === 'income' ? 'selected' : ''}>${esc(t('screenshot.kindIncome'))}</option>
                  </select>
                </div>
                ${matchLine}
              </div>
            </div>
          `;
        }).join('');

        batchList.querySelectorAll('[data-bidx]').forEach((cb) => cb.addEventListener('change', () => {
          const idx = Number(cb.dataset.bidx);
          if (batchItems[idx]) batchItems[idx].checked = cb.checked;
          updateSaveBtn();
        }));
        batchList.querySelectorAll('[data-bfield]').forEach((inp) => inp.addEventListener('change', () => {
          const idx = Number(inp.dataset.ridx);
          const f = inp.dataset.bfield;
          if (!batchItems[idx]) return;
          batchItems[idx][f] = f === 'amount' ? Math.max(0, parseAmt(inp)) : inp.value;
          if (batchItems[idx].needsReview && batchItems[idx].dupStatus === 'new') {
            batchItems[idx].checked = true;
            const cb = batchList.querySelector(`[data-bidx="${idx}"]`);
            if (cb) cb.checked = true;
            updateSaveBtn();
          }
        }));
        bindMoneyInputs(batchList);
        updateSaveBtn();
      }

      function showSingleDuplicate(dup, rowPayload) {
        pendingDupRow = rowPayload;
        const isExact = dup.status === 'exact';
        dupPrompt.hidden = false;
        dupPrompt.className = `dup-prompt ${isExact ? 'exact' : ''}`;
        dupPrompt.innerHTML = `
          <div><strong>${esc(isExact ? t('screenshot.dupWarnExact') : t('screenshot.dupWarnSimilar'))}</strong></div>
          <div class="meta">${esc(t('screenshot.dupMatched', { merchant: dup.matchedTx?.merchant || '', date: dup.matchedTx?.date || '', amt: money(dup.matchedTx?.amount || 0) }))}</div>
          <div style="display:flex;gap:8px;justify-content:flex-end;">
            <button type="button" class="btn btn-secondary btn-sm tap" id="dupSkipBtn">${esc(t('screenshot.skipBtn'))}</button>
            <button type="button" class="btn btn-primary btn-sm tap" id="dupKeepBtn">${esc(t('screenshot.keepAnywayBtn'))}</button>
          </div>
        `;
        dupPrompt.querySelector('#dupSkipBtn').addEventListener('click', () => {
          pendingDupRow = null;
          dupPrompt.hidden = true;
          toast(t('screenshot.skippedDupToast'));
        });
        dupPrompt.querySelector('#dupKeepBtn').addEventListener('click', async () => {
          if (!pendingDupRow) return;
          const res = await api('/api/transactions', {
            method: 'POST',
            body: JSON.stringify({ ...pendingDupRow, allowDuplicate: true })
          });
          if (res.ok) {
            state = res.data.state;
            modal.close();
            render();
            toast(res.data.sheetSync?.synced ? t('common.sheetSynced') : t('common.sheetPending'));
          }
        });
      }

      async function handleParsePayload(payload) {
        dupPrompt.hidden = true;
        bankMeta.hidden = true;
        renderSnapshot(null);
        statusEl.innerHTML = `<span class="chip amber">${esc(t('screenshot.parsing'))}</span>`;
        const res = await api('/api/parse-screenshot', { method: 'POST', body: JSON.stringify(payload) });
        if (!res.ok) {
          statusEl.innerHTML = `<span class="error-text">${esc(res.data.error || 'Parse failed')}</span>`;
          return;
        }
        const ocr = res.data.ocr || {};
        if (ocr.detectedAccount) {
          bankMeta.hidden = false;
          const confTone = ocr.accountConfidence === 'low' ? 'amber' : 'sage';
          const bankLabel = ocr.accountConfidence === 'low'
            ? `${t('screenshot.bankUncertain')} (${ocr.detectedAccount})`
            : t('screenshot.detectedBank', { bank: ocr.detectedAccount });
          bankMeta.innerHTML = `
            <span class="chip ${confTone}">${esc(bankLabel)}</span>
            <span class="chip">${esc(ocr.engine || 'OCR')}</span>
          `;
        }
        renderSnapshot(ocr.balanceSnapshot);

        if (res.data.skippedDuplicate) {
          batchItems = ocr.items || [];
          renderBatch();
          statusEl.innerHTML = `<span class="chip burgundy">${esc(t('screenshot.skippedDupToast'))}</span>`;
          return;
        }
        if ((res.data.applied || res.data.appliedCount > 0) && res.data.state) {
          state = res.data.state;
          modal.close();
          render();
          const n = res.data.appliedCount || 1;
          toast(t('screenshot.autoSavedToast', { n, bank: ocr.detectedAccount || '' }));
          return;
        }

        const parsedItems = ocr.items || [];
        const hasAnyReviewOrMulti = parsedItems.length >= 2
          || (parsedItems.length === 1 && (parsedItems[0].dupStatus !== 'new' || parsedItems[0].needsReview || parsedItems[0].kind === 'income' || ocr.accountConfidence === 'low'));

        if (hasAnyReviewOrMulti) {
          batchItems = parsedItems;
          renderBatch();
          statusEl.innerHTML = `<span class="chip sage">${ICONS.check} ${esc(t('screenshot.purgedBadge'))}</span>`;
          return;
        }

        batchItems = [];
        renderBatch();
        const ex = parsedItems[0] || ocr.extracted || {};
        if (ex.merchant) modal.querySelector('#scMerchant').value = ex.merchant;
        if (ex.amount) modal.querySelector('#scAmount').value = moneyVal(ex.amount);
        if (ex.date) modal.querySelector('#scDate').value = ex.date;
        if (ex.category) modal.querySelector('#scCat').value = ex.category;
        if (ex.account) modal.querySelector('#scAcc').value = ex.account;
        if (ex.refNo) modal.querySelector('#scRefNo').value = ex.refNo;
        if (ex.note) modal.querySelector('#scNote').value = ex.note;
        statusEl.innerHTML = `
          <span class="chip sage">${ICONS.check} ${esc(t('screenshot.purgedBadge'))}</span>
          ${ocr.needsKeyNotice ? `<div class="meta" style="margin-top:6px;">${esc(t('screenshot.noKeyHint'))}</div>` : ''}
        `;
      }

      async function handleFile(file) {
        if (!file) return;
        const autoCommit = modal.querySelector('#ssAutoCommit').checked;
        let base64 = null;
        try {
          if (authInfo.ocrConfigured) {
            base64 = await readFileAsBase64(file);
            await handleParsePayload({
              imageBase64: base64,
              mimeType: file.type || 'image/jpeg',
              filename: file.name,
              autoCommit
            });
          } else {
            // Hybrid Rp 0 fallback: on-device browser OCR (zero image bytes leave phone!)
            statusEl.innerHTML = `<span class="chip amber">${esc(t('screenshot.ocrLocalLoading'))}</span>`;
            try {
              const extractedText = await runBrowserOcr(file, (pct) => {
                statusEl.innerHTML = `<span class="chip amber">${esc(t('screenshot.ocrLocalProgress', { pct }))}</span>`;
              });
              if (extractedText) {
                modal.querySelector('#ssOcrText').value = extractedText;
                await handleParsePayload({ ocrText: extractedText, clientEngine: 'browser-ocr', autoCommit });
                return;
              }
            } catch {
              // Fall back cleanly if offline or CDN unreachable
            }
            base64 = await readFileAsBase64(file);
            await handleParsePayload({
              imageBase64: base64,
              mimeType: file.type || 'image/jpeg',
              filename: file.name,
              autoCommit: false
            });
          }
        } catch (err) {
          statusEl.innerHTML = `<span class="error-text">${esc(err.message)}</span>`;
        } finally {
          base64 = null;
          fileInput.value = '';
        }
      }

      drop.addEventListener('click', () => fileInput.click());
      drop.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fileInput.click(); } });
      drop.addEventListener('dragover', (e) => { e.preventDefault(); drop.classList.add('dragover'); });
      drop.addEventListener('dragleave', () => drop.classList.remove('dragover'));
      drop.addEventListener('drop', (e) => { e.preventDefault(); drop.classList.remove('dragover'); handleFile(e.dataTransfer?.files?.[0]); });
      fileInput.addEventListener('change', () => handleFile(fileInput.files?.[0]));

      modal.querySelector('#ssParseTextBtn').addEventListener('click', async () => {
        const text = modal.querySelector('#ssOcrText').value.trim();
        if (!text) return;
        await handleParsePayload({ ocrText: text, autoCommit: modal.querySelector('#ssAutoCommit').checked });
      });

      modal.querySelector('#scPreset').addEventListener('change', async (e) => {
        const v = e.target.value;
        batchItems = [];
        renderBatch();
        dupPrompt.hidden = true;
        if (v === 'batch') {
          const sample = 'Dashboard | Tokopedia Card\nRetail USA 650-***1234 -Rp76.590\n29 Dec 2026 (Dalam Proses)\nSpotify P4AFBE76BB -Rp59.900\n24 Dec 2026\nKopi Kenangan -Rp32.000\n30 Dec 2026';
          modal.querySelector('#ssOcrText').value = sample;
          await handleParsePayload({ ocrText: sample, autoCommit: false });
          return;
        }
        if (v === 'medis') { modal.querySelector('#scMerchant').value = 'Apotek Kimia Farma'; modal.querySelector('#scAmount').value = moneyVal(150000); modal.querySelector('#scCat').value = 'Medis'; }
        if (v === 'omaq') { modal.querySelector('#scMerchant').value = 'Obat Oma Q'; modal.querySelector('#scAmount').value = moneyVal(250000); modal.querySelector('#scCat').value = 'Obat Oma Q'; }
        if (v === 'rekan') { modal.querySelector('#scMerchant').value = 'Kado Rekan Kantor'; modal.querySelector('#scAmount').value = moneyVal(100000); modal.querySelector('#scCat').value = 'Kado Rekan'; }
        if (v === 'cicilan') { modal.querySelector('#scMerchant').value = 'Shopee PayLater 3x'; modal.querySelector('#scAmount').value = moneyVal(450000); modal.querySelector('#scCat').value = 'Cicilan Baru'; }
      });

      saveBtn.addEventListener('click', () => withBusyButton(saveBtn, t('common.saving'), async () => {
        if (batchItems.length > 0) {
          const selected = batchItems
            .filter((it) => it.checked)
            .map((it) => ({
              date: it.date,
              merchant: it.merchant,
              amount: it.amount,
              kind: it.kind || 'expense',
              category: it.category,
              account: it.account,
              refNo: it.refNo || '',
              note: it.note || '',
              source: 'BatchOCR',
              allowDuplicate: it.dupStatus !== 'new'
            }));
          if (selected.length === 0) return;
          const res = await api('/api/transactions/batch', {
            method: 'POST',
            body: JSON.stringify({ items: selected })
          });
          if (res.ok) {
            state = res.data.state;
            modal.close();
            render();
            toast(t('screenshot.batchSavedToast', { added: res.data.addedCount, skipped: res.data.skippedCount }), 'success');
          } else {
            toast(res.data.error || 'Error', 'error');
          }
          return;
        }

        const merchant = modal.querySelector('#scMerchant').value.trim();
        const amount = Math.max(0, parseAmt(modal.querySelector('#scAmount')));
        if (!merchant || amount <= 0) {
          statusEl.innerHTML = `<span class="error-text">${esc(t('common.merchant'))} & ${esc(t('common.amount'))}</span>`;
          return;
        }
        const rowPayload = {
          date: modal.querySelector('#scDate').value || todayIso(),
          merchant,
          amount,
          category: modal.querySelector('#scCat').value,
          account: modal.querySelector('#scAcc').value,
          refNo: modal.querySelector('#scRefNo').value.trim(),
          note: modal.querySelector('#scNote').value.trim(),
          source: 'Screenshot'
        };
        const res = await api('/api/transactions', {
          method: 'POST',
          body: JSON.stringify(rowPayload)
        });
        if (!res.ok && res.data.duplicate) {
          showSingleDuplicate(res.data.duplicate, rowPayload);
          return;
        }
        if (res.ok) {
          state = res.data.state;
          modal.close();
          render();
          toast(res.data.sheetSync?.synced ? t('common.sheetSynced') : t('common.sheetPending'), 'success');
        } else {
          toast(res.data.error || 'Error', 'error');
        }
      }));
    }
  );
}

async function persistFullState() {
  const res = await api('/api/state', { method: 'PUT', body: JSON.stringify({ state }) });
  if (res.ok && res.data.state) state = res.data.state;
}

function openAddExpenseModal() {
  openModal(
    t('expenses.addExpenseTitle'),
    `
      <div class="field"><label for="aeMerchant">${esc(t('common.merchant'))}</label><input id="aeMerchant" placeholder="Apotek / Merchant" /></div>
      <div class="grid grid-2">
        <div class="field"><label for="aeAmount">${esc(t('common.amount'))}</label><input id="aeAmount" class="money-input" type="text" inputmode="decimal" data-money-input="dec" placeholder="${esc(moneyVal(150000))}" /></div>
        <div class="field"><label for="aeDate">${esc(t('income.dateLabel'))}</label><input id="aeDate" type="date" value="${todayIso()}" /></div>
      </div>
      <div class="grid grid-2">
        <div class="field">
          <label for="aeCat">${esc(t('common.category'))}</label>
          <select id="aeCat">
            ${ALL_CATEGORIES.filter((c) => c !== 'Gaji').map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label for="aeAcc">${esc(t('common.account'))}</label>
          <select id="aeAcc">
            ${ALL_ACCOUNTS.map((a) => `<option value="${esc(a)}">${esc(a)}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="field"><label for="aeNote">${esc(t('common.note'))}</label><input id="aeNote" /></div>
      <label class="switch-row">
        <span>${esc(t('expenses.adjustBalanceLabel'))}</span>
        <input id="aeAdjustBal" class="switch-input" type="checkbox" checked />
      </label>
    `,
    `<button class="btn btn-secondary tap" data-close-modal>${esc(t('common.cancel'))}</button><button class="btn btn-primary tap" id="aeSaveBtn">${esc(t('common.save'))}</button>`,
    (modal) => {
      const btn = modal.querySelector('#aeSaveBtn');
      btn.addEventListener('click', () => withBusyButton(btn, t('common.saving'), async () => {
        const merchant = modal.querySelector('#aeMerchant').value.trim();
        const amount = Math.max(0, parseAmt(modal.querySelector('#aeAmount')));
        if (!merchant || amount <= 0) {
          toast(`${t('common.merchant')} & ${t('common.amount')}`, 'error');
          return;
        }
        const res = await api('/api/transactions', {
          method: 'POST',
          body: JSON.stringify({
            merchant,
            amount,
            date: modal.querySelector('#aeDate').value || todayIso(),
            category: modal.querySelector('#aeCat').value,
            account: modal.querySelector('#aeAcc').value,
            note: modal.querySelector('#aeNote').value.trim(),
            skipBalance: !modal.querySelector('#aeAdjustBal').checked,
            source: 'Manual',
            allowDuplicate: true
          })
        });
        if (res.ok) {
          state = res.data.state;
          modal.close();
          render();
          toast(res.data.sheetSync?.synced ? t('common.sheetSynced') : t('common.saved'), 'success');
        } else {
          toast(res.data.error || 'Error', 'error');
        }
      }));
    }
  );
}

function openChangePasswordModal() {
  openModal(
    t('data.changePwdBtn'),
    `
      <div class="field"><label for="cpOld">${esc(t('data.currentPwdLabel'))}</label><input id="cpOld" type="password" autocomplete="current-password" /></div>
      <div class="field"><label for="cpNew">${esc(t('login.newPasswordLabel'))}</label><input id="cpNew" type="password" minlength="8" autocomplete="new-password" /></div>
      <div class="field"><label for="cpConfirm">${esc(t('login.confirmPasswordLabel'))}</label><input id="cpConfirm" type="password" minlength="8" autocomplete="new-password" /></div>
      <div id="cpErr" class="error-text" hidden></div>
    `,
    `<button class="btn btn-secondary tap" data-close-modal>${esc(t('common.cancel'))}</button><button class="btn btn-primary tap" id="cpSaveBtn">${esc(t('common.save'))}</button>`,
    (modal) => {
      const btn = modal.querySelector('#cpSaveBtn');
      const errEl = modal.querySelector('#cpErr');
      btn.addEventListener('click', () => withBusyButton(btn, t('common.saving'), async () => {
        const currentPassword = modal.querySelector('#cpOld').value;
        const newPassword = modal.querySelector('#cpNew').value;
        const confirmPassword = modal.querySelector('#cpConfirm').value;
        if (newPassword.length < 8) { errEl.hidden = false; errEl.textContent = t('login.passwordShort'); return; }
        if (newPassword !== confirmPassword) { errEl.hidden = false; errEl.textContent = t('login.passwordMismatch'); return; }
        errEl.hidden = true;
        const res = await api('/api/auth/change-password', {
          method: 'POST',
          body: JSON.stringify({ currentPassword, newPassword, confirmPassword })
        });
        if (res.ok) {
          modal.close();
          toast(t('data.pwdChangedToast'), 'success');
        } else {
          errEl.hidden = false;
          errEl.textContent = res.data.error || 'Error';
        }
      }));
    }
  );
}

function openForgotPasswordModal() {
  const email = authInfo.user?.email || '';
  if (!email) return;
  let step = 'confirm';
  let setupToken = '';
  let devOtp = '';
  let errText = '';

  function renderStep(modal) {
    const body = modal.querySelector('.modal-body');
    const foot = modal.querySelector('.modal-foot');
    if (step === 'confirm') {
      body.innerHTML = `<div class="meta">${esc(t('data.sendOtpConfirm', { email }))}</div>${errText ? `<div class="error-text">${esc(errText)}</div>` : ''}`;
      foot.innerHTML = `<button class="btn btn-secondary tap" data-close-modal>${esc(t('common.cancel'))}</button><button class="btn btn-primary tap" id="fpSendBtn">${esc(t('data.sendOtpBtn'))}</button>`;
      foot.querySelector('[data-close-modal]').addEventListener('click', () => modal.close());
      const btn = foot.querySelector('#fpSendBtn');
      btn.addEventListener('click', () => withBusyButton(btn, t('common.processing'), async () => {
        const res = await api('/api/auth/request-otp', { method: 'POST', body: JSON.stringify({ email, lang }) });
        if (!res.ok) { errText = res.data.error || 'Error'; renderStep(modal); return; }
        devOtp = res.data.devOtp || '';
        errText = '';
        step = 'otp';
        renderStep(modal);
      }));
    } else if (step === 'otp') {
      body.innerHTML = `
        <div class="meta">${esc(t('login.sentHint', { email }))}</div>
        ${devOtp ? `<div class="dev-otp-box"><span>${esc(t('login.devOtpTitle'))}</span><strong class="mono">${esc(devOtp)}</strong></div>` : ''}
        <div class="field"><label for="fpOtp">${esc(t('login.otpLabel'))}</label><input id="fpOtp" class="otp-input" inputmode="numeric" maxlength="6" placeholder="000000" /></div>
        ${errText ? `<div class="error-text">${esc(errText)}</div>` : ''}
      `;
      foot.innerHTML = `<button class="btn btn-secondary tap" data-close-modal>${esc(t('common.cancel'))}</button><button class="btn btn-primary tap" id="fpVerBtn">${esc(t('login.verifyOtpBtn'))}</button>`;
      foot.querySelector('[data-close-modal]').addEventListener('click', () => modal.close());
      const btn = foot.querySelector('#fpVerBtn');
      btn.addEventListener('click', () => withBusyButton(btn, t('login.verifying'), async () => {
        const code = modal.querySelector('#fpOtp').value.trim();
        const res = await api('/api/auth/verify-otp', { method: 'POST', body: JSON.stringify({ email, code }) });
        if (!res.ok) { errText = res.data.error || 'Invalid OTP'; renderStep(modal); return; }
        setupToken = res.data.setupToken || '';
        devOtp = '';
        errText = '';
        step = 'new-pwd';
        renderStep(modal);
      }));
    } else {
      body.innerHTML = `
        <div class="field"><label for="fpNew">${esc(t('login.newPasswordLabel'))}</label><input id="fpNew" type="password" minlength="8" autocomplete="new-password" /></div>
        <div class="field"><label for="fpConf">${esc(t('login.confirmPasswordLabel'))}</label><input id="fpConf" type="password" minlength="8" autocomplete="new-password" /></div>
        ${errText ? `<div class="error-text">${esc(errText)}</div>` : ''}
      `;
      foot.innerHTML = `<button class="btn btn-secondary tap" data-close-modal>${esc(t('common.cancel'))}</button><button class="btn btn-primary tap" id="fpSaveBtn">${esc(t('common.save'))}</button>`;
      foot.querySelector('[data-close-modal]').addEventListener('click', () => modal.close());
      const btn = foot.querySelector('#fpSaveBtn');
      btn.addEventListener('click', () => withBusyButton(btn, t('common.saving'), async () => {
        const password = modal.querySelector('#fpNew').value;
        const confirmPassword = modal.querySelector('#fpConf').value;
        if (password.length < 8) { errText = t('login.passwordShort'); renderStep(modal); return; }
        if (password !== confirmPassword) { errText = t('login.passwordMismatch'); renderStep(modal); return; }
        const res = await api('/api/auth/set-password', { method: 'POST', body: JSON.stringify({ setupToken, password, confirmPassword }) });
        if (!res.ok) { errText = res.data.error || 'Error'; renderStep(modal); return; }
        modal.close();
        toast(t('data.pwdChangedToast'), 'success');
      }));
    }
  }

  openModal(t('data.forgotPwdBtn'), '', '', (modal) => renderStep(modal));
}

function openAddIncomeModal() {
  openModal(
    t('income.modalTitle'),
    `
      <div class="field"><label>${esc(t('income.sourceLabel'))}</label><input id="incSrc" placeholder="${esc(t('income.sourcePlaceholder'))}" /></div>
      <div class="grid grid-2">
        <div class="field"><label>${esc(t('income.amountLabel'))}</label><input id="incAmt" class="money-input" type="text" inputmode="numeric" data-money-input="int" placeholder="${esc(moneyVal(500000))}" /></div>
        <div class="field"><label>${esc(t('income.dateLabel'))}</label><input id="incDate" type="date" value="${todayIso()}" /></div>
      </div>
      <div class="grid grid-2">
        <div class="field">
          <label>${esc(t('income.streamLabel'))}</label>
          <select id="incStream">
            <option value="Deal Brand">Deal Brand</option>
            <option value="Gaji">${esc(t('income.labelSalary'))}</option>
            <option value="Reimburse (Medical Claim)">${esc(t('income.labelReimburse'))}</option>
            <option value="Uang Dinas Perjalanan">${esc(t('income.labelTravel'))}</option>
            <option value="Lainnya">Lainnya</option>
          </select>
        </div>
        <div class="field">
          <label>${esc(t('income.statusLabel'))}</label>
          <select id="incStatus"><option>Deal</option><option>Invoiced</option><option>Paid</option></select>
        </div>
      </div>
    `,
    `<button class="btn btn-secondary tap" data-close-modal>${esc(t('common.cancel'))}</button><button class="btn btn-primary tap" id="incSaveBtn">${esc(t('common.save'))}</button>`,
    (modal) => {
      const btn = modal.querySelector('#incSaveBtn');
      btn.addEventListener('click', () => withBusyButton(btn, t('common.saving'), async () => {
        const source = modal.querySelector('#incSrc').value.trim();
        const amount = Math.max(0, parseAmt(modal.querySelector('#incAmt')));
        if (!source || amount <= 0) return;
        const status = modal.querySelector('#incStatus').value;
        const owner = authInfo.user?.displayName || 'Alfin';
        state.incomes.unshift({
          id: uid(), date: modal.querySelector('#incDate').value || todayIso(),
          source, stream: modal.querySelector('#incStream').value,
          owner, amount, status, note: ''
        });
        state.notifications.unshift({
          id: uid(), menu: 'income', actor: owner,
          severity: status === 'Paid' ? 'sage' : 'amber',
          title: `${status}: ${source}`, summary: `${owner} • ${money(amount)}`,
          ts: new Date().toISOString(), readBy: [owner]
        });
        await persistFullState();
        modal.close();
        render();
        toast(t('common.saved'), 'success');
      }));
    }
  );
}

function openAddSubModal() {
  openModal(
    t('subs.modalTitle'),
    `
      <div class="field"><label>${esc(t('subs.nameLabel'))}</label><input id="subName" placeholder="${esc(t('subs.namePlaceholder'))}" /></div>
      <div class="grid grid-2">
        <div class="field"><label>${esc(t('subs.monthlyLabel'))}</label><input id="subAmt" class="money-input" type="text" inputmode="numeric" data-money-input="int" placeholder="${esc(moneyVal(100000))}" /></div>
        <div class="field"><label>${esc(t('subs.dayLabel'))}</label><input id="subDay" type="number" min="1" max="31" value="1" /></div>
      </div>
      <div class="field"><label>${esc(t('subs.cardLabel'))}</label><input id="subCard" value="CC BRI" /></div>
    `,
    `<button class="btn btn-secondary tap" data-close-modal>${esc(t('common.cancel'))}</button><button class="btn btn-primary tap" id="subSaveBtn">${esc(t('common.save'))}</button>`,
    (modal) => {
      const btn = modal.querySelector('#subSaveBtn');
      btn.addEventListener('click', () => withBusyButton(btn, t('common.saving'), async () => {
        const name = modal.querySelector('#subName').value.trim();
        const amount = Math.max(0, parseAmt(modal.querySelector('#subAmt')));
        if (!name || amount <= 0) return;
        state.subscriptions.push({
          id: uid(), name, amount,
          card: modal.querySelector('#subCard').value.trim() || 'Debit',
          chargeDay: Number(modal.querySelector('#subDay').value) || 1,
          owner: authInfo.user?.displayName || 'Alfin', status: 'Keep', note: ''
        });
        await persistFullState();
        modal.close();
        render();
        toast(t('common.saved'), 'success');
      }));
    }
  );
}

function exportCsv() {
  const header = ['date', 'merchant', 'category', 'amount', 'account', 'actor', 'ruleTag', 'reimburseStatus', 'note'];
  const rows = state.transactions.map((tx) => header.map((k) => `"${String(tx[k] ?? '').replace(/"/g, '""')}"`).join(','));
  const blob = new Blob([[header.join(','), ...rows].join('\n')], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'fiby-2027-transactions.csv';
  a.click();
  URL.revokeObjectURL(a.href);
}

function exportJson() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'fiby-2027-backup.json';
  a.click();
  URL.revokeObjectURL(a.href);
}

function openBellPopover(anchor) {
  const actorName = authInfo.user?.displayName || 'Alfin';
  const items = state.notifications.filter((n) => notifFilter === 'all' || n.menu === notifFilter);
  openPopoverAt(anchor, `
    <div class="notif-head">
      <strong style="font-size:0.875rem;">${esc(t('notif.title'))}</strong>
      <div style="display:flex;gap:6px;">
        <button type="button" class="btn btn-secondary btn-sm tap" id="markAllReadBtn">${esc(t('notif.markAll'))}</button>
        <button type="button" class="icon-ghost tap" id="notifCloseBtn" aria-label="Tutup">${ICONS.close}</button>
      </div>
    </div>
    <div class="notif-filters">
      <div class="filter-row">
        ${['all', 'debts', 'expenses', 'income', 'subs'].map((f) => `<button type="button" class="filter-chip tap ${notifFilter === f ? 'active' : ''}" data-nf="${f}">${esc(f === 'all' ? t('notif.all') : t(`nav.${f}`))}</button>`).join('')}
      </div>
    </div>
    <div class="notif-list">
      ${items.map((n) => `
        <button type="button" class="notif-item ${n.readBy?.includes(actorName) ? '' : 'unread'}" data-nid="${n.id}" data-nmenu="${n.menu}">
          <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;">
            <strong style="font-size:0.8125rem;">${esc(n.title)}</strong>
            <span class="chip ${n.severity}">${esc(n.menu)}</span>
          </div>
          <span class="meta">${esc(n.summary)}</span>
        </button>
      `).join('') || `<div class="meta" style="padding:16px;text-align:center;">${esc(t('notif.empty'))}</div>`}
    </div>
  `, true);

  document.getElementById('notifCloseBtn').addEventListener('click', closePopover);
  document.getElementById('markAllReadBtn').addEventListener('click', async (e) => {
    e.stopPropagation();
    state.notifications.forEach((n) => {
      if (!Array.isArray(n.readBy)) n.readBy = [];
      if (!n.readBy.includes(actorName)) n.readBy.push(actorName);
    });
    closePopover();
    await persistFullState();
    render();
  });
  document.querySelectorAll('[data-nf]').forEach((b) => b.addEventListener('click', (e) => {
    e.stopPropagation();
    notifFilter = b.dataset.nf;
    popoverOwner = null;
    openBellPopover(anchor);
  }));
  document.querySelectorAll('[data-nid]').forEach((b) => b.addEventListener('click', async () => {
    const n = state.notifications.find((x) => x.id === b.dataset.nid);
    if (n) {
      if (!Array.isArray(n.readBy)) n.readBy = [];
      if (!n.readBy.includes(actorName)) n.readBy.push(actorName);
    }
    activeView = b.dataset.nmenu || 'overview';
    closePopover();
    await persistFullState();
    render();
  }));
}

function bindViewEvents() {
  document.querySelectorAll('[data-goto]').forEach((b) => b.addEventListener('click', () => switchView(b.dataset.goto)));
  document.querySelectorAll('[data-action="edit-balances"]').forEach((b) => b.addEventListener('click', openEditBalancesModal));
  document.querySelectorAll('[data-action="edit-guardrails"]').forEach((b) => b.addEventListener('click', openEditGuardrailsModal));
  document.querySelectorAll('[data-action="add-mandatory"]').forEach((b) => b.addEventListener('click', () => openMandatoryBudgetModal(null)));
  document.querySelectorAll('[data-action="add-expense"]').forEach((b) => b.addEventListener('click', openAddExpenseModal));
  document.querySelectorAll('[data-action="change-password"]').forEach((b) => b.addEventListener('click', openChangePasswordModal));
  document.querySelectorAll('[data-action="forgot-password"]').forEach((b) => b.addEventListener('click', openForgotPasswordModal));

  document.querySelectorAll('[data-toggle-mb]').forEach((cb) => cb.addEventListener('change', async () => {
    const cur = Array.isArray(state.mandatoryBudgets) ? state.mandatoryBudgets.map((x) => ({ ...x })) : [];
    const target = cur.find((x) => x.id === cb.dataset.toggleMb);
    if (!target) return;
    target.funded = cb.checked;
    setSyncing(true);
    const res = await api('/api/mandatory-budgets', { method: 'POST', body: JSON.stringify({ items: cur }) });
    setSyncing(false);
    if (res.ok) {
      state = res.data.state;
      render();
      toast(t('common.saved'), 'success');
    } else {
      cb.checked = !cb.checked;
      toast(res.data.error || 'Error', 'error');
    }
  }));

  document.querySelectorAll('[data-menu-mb]').forEach((btn) => btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const list = Array.isArray(state.mandatoryBudgets) ? state.mandatoryBudgets : [];
    const item = list.find((x) => x.id === btn.dataset.menuMb);
    if (!item) return;
    openPopoverAt(btn, `
      <div class="pop-list">
        <button type="button" class="pop-item" data-pop-mb-edit>${esc(t('common.edit'))}</button>
        <button type="button" class="pop-item danger" data-pop-mb-del>${esc(t('common.delete'))}</button>
      </div>
    `);
    document.querySelector('[data-pop-mb-edit]').addEventListener('click', () => { closePopover(); openMandatoryBudgetModal(item); });
    document.querySelector('[data-pop-mb-del]').addEventListener('click', async () => {
      closePopover();
      const next = list.filter((x) => x.id !== item.id);
      setSyncing(true);
      const res = await api('/api/mandatory-budgets', { method: 'POST', body: JSON.stringify({ items: next }) });
      setSyncing(false);
      if (res.ok) {
        state = res.data.state;
        render();
        toast(t('mandatory.deletedToast'), 'success');
      } else {
        toast(res.data.error || 'Error', 'error');
      }
    });
  }));
  document.querySelectorAll('[data-action="screenshot-open"]').forEach((b) => b.addEventListener('click', openScreenshotModal));
  document.querySelectorAll('[data-action="add-income"]').forEach((b) => b.addEventListener('click', openAddIncomeModal));
  document.querySelectorAll('[data-action="add-sub"]').forEach((b) => b.addEventListener('click', openAddSubModal));
  document.querySelectorAll('[data-action="export-csv"]').forEach((b) => b.addEventListener('click', exportCsv));
  document.querySelectorAll('[data-action="export-json"]').forEach((b) => b.addEventListener('click', exportJson));
  document.querySelectorAll('[data-action="reset-baseline"]').forEach((b) => b.addEventListener('click', () => {
    openModal(
      t('data.resetTitle'),
      `<div class="meta">${esc(t('data.resetDesc'))}</div>`,
      `<button class="btn btn-secondary tap" data-close-modal>${esc(t('common.cancel'))}</button><button class="btn btn-primary tap" id="okReset">${esc(t('data.resetBtn'))}</button>`,
      (modal) => {
        const btn = modal.querySelector('#okReset');
        btn.addEventListener('click', () => withBusyButton(btn, t('common.processing'), async () => {
          const res = await api('/api/reset', { method: 'POST' });
          if (res.ok) { state = res.data.state; modal.close(); render(); toast(t('common.saved'), 'success'); }
        }));
      }
    );
  }));

  document.querySelectorAll('[data-theme-set]').forEach((b) => b.addEventListener('click', () => setThemeMode(b.dataset.themeSet)));
  document.querySelectorAll('#content [data-lang-set]').forEach((b) => b.addEventListener('click', () => {
    lang = b.dataset.langSet; saveLang(lang); render();
  }));

  const extraRange = document.getElementById('extraRange');
  if (extraRange) extraRange.addEventListener('input', (e) => {
    simBudgetAmount = Math.max(0, Number(e.target.value) || 0);
    updateSimulatorDom();
  });
  const simAmountIn = document.getElementById('simAmountIn');
  if (simAmountIn) simAmountIn.addEventListener('input', (e) => {
    simBudgetAmount = Math.max(0, parseAmt(e.target));
    updateSimulatorDom();
  });
  const simDecBtn = document.getElementById('simDecBtn');
  if (simDecBtn) simDecBtn.addEventListener('click', () => {
    simBudgetAmount = Math.max(0, simBudgetAmount - 500000);
    updateSimulatorDom();
  });
  const simIncBtn = document.getElementById('simIncBtn');
  if (simIncBtn) simIncBtn.addEventListener('click', () => {
    simBudgetAmount = Math.min(50000000, simBudgetAmount + 500000);
    updateSimulatorDom();
  });
  document.querySelectorAll('[data-sim-preset]').forEach((b) => b.addEventListener('click', () => {
    simBudgetAmount = Number(b.dataset.simPreset) || 0;
    updateSimulatorDom();
  }));
  document.querySelectorAll('[data-sim-mode]').forEach((b) => b.addEventListener('click', () => {
    simBudgetMode = b.dataset.simMode;
    updateSimulatorDom(true);
  }));
  document.querySelectorAll('[data-sim-strategy]').forEach((b) => b.addEventListener('click', () => {
    simStrategy = b.dataset.simStrategy;
    updateSimulatorDom();
  }));
  document.querySelectorAll('[data-sim-briops]').forEach((b) => b.addEventListener('click', () => {
    simBriOps = Number(b.dataset.simBriops) || 0;
    updateSimulatorDom();
  }));
  const simIntToggle = document.getElementById('simInterestToggle');
  if (simIntToggle) simIntToggle.addEventListener('change', (e) => {
    simIncludeInterest = Boolean(e.target.checked);
    updateSimulatorDom();
  });
  const advAmountIn = document.getElementById('advAmountIn');
  if (advAmountIn) advAmountIn.addEventListener('input', (e) => {
    advisorAmount = Math.max(0, parseAmt(e.target));
    updateAdvisorDom();
  });
  bindMoneyInputs(document.getElementById('content'));
  const advReimb = document.getElementById('advReimburseToggle');
  if (advReimb) advReimb.addEventListener('change', (e) => {
    advisorIsReimburse = Boolean(e.target.checked);
    updateAdvisorDom();
  });

  document.querySelectorAll('[data-pay-debt]').forEach((b) => b.addEventListener('click', () => openPayDebtModal(b.dataset.payDebt)));

  document.querySelectorAll('[data-menu-debt]').forEach((btn) => btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const d = state.debts.find((x) => x.id === btn.dataset.menuDebt);
    openPopoverAt(btn, `
      <div class="pop-list">
        <button type="button" class="pop-item" data-pop-pay>${esc(t('debts.payBtn'))}</button>
        <button type="button" class="pop-item" data-pop-edit>${esc(t('debts.editDetail'))}</button>
      </div>
    `);
    document.querySelector('[data-pop-pay]').addEventListener('click', () => { closePopover(); openPayDebtModal(d.id); });
    document.querySelector('[data-pop-edit]').addEventListener('click', () => { closePopover(); openEditDebtModal(d); });
  }));

  document.querySelectorAll('[data-tx-filter]').forEach((b) => b.addEventListener('click', () => {
    txFilter = b.dataset.txFilter;
    txVisibleLimit = 25;
    render(false);
  }));
  const loadMoreBtn = document.getElementById('loadMoreTxBtn');
  if (loadMoreBtn) loadMoreBtn.addEventListener('click', () => { txVisibleLimit += 25; render(false); });

  document.querySelectorAll('[data-menu-tx]').forEach((btn) => btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const tx = state.transactions.find((x) => x.id === btn.dataset.menuTx);
    openPopoverAt(btn, `
      <div class="pop-list">
        <button type="button" class="pop-item" data-pop-edit-tx>${esc(t('expenses.editTx'))}</button>
        <button type="button" class="pop-item" data-pop-oma>Obat Oma Q (100%)</button>
        <button type="button" class="pop-item" data-pop-claim>Proses CAR / Kantor</button>
        <button type="button" class="pop-item" data-pop-cair>Reimburse Cair</button>
        <button type="button" class="pop-item danger" data-pop-del>${esc(t('common.delete'))}</button>
      </div>
    `);
    document.querySelector('[data-pop-edit-tx]').addEventListener('click', () => { closePopover(); openEditTxModal(tx); });
    document.querySelector('[data-pop-oma]').addEventListener('click', async () => { tx.ruleTag = 'PROTECTED_100%'; tx.reimburseStatus = 'N/A'; closePopover(); await persistFullState(); render(); });
    document.querySelector('[data-pop-claim]').addEventListener('click', async () => { tx.ruleTag = 'REIMBURSE_PENDING'; tx.reimburseStatus = 'Proses CAR/Kantor'; closePopover(); await persistFullState(); render(); });
    document.querySelector('[data-pop-cair]').addEventListener('click', async () => { tx.ruleTag = 'OK'; tx.reimburseStatus = 'Cair'; closePopover(); await persistFullState(); render(); });
    document.querySelector('[data-pop-del]').addEventListener('click', async () => { state.transactions = state.transactions.filter((x) => x.id !== tx.id); closePopover(); await persistFullState(); render(); });
  }));

  async function classifyIncome(incId, stream) {
    const inc = state.incomes.find((x) => x.id === incId);
    if (!inc) return;
    inc.stream = stream;
    inc.reviewStatus = 'OK';
    if (inc.note) inc.note = inc.note.replace(/\s*—\s*cek:.*$/i, '').trim();
    const stillPending = state.incomes.some((x) => x.reviewStatus === 'NEEDS_REVIEW' || x.stream === 'Perlu Review');
    if (!stillPending) {
      const actorName = authInfo.user?.displayName || 'Alfin';
      const notif = state.notifications.find((n) => n.id === 'n-airport');
      if (notif) {
        if (!Array.isArray(notif.readBy)) notif.readBy = [];
        if (!notif.readBy.includes(actorName)) notif.readBy.push(actorName);
      }
    }
    await persistFullState();
    render();
    toast(t('income.classifiedToast', { stream }));
  }

  document.querySelectorAll('[data-classify-income]').forEach((btn) => btn.addEventListener('click', () => {
    classifyIncome(btn.dataset.classifyIncome, btn.dataset.classifyStream);
  }));

  document.querySelectorAll('[data-income-status]').forEach((sel) => sel.addEventListener('change', async () => {
    const inc = state.incomes.find((x) => x.id === sel.dataset.incomeStatus);
    if (!inc) return;
    inc.status = sel.value;
    await persistFullState();
    render();
  }));

  document.querySelectorAll('[data-menu-income]').forEach((btn) => btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const id = btn.dataset.menuIncome;
    openPopoverAt(btn, `
      <div class="pop-list">
        <button type="button" class="pop-item" data-pop-inc-stream="Gaji">${esc(t('income.labelSalary'))}</button>
        <button type="button" class="pop-item" data-pop-inc-stream="Reimburse (Medical Claim)">${esc(t('income.labelReimburse'))}</button>
        <button type="button" class="pop-item" data-pop-inc-stream="Uang Dinas Perjalanan">${esc(t('income.labelTravel'))}</button>
        <button type="button" class="pop-item" data-pop-inc-stream="Deal Brand">Deal Brand</button>
        <button type="button" class="pop-item" data-pop-inc-stream="Lainnya">Lainnya</button>
        <button type="button" class="pop-item danger" data-pop-del-inc>${esc(t('common.delete'))}</button>
      </div>
    `);
    document.querySelectorAll('[data-pop-inc-stream]').forEach((opt) => opt.addEventListener('click', () => {
      closePopover();
      classifyIncome(id, opt.dataset.popIncStream);
    }));
    document.querySelector('[data-pop-del-inc]').addEventListener('click', async () => {
      state.incomes = state.incomes.filter((x) => x.id !== id);
      closePopover(); await persistFullState(); render();
    });
  }));

  document.querySelectorAll('[data-sub-status]').forEach((sel) => sel.addEventListener('change', async () => {
    const s = state.subscriptions.find((x) => x.id === sel.dataset.subStatus);
    if (!s) return;
    s.status = sel.value;
    await persistFullState();
    render();
  }));
}

function animateBars() {
  requestAnimationFrame(() => {
    document.querySelectorAll('.bar-fill[data-pct]').forEach((el) => {
      const pct = Math.max(0, Math.min(100, Number(el.dataset.pct) || 0));
      el.style.width = `${pct}%`;
    });
  });
}

function switchView(viewId) {
  if (!state || viewId === activeView) return;
  activeView = viewId;
  // Fast in-place tab switch: zero localStorage serialization, zero sidebar/bottomNav rebuild
  document.getElementById('pageTitle').textContent = t(`nav.${activeView}`);
  document.querySelectorAll('#sideNav [data-nav]').forEach((b) => b.classList.toggle('active', b.dataset.nav === activeView));
  document.querySelectorAll('#bottomNav [data-bnav]').forEach((b) => b.classList.toggle('active', b.dataset.bnav === activeView));
  const m = computeMetrics();
  const el = document.getElementById('content');
  if (activeView === 'overview') el.innerHTML = renderOverview(m);
  else if (activeView === 'debts') el.innerHTML = renderDebts(m);
  else if (activeView === 'income') el.innerHTML = renderIncome(m);
  else if (activeView === 'expenses') el.innerHTML = renderExpenses(m);
  else if (activeView === 'subs') el.innerHTML = renderSubs(m);
  else if (activeView === 'data') el.innerHTML = renderData();
  bindViewEvents();
  animateBars();
  if (window.scrollY > 0) window.scrollTo(0, 0);
}

function render(persistCache = true) {
  if (!state) return;
  if (persistCache) writeBootCache();
  const m = computeMetrics();
  renderChrome(m);
  const el = document.getElementById('content');
  if (activeView === 'overview') el.innerHTML = renderOverview(m);
  else if (activeView === 'debts') el.innerHTML = renderDebts(m);
  else if (activeView === 'income') el.innerHTML = renderIncome(m);
  else if (activeView === 'expenses') el.innerHTML = renderExpenses(m);
  else if (activeView === 'subs') el.innerHTML = renderSubs(m);
  else if (activeView === 'data') el.innerHTML = renderData();
  bindViewEvents();
  animateBars();
}

function renderRoot() {
  const gate = document.getElementById('loginGate');
  const shell = document.getElementById('appShell');
  const bnav = document.getElementById('bottomNav');
  if (!authInfo.authenticated) {
    shell.hidden = true;
    bnav.hidden = true;
    gate.hidden = false;
    renderLogin();
  } else {
    gate.hidden = true;
    shell.hidden = false;
    bnav.hidden = false;
    render();
  }
}

function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}
function isIosSafari() {
  const ua = navigator.userAgent;
  return /iPhone|iPad|iPod/i.test(ua) && /Safari/i.test(ua) && !/CriOS|FxiOS/i.test(ua);
}
function updateInstallButton() {
  const btn = document.getElementById('sbInstallBtn');
  if (!btn) return;
  if (isStandalone()) { btn.hidden = true; return; }
  if (deferredInstallPrompt || isIosSafari()) {
    btn.hidden = false;
    btn.innerHTML = `${ICONS.download}<span>${esc(t('installApp'))}</span>`;
  } else btn.hidden = true;
}

function closeMobileDrawer() {
  document.getElementById('sidebar').classList.remove('mobile-open');
  document.getElementById('drawerBackdrop').classList.remove('open');
}

// --- Init static controls ---
document.getElementById('bellIcon').innerHTML = ICONS.bell;
document.getElementById('collapseIcon').innerHTML = ICONS.collapse;
document.getElementById('mobileMenuBtn').innerHTML = ICONS.menu;
document.getElementById('drawerCloseBtn').innerHTML = ICONS.close;

const sidebar = document.getElementById('sidebar');
try { if (localStorage.getItem(SIDEBAR_KEY) === '1') sidebar.classList.add('collapsed'); } catch {}

document.getElementById('collapseBtn').addEventListener('click', () => {
  sidebar.classList.toggle('collapsed');
  try { localStorage.setItem(SIDEBAR_KEY, sidebar.classList.contains('collapsed') ? '1' : '0'); } catch {}
});
document.getElementById('mobileMenuBtn').addEventListener('click', () => {
  sidebar.classList.add('mobile-open');
  document.getElementById('drawerBackdrop').classList.add('open');
});
document.getElementById('drawerCloseBtn').addEventListener('click', closeMobileDrawer);
document.getElementById('drawerBackdrop').addEventListener('click', closeMobileDrawer);
window.addEventListener('resize', () => {
  if (window.innerWidth >= 768) closeMobileDrawer();
});

document.querySelectorAll('#sbLangSeg [data-lang-set]').forEach((b) => {
  b.addEventListener('click', () => {
    lang = b.dataset.langSet;
    saveLang(lang);
    document.documentElement.lang = lang;
    render();
  });
});
document.getElementById('sbThemeBtn').addEventListener('click', toggleQuickTheme);
document.getElementById('screenshotBtn').addEventListener('click', openScreenshotModal);
document.getElementById('screenshotIconBtn').addEventListener('click', openScreenshotModal);
document.getElementById('bellBtn').addEventListener('click', (e) => {
  e.stopPropagation();
  openBellPopover(e.currentTarget);
});
document.getElementById('notifBackdrop').addEventListener('click', closePopover);

document.getElementById('sbInstallBtn').addEventListener('click', async () => {
  closeMobileDrawer();
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    updateInstallButton();
  } else if (isIosSafari()) {
    openModal(
      t('common.installIosTitle'),
      `<div class="meta">${esc(t('common.installIosBody'))}</div>`,
      `<button class="btn btn-primary tap" data-close-modal>OK</button>`
    );
  }
});

window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredInstallPrompt = e; updateInstallButton(); });
window.addEventListener('appinstalled', () => { deferredInstallPrompt = null; updateInstallButton(); });

document.addEventListener('click', (e) => {
  const pop = document.getElementById('popover');
  if (!pop.hidden && !pop.contains(e.target) && e.target !== popoverOwner) closePopover();
});

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

document.addEventListener('visibilitychange', async () => {
  if (document.visibilityState === 'visible' && authInfo.authenticated) {
    const st = await api('/api/state');
    if (st.ok && st.data.state) { state = st.data.state; render(); }
  }
});

async function bootstrapSession() {
  // 1. Paint instantly from local cache (0ms wait!) — zero blank screen on open
  const cached = readBootCache();
  if (cached && cached.authInfo?.authenticated && cached.state && (!GAS_MODE || getStoredToken())) {
    authInfo = cached.authInfo;
    state = cached.state;
    renderRoot();
    setSyncing(true);
  } else if (GAS_MODE && !getStoredToken()) {
    // Unauthenticated cold visit: show login form IMMEDIATELY while slot status refreshes
    renderRoot();
    setSyncing(true);
  }

  // 2. Single combined round-trip (replaces sequential authMe -> getState)
  const boot = await api('/api/boot');
  setSyncing(false);
  if (boot.ok) {
    authInfo = {
      authenticated: Boolean(boot.data.authenticated),
      user: boot.data.user || null,
      slots: boot.data.slots || authInfo.slots,
      sheetUrl: boot.data.sheetUrl || '',
      ocrConfigured: Boolean(boot.data.ocrConfigured)
    };
    if (authInfo.authenticated && boot.data.state) {
      state = boot.data.state;
      writeBootCache();
    } else if (!authInfo.authenticated) {
      clearBootCache();
      state = null;
    }
    renderRoot();
  } else if (!cached) {
    renderRoot();
  }
}

bootstrapSession();
