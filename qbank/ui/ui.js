// Small helpers for the shared phone-app kit's markup (https://design.anantf.com/v1/app.css, DESIGN-APP.md) in the qbank
// app: icons, storage, announcements, segmented controls, chips, steppers, the score ring. The shell (router, bar, tab
// bar, sheets, toasts, Settings) is app core's (core.anawj.com/ui, pinned in index.html); see js/app.js. Plain ES module.

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const haptic = () => { try { if (/android/i.test(navigator.userAgent)) navigator.vibrate?.(10); } catch { /* not allowed */ } };
export const wait = ms => new Promise(r => setTimeout(r, ms));

// iOS shows :active press states only when the page listens for touches.
document.addEventListener('touchstart', () => {}, { passive: true });

// ---------- line icons (24px, stroke = currentColor; the kit sizes them in tabs, rows, bars and buttons) ----------
const svg = (d, extra = '') => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"${extra}>${d}</svg>`;
export const icon = {
  practise: () => svg('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8"/>'),
  browse: () => svg('<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11"/>'),
  papers: () => svg('<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h7"/>'),
  progress: () => svg('<path d="M5 20v-8M12 20V5M19 20v-5"/>'),
  close: () => svg('<path d="M6 6l12 12M18 6 6 18"/>', ' stroke-width="2"'),
  back: () => svg('<path d="M15 5l-7 7 7 7"/>'),
  forward: () => svg('<path d="M9 5l7 7-7 7"/>'),
  flag: () => svg('<path d="M6 21V4M6 4h11l-2.5 4L17 12H6"/>'),
  flagOn: () => svg('<path d="M6 21V4"/><path d="M6 4h11l-2.5 4L17 12H6z" fill="currentColor"/>'),
  check: () => svg('<path d="M5 12.5l4.5 4.5L19 7"/>', ' stroke-width="2.4"'),
  cross: () => svg('<path d="M7 7l10 10M17 7 7 17"/>', ' stroke-width="2.4"'),
  dash: () => svg('<path d="M7 12h10"/>', ' stroke-width="2.4"'),
  search: () => svg('<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>'),
  clock: () => svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
  sliders: () => svg('<path d="M4 7h9M19 7h1M4 17h3M13 17h7"/><circle cx="16" cy="7" r="2.5"/><circle cx="10" cy="17" r="2.5"/>'),
  grid: () => svg('<rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/>'),
  edit: () => svg('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>'),
  reset: () => svg('<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/>'),
  download: () => svg('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'),
  play: () => svg('<path d="M8 5v14l11-7z"/>'),
};
export const chevron = '<span class="app-row-chevron" aria-hidden="true"></span>';
export const tile = (svgHtml, cls = '') => `<span class="app-row-icon ${cls}" aria-hidden="true">${svgHtml}</span>`;

// ---------- storage (every read and write may fail: private mode, full storage) ----------
export function store(prefix) {
  return {
    get(k, fallback) { try { const v = localStorage.getItem(prefix + k); return v == null ? fallback : JSON.parse(v); } catch { return fallback; } },
    set(k, v) { try { localStorage.setItem(prefix + k, JSON.stringify(v)); return true; } catch { return false; } },
    del(k) { try { localStorage.removeItem(prefix + k); } catch { /* ignore */ } },
    keys() { try { return Object.keys(localStorage).filter(k => k.startsWith(prefix)).map(k => k.slice(prefix.length)); } catch { return []; } },
  };
}

// ---------- announcements (the page's live region) ----------
export function announce(text) {
  const el = $('#live'); if (!el) return;
  el.textContent = ''; setTimeout(() => { el.textContent = text; }, 30);
}
// ---------- controls (the kit's markup) ----------
// Segmented control: 2 to 4 segments on one row; radio inputs underneath, so arrow keys and screen readers work for free.
export const seg = (name, options, value, label) => `<fieldset class="app-segmented" data-seg="${esc(name)}"><legend>${esc(label)}</legend>${options.map(o => `<label class="app-seg"><input type="radio" name="${esc(name)}" value="${esc(o.value)}"${o.value === value ? ' checked' : ''}><span>${esc(o.label)}</span></label>`).join('')}</fieldset>`;
export function wireSeg(root, name, onChange) {
  const box = root.querySelector(`[data-seg="${name}"]`); if (!box) return;
  box.addEventListener('change', e => { if (e.target.matches('input[type=radio]') && e.target.checked) onChange(e.target.value); });
}
export const segValue = (root, name) => root.querySelector(`[data-seg="${name}"] input:checked`)?.value;
// Chips: a sideways-scrolling row of toggles (aria-pressed; the kit draws the tick).
export const chips = (name, options, on, label) => `<div class="app-chips" role="group" aria-label="${esc(label)}" data-chips="${esc(name)}">${options.map(o => `<button type="button" class="app-chip" aria-pressed="${on.includes(o.value)}" data-value="${esc(o.value)}">${esc(o.label)}${o.count != null ? ` <span class="app-chip-count">${o.count}</span>` : ''}</button>`).join('')}</div>`;
export function wireChips(root, name, onChange, { single = false } = {}) {
  const box = root.querySelector(`[data-chips="${name}"]`); if (!box) return;
  box.addEventListener('click', e => {
    const b = e.target.closest('.app-chip'); if (!b) return;
    if (single) box.querySelectorAll('.app-chip').forEach(x => x.setAttribute('aria-pressed', x === b));
    else b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
    onChange([...box.querySelectorAll('.app-chip[aria-pressed="true"]')].map(x => x.dataset.value));
  });
}
// Stepper: − value + (44px buttons) at the end of a grouped row.
export const stepper = (name, label, valueText, { sub = '' } = {}) => `<div class="app-row qb-stepper-row"><span class="app-row-body"><span class="app-row-title" id="st-${esc(name)}">${esc(label)}</span>${sub ? `<span class="app-row-sub">${sub}</span>` : ''}</span><span class="qb-stepper" role="group" aria-labelledby="st-${esc(name)}" data-stepper="${esc(name)}"><button type="button" class="qb-step" data-d="-1" aria-label="Fewer: ${esc(label)}">−</button><output class="qb-step-val" aria-live="polite" aria-label="${esc(label)}">${esc(valueText)}</output><button type="button" class="qb-step" data-d="1" aria-label="More: ${esc(label)}">+</button></span></div>`;
export function wireStepper(root, name, values, index, onChange, text = String) {
  const box = root.querySelector(`[data-stepper="${name}"]`); if (!box) return;
  let i = index;
  const paint = () => { box.querySelector('output').textContent = text(values[i]); box.querySelector('[data-d="-1"]').setAttribute('aria-disabled', i === 0); box.querySelector('[data-d="1"]').setAttribute('aria-disabled', i === values.length - 1); };
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const n = Math.min(values.length - 1, Math.max(0, i + Number(b.dataset.d))); if (n !== i) { i = n; paint(); onChange(values[i]); } });
  paint();
  return { set(v) { const n = values.indexOf(v); if (n >= 0) { i = n; paint(); } } };
}
// Score ring (draws once).
export function ring(pct, label, sub, ok, animate = true) {
  const v = Math.max(0, Math.min(100, Math.round(pct)));
  return `<div class="app-ring${ok ? ' app-ring--ok' : ''}${animate ? '' : ' qb-ring-still'}" style="--app-ring:${v}" role="img" aria-label="${esc(label)}${sub ? ', ' + esc(sub) : ''}"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="app-ring-track" cx="50" cy="50" r="44"/><circle class="app-ring-value" cx="50" cy="50" r="44" pathLength="100"/></svg><span class="app-ring-label" aria-hidden="true"><strong>${v}%</strong>${sub ? `<span>${esc(sub)}</span>` : ''}</span></div>`;
}
// Text areas that grow as you type.
export function autogrow(el) { const fit = () => { el.style.height = 'auto'; el.style.height = el.scrollHeight + 2 + 'px'; }; el.addEventListener('input', fit); requestAnimationFrame(fit); }
export async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* fall back */ }
  const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.append(ta); ta.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch { ok = false; }
  ta.remove(); return ok;
}
