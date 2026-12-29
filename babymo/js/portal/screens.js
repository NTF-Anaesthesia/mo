// The screens for Assessments, Morning CBDs, the MO progress page, the assessor's sign-off and the faculty batch page.
// A TEST VERSION: app.js loads this file only in demo mode, or when flags.js says so. Forms and cases are data
// (portal/logic.js has the shape); nothing here works out a pass or a fail.
//
// Screens: #/mo, #/mo/assessments, #/mo/form/:id, #/mo/request/:rid, #/mo/result/:rid     (the MO)
//          #/sign/:rid, #/lead                                                            (a senior: "assessor")
//          #/cbd, #/cbd/:id                                                               (both)
//          #/faculty/batch, #/faculty/batch/:email, #/faculty/signoff/:rid                (faculty)

import * as P from './logic.js';

const ASSESSOR_NOTE = 'Seniors (residents and above) sign here. Ask faculty to add you as an assessor if this says you are not allowed.';
const lsGet = k => { try { return localStorage.getItem(k); } catch { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, v); return true; } catch { return false; } };
const lsDel = k => { try { localStorage.removeItem(k); } catch { /* ignore */ } };
const lsJson = k => { try { return JSON.parse(lsGet(k) || 'null'); } catch { return null; } };

export function createPortal(ctx) {
  const { paint, row, section, tile, U, L, S, toast, confirmSheet, go, later, again, busy, download, pills, backend: B, demo } = ctx;
  const { esc, nl, icon, seg } = U;
  const router = () => ctx.router();
  const link = id => encodeURIComponent(id);

  const errText = e => ({
    offline: 'No signal right now. Try again when you are online.',
    permission: 'You are not allowed to do that.',
    'not-found': 'That could not be found.',
    'not-set-up': 'The anantf sign-in for these sections is not set up yet.',
    used: 'This request has already been signed.',
    expired: 'This request has expired. Ask the MO to show a new QR code.',
    cancelled: 'The MO cancelled this request.',
    own: 'This is your own request. A senior signs it on their phone.',
    'too-late': 'The 15 minutes for corrections are over.',
    changed: 'Someone else has just changed this case. Look again before you do anything.',
  })[e?.code] || 'Something went wrong. Try again.';

  const h1 = t => `<h1 class="app-large-title">${esc(t)}</h1>`;
  const empty = (title, text) => `<div class="app-card app-empty"><p class="app-empty-title">${esc(title)}</p><p class="app-empty-text">${esc(text)}</p></div>`;
  const badge = (text, cls = '') => `<span class="app-badge ${cls}">${esc(text)}</span>`;
  const noPatients = `<p class="app-small app-muted bm-nopt">${esc(P.NO_PATIENTS)}.</p>`;
  const message = (v, head, title, text, extra = '') => paint(v, { ...head, body: `${demoBar(v)}${h1(title)}<div class="app-panel" role="status" id="state"><p class="app-text" style="margin:0">${esc(text)}</p></div>${extra}` }) && wireDemo(v);

  // ---------- demo only: one phone can be the MO, a senior or faculty ----------
  function demoBar(v) {
    if (!demo) return '';
    const w = B.demoWho(), role = v.screen.dataset.route?.startsWith('/faculty') ? 'faculty' : w.role;
    return `<div class="bm-demobar app-card" data-demobar><p class="app-kicker">Test version · made-up data · this phone only</p>
      ${seg('demo-role-' + v.place, 'Be', [['mo', 'MO'], ['assessor', 'Assessor'], ['faculty', 'Faculty']], role)}
      ${role === 'mo' ? `<label class="bm-demomo"><span class="app-sr">Which MO</span><select class="app-input" id="demo-mo">${B.demoMos().map(m => `<option value="${esc(m.email)}"${m.email === w.mo ? ' selected' : ''}>${esc(m.name)}</option>`).join('')}</select></label>` : ''}</div>`;
  }
  async function beDemo(role, mo, url) {
    if (role === 'faculty') { await ctx.facultyDemo(); url ||= '/faculty/batch'; }
    else { B.setDemoWho({ role, ...(mo ? { mo } : {}) }); url ||= role === 'mo' ? '/mo' : '/lead'; }
    ctx.bump();
    if (router().current()?.path === url) router().refresh(); else go(url);
  }
  function wireDemo(v) {
    if (!demo) return;
    v.$$('[data-demobar] input[type=radio]').forEach(r => r.addEventListener('change', () => beDemo(r.value)));
    v.$('#demo-mo')?.addEventListener('change', ev => beDemo('mo', ev.target.value));
  }

  // ---------- sign-in gate for the MO's and senior's screens ----------
  let triedSilent = false;
  async function identity(v, head, need) {
    let who = await B.me();
    if (!who && !demo && !triedSilent) { triedSilent = true; await B.signIn({ silent: true }).catch(() => {}); who = await B.me(); }
    if (v.signal.aborted) return null;
    if (!who) {
      if (!paint(v, { ...head, body: `${h1(head.title)}<p class="app-large-sub">Sign in once on this phone.</p>
        <div class="app-btn-stack"><button type="button" class="app-btn app-btn--primary app-btn--block" id="p-anantf">Sign in with anantf</button>${need === 'mo' ? '' : '<button type="button" class="app-btn app-btn--outline app-btn--block" id="p-google">Sign in with Google (seniors)</button>'}</div>
        <p id="p-err" class="app-field-error" role="alert" hidden></p>${need === 'mo' ? '' : `<p class="app-small app-muted">${ASSESSOR_NOTE}</p>`}` })) return null;
      const into = google => async ev => busy(ev.currentTarget, async () => {
        try { await B.signIn({ google }); again(v); } catch (e) { const el = v.$('#p-err'); el.textContent = errText(e); el.hidden = false; }
      });
      v.$('#p-anantf').addEventListener('click', into(false));
      v.$('#p-google')?.addEventListener('click', into(true));
      return null;
    }
    if ((need === 'mo' && !who.mo) || (need === 'assessor' && !who.assessor) || (need === 'any' && !who.mo && !who.assessor)) {
      const why = need === 'mo' ? 'This account is not an MO in a batch. Ask the faculty to add you.'
        : need === 'assessor' ? 'This account is not allowed to sign. Ask the faculty to add you as an assessor.'
        : 'This account is not an MO in a batch or an assessor. Ask the faculty to add you.';
      message(v, head, 'Not allowed', why, demo ? '' : `<p class="app-small app-muted">Signed in as ${esc(who.email)}.</p><div class="app-btn-stack"><button type="button" class="app-btn app-btn--outline app-btn--block" id="p-out">Sign out</button></div>`);
      v.$('#p-out')?.addEventListener('click', async () => { await B.signOut(); again(v); });
      return null;
    }
    return who;
  }
  const signedInAs = who => demo ? '' : `<p class="app-small app-muted">Signed in as ${esc(who.email)}. <button type="button" class="app-btn app-btn--plain app-btn--compact" id="p-out">Sign out</button></p>`;
  const wireOut = v => v.$('#p-out')?.addEventListener('click', async () => { await B.signOut(); again(v); });

  // ---------- the MO ----------
  async function myData(who) {
    const [forms, signoffs, attendance, requests] = await Promise.all([B.listForms(), B.mySignoffs(), B.myAttendance(), B.myRequests()]);
    const open = requests.filter(r => P.isLive(r)).sort((a, b) => b.createdAt - a.createdAt);
    return { forms, p: P.progress(forms, who.mo, signoffs, attendance), open };
  }
  function mcqLine(who) {
    const last = S.last;
    const demoScore = demo ? B.demoMcq(who.email) : null;
    if (last && (!demo || last.name === who.name)) { const s = L.summarise(last); return `${s.score} of ${s.total}, ${s.pass ? 'pass' : 'not yet'} (on this phone)`; }
    if (demoScore) return `${demoScore.score} of ${demoScore.total} (made-up)`;
    return 'Not taken on this phone';
  }

  async function viewMo(v) {
    const head = { title: 'Your progress', back: { to: '/', label: 'Start' } };
    const who = await identity(v, head, 'mo'); if (!who) return;
    const { p, open } = await myData(who);
    const day = P.dayOf(who.mo.start), next = P.doNext(p, open[0]);
    const formTitle = id => p.assessments.find(f => f.id === id)?.title || 'Assessment';
    const card = {
      request: () => ['Waiting for a senior', formTitle(next.formId), 'Your request is open. Show the QR code to a senior.', `#/mo/request/${link(next.rid)}`, 'Show the QR code'],
      assessment: () => ['Assessment', next.title, 'Read the steps, then ask a senior to watch and sign.', `#/mo/form/${link(next.id)}`, 'Open the form'],
      cbd: () => ['Morning CBD', next.title, 'Read the case before the morning discussion.', `#/cbd/${link(next.id)}`, 'Read the case'],
      done: () => ['All done', 'Nothing left to do', 'All assessments are signed and all CBDs attended.', '', ''],
    }[next.kind]();
    if (!paint(v, { ...head, body: `${demoBar(v)}${h1('Your progress')}
      <p class="app-large-sub" id="day">${esc(who.mo.name)} · ${esc(P.dayText(day))}</p>
      <div class="app-card app-card--accent" id="donext"><p class="app-kicker">Do next · ${esc(card[0])}</p><p class="app-card-title">${esc(card[1])}</p><p class="app-small app-muted" style="margin:0">${esc(card[2])}</p>${card[3] ? `<div class="app-card-actions"><a class="app-btn app-btn--primary" href="${card[3]}" id="donext-go">${esc(card[4])}</a></div>` : ''}</div>
      ${section('', row({ href: '#/mo/assessments', id: 'row-assess', title: 'Assessments', sub: `${p.aDone} of ${p.aTotal} done`, lead: tile(icon.tick) })
        + row({ href: '#/cbd', id: 'row-cbd', title: 'Morning CBDs', sub: `${p.cDone} of ${p.cTotal} done`, lead: tile(icon.people) })
        + row({ href: '#/', id: 'row-mcq', title: 'MCQ test', sub: esc(mcqLine(who)), lead: tile(icon.paper) }))}
      ${signedInAs(who)}` })) return;
    wireDemo(v); wireOut(v);
  }

  async function viewAssessments(v) {
    const head = { title: 'Assessments', back: { to: '/mo' } };
    const who = await identity(v, head, 'mo'); if (!who) return;
    const { p, open } = await myData(who);
    const rows = p.assessments.map(f => {
      const s = p.signed.get(f.id), r = open.find(x => x.formId === f.id);
      return row({ href: s ? `#/mo/result/${link(s.id)}` : r ? `#/mo/request/${link(r.id)}` : `#/mo/form/${link(f.id)}`, title: esc(f.title),
        sub: s ? `Signed by ${esc(s.assessorName)}, ${esc(L.fmtDay(s.signedAt))}` : r ? 'Waiting for a senior' : 'To do',
        trail: s ? badge('Done', 'app-badge--ok') : r ? badge('Open', 'app-badge--warn') : '' });
    }).join('');
    const older = p.signoffs.filter(s => p.signed.get(s.formId) !== s || !p.assessments.some(f => f.id === s.formId));
    if (!paint(v, { ...head, body: `${demoBar(v)}${h1('Assessments')}<p class="app-large-sub">${p.aDone} of ${p.aTotal} done</p>
      ${p.assessments.length ? section('', rows, { id: 'assessments' }) : empty('No forms yet', 'The faculty have not loaded the assessment forms.')}
      ${older.length ? section('Other signed results', older.map(s => row({ href: `#/mo/result/${link(s.id)}`, title: esc(s.form.title), sub: `Signed by ${esc(s.assessorName)}, ${esc(L.fmtDay(s.signedAt))}` })).join('')) : ''}` })) return;
    wireDemo(v);
  }

  const stepList = steps => `<ol class="bm-steps">${steps.map(s => `<li>${esc(s.text)}</li>`).join('')}</ol>`;
  const readSteps = form => (form.groups || []).map(g => `<section class="app-section"><h2 class="app-section-header">${esc(g.title)}</h2><div class="app-card">${g.either
    ? `<p class="app-small app-muted">Only one of these applies.</p>${g.either.map(o => `<p class="bm-either">${esc(o.label)}</p>${stepList(o.steps)}`).join('')}`
    : stepList(g.steps)}</div></section>`).join('');

  async function viewForm(v, formId) {
    const head = { title: 'Assessment', back: { to: '/mo/assessments' } };
    const who = await identity(v, head, 'mo'); if (!who) return;
    const form = (await B.listForms()).find(f => f.id === formId && P.isAssessment(f));
    if (v.signal.aborted) return;
    if (!form) return void message(v, head, 'Not found', 'That form is no longer there.');
    const key = `bm-case:${who.email}:${formId}`, saved = lsJson(key) || {};
    const select = (name, label, options, cur) => `<label class="app-field"><span class="app-field-label">${label}</span><select class="app-input" name="${name}"><option value="">Choose</option>${options.map(o => `<option value="${o}"${cur === o ? ' selected' : ''}>${o}</option>`).join('')}</select></label>`;
    if (!paint(v, { ...head, title: form.title, body: `${demoBar(v)}${h1(form.title)}
      ${form.intro ? `<p class="app-large-sub">${nl(form.intro)}</p>` : ''}
      ${readSteps(form)}
      <section class="app-section"><h2 class="app-section-header">The case</h2><form id="case" class="app-card" novalidate>
        <label class="app-field"><span class="app-field-label">Procedure</span><input class="app-input" name="procedure" maxlength="200" value="${esc(saved.procedure || '')}" autocomplete="off"></label>
        ${select('asa', 'ASA', P.ASA, saved.asa)}${select('complexity', 'Complexity (1 to 9)', P.COMPLEXITY, saved.complexity)}
        <label class="app-field" style="margin:0"><span class="app-field-label">Focus for learning</span><textarea class="app-input" name="focus" rows="2" maxlength="500">${esc(saved.focus || '')}</textarea></label>
        ${noPatients}</form></section>
      <p id="f-err" class="app-field-error" role="alert" hidden></p>`,
      toolbar: '<button type="button" class="app-btn app-btn--outline" id="share">Share link</button><button type="button" class="app-btn app-btn--primary" id="ready">I\'m ready: show QR</button>' })) return;
    wireDemo(v);
    const fields = () => Object.fromEntries(['procedure', 'asa', 'complexity', 'focus'].map(n => [n, v.$(`#case [name=${n}]`).value.trim()]));
    v.$('#case').addEventListener('input', () => lsSet(key, JSON.stringify(fields())));
    const request = (btn, share) => busy(btn, async () => {
      const c = fields();
      try {
        // an open request with the same case is used again; a changed case replaces it
        const open = (await B.myRequests()).filter(r => P.isLive(r) && r.formId === formId);
        let r = open.find(x => JSON.stringify(c) === JSON.stringify(Object.fromEntries(Object.keys(c).map(k => [k, x.caseFields?.[k] ?? '']))));
        if (!r) { for (const x of open) await B.cancelRequest(x.id); r = await B.createRequest(formId, c); }
        ctx.bump();
        if (share) await shareLink(r.id, form);
        go('/mo/request/' + link(r.id));
      } catch (e) { const el = v.$('#f-err'); el.textContent = errText(e); el.hidden = false; }
    });
    v.$('#ready').addEventListener('click', ev => request(ev.currentTarget, false));
    v.$('#share').addEventListener('click', ev => request(ev.currentTarget, true));
  }

  const signUrl = rid => `${location.origin}${location.pathname}${location.search}#/sign/${link(rid)}`;
  async function shareLink(rid, form) {
    const url = signUrl(rid);
    if (navigator.share) {
      try { await navigator.share({ title: 'Please sign my assessment', text: form.title, url }); return; }
      catch (e) { if (e?.name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(url); toast('Link copied. It works once, for 15 minutes.'); }
    catch { toast('Copy the link shown under the QR code.'); }
  }

  async function viewRequest(v, rid) {
    const head = { title: 'Show to a senior', back: { to: '/mo/assessments' } };
    const who = await identity(v, head, 'mo'); if (!who) return;
    const [r, forms] = await Promise.all([B.getRequest(rid).catch(e => { if (e.code === 'permission') return null; throw e; }), B.listForms()]);
    if (v.signal.aborted) return;
    if (!r || r.moEmail !== who.email) return void message(v, head, 'Not found', 'That request is not one of yours.');
    const form = forms.find(f => f.id === r.formId);
    if (r.status === 'used') return void message(v, head, 'Signed', 'A senior has signed this assessment.', `<div class="app-btn-stack"><a class="app-btn app-btn--primary app-btn--block" href="#/mo/result/${link(rid)}" id="see-result">See the result</a></div>`);
    if (!P.isLive(r)) {
      return void message(v, head, r.status === 'cancelled' ? 'Cancelled' : 'Expired', r.status === 'cancelled' ? 'You cancelled this request.' : 'This request has expired. Make a new one.',
        form ? `<div class="app-btn-stack"><a class="app-btn app-btn--primary app-btn--block" href="#/mo/form/${link(r.formId)}">New request</a></div>` : '');
    }
    const url = signUrl(rid);
    if (!paint(v, { ...head, body: `${demoBar(v)}${h1(form?.title || 'Assessment')}
      <p class="app-large-sub">A senior scans this with their phone. It works once.</p>
      <div class="app-card bm-qrcard"><div class="bm-qr" id="qr" role="img" aria-label="QR code of your sign-off link"></div><p class="app-small" id="left" role="timer"></p><p class="app-small app-muted bm-url" id="url">${esc(url)}</p></div>
      <div class="app-btn-stack"><button type="button" class="app-btn app-btn--secondary app-btn--block" id="share">Share link</button>${demo ? '<button type="button" class="app-btn app-btn--secondary app-btn--block" id="as-assessor">Demo: open this as the assessor</button>' : ''}<button type="button" class="app-btn app-btn--outline app-btn--block" id="cancel-req">Cancel request</button></div>` })) return;
    wireDemo(v);
    v.$('#share').addEventListener('click', () => shareLink(rid, form || { title: 'Assessment' }));
    v.$('#as-assessor')?.addEventListener('click', () => beDemo('assessor', null, '/sign/' + link(rid)));
    v.$('#cancel-req').addEventListener('click', ev => busy(ev.currentTarget, async () => {
      try { await B.cancelRequest(rid); toast('Cancelled.'); again(v); } catch (e) { toast(errText(e)); again(v); }
    }));
    drawQr(v, url);
    const tick = () => {
      if (v.signal.aborted) return;
      const s = Math.max(0, Math.ceil((r.createdAt + P.REQUEST_MS - Date.now()) / 1000));
      v.$('#left').textContent = `Expires in ${L.clock(s)}`;
      if (!s) { stop(); again(v); }
    };
    let polling = false;
    const poll = async () => {
      if (polling || document.hidden || v.signal.aborted) return;
      polling = true;
      try { const now = await B.getRequest(rid); if (now && now.status !== 'open') { stop(); again(v); } } catch { /* no signal: keep showing the code */ }
      polling = false;
    };
    const t1 = setInterval(tick, 1000), t2 = setInterval(poll, 3000);
    const stop = () => { clearInterval(t1); clearInterval(t2); };
    v.signal.addEventListener('abort', stop, { once: true });
    tick();
  }
  // the QR code, drawn with app core's own encoder (dark on white in any theme, as scanners need)
  async function drawQr(v, url) {
    const box = v.$('#qr');
    try {
      const { qrCode, qrPath } = await import('@core/ui/qr');
      const code = qrCode(url), n = code.size + 8;
      box.innerHTML = `<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" aria-hidden="true" focusable="false"><path d="${qrPath(code, 4)}"/></svg>`;
    } catch (e) { console.warn('QR not drawn', e); box.textContent = 'The QR code could not be drawn. Use Share link instead.'; }
  }

  // ---------- a signed result, drawn only from its own snapshot ----------
  function resultHtml(s) {
    const f = s.form, c = s.caseFields || {};
    const word = k => (P.ANSWERS.find(a => a[0] === k) || [, 'Not answered'])[1];
    const fact = (t, val) => (val ? row({ title: t, sub: esc(val) }) : '');
    const steps = (f.groups || []).map(g => {
      const chosen = g.either?.find(o => o.id === s.choices?.[g.id]);
      const list = g.either ? chosen?.steps || [] : g.steps;
      return section(esc(g.title) + (chosen ? `: ${esc(chosen.label)}` : ''), list.map(st => row({ title: esc(st.text), trail: `<span class="app-row-value">${word(s.answers?.[st.id])}</span>` })).join(''));
    }).join('');
    const ratings = (f.ratings || []).filter(r => s.ratings?.[r.id]).map(r => fact(esc(r.text), P.RATINGS.find(x => x[0] === s.ratings[r.id])?.[1])).join('');
    const feedback = (f.feedback || []).map((a, i) => fact(esc(P.areaName(a)), s.feedback?.[i])).join('');
    return `${section('Signed', fact('Assessor', `${s.assessorName} (${s.assessorEmail})`) + fact('When', `${L.fmtDate(s.signedAt)}${s.correctedAt ? `, corrected ${L.fmtDate(s.correctedAt)}` : ''}`), { id: 'res-signed' })}
      ${section('Overall', (s.entrust != null ? fact('Entrustment', P.entrustText(f, s.entrust)) : '') + (s.score != null ? fact('Global score', P.scoreText(f, s.score)) : '') + fact('Comment', s.comment), { id: 'res-overall' })}
      ${section('The case', fact('Procedure', c.procedure) + fact('ASA', c.asa) + fact('Complexity', c.complexity) + fact('Focus for learning', c.focus))}
      ${steps}${ratings ? section('Ratings', ratings) : ''}${feedback ? section('Feedback', feedback) : ''}`;
  }
  const resultScreen = (v, head, s, top = '') => paint(v, { ...head, title: s.form.title, body: `${top}<p class="app-kicker" style="margin-top:8px">${esc(s.moName)}</p>${h1(s.form.title)}${resultHtml(s)}` });

  async function viewMyResult(v, rid) {
    const head = { title: 'Result', back: { to: '/mo/assessments' } };
    const who = await identity(v, head, 'mo'); if (!who) return;
    const s = (await B.mySignoffs()).find(x => x.id === rid);
    if (v.signal.aborted) return;
    if (!s) return void message(v, head, 'Not found', 'There is no signed result here.');
    if (resultScreen(v, head, s, demoBar(v))) wireDemo(v);
  }

  // ---------- the senior: fill the form and sign ----------
  // What they type is kept on the phone at every tap, with the request and form, so a reload or a lost signal loses
  // nothing. It is only called saved once the server says so.
  const draftKey = (rid, email, fix) => `bm-draft:${email}:${rid}${fix ? ':fix' : ''}`;
  const lastKey = (email, req) => `bm-last:${email}:${req.moEmail}:${req.formId}`;
  // The form may be open in two tabs, so either draft of a request can hold the latest typing: the newer one counts.
  const newestDraft = (rid, email) => [false, true].map(fix => lsJson(draftKey(rid, email, fix))).filter(Boolean).sort((a, b) => b.at - a.at)[0] || null;
  const dropDrafts = (rid, email) => { lsDel(draftKey(rid, email, false)); lsDel(draftKey(rid, email, true)); };

  async function viewSign(v, rid, fix = false) {
    const head = { title: 'Sign off', back: { to: '/lead', label: 'Back' } };
    let who;
    try { who = await identity(v, head, 'any'); }   // an MO gets in far enough to be told it is their own
    catch (e) { if (e.code !== 'offline') throw e; who = { email: await B.emailOnly(), name: '', assessor: true, offline: true }; }
    if (!who) return;
    // a correction half typed is carried on after a reload (the address doesn't say which of the two this was)
    fix ||= !!lsJson(draftKey(rid, who.email, true));
    const kept = newestDraft(rid, who.email);
    let req = null, signoff = null, forms = null, offline = false;
    try {
      req = await B.getRequest(rid);
      if (req && req.moEmail !== who.email) { signoff = await B.getSignoff(rid).catch(e => { if (e.code === 'permission') return null; throw e; }); forms = signoff ? null : await B.listForms(); }
    } catch (e) {
      if (e.code === 'permission') return void message(v, head, 'Not allowed', 'This account is not allowed to open this request.');
      if (e.code !== 'offline') throw e;
      offline = true;
    }
    if (v.signal.aborted) return;
    if (offline) {
      if (!kept) return void message(v, head, 'No signal', 'No signal, and nothing is kept on this phone for this request yet. Try again with signal.', '<div class="app-btn-stack"><button type="button" class="app-btn app-btn--primary app-btn--block" id="retry-sign">Try again</button></div>') || v.$('#retry-sign')?.addEventListener('click', () => again(v));
      return signForm(v, head, { rid, who, req: kept.req, form: kept.form, start: kept.marks, fix, offline });
    }
    if (!req) return void message(v, head, 'Not found', 'That request does not exist. Ask the MO to show the QR code again.');
    if (req.moEmail === who.email) return void message(v, head, 'Your own request', 'This is your own request. A senior signs it on their phone.');
    if (!who.assessor) return void message(v, head, 'Not allowed', 'Only a senior (assessor) can sign. Ask the faculty to add you.');
    if (signoff) {
      if (signoff.assessorEmail !== who.email) return void message(v, head, 'Already signed', 'This request has already been signed. It works only once.');
      // typed after the save that arrived: while the 15 minutes last it carries on as a correction, never dropped
      const unsent = !!kept && !P.sameMarks(signoff, P.cleanMarks(signoff.form, kept.marks));
      if ((fix || unsent) && P.correctable(signoff, who.email)) {
        if (kept && lsSet(draftKey(rid, who.email, true), JSON.stringify(kept))) lsDel(draftKey(rid, who.email, false));
        return signForm(v, head, { rid, who, req, form: signoff.form, start: kept?.marks || signoff, fix: true });
      }
      // what was never saved stays on the phone; it is only no longer offered for this MO's next request
      if (!unsent) dropDrafts(rid, who.email);
      else if (lsJson(lastKey(who.email, req))?.rid === rid) lsDel(lastKey(who.email, req));
      return savedScreen(v, head, rid, who, signoff, unsent ? kept.marks : null);
    }
    const state = P.requestState(req, who.email);
    if (state !== 'open') {
      const title = { used: 'Already signed', cancelled: 'Cancelled', expired: 'Expired' }[state];
      return void message(v, head, title, errText({ code: state }) + (kept ? ' What you typed is still on this phone: open the MO\'s new request and use it there.' : ''));
    }
    const form = kept?.form || forms.find(f => f.id === req.formId);
    if (!form) return void message(v, head, 'Form not found', 'The form for this request is not there. Tell the faculty.');
    signForm(v, head, { rid, who, req, form, start: kept?.marks, fix: false });
  }

  // unsent: answers typed on this phone that the signed form does not have, and now cannot
  function savedScreen(v, head, rid, who, s, unsent = null) {
    const until = s.signedAt + P.CORRECT_MS;
    const can = P.correctable(s, who.email);
    const written = unsent ? [unsent.comment && ['Comment', unsent.comment], ...(s.form.feedback || []).map((a, i) => unsent.feedback?.[i] && [P.areaName(a), unsent.feedback[i]])].filter(Boolean) : [];
    if (!resultScreen(v, head, s, `${demoBar(v)}<div class="app-panel ok" id="savestate" role="status">${badge('Saved', 'app-badge--ok')} Signed and saved.${unsent ? ' <b>The correction you typed was not saved:</b> the 15 minutes are over. It is still on this phone.' : ''}${can ? ` You can correct it until ${esc(new Date(until).toLocaleTimeString('en-SG', { hour: '2-digit', minute: '2-digit', hour12: false }))}.` : ''}</div>
      ${written.length ? `<div class="app-panel warn" id="unsent"><p class="app-small" style="margin:0"><b>Typed but not saved</b></p>${written.map(([name, text]) => `<p class="app-small" style="margin:4px 0 0">${esc(name)}: ${nl(text)}</p>`).join('')}</div>` : ''}
      ${can ? '<div class="app-btn-stack"><button type="button" class="app-btn app-btn--outline app-btn--block" id="correct">Correct it</button></div>' : ''}
      ${demo ? '<div class="app-btn-stack"><button type="button" class="app-btn app-btn--secondary app-btn--block" id="as-mo">Demo: back to the MO</button></div>' : ''}`)) return;
    wireDemo(v);
    v.$('#correct')?.addEventListener('click', () => viewSign(v, rid, true));
    v.$('#as-mo')?.addEventListener('click', () => beDemo('mo', s.moEmail));
  }

  function signForm(v, head, { rid, who, req, form, start, fix, offline = false }) {
    const dkey = draftKey(rid, who.email, fix);
    const marks = { ...P.emptyMarks(), ...JSON.parse(JSON.stringify(Object.fromEntries(Object.keys(P.emptyMarks()).filter(k => start?.[k] !== undefined).map(k => [k, start[k]])))) };
    const n = v.place + (fix ? 'f' : '');
    const earlier = !start && !fix ? lsJson(lastKey(who.email, req)) : null;
    const usable = earlier && earlier.rid !== rid && Date.now() - earlier.at < 2 * 3600 * 1000 ? lsJson(draftKey(earlier.rid, who.email, false)) : null;
    const c = req.caseFields || {};
    const pick = (name, label, options, cur, data) => seg(`${name}-${n}`, label, options, cur ?? '', { attrs: ` ${data}` });
    const step = s => `<div class="bm-item" data-miss="step:${esc(s.id)}"><p class="bm-q">${esc(s.text)}</p>${pick('a-' + s.id, s.text, P.ANSWERS, marks.answers[s.id], `data-step="${esc(s.id)}"`)}</div>`;
    const groups = (form.groups || []).map(g => `<section class="app-section"><h2 class="app-section-header">${esc(g.title)}</h2><div class="app-card">${g.either
      ? `<div data-miss="choice:${esc(g.id)}"><p class="app-small app-muted">Choose one. Only its steps are needed.</p>${pick('c-' + g.id, g.title, g.either.map(o => [o.id, o.label]), marks.choices[g.id], `data-choice="${esc(g.id)}"`)}</div>${g.either.map(o => `<div data-branch="${esc(g.id)}" data-option="${esc(o.id)}"${marks.choices[g.id] === o.id ? '' : ' hidden'}>${o.steps.map(step).join('')}</div>`).join('')}`
      : g.steps.map(step).join('')}</div></section>`).join('');
    const ratings = form.ratings?.length ? `<section class="app-section"><h2 class="app-section-header">Ratings (optional)</h2><div class="app-card">${form.ratings.map(r => `<div class="bm-item"><p class="bm-q">${esc(r.text)}</p><div class="bm-toggles" role="group" aria-label="${esc(r.text)}">${P.RATINGS.map(([k, t]) => `<button type="button" class="bm-toggle" data-rating="${esc(r.id)}" data-v="${k}" aria-pressed="${marks.ratings[r.id] === k}">${t}</button>`).join('')}</div></div>`).join('')}</div></section>` : '';
    const entrust = form.entrustment ? `<section class="app-section" data-miss="entrust"><h2 class="app-section-header">Entrustment level</h2><div class="app-card">${pick('entrust', 'Entrustment level', [1, 2, 3].map(k => [k, 'Level ' + k]), marks.entrust, 'data-entrust')}<ul class="app-small bm-levels">${(form.entrustment.levels || []).map((t, i) => `<li><b>Level ${i + 1}.</b> ${esc(t)}</li>`).join('')}</ul></div></section>` : '';
    const bands = form.score?.bands || [];
    const score = form.score ? `<section class="app-section" data-miss="score"><h2 class="app-section-header">Global score (1 to 9)</h2><div class="app-card"><div class="bm-scores" role="group" aria-label="Global score, 1 to 9">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => `<button type="button" class="bm-toggle" data-score="${k}" aria-pressed="${marks.score === k}" aria-label="${k}${P.bandOf(form, k) ? ', ' + esc(P.bandOf(form, k)) : ''}">${k}</button>`).join('')}</div>${bands.length ? `<p class="app-small app-muted" id="bands" style="margin:8px 0 0">${bands.map(b => `${b.min === b.max ? b.min : `${b.min} to ${b.max}`}: ${esc(b.label)}`).join(' · ')}</p>` : ''}</div></section>` : '';
    const feedback = form.feedback?.length ? `<section class="app-section"><h2 class="app-section-header">Feedback areas (optional)</h2><div class="app-card">${form.feedback.map((a, i) => `<label class="app-field"><span class="app-field-label">${esc(P.areaName(a))}</span>${P.areaHint(a) ? `<span class="app-small app-muted bm-hint">${esc(P.areaHint(a))}</span>` : ''}<textarea class="app-input" rows="1" maxlength="500" data-feedback="${i}">${esc(marks.feedback[i] || '')}</textarea></label>`).join('')}${noPatients}</div></section>` : '';

    if (!paint(v, { ...head, title: form.title, body: `${demoBar(v)}<p class="app-kicker" style="margin-top:8px">${esc(req.moName)}</p>${h1(form.title)}
      <p class="app-large-sub">${[c.procedure && 'Procedure: ' + c.procedure, c.asa && 'ASA ' + c.asa, c.complexity && 'Complexity ' + c.complexity].filter(Boolean).map(esc).join(' · ') || 'No case details entered'}${c.focus ? `<br>Focus for learning: ${esc(c.focus)}` : ''}</p>
      <p class="app-small app-muted">${fix ? 'You are correcting a signed form. The earlier version is kept.' : `Signing as ${esc(who.name || who.email)} (${esc(who.email)}).`}</p>
      ${usable ? '<div class="app-panel bm-lock" id="earlier">You typed answers for this MO and form a short while ago, and they were not saved. <button type="button" class="app-btn app-btn--secondary app-btn--compact" id="use-earlier">Use those answers</button></div>' : ''}
      ${P.hasSteps(form) ? '<div class="app-btn-stack bm-lock"><button type="button" class="app-btn app-btn--secondary app-btn--block" id="allyes">All yes</button></div>' : ''}
      <form id="sign" novalidate>${groups}${ratings}${entrust}${score}${feedback}
      <section class="app-section"><h2 class="app-section-header">Comment (optional)</h2><div class="app-card"><textarea class="app-input" id="comment" rows="3" maxlength="2000" aria-label="Comment">${esc(marks.comment)}</textarea>${noPatients}</div></section></form>
      <div class="app-panel" id="savestate" role="status"></div>
      ${fix ? '<div class="app-btn-stack bm-lock"><button type="button" class="app-btn app-btn--outline app-btn--block" id="stop-fix">Stop correcting</button></div>' : ''}`,
      toolbar: `<button type="button" class="app-btn app-btn--primary" id="do-sign">${fix ? 'Save correction' : 'Sign'}</button>` })) return;
    wireDemo(v);

    const root = v.screen, state = v.$('#savestate');
    const say = (html, cls = '') => { state.className = 'app-panel ' + cls; state.innerHTML = html; };
    const notYet = fix ? 'Correction not saved yet.' : 'Not signed yet.';
    let stored = true, touched = !!start;
    const keep = () => {
      touched = true;
      stored = lsSet(dkey, JSON.stringify({ marks, req, form, at: Date.now() }));
      if (!fix) lsSet(lastKey(who.email, req), JSON.stringify({ rid, at: Date.now() }));
      resting();
    };
    const resting = () => say(`<b>${notYet}</b> ${!stored ? 'This phone cannot keep what you type: do not close the page.' : touched ? 'What you typed is kept on this phone.' : 'Nothing is chosen for you.'}${offline ? ' There is no signal now.' : ''}`);
    resting();
    const show = () => {
      root.querySelectorAll('[data-branch]').forEach(el => { el.hidden = marks.choices[el.dataset.branch] !== el.dataset.option; });
      root.querySelectorAll('[data-step] input').forEach(i => { i.checked = marks.answers[i.closest('[data-step]').dataset.step] === i.value; });
    };
    v.$('#sign').addEventListener('change', ev => {
      const el = ev.target, box = el.closest('fieldset');
      if (box?.dataset.step != null) marks.answers[box.dataset.step] = el.value;
      else if (box?.dataset.choice != null) { marks.choices[box.dataset.choice] = el.value; show(); }
      else if (box && 'entrust' in box.dataset) marks.entrust = Number(el.value);
      else return;
      keep();
    });
    v.$('#sign').addEventListener('input', ev => {
      const el = ev.target;
      if (el.id === 'comment') marks.comment = el.value;
      else if (el.dataset.feedback != null) marks.feedback[el.dataset.feedback] = el.value;
      else return;
      keep();
    });
    v.$('#sign').addEventListener('submit', ev => ev.preventDefault());
    v.$('#sign').addEventListener('click', ev => {
      const b = ev.target.closest('button'); if (!b) return;
      if (b.dataset.rating != null) {   // optional: a second tap clears it
        const id = b.dataset.rating, k = Number(b.dataset.v);
        if (marks.ratings[id] === k) delete marks.ratings[id]; else marks.ratings[id] = k;
        root.querySelectorAll('[data-rating]').forEach(x => x.setAttribute('aria-pressed', String(marks.ratings[x.dataset.rating] === Number(x.dataset.v))));
      } else if (b.dataset.score != null) {
        marks.score = Number(b.dataset.score);
        root.querySelectorAll('[data-score]').forEach(x => x.setAttribute('aria-pressed', String(Number(x.dataset.score) === marks.score)));
      } else return;
      keep();
    });
    v.$('#allyes')?.addEventListener('click', () => {
      Object.assign(marks, P.allYes(form, marks)); show(); keep();
      const either = (form.groups || []).some(g => g.either && !marks.choices[g.id]);
      U.announce(either ? 'All yes. Choose the either-or option, then tap All yes again for its steps.' : 'All steps set to yes. You can change any of them.');
      if (either) toast('Now choose the either-or option, then tap All yes again for its steps.');
    });
    v.$('#stop-fix')?.addEventListener('click', () => { dropDrafts(rid, who.email); again(v); });
    v.$('#use-earlier')?.addEventListener('click', () => {
      lsSet(dkey, JSON.stringify({ marks: usable.marks, req, form, at: Date.now() }));
      again(v);
    });

    let sending = false, unsure = false;
    // nothing can be typed while a save is on its way: it would not be in it
    const lock = on => root.querySelectorAll('#sign, .bm-lock').forEach(el => { el.inert = on; });
    const finished = async (saved, unsent = null) => {
      if (!unsent) dropDrafts(rid, who.email);
      if (!fix) lsDel(lastKey(who.email, req));
      v.screen.querySelectorAll('textarea').forEach(t => { t.defaultValue = t.value; });   // nothing left unsaved: an update may switch
      ctx.bump();
      savedScreen(v, head, rid, who, saved, unsent);
      window.scrollTo(0, 0);
    };
    // What the server holds differs from the newest answers on this phone: an earlier try got there first, or they were
    // typed on this form opened again during the save. They become a correction (still to save), never dropped.
    const landed = async saved => {
      const latest = (stored && newestDraft(rid, who.email)?.marks) || marks;
      const same = P.sameMarks(saved, P.cleanMarks(form, latest));
      if (same || !P.correctable(saved, who.email)) return finished(saved, same ? null : latest);
      if (lsSet(draftKey(rid, who.email, true), JSON.stringify({ marks: latest, req, form, at: Date.now() }))) lsDel(draftKey(rid, who.email, false));
      toast('An earlier try had already saved. Your later changes are not in it yet: save the correction.', { ms: 10000 });
      ctx.bump(); again(v);
    };
    const failed = e => {
      if (e.code === 'offline') { unsure = true; say(`<b>Not saved yet: no signal.</b> ${stored ? 'What you typed is kept on this phone.' : 'Keep this page open.'} Tap the button again when the signal is back.`, 'warn'); }
      else say(`<b>Not saved.</b> ${esc(errText(e))}${stored ? ' What you typed is kept on this phone.' : ''}`, 'warn');
    };
    v.$('#do-sign').addEventListener('click', async ev => {
      if (sending) return;
      const gaps = P.missing(form, marks);
      root.querySelectorAll('.is-missing').forEach(el => el.classList.remove('is-missing'));
      if (gaps.length) {
        const els = gaps.map(g => root.querySelector(`[data-miss="${CSS.escape(g.key)}"]`)).filter(Boolean);
        els.forEach(el => el.classList.add('is-missing'));
        els[0]?.scrollIntoView({ block: 'center' });
        say(`<b>${notYet}</b> ${gaps.length} still to answer (marked).`, 'warn');
        return;
      }
      const btn = ev.currentTarget;
      if (!fix && !await confirmSheet({ title: 'Sign this assessment?', body: `<p>You sign as <b>${esc(who.name || who.email)}</b> (${esc(who.email)}) for ${esc(req.moName)}.</p>`, ok: 'Sign' })) return;
      await busy(btn, async () => {
        sending = true; lock(true); say('<b>Saving…</b> Keep this page open.');
        try {
          const clean = P.cleanMarks(form, marks);
          await landed(fix ? await B.correct(rid, clean) : await B.sign(rid, form, clean));
        } catch (e) { failed(e); }
        sending = false; lock(false);
      });
    });
    // back on line after a failed save: the write may have reached the server after all
    const check = async () => {
      if (!unsure || v.signal.aborted || sending) return;
      try {
        const s = await B.getSignoff(rid);
        if (s && s.assessorEmail === who.email && (!fix || P.sameMarks(s, P.cleanMarks(form, marks)))) await landed(s);
      } catch { /* still no signal */ }
    };
    window.addEventListener('online', check);
    v.signal.addEventListener('abort', () => window.removeEventListener('online', check), { once: true });
  }

  async function viewLead(v) {
    const head = { title: 'For seniors', back: { to: '/', label: 'Start' } };
    const who = await identity(v, head, 'assessor'); if (!who) return;
    if (!paint(v, { ...head, body: `${demoBar(v)}${h1('For seniors')}
      <p class="app-large-sub">${esc(who.name)}</p>
      <div class="app-panel"><p class="app-text" style="margin:0">To sign an assessment, scan the QR code on the MO's phone with your camera, or open the link they send you.</p></div>
      ${section('', row({ href: '#/cbd', id: 'lead-cbd', title: 'Morning CBDs', sub: 'Lead a case and mark who came', lead: tile(icon.people) }))}
      ${signedInAs(who)}` })) return;
    wireDemo(v); wireOut(v);
  }

  // ---------- Morning CBDs ----------
  let chosenBatch = '';
  const batchesOf = mos => [...new Set(mos.map(m => m.batch))].sort((a, b) => {
    const newest = x => mos.filter(m => m.batch === x).map(m => m.start || '').sort().at(-1) || '';
    return newest(b).localeCompare(newest(a)) || a.localeCompare(b);
  });
  const batchPicker = batches => (batches.length > 1 ? `<label class="app-field"><span class="app-field-label">Batch</span><select class="app-input" id="batch">${batches.map(b => `<option${b === chosenBatch ? ' selected' : ''}>${esc(b)}</option>`).join('')}</select></label>` : '');
  const wireBatch = v => v.$('#batch')?.addEventListener('change', ev => { chosenBatch = ev.target.value; again(v); });
  async function leadData() {
    const mos = await B.listMos(), batches = batchesOf(mos);
    if (!batches.includes(chosenBatch)) chosenBatch = batches[0] || '';
    const st = chosenBatch ? await B.cbdState(chosenBatch) : { sessions: [], attendance: [] };
    return { mos: mos.filter(m => m.batch === chosenBatch).sort((a, b) => a.name.localeCompare(b.name)), batches, ...st };
  }

  async function viewCbdList(v) {
    const who = await identity(v, { title: 'Morning CBDs', back: { to: '/', label: 'Start' } }, 'any'); if (!who) return;
    const head = { title: 'Morning CBDs', back: { to: who.assessor ? '/lead' : '/mo' } };
    const cases = P.casesOf(await B.listForms());
    const lead = who.assessor ? await leadData() : null;
    const attended = who.mo ? new Set((await B.myAttendance()).map(a => a.caseId)) : new Set();
    if (v.signal.aborted) return;
    const status = c => {
      if (!lead) return attended.has(c.id) ? { sub: 'You attended', trail: badge('Done', 'app-badge--ok') } : { sub: 'Not attended yet' };
      const s = lead.sessions.find(x => x.caseId === c.id);
      return s?.done ? { sub: `Done, led by ${s.leaderName}`, trail: badge('Done', 'app-badge--ok') } : s ? { sub: `${s.leaderName} is leading`, trail: badge('Leading', 'app-badge--warn') } : { sub: 'Not done yet' };
    };
    if (!paint(v, { ...head, body: `${demoBar(v)}${h1('Morning CBDs')}
      ${lead ? batchPicker(lead.batches) : `<p class="app-large-sub">${cases.filter(c => attended.has(c.id)).length} of ${cases.length} done</p>`}
      ${cases.length ? section('', cases.map(c => { const s = status(c); return row({ href: `#/cbd/${link(c.id)}`, title: esc(c.title), sub: esc(s.sub), trail: s.trail || '' }); }).join(''), { id: 'cases' }) : empty('No cases yet', 'The faculty have not loaded the cases.')}` })) return;
    wireDemo(v); wireBatch(v);
  }

  const shownParts = new Map();   // how far each case has been opened, until the app is closed
  async function viewCase(v, id) {
    const head = { title: 'Case', back: { to: '/cbd' } };
    const who = await identity(v, head, 'any'); if (!who) return;
    const c = P.casesOf(await B.listForms()).find(x => x.id === id);
    if (v.signal.aborted) return;
    if (!c) return void message(v, head, 'Not found', 'That case is no longer there.');
    const lead = who.assessor ? await leadData() : null;
    const attended = who.mo ? (await B.myAttendance()).some(a => a.caseId === id) : false;
    if (v.signal.aborted) return;
    const session = lead?.sessions.find(x => x.caseId === id), came = new Set(lead?.attendance.filter(a => a.caseId === id).map(a => a.moEmail));
    const mine = session?.leaderEmail === who.email;
    const pickKey = `bm-cbd:${who.email}:${chosenBatch}:${id}`, picked = new Set(lsJson(pickKey) || [...came]);
    const parts = P.caseParts(c), partKey = `${who.email}:${id}`;
    let shown = Math.min(shownParts.get(partKey) ?? (parts[0]?.before ? 0 : 1), parts.length);
    const question = q => `<li>${nl(q.text)}${q.images.map(m => `<figure class="bm-fig"><img src="${esc(m.src)}" alt="${esc(m.label || 'Picture')}"><figcaption class="app-small app-muted">${esc(m.label || '')}</figcaption></figure>`).join('')}</li>`;
    const part = (p, i) => `<section class="app-section" data-part="${i}"${i < shown ? '' : ' hidden'}><h2 class="app-section-header" tabindex="-1">${p.before ? 'What happens next' : 'Questions'}</h2>
      <div class="app-card">${p.before ? `<p class="app-text bm-before">${nl(p.before)}</p>` : ''}<ol class="bm-steps" start="${p.first}">${p.questions.map(question).join('')}</ol></div></section>`;
    let controls = '';
    if (lead) {
      if (!session) controls = '<div class="app-btn-stack"><button type="button" class="app-btn app-btn--primary app-btn--block" id="lead">I\'m leading this one</button></div>';
      else if (session.done) controls = `<div class="app-panel ok" id="cbd-state">${badge('Done', 'app-badge--ok')} Led by ${esc(session.leaderName)}.</div>
        ${section(`Came (${came.size})`, lead.mos.filter(m => came.has(m.email)).map(m => row({ title: esc(m.name) })).join('') || row({ title: 'Nobody marked' }), { id: 'came' })}
        <div class="app-btn-stack"><button type="button" class="app-btn app-btn--outline app-btn--block" id="undo">Undo: not done yet</button></div>`;
      else controls = `<div class="app-panel" id="cbd-state">${esc(mine ? 'You are leading this one.' : `${session.leaderName} is leading this one.`)}</div>
        ${mine ? `${section('Who came', lead.mos.map(m => `<li><label class="app-row bm-check"><input type="checkbox" value="${esc(m.email)}"${picked.has(m.email) ? ' checked' : ''}><span class="app-row-body"><span class="app-row-title">${esc(m.name)}</span></span></label></li>`).join(''), { id: 'who' })}
          <div class="app-btn-stack"><button type="button" class="app-btn app-btn--primary app-btn--block" id="done">Mark done</button><button type="button" class="app-btn app-btn--outline app-btn--block" id="unlead">I'm not leading it</button></div>`
          : '<div class="app-btn-stack"><button type="button" class="app-btn app-btn--outline app-btn--block" id="lead">I\'m leading this one instead</button></div>'}`;
    }
    if (!paint(v, { ...head, title: c.title, body: `${demoBar(v)}${h1(c.title)}
      ${attended ? `<p>${badge('You attended', 'app-badge--ok')}</p>` : ''}
      <div class="app-card"><p class="app-text" style="margin:0">${nl(c.story)}</p></div>
      <div id="questions">${parts.map(part).join('')}</div>
      <div class="app-btn-stack" id="more-box"${shown < parts.length ? '' : ' hidden'}><button type="button" class="app-btn app-btn--secondary app-btn--block" id="more">Show what happens next</button></div>
      <p class="app-small app-muted" id="no-model">There are no official model answers yet.</p>
      ${lead ? batchPicker(lead.batches) : ''}${controls}` })) return;
    wireDemo(v); wireBatch(v);
    v.$('#more').addEventListener('click', () => {
      const next = v.$(`[data-part="${shown}"]`); if (!next) return;
      next.hidden = false; shownParts.set(partKey, ++shown);
      v.$('#more-box').hidden = shown >= parts.length;
      next.querySelector('h2').focus({ preventScroll: true }); next.scrollIntoView({ block: 'nearest' });
    });
    const ticked = () => v.$$('#who input:checked').map(i => i.value);
    v.$('#who')?.addEventListener('change', () => lsSet(pickKey, JSON.stringify(ticked())));
    const before = session ? { done: session.done, mos: [...came] } : null;
    const batchId = chosenBatch;
    // every write says which session the screen showed; it is refused if someone else has changed it since
    const set = (btn, next, msg, undo) => btn?.addEventListener('click', ev => busy(ev.currentTarget, async () => {
      const value = next();
      if (value?.done && !value.mos.length) return toast('Tap who came first.');
      try {
        const saved = await B.saveCbd(batchId, id, value, session);
        ctx.bump(); again(v);
        toast(msg, undo ? { action: { label: 'Undo', fn: async () => { try { await B.saveCbd(batchId, id, before, saved); ctx.bump(); again(v); toast('Undone.'); } catch (e) { toast(errText(e)); } } } } : {});
      } catch (e) { toast(errText(e)); again(v); }
    }));
    set(v.$('#lead'), () => ({ done: false, mos: [] }), 'You are leading this one.', true);
    set(v.$('#done'), () => ({ done: true, mos: ticked() }), 'Marked done.', true);
    set(v.$('#unlead'), () => null, 'Removed.', true);
    set(v.$('#undo'), () => { lsSet(pickKey, JSON.stringify([...came])); return { done: false, mos: [] }; }, 'Marked not done.', true);
    if (session?.done) lsDel(pickKey);
  }

  // ---------- faculty: the batch ----------
  const facultyHead = title => ({ title, tabs: 'results' });
  async function viewBatch(v) {
    const head = { ...facultyHead('MO batch'), back: { to: '/faculty/results' } };
    const d = await B.facultyData();
    if (v.signal.aborted) return;
    const batches = batchesOf(d.mos);
    if (!batches.includes(chosenBatch)) chosenBatch = batches[0] || '';
    const list = d.mos.filter(m => m.batch === chosenBatch).map(mo => { const p = P.progress(d.forms, mo, d.signoffs, d.attendance), day = P.dayOf(mo.start); return { mo, p, day, attention: P.needsAttention(p, day) }; })
      .sort((a, b) => (a.p.aDone + a.p.cDone) - (b.p.aDone + b.p.cDone) || a.mo.name.localeCompare(b.mo.name));
    const line = x => row({ href: `#/faculty/batch/${link(x.mo.email)}`, title: esc(x.mo.name), sub: `Assessments ${x.p.aDone} of ${x.p.aTotal} · CBDs ${x.p.cDone} of ${x.p.cTotal} · ${esc(P.dayText(x.day))}`, trail: x.attention ? badge('Behind', 'app-badge--warn') : '' });
    const att = list.filter(x => x.attention), rest = list.filter(x => !x.attention);
    if (!paint(v, { ...head, body: `${demoBar(v)}${h1('MO batch')}${batchPicker(batches)}
      ${list.length ? `${att.length ? section(`Needs attention (${att.length})`, att.map(line).join(''), { id: 'attention', footer: 'Behind an even pace over 30 days. It says nothing about how well anyone did.' }) : ''}
        ${rest.length ? section(`${att.length ? 'Everyone else' : 'Everyone'} (${rest.length})`, rest.map(line).join(''), { id: 'rest' }) : ''}
        ${section('', row({ button: true, id: 'batch-csv', title: 'Download as a spreadsheet', sub: 'This batch, for Excel', lead: tile(icon.download) }))}` : empty('No MOs yet', 'MOs appear once they are enrolled in a batch.')}
      ${demo ? '<div class="app-btn-stack"><button type="button" class="app-btn app-btn--outline app-btn--block" id="reset-demo">Demo: start again with fresh sample data</button></div>' : ''}` })) return;
    wireDemo(v); wireBatch(v);
    v.$('#batch-csv')?.addEventListener('click', () => download(`mo-batch-${chosenBatch.replace(/\W+/g, '-')}-${new Date().toISOString().slice(0, 10)}.csv`, P.batchCSV(d.forms, list.map(x => x.mo), d.signoffs, d.attendance)));
    v.$('#reset-demo')?.addEventListener('click', () => { B.resetDemo(); ctx.bump(); again(v); toast('Sample data reset.'); });
  }

  async function viewBatchMo(v, email) {
    const head = { ...facultyHead('MO'), back: { to: '/faculty/batch' } };
    const d = await B.facultyData();
    if (v.signal.aborted) return;
    const mo = d.mos.find(m => m.email === email);
    if (!mo) return void later(() => router().go('/faculty/batch', { replace: true }));
    const p = P.progress(d.forms, mo, d.signoffs, d.attendance);
    if (!paint(v, { ...head, title: mo.name, body: `${demoBar(v)}${h1(mo.name)}<p class="app-large-sub">${esc(mo.batch)} · ${esc(P.dayText(P.dayOf(mo.start)))} · Assessments ${p.aDone} of ${p.aTotal} · CBDs ${p.cDone} of ${p.cTotal}</p>
      ${section('Signed assessments', p.signoffs.map(s => row({ href: `#/faculty/signoff/${link(s.id)}`, title: esc(s.form.title), sub: `${esc(s.assessorName)}, ${esc(L.fmtDay(s.signedAt))}${s.entrust != null ? ` · Entrustment ${s.entrust}` : ''}${s.score != null ? ` · Score ${esc(P.scoreText(s.form, s.score))}` : ''}` })).join('') || row({ title: 'None yet' }), { id: 'mo-signoffs' })}
      ${section('Morning CBDs', p.cases.map(c => { const a = d.attendance.find(x => x.moEmail === mo.email && x.caseId === c.id); return row({ title: esc(c.title), sub: a ? `Attended ${esc(L.fmtDay(a.at))}, led by ${esc(a.leaderName || a.leaderEmail)}` : 'Not yet' }); }).join('') || row({ title: 'No cases loaded' }), { id: 'mo-cbds' })}` })) return;
    wireDemo(v);
  }

  async function viewFacultySignoff(v, rid) {
    const head = { ...facultyHead('Result'), back: { to: '/faculty/batch' } };
    const s = (await B.facultyData()).signoffs.find(x => x.id === rid);
    if (v.signal.aborted) return;
    if (!s) return void later(() => router().go('/faculty/batch', { replace: true }));
    resultScreen(v, head, s);
  }

  // a sign-in or out in the new sections draws their screens again
  B.onChange(() => { ctx.bump(); if (/^\/(mo|sign|lead|cbd)/.test(router()?.current()?.path || '')) router().refresh(); });

  const faculty = { faculty: true, tab: 'results' };
  return {
    routes: {
      '/mo': { parent: () => '/', short: () => 'Progress', fresh: true, view: viewMo },
      '/mo/assessments': { parent: () => '/mo', short: () => 'Assessments', fresh: true, view: viewAssessments },
      '/mo/form/:id': { parent: () => '/mo/assessments', short: () => 'Form', view: (v, p) => viewForm(v, p.id) },
      '/mo/request/:rid': { parent: () => '/mo/assessments', short: () => 'QR code', fresh: true, view: (v, p) => viewRequest(v, p.rid) },
      '/mo/result/:rid': { parent: () => '/mo/assessments', short: () => 'Result', view: (v, p) => viewMyResult(v, p.rid) },
      '/sign/:rid': { parent: () => '/lead', short: () => 'Sign off', view: (v, p) => viewSign(v, p.rid) },
      '/lead': { parent: () => '/', short: () => 'Seniors', view: viewLead },
      '/cbd': { parent: () => '/', short: () => 'CBDs', fresh: true, view: viewCbdList },
      '/cbd/:id': { parent: () => '/cbd', short: () => 'Case', view: (v, p) => viewCase(v, p.id) },
      '/faculty/batch': { ...faculty, parent: () => '/faculty/results', short: () => 'MO batch', view: viewBatch },
      '/faculty/batch/:email': { ...faculty, parent: () => '/faculty/batch', short: () => 'MO', view: (v, p) => viewBatchMo(v, p.email) },
      '/faculty/signoff/:rid': { ...faculty, parent: () => '/faculty/batch', short: () => 'Result', view: (v, p) => viewFacultySignoff(v, p.rid) },
    },
    startSection: () => section(demo ? 'New sections (test version)' : 'Assessments and CBDs',
      row({ href: '#/mo', id: 'go-mo', title: 'MO progress', sub: demo ? 'Assessments and Morning CBDs, with made-up data' : 'Assessments and Morning CBDs', lead: tile(icon.tick) })
      + row({ href: '#/lead', id: 'go-lead', title: 'For seniors', sub: 'Lead a case; signing starts from the MO\'s QR code', lead: tile(icon.people) })),
    resultsSection: () => section('', row({ href: '#/faculty/batch', id: 'go-batch', title: 'MO batch', sub: 'Assessments and Morning CBDs', lead: tile(icon.people) })),
  };
}
