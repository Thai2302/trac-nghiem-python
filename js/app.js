(function () {
'use strict';

const LESSONS = window.LESSONS, QS = window.QUESTIONS, THEORY = window.THEORY;
const TYPES = { theory: 'Lý thuyết', output: 'Đoán kết quả', fill: 'Điền chỗ trống' };
const app = document.getElementById('app');

/* ------------------------------------------------------------ tiện ích */
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rich = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');          // văn bản thường có `mã`
const $ = (sel, el) => (el || document).querySelector(sel);
const $$ = (sel, el) => Array.from((el || document).querySelectorAll(sel));
const lessonOf = id => LESSONS.find(l => l.id === id);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = s => String(s).trim().replace(/\s+/g, '').replace(/"/g, "'");
const pct = (a, b) => b ? Math.round(100 * a / b) : 0;

/* ------------------------------------------------------------ tô màu mã Python */
const KW = new Set('and as assert break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield True False None'.split(' '));
const BI = new Set('print len range list dict set tuple int float str bool sum min max abs round sorted map filter zip enumerate any all type isinstance open repr reversed'.split(' '));
const TOKEN = /(#[^\n]*)|((?:[rRbBfF]{1,2})?(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'))|(\b\d[\d_]*\.?\d*(?:[eE][+-]?\d+)?\b|\.\d+)|([A-Za-z_]\w*)/g;
function highlight(src) {
  let out = '', last = 0, m;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(src))) {
    out += esc(src.slice(last, m.index));
    const t = m[0];
    if (m[1]) out += `<span class="c">${esc(t)}</span>`;
    else if (m[2]) out += `<span class="s">${esc(t)}</span>`;
    else if (m[3]) out += `<span class="n">${esc(t)}</span>`;
    else if (KW.has(t)) out += `<span class="k">${t}</span>`;
    else if (/(?:def|class)\s+$/.test(src.slice(0, m.index))) out += `<span class="f">${t}</span>`;
    else if (BI.has(t) && src[m.index + t.length] === '(') out += `<span class="b">${t}</span>`;
    else out += esc(t);
    last = m.index + t.length;
  }
  return out + esc(src.slice(last));
}
const codeBlock = (src, extra) => `<pre class="code ${extra || ''}"><code>${highlight(src)}</code></pre>`;

/* ------------------------------------------------------------ lưu tiến độ */
const LS = 'pyquiz.v1';
let store = (() => { try { return JSON.parse(localStorage.getItem(LS)) || {}; } catch (e) { return {}; } })();
store.stats = store.stats || {};
const save = () => { try { localStorage.setItem(LS, JSON.stringify(store)); } catch (e) { /* bỏ qua */ } };
function record(id, ok) {
  const s = store.stats[id] || { ok: 0, bad: 0, last: null };
  if (ok) s.ok++; else s.bad++;
  s.last = ok; store.stats[id] = s; save();
}
function lessonStats(id) {
  const qs = QS.filter(q => q.lesson === id);
  let done = 0, ok = 0;
  qs.forEach(q => { const s = store.stats[q.id]; if (s) { done++; if (s.last) ok++; } });
  const cnt = t => qs.filter(q => q.type === t).length;
  return { total: qs.length, done, ok, th: cnt('theory'), ou: cnt('output'), fi: cnt('fill') };
}
const wrongCount = () => QS.filter(q => store.stats[q.id] && store.stats[q.id].last === false).length;

/* ------------------------------------------------------------ phiên làm bài */
let session = null, timer = null;
const SS = 'pyquiz.session.v1';
function saveSession() {
  try {
    if (!session) { localStorage.removeItem(SS); return; }
    localStorage.setItem(SS, JSON.stringify({ mode: session.mode, idx: session.idx, t0: session.t0, done: session.done, secs: session.secs,
      items: session.items.map(i => ({ id: i.q.id, perm: i.perm, sel: i.sel, inputs: i.inputs, locked: i.locked, correct: i.correct, hint: i.hint })) }));
  } catch (e) { /* bỏ qua */ }
}
function restoreSession() {
  try {
    const d = JSON.parse(localStorage.getItem(SS));
    if (!d || !Array.isArray(d.items)) return;
    const byId = new Map(QS.map(q => [q.id, q]));
    const items = d.items.map(i => byId.has(i.id) ? Object.assign({}, i, { q: byId.get(i.id) }) : null);
    if (!items.length || items.some(i => !i)) return;
    session = { mode: d.mode, idx: Math.min(d.idx | 0, items.length - 1), t0: d.t0, done: !!d.done, secs: d.secs || 0, items };
  } catch (e) { session = null; }
}
restoreSession();

function startSession(questions, mode) {
  session = {
    mode, idx: 0, t0: Date.now(), done: false, secs: 0,
    items: questions.map(q => ({
      q, perm: shuffle(q.options ? q.options.map((_, i) => i) : []),
      sel: null, inputs: q.answers ? q.answers.map(() => '') : [], locked: false, correct: null, hint: false
    }))
  };
  saveSession();
  location.hash = '#/play';
}
const answered = it => it.q.type === 'fill' ? it.inputs.some(v => v.trim()) : it.sel !== null;
function blankOk(it, i) { return it.q.answers[i].some(a => norm(a) === norm(it.inputs[i] || '')); }
function isCorrect(it) {
  return it.q.type === 'fill' ? it.q.answers.every((_, i) => blankOk(it, i))
                              : it.sel !== null && it.perm[it.sel] === it.q.answer;
}
function lockItem(it, giveUp) {
  it.locked = true;
  it.correct = giveUp ? false : isCorrect(it);
  if (session.mode === 'practice') record(it.q.id, it.correct);
}
function finishSession() {
  if (session.mode === 'exam') session.items.forEach(it => { if (!it.locked) { it.locked = true; it.correct = isCorrect(it); record(it.q.id, it.correct); } });
  session.done = true; session.secs = Math.round((Date.now() - session.t0) / 1000);
  saveSession();
  location.hash = '#/result';
}
const fmtTime = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }

/* ------------------------------------------------------------ định tuyến */
function route() {
  const raw = location.hash.replace(/^#/, '') || '/';
  const [path, qs] = raw.split('?');
  const params = new URLSearchParams(qs || '');
  const parts = path.split('/').filter(Boolean);
  stopTimer();
  const page = parts[0] || 'home';
  if (page === 'theory') viewTheory(+parts[1] || 1);
  else if (page === 'setup') viewSetup(params);
  else if (page === 'play') viewPlay();
  else if (page === 'result') viewResult();
  else viewHome();
  const exam = (page === 'setup' && params.get('mode') === 'exam') || ((page === 'play' || page === 'result') && session && session.mode === 'exam');
  $$('nav a').forEach(a => a.classList.toggle('on',
    a.dataset.nav === (exam ? 'exam' : (page === 'play' || page === 'result') ? 'setup' : page)));
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);

/* ------------------------------------------------------------ TRANG CHỦ */
function viewHome() {
  const wc = wrongCount();
  const total = QS.length, done = QS.filter(q => store.stats[q.id]).length;
  app.innerHTML = `
    <section class="hero">
      <h1>Ôn tập Python cho Xử lý dữ liệu</h1>
      <p>${total} câu trắc nghiệm từ 7 bài giảng: <b>lý thuyết</b>, <b>đoán kết quả của mã lệnh</b> và <b>điền vào chỗ trống</b> —
      nhiều câu được thiết kế để dễ làm bạn nhầm (tham chiếu vs bản sao, view vs copy, <code>axis</code>, <code>loc</code> vs <code>iloc</code>, ddof, p-value…).</p>
      <div class="row">
        <a class="btn primary" href="#/setup">Luyện tập</a>
        <a class="btn" href="#/setup?mode=exam">Thi thử</a>
        <a class="btn" href="#/theory/1">Đọc lý thuyết</a>
        ${wc ? `<button class="btn" id="wrongBtn">Ôn lại câu sai (${wc})</button>` : ''}
      </div>
      <p class="muted" style="margin-top:12px;font-size:.9rem">Đã làm ${done}/${total} câu.
        ${done ? '<button class="btn small" id="resetBtn">Xóa tiến độ</button>' : ''}</p>
    </section>
    <section class="grid">
      ${LESSONS.map(l => { const s = lessonStats(l.id); return `
        <article class="card lesson">
          <span class="no">BÀI ${l.id}</span>
          <h3>${esc(l.title)}</h3>
          <div class="meta">${esc(l.desc)}</div>
          <div class="meta">${s.total} câu · ${s.th} lý thuyết · ${s.ou} đoán kết quả · ${s.fi} điền</div>
          <div class="bar-prog" title="Đúng gần nhất: ${s.ok}/${s.total}"><i style="width:${pct(s.ok, s.total)}%"></i></div>
          <div class="meta">Đúng ở lần làm gần nhất: ${s.ok}/${s.total}</div>
          <div class="row go">
            <a class="btn small" href="#/theory/${l.id}">Lý thuyết</a>
            <a class="btn small primary" href="#/setup?lessons=${l.id}">Luyện tập</a>
          </div>
        </article>`; }).join('')}
    </section>`;
  const wb = $('#wrongBtn');
  if (wb) wb.onclick = () => startSession(shuffle(QS.filter(q => store.stats[q.id] && store.stats[q.id].last === false)), 'practice');
  const rb = $('#resetBtn');
  if (rb) rb.onclick = () => { if (confirm('Xóa toàn bộ tiến độ đã lưu trên trình duyệt này?')) { store.stats = {}; save(); viewHome(); } };
}

/* ------------------------------------------------------------ LÝ THUYẾT */
function viewTheory(id) {
  const l = lessonOf(id) || LESSONS[0]; id = l.id;
  const secs = THEORY[id] || [];
  app.innerHTML = `
    <div class="pills">${LESSONS.map(x => `<a class="pill ${x.id === id ? 'on' : ''}" href="#/theory/${x.id}">Bài ${x.id}</a>`).join('')}</div>
    <h1>Bài ${id}: ${esc(l.title)}</h1>
    <p class="muted">${esc(l.desc)}</p>
    ${secs.map((s, i) => `
      <section class="card sec">
        <h2><span class="n">${i + 1}.</span>${esc(s.h)}</h2>
        <p>${s.p}</p>
        ${s.code ? `<div class="codebox">${codeBlock(s.code, s.out !== undefined ? 'has-out' : '')}${s.out !== undefined ? `<div class="out">${esc(s.out)}</div>` : ''}</div>` : ''}
        ${s.traps.map(t => `<div class="trap"><b>⚠ Dễ nhầm:</b> ${t}</div>`).join('')}
      </section>`).join('')}
    <div class="row spread" style="margin-top:8px">
      <span class="row">
        ${id > 1 ? `<a class="btn" href="#/theory/${id - 1}">← Bài ${id - 1}</a>` : ''}
        ${id < LESSONS.length ? `<a class="btn" href="#/theory/${id + 1}">Bài ${id + 1} →</a>` : ''}
      </span>
      <a class="btn primary" href="#/setup?lessons=${id}">Làm bài luyện tập bài ${id}</a>
    </div>`;
}

/* ------------------------------------------------------------ THIẾT LẬP */
function viewSetup(params) {
  const exam = params.get('mode') === 'exam';
  const pre = (params.get('lessons') || '').split(',').map(Number).filter(Boolean);
  const chosen = new Set(pre.length ? pre : LESSONS.map(l => l.id));
  app.innerHTML = `
    <h1>${exam ? 'Thi thử' : 'Luyện tập'}</h1>
    <p class="muted">${exam ? 'Làm hết bài rồi mới chấm điểm; được quay lại sửa đáp án.' : 'Có đáp án và giải thích ngay sau mỗi câu.'}</p>
    <form class="card fields" id="f" onsubmit="return false">
      <div class="field"><label class="h">Bài học</label>
        <div class="checks">${LESSONS.map(l => `<label><input type="checkbox" name="lesson" value="${l.id}" ${chosen.has(l.id) ? 'checked' : ''}>Bài ${l.id}: ${esc(l.title)}</label>`).join('')}</div>
        <div class="row" style="margin-top:6px"><button type="button" class="btn small" id="all">Chọn tất cả</button><button type="button" class="btn small" id="none">Bỏ chọn</button></div>
      </div>
      <div class="field"><label class="h">Dạng câu hỏi</label>
        <div class="checks">${Object.entries(TYPES).map(([k, v]) => `<label><input type="checkbox" name="type" value="${k}" checked>${v}</label>`).join('')}</div>
      </div>
      <div class="field"><label class="h">Nguồn câu hỏi</label>
        <div class="radios">
          <label><input type="radio" name="pool" value="all" checked>Tất cả</label>
          <label><input type="radio" name="pool" value="new">Chưa làm hoặc lần gần nhất làm sai</label>
          <label><input type="radio" name="pool" value="wrong">Chỉ các câu lần gần nhất làm sai</label>
        </div>
      </div>
      <div class="field"><label class="h" for="count">Số câu</label>
        <select id="count">${[10, 20, 30, 50, 0].map(n => `<option value="${n}" ${n === (exam ? 30 : 20) ? 'selected' : ''}>${n || 'Tất cả'}</option>`).join('')}</select>
      </div>
      <div class="row spread"><span class="avail" id="avail"></span><button class="btn primary" id="start">Bắt đầu</button></div>
    </form>`;
  const form = $('#f');
  const cfg = () => ({
    lessons: new Set($$('input[name=lesson]:checked', form).map(i => +i.value)),
    types: new Set($$('input[name=type]:checked', form).map(i => i.value)),
    pool: $('input[name=pool]:checked', form).value, count: +$('#count').value
  });
  const poolOf = c => QS.filter(q => {
    if (!c.lessons.has(q.lesson) || !c.types.has(q.type)) return false;
    const s = store.stats[q.id];
    return c.pool === 'all' || (c.pool === 'wrong' ? s && s.last === false : !s || s.last !== true);
  });
  const refresh = () => {
    const c = cfg(), n = poolOf(c).length, take = c.count ? Math.min(c.count, n) : n;
    $('#avail').textContent = `Có ${n} câu phù hợp → sẽ làm ${take} câu.`;
    $('#start').disabled = take === 0;
  };
  form.addEventListener('change', refresh);
  $('#all').onclick = () => { $$('input[name=lesson]', form).forEach(i => i.checked = true); refresh(); };
  $('#none').onclick = () => { $$('input[name=lesson]', form).forEach(i => i.checked = false); refresh(); };
  $('#start').onclick = () => {
    const c = cfg(), pool = shuffle(poolOf(c));
    startSession(c.count ? pool.slice(0, c.count) : pool, exam ? 'exam' : 'practice');
  };
  refresh();
}

/* ------------------------------------------------------------ HIỂN THỊ CÂU HỎI */
function optionsHTML(it, locked) {
  const q = it.q;
  return `<div class="opts" role="group">${it.perm.map((orig, d) => {
    let cls = '';
    if (locked) cls = orig === q.answer ? 'ok' : (it.sel === d ? 'bad' : '');
    else if (it.sel === d) cls = 'sel';
    const mono = q.type === 'output';
    const txt = mono ? esc(q.options[orig]) : rich(q.options[orig]);
    return `<button type="button" class="opt ${cls}" data-d="${d}" ${locked ? 'disabled' : ''}>
      <span class="key">${'ABCD'[d]}</span><span class="txt ${mono ? 'mono' : ''}">${txt}</span></button>`;
  }).join('')}</div>`;
}
function fillHTML(it, locked) {
  const q = it.q;
  const parts = q.code.split(/\{\{(\d+)\}\}/);
  let h = '';
  parts.forEach((p, i) => {
    if (i % 2 === 0) { h += highlight(p); return; }
    const b = +p, cls = locked ? (blankOk(it, b) ? 'ok' : 'bad') : '';
    const w = Math.max(4, Math.max(...q.answers[b].map(a => a.length)) + 1);
    h += `<input class="blank ${cls}" data-i="${b}" size="${w}" value="${esc(it.inputs[b] || '')}" ${locked ? 'disabled' : ''}
      autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="chỗ trống ${b + 1}">`;
  });
  return `<pre class="code"><code>${h}</code></pre>
    <div class="expect"><b>Kết quả mong muốn</b><pre>${esc(q.expect)}</pre></div>`;
}
function correctText(q) {
  return q.type === 'fill'
    ? q.answers.map((a, i) => `chỗ trống ${i + 1}: ${a[0]}${a.length > 1 ? '   (hoặc: ' + a.slice(1).join(' , ') + ')' : ''}`).join('\n')
    : q.options[q.answer];
}
function feedbackHTML(it) {
  const q = it.q, ok = it.correct;
  return `<div class="feedback ${ok ? 'ok' : 'bad'}">
    <h3>${ok ? '✓ Chính xác!' : '✗ Chưa đúng'}</h3>
    ${ok && q.type !== 'fill' ? '' : `<div class="ans ${q.type === 'theory' ? 'plain' : ''}"><b>Đáp án:</b> ${q.type === 'theory' ? rich(correctText(q)) : esc(correctText(q))}</div>`}
    <p style="margin:0">${rich(q.explain)}</p>
    ${q.trap ? `<div class="trap"><b>⚠ Dễ nhầm:</b> ${rich(q.trap)}</div>` : ''}
  </div>`;
}
function questionHTML(it, locked) {
  const q = it.q;
  return `<h2>${rich(q.q)}</h2>` + (q.type === 'fill'
    ? fillHTML(it, locked)
    : (q.code ? codeBlock(q.code) : '') + optionsHTML(it, locked));
}

/* ------------------------------------------------------------ LÀM BÀI */
function viewPlay() {
  if (!session || session.done) { location.hash = '#/setup'; return; }
  renderPlay();
  const t = $('#timer');
  timer = setInterval(() => { if (t && document.body.contains(t)) t.textContent = '⏱ ' + fmtTime(Math.round((Date.now() - session.t0) / 1000)); }, 1000);
}
function renderPlay() {
  saveSession();
  const s = session, it = s.items[s.idx], q = it.q, n = s.items.length, exam = s.mode === 'exam';
  const locked = it.locked, last = s.idx === n - 1;
  const doneCnt = s.items.filter(x => exam ? answered(x) : x.locked).length;
  app.innerHTML = `
    <div class="qhead">
      <span>Câu <b>${s.idx + 1}</b>/${n} · <span class="tag ${q.type}">${TYPES[q.type]}</span> <span class="tag">Bài ${q.lesson}</span></span>
      <span id="timer">⏱ ${fmtTime(Math.round((Date.now() - s.t0) / 1000))}</span>
    </div>
    <div class="bar-prog" style="margin-bottom:14px"><i style="width:${pct(doneCnt, n)}%"></i></div>
    <section class="card qcard">
      ${questionHTML(it, locked)}
      ${q.type === 'fill' && it.hint && !locked ? `<p class="muted" style="margin:0 0 10px">💡 ${esc(q.hint || ('Chỗ trống đầu tiên bắt đầu bằng “' + q.answers[0][0][0] + '”.'))}</p>` : ''}
      ${locked && !exam ? feedbackHTML(it) : ''}
    </section>
    <div class="actionbar" id="actions"></div>
    ${exam ? `<div class="nav-q">${s.items.map((x, i) => `<button class="${answered(x) ? 'done' : ''} ${i === s.idx ? 'cur' : ''}" data-go="${i}" aria-label="Câu ${i + 1}">${i + 1}</button>`).join('')}</div>` : ''}
    <p class="kbd" style="margin-top:12px">Phím tắt: ${q.type === 'fill' ? 'Enter để chuyển ô / kiểm tra' : '1–4 hoặc A–D để chọn, Enter để kiểm tra/tiếp tục'}${exam ? ', ← → để chuyển câu' : ''}.</p>`;

  /* nút hành động */
  const act = $('#actions');
  const btn = (id, text, cls, on) => { const b = document.createElement('button'); b.type = 'button'; b.id = id; b.className = 'btn ' + (cls || ''); b.textContent = text; b.onclick = on; act.appendChild(b); return b; };
  if (exam) {
    btn('prev', '← Trước', '', () => go(s.idx - 1)).disabled = s.idx === 0;
    if (!last) btn('next', 'Sau →', 'primary', () => go(s.idx + 1)); else btn('submit', 'Nộp bài', 'primary', submit);
    if (!last) btn('submit', 'Nộp bài', '', submit);
  } else if (!locked) {
    btn('check', 'Kiểm tra', 'primary', check).disabled = !answered(it);
    if (q.type === 'fill') {
      btn('hint', 'Gợi ý', '', () => { it.hint = true; keepInputs(); });
      btn('giveup', 'Xem đáp án', '', () => { lockItem(it, true); renderPlay(); });
    }
  } else {
    btn('nextq', last ? 'Xem kết quả' : 'Câu tiếp →', 'primary', () => last ? finishSession() : go(s.idx + 1));
  }

  /* sự kiện */
  $$('.opt', app).forEach(b => b.onclick = () => { if (!it.locked) { it.sel = +b.dataset.d; renderPlay(); } });
  const inputs = $$('input.blank', app);
  inputs.forEach((inp, k) => {
    inp.oninput = () => {
      it.inputs[+inp.dataset.i] = inp.value; saveSession();
      inputs.forEach(o => { if (o !== inp && o.dataset.i === inp.dataset.i) o.value = inp.value; });   // cùng một chỗ trống xuất hiện nhiều lần
      const c = $('#check'); if (c) c.disabled = !answered(it);
    };
    inp.onkeydown = e => {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      if (k < inputs.length - 1) inputs[k + 1].focus();
      else if (!exam && !it.locked && answered(it)) check();
    };
  });
  if (inputs.length && !locked) { const first = inputs.find(i => !i.value) || inputs[0]; first.focus(); }
  $$('.nav-q button', app).forEach(b => b.onclick = () => go(+b.dataset.go));
}
function keepInputs() { renderPlay(); }
function go(i) { session.idx = Math.max(0, Math.min(session.items.length - 1, i)); renderPlay(); window.scrollTo(0, 0); }
function check() { const it = session.items[session.idx]; if (!it.locked && answered(it)) { lockItem(it); renderPlay(); } }
function submit() {
  const un = session.items.filter(x => !answered(x)).length;
  if (un && !confirm(`Còn ${un} câu chưa trả lời. Vẫn nộp bài?`)) return;
  finishSession();
}
document.addEventListener('keydown', e => {
  if (!session || session.done || !/^#\/play/.test(location.hash)) return;
  if (e.target.tagName === 'INPUT' || e.ctrlKey || e.metaKey || e.altKey) return;
  const it = session.items[session.idx], exam = session.mode === 'exam';
  const k = e.key.toLowerCase();
  if (it.q.type !== 'fill' && !it.locked) {
    const d = '1234'.indexOf(k) >= 0 ? '1234'.indexOf(k) : 'abcd'.indexOf(k);
    if (d >= 0 && d < it.perm.length) { it.sel = d; renderPlay(); return; }
  }
  if (k === 'enter') {
    e.preventDefault();
    if (exam) { if (session.idx < session.items.length - 1) go(session.idx + 1); }
    else if (!it.locked) check();
    else if (session.idx === session.items.length - 1) finishSession(); else go(session.idx + 1);
  } else if (exam && k === 'arrowright') go(session.idx + 1);
  else if (exam && k === 'arrowleft') go(session.idx - 1);
});

/* ------------------------------------------------------------ KẾT QUẢ */
function viewResult() {
  if (!session || !session.done) { location.hash = '#/'; return; }
  const items = session.items, n = items.length, ok = items.filter(i => i.correct).length, p = pct(ok, n);
  const wrong = items.filter(i => !i.correct);
  const group = (key, label) => {
    const m = new Map();
    items.forEach(i => { const k = key(i.q), g = m.get(k) || { n: 0, ok: 0 }; g.n++; if (i.correct) g.ok++; m.set(k, g); });
    return [...m.entries()].sort((a, b) => String(a[0]).localeCompare(String(b[0]))).map(([k, g]) =>
      `<tr><td>${esc(label(k))}</td><td class="num">${g.ok}/${g.n}</td><td class="num">${pct(g.ok, g.n)}%</td></tr>`).join('');
  };
  app.innerHTML = `
    <section class="card score">
      <div class="big ${p >= 80 ? 'good' : p >= 50 ? 'mid' : 'low'}">${ok}/${n}</div>
      <div class="muted">${p}% đúng · thời gian ${fmtTime(session.secs)} · ${session.mode === 'exam' ? 'Thi thử' : 'Luyện tập'}</div>
      <div class="bar-prog" style="margin:12px auto 0;max-width:360px"><i style="width:${p}%"></i></div>
    </section>
    <div class="grid" style="margin-bottom:14px">
      <section class="card" style="margin:0"><h3>Theo bài</h3><table class="res"><tbody>${group(q => q.lesson, k => 'Bài ' + k + ': ' + lessonOf(k).title)}</tbody></table></section>
      <section class="card" style="margin:0"><h3>Theo dạng câu</h3><table class="res"><tbody>${group(q => q.type, k => TYPES[k])}</tbody></table></section>
    </div>
    <div class="row" style="margin-bottom:14px">
      ${wrong.length ? '<button class="btn primary" id="again">Làm lại các câu sai (' + wrong.length + ')</button>' : ''}
      <a class="btn" href="#/setup${session.mode === 'exam' ? '?mode=exam' : ''}">Làm bộ mới</a>
      <a class="btn" href="#/">Trang chủ</a>
    </div>
    <div class="row spread"><h2 style="margin:0">Xem lại đáp án</h2>
      <label class="row" style="gap:6px;font-size:.92rem"><input type="checkbox" id="onlyWrong" ${wrong.length ? 'checked' : ''}>Chỉ hiện câu sai</label></div>
    <div id="review" style="margin-top:12px"></div>`;
  const draw = () => {
    const only = $('#onlyWrong').checked;
    $('#review').innerHTML = items.map((it, i) => ({ it, i })).filter(({ it }) => !only || !it.correct).map(({ it, i }) => `
      <details class="card rev ${it.correct ? 'ok' : 'bad'}" ${it.correct ? '' : 'open'}>
        <summary><span class="mark">${it.correct ? '✓' : '✗'}</span>Câu ${i + 1} · <span class="tag ${it.q.type}">${TYPES[it.q.type]}</span> <span class="tag">Bài ${it.q.lesson}</span>
          <span class="muted" style="font-weight:400"> ${esc(it.q.q.length > 70 ? it.q.q.slice(0, 70) + '…' : it.q.q)}</span></summary>
        <div class="body">${questionHTML(it, true)}${feedbackHTML(it)}</div>
      </details>`).join('') || '<p class="muted">Không có câu nào để hiển thị.</p>';
  };
  $('#onlyWrong').onchange = draw; draw();
  const ag = $('#again');
  if (ag) ag.onclick = () => startSession(shuffle(wrong.map(i => i.q)), 'practice');
}

route();
})();
