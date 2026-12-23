// Content blocks (CONTENT.md, "Blocks") → HTML, and wire() for the interactive ones (checklists, check-yourself,
// drug cards and calculators drawn inside a topic).
import { md, esc, safeHref } from './md.js';
import { getChecks, setCheck, clearChecks, setQuiz, getQuiz } from './store.js';
import { FIGURES } from './figures.js';

const KEEP_CHECKS = new Set(['start-first-week', 'start-first-week-do', 'start-comp-preop', 'start-comp-intraop', 'start-comp-postop', 'good-learning-month1']);

const CALLOUT = { stop: 'Stop', warn: 'Caution', local: 'At NTFGH', tip: 'Tip', note: 'Note', key: 'Key point' };
let uid = 0;
const nid = p => `${p}-${++uid}`;

export function renderBlocks(blocks = [], ctx = {}) {
  // Suppress the navigation independently of heading IDs and nested scripts.
  const sections = !ctx.nested && ctx.topic;
  const toc = [];
  const heading = ctx.heading || 'h2';
  const parts = blocks.map(b => {
    if (sections && b.t === 'h') {
      const id = nid('sec');
      if (!ctx.noToc) toc.push({ id, text: b.text });
      return `<${heading} class="sub" id="${id}">${md(b.text)}</${heading}>`;
    }
    return block(b, ctx);
  });
  if (toc.length >= 3) {
    const nav = `<nav class="toc-pills" aria-label="In this topic">${toc.map(s => `<button type="button" class="toc-pill" data-jump="${s.id}">${md(s.text)}</button>`).join('')}</nav>`;
    const at = blocks[0]?.t === 'key' ? 1 : 0;
    parts.splice(at, 0, nav);
  }
  return parts.join('');
}

function items(list, tag = 'ul', cls = '') {
  return `<${tag}${cls ? ` class="${cls}"` : ''}>${(list || []).map(t => `<li>${md(t)}</li>`).join('')}</${tag}>`;
}

function block(b, ctx) {
  const heading = ctx.heading || 'h2';
  const sub = ctx.heading || 'h3';
  switch (b.t) {
    case 'key':
      return `<div class="keypts"><${heading} class="kicker">Key points</${heading}>${items(b.items)}</div>`;
    case 'p': return `<p>${md(b.text)}</p>`;
    case 'h': return `<${heading} class="sub">${md(b.text)}</${heading}>`;
    case 'list': return items(b.items, b.ordered ? 'ol' : 'ul', 'list');
    case 'steps':
      return `<ol class="steps">${(b.items || []).map(s => typeof s === 'string' ? `<li>${md(s)}</li>` : `<li><strong>${md(s.title)}</strong>${s.text ? ` ${md(s.text)}` : ''}</li>`).join('')}</ol>`;
    case 'table': return table(b);
    case 'callout': {
      const k = CALLOUT[b.kind] ? b.kind : 'note';
      return `<div class="callout ${k}" role="note"><p class="callout-t">${b.title ? md(b.title) : CALLOUT[k]}</p>${b.text ? `<p>${md(b.text)}</p>` : ''}${b.items ? items(b.items) : ''}</div>`;
    }
    case 'dl': return `<dl class="dl">${(b.items || []).map(i => `<dt>${md(i.term)}</dt><dd>${md(i.def)}</dd>`).join('')}</dl>`;
    case 'script': {
      const fig = `<figure class="script">${ctx.nested ? `<figcaption>${md(b.title || 'Say')}</figcaption>` : ''}${(b.lines || []).map(l => `<p>${md(l)}</p>`).join('')}</figure>`;
      if (ctx.nested) return fig;
      return `<details class="more script-more"><summary><span class="more-label"><span class="script-kicker">What to say</span><span>${md(b.title || 'Script')}</span></span></summary><div class="more-body">${fig}</div></details>`;
    }
    case 'compare':
      return `<div class="compare c${(b.cols || []).length}">${(b.cols || []).map(c => `<div><${sub}>${md(c.title)}</${sub}>${items(c.items)}</div>`).join('')}</div>`;
    case 'check': return check(b);
    case 'quiz': return quiz(b);
    case 'drug': return `<div class="embed drug-embed" data-heading="${sub}" data-drug="${esc(b.id)}"></div>`;
    case 'drugs': return `<div class="embed drugtable" data-heading="${sub}" data-drugs="${esc((b.ids || []).join(' '))}" data-title="${esc(b.title || '')}"></div>`;
    case 'tool': return `<div class="embed tool-embed" data-heading="${sub}" data-tool="${esc(b.id)}"></div>`;
    case 'crisis': return `<div class="embed crisis-link" data-crisis="${esc(b.id)}"></div>`;
    case 'scenario': return `<div class="embed scen-link" data-scenario="${esc(b.id)}"></div>`;
    case 'figure': {
      const f = FIGURES[b.id];
      if (!f) return '';
      const credit = f.credit ? `<span class="fig-credit">${esc(f.credit)}</span>` : '';
      const cap = `<figcaption>${md(b.caption || f.caption || '')}${credit}</figcaption>`;
      if (f.src) {
        const dims = f.width && f.height ? ` width="${f.width}" height="${f.height}"` : '';
        return `<figure class="fig"><img src="${esc(f.src)}" alt="${esc(f.alt || '')}"${dims} loading="lazy" decoding="async">${cap}</figure>`;
      }
      const p = nid('f') + '-';
      const svg = f.svg.replace(/(?<![\w-])id="([^"]+)"/g, (_, id) => `id="${p}${id}"`)
        .replace(/url\(#([^)]+)\)/g, (_, id) => `url(#${p}${id})`)
        .replace(/(?<![\w-])((?:xlink:)?href=")#([^"]+)"/g, (_, a, id) => `${a}#${p}${id}"`)
        .replace(/(?<![\w-])(aria-(?:labelledby|describedby)=")([^"]+)"/g, (_, a, ids) => `${a}${ids.trim().split(/\s+/).map(id => p + id).join(' ')}"`);
      return `<figure class="fig">${svg}${cap}</figure>`;
    }
    case 'details':
      return `<details class="more"><summary><span class="more-label">${md(b.title || 'More')}</span></summary><div class="more-body">${renderBlocks(b.blocks, { ...ctx, nested: true })}</div></details>`;
    case 'links':
      return `<nav class="links" aria-label="${esc(b.title || 'Related')}${ctx.topicTitle ? ' – ' + esc(ctx.topicTitle) : ''}"><${heading} class="kicker">${esc(b.title || 'Related')}</${heading}><ul class="pill-links">${(b.items || []).map(l => {
        const ok = safeHref(l.href);
        const inner = `${md(l.text)}${l.note ? ` <span class="muted">· ${md(l.note)}</span>` : ''}`;
        if (!ok) return `<li><span class="pill-link">${inner}</span></li>`;
        const ext = /^https:/i.test(ok);
        return `<li><a class="pill-link" href="${esc(ok)}"${ext ? ' target="_blank" rel="noopener"' : ''}>${inner}</a></li>`;
      }).join('')}</ul></nav>`;
    default: return '';
  }
}

export function table(b) {
  const cap = b.caption ? `<caption>${md(b.caption)}</caption>` : '';
  const head = b.head ? `<thead><tr>${b.head.map(h => `<th scope="col">${md(h)}</th>`).join('')}</tr></thead>` : '';
  const rows = (b.rows || []).map(r => `<tr>${r.map((c, i) => i === 0 && b.rowHead ? `<th scope="row">${md(c)}</th>` : `<td>${md(c)}</td>`).join('')}</tr>`).join('');
  const label = b.caption ? ` aria-label="${esc(b.caption.replace(/[*`[\]]/g, ''))}"` : '';
  return `<div class="tablewrap" role="${label ? 'region' : 'group'}" tabindex="0"${label || ' aria-label="Table"'}><table>${cap}${head}<tbody>${rows}</tbody></table></div>`;
}

function check(b) {
  const done = new Set(getChecks(b.id));
  const n = (b.items || []).length;
  const reset = !KEEP_CHECKS.has(b.id);
  const foot = reset
    ? `<div class="check-foot"><p class="check-count" aria-live="polite">${done.size} of ${n} done</p><button type="button" class="app-btn app-btn--outline app-btn--compact check-clear"${done.size ? '' : ' hidden'}>Clear ticks</button></div>`
    : `<p class="check-count" aria-live="polite">${done.size} of ${n} done</p>`;
  return `<fieldset class="check" data-check="${esc(b.id)}"><legend>${md(b.title || 'Checklist')}</legend><ul class="app-list">${(b.items || []).map((t, i) => {
    const id = nid('check');
    return `<li><label class="app-row" for="${esc(id)}"><input type="checkbox" id="${esc(id)}" data-i="${i}"${done.has(i) ? ' checked' : ''}><span class="app-row-body"><span class="app-row-title">${md(t)}</span></span></label></li>`;
  }).join('')}</ul>${foot}</fieldset>`;
}

function quiz(b) {
  const list = b.items || [];
  let done = 0, right = 0;
  list.forEach((_, i) => {
    const p = getQuiz(`${b.id}:${i}`);
    if (p) { done++; if (p.ok) right++; }
  });
  const meta = done ? `${right}/${list.length} right` : `${list.length} question${list.length === 1 ? '' : 's'}`;
  return `<details class="more quiz-more" data-quiz-wrap="${esc(b.id)}"><summary><span class="more-label">Check yourself</span><span class="more-meta">${esc(meta)}</span></summary><div class="more-body"><section class="quiz" data-quiz="${esc(b.id)}">${list.map((q, i) => quizItem(b.id, q, i)).join('')}</section></div></details>`;
}

export function quizItem(qid, q, i) {
  const multi = Array.isArray(q.answer);
  const name = `${qid}-${i}`;
  const prev = getQuiz(`${qid}:${i}`);
  return `<form class="qitem" data-q="${i}" data-quizid="${esc(qid)}" novalidate><fieldset><legend><span class="qn">${i + 1}</span> ${md(q.q)}${multi ? ' <span class="app-muted">(choose all that apply)</span>' : ''}</legend><div class="app-choices">${q.options.map((o, j) => `<label class="app-choice"><input type="${multi ? 'checkbox' : 'radio'}" name="${esc(name)}" value="${j}"><span class="app-choice-letter" aria-hidden="true">${'ABCDEFGH'[j] || j + 1}</span><span class="app-choice-text">${md(o)}</span><span class="app-choice-tag"></span></label>`).join('')}</div></fieldset><div class="qrow"><button type="submit" class="app-btn app-btn--outline app-btn--compact">Check answer</button>${prev ? `<span class="app-muted app-small">Last time: ${prev.ok ? 'right' : 'not quite'}</span>` : ''}</div><div class="qfb" role="status" aria-live="polite"></div></form>`;
}

/** Clear stale grading on a check-yourself question when the user changes their answer. */
export function clearQuizMark(form) {
  form.querySelectorAll('.app-choice').forEach(l => {
    l.classList.remove('is-correct', 'is-incorrect', 'is-answer');
    const tag = l.querySelector('.app-choice-tag'); if (tag) tag.textContent = '';
  });
  const fb = form.querySelector('.qfb');
  if (fb) { fb.className = 'qfb'; fb.innerHTML = ''; }
}

/** Mark a check-yourself answer and show the explanation. */
export function markQuiz(form, q) {
  const picked = [...form.querySelectorAll('input:checked')].map(x => +x.value).sort((a, b) => a - b);
  const fb = form.querySelector('.qfb');
  if (!picked.length) { fb.className = 'qfb warn'; fb.innerHTML = '<p>Choose an answer first.</p>'; return null; }
  const want = (Array.isArray(q.answer) ? q.answer : [q.answer]).slice().sort((a, b) => a - b);
  const ok = want.length === picked.length && want.every((v, i) => v === picked[i]);
  // colour is never alone: each option also says "Correct", "Your answer" or "Answer" in words
  form.querySelectorAll('.app-choice').forEach((l, j) => {
    const got = picked.includes(j), right = want.includes(j);
    l.classList.toggle('is-correct', got && right);
    l.classList.toggle('is-incorrect', got && !right);
    l.classList.toggle('is-answer', !got && right);
    l.querySelector('.app-choice-tag').textContent = got && right ? 'Correct' : got ? 'Your answer' : right ? 'Answer' : '';
  });
  fb.className = 'qfb ' + (ok ? 'ok' : 'no');
  fb.innerHTML = `<p><strong>${ok ? 'Right.' : 'Not quite.'}</strong> ${want.length > 1 ? 'The answers are' : 'The answer is'}: ${want.map(j => md(q.options[j]).replace(/\.$/, '')).join('; ')}.</p>${q.explain ? `<p>${md(q.explain)}</p>` : ''}`;
  return ok;
}

/** Wire the interactive blocks inside root. `quizzes` maps quiz id → items; `mount` fills embeds (drugs, tools, links). */
export function wire(root, { quizzes = {}, mount, saved } = {}) {
  root.querySelectorAll('fieldset.check').forEach(fs => {
    const id = fs.dataset.check, n = fs.querySelectorAll('input').length;
    const clearBtn = fs.querySelector('.check-clear');
    const sync = () => {
      const done = fs.querySelectorAll('input:checked').length;
      fs.querySelector('.check-count').textContent = `${done} of ${n} done`;
      if (clearBtn) clearBtn.hidden = !done;
    };
    fs.addEventListener('change', e => {
      const box = e.target.closest('input[type=checkbox]'); if (!box) return;
      setCheck(id, +box.dataset.i, box.checked);
      sync();
      saved?.();
    });
    clearBtn?.addEventListener('click', () => {
      clearChecks(id);
      fs.querySelectorAll('input[type=checkbox]').forEach(b => { b.checked = false; });
      sync();
      saved?.();
    });
  });
  root.querySelectorAll('form.qitem').forEach(form => {
    form.addEventListener('change', () => clearQuizMark(form));
    form.addEventListener('submit', e => {
      e.preventDefault();
      const q = quizzes[form.dataset.quizid]?.[+form.dataset.q]; if (!q) return;
      const ok = markQuiz(form, q);
      if (ok != null) {
        const qid = form.dataset.quizid;
        setQuiz(`${qid}:${form.dataset.q}`, ok);
        saved?.();
        const meta = form.closest('.quiz-more')?.querySelector('.more-meta');
        const list = quizzes[qid] || [];
        if (meta && list.length) {
          let done = 0, right = 0;
          list.forEach((_, idx) => { const p = getQuiz(`${qid}:${idx}`); if (p) { done++; if (p.ok) right++; } });
          meta.textContent = done ? `${right}/${list.length} right` : `${list.length} question${list.length === 1 ? '' : 's'}`;
        }
      }
    });
  });
  root.querySelectorAll('.toc-pill[data-jump]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = root.querySelector(`#${CSS.escape(btn.dataset.jump)}`);
      if (target) jumpTo(target);
    });
  });
  if (mount) mount(root);
}

function jumpTo(target) {
  const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  target.focus({ preventScroll: true });
  target.scrollIntoView({ behavior, block: 'start' });
}

/** All quiz blocks in a list of blocks (including inside details), as { id: items }. */
export function collectQuizzes(blocks, out = {}) {
  for (const b of blocks || []) {
    if (b.t === 'quiz') out[b.id] = b.items;
    if (b.t === 'details') collectQuizzes(b.blocks, out);
  }
  return out;
}
