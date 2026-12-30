{
  const main = document.getElementById('main');
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const KEY = 'magfield-v1';
  // Progress: read = lesson ids, solved = numerical keys, known = question indexes, typed = draft answers.
  let S = { read: {}, solved: {}, known: {}, typed: {} };
  try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { /* storage unavailable */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* keep going without it */ } };
  const math = el => { if (window.renderMathInElement) renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false }); };
  const lesson = id => LESSONS.find(l => l.id === id);
  const fig = k => `<figure class="fig" style="margin-left:0">${FIG[k]}</figure>`;
  const real = e => /NEB|Model/.test(e);
  // How many collected questions with a paper label belong to each lesson.
  const asked = id => QS.filter(q => q.t === id).flatMap(q => q.exam).filter(real).length + NUMS.filter(n => n.t === id).flatMap(n => n.exam).filter(real).length + MCQ.filter(m => m.t === id && m.exam).flatMap(m => m.exam.split(', ')).length;
  const topicSelect = (id, val) => `<select id="${id}" aria-label="Topic"><option value="">All topics</option>${LESSONS.map(l => `<option value="${l.id}"${l.id === val ? ' selected' : ''}>${l.unit} ${l.name}</option>`).join('')}</select>`;
  const show = html => { main.innerHTML = html; math(main); };

  /* ---------- Home ---------- */
  const WIRES = {
    one: { n: 'One wire', w: [[.5, .5, 1]], c: 'Concentric circles, crowded near the wire. The field falls as 1/r.' },
    same: { n: 'Same direction', w: [[.35, .5, 1], [.65, .5, 1]], c: 'Between the wires the fields oppose and cancel at the midpoint. Further out, lines loop around both. These wires attract.' },
    opp: { n: 'Opposite currents', w: [[.35, .5, 1], [.65, .5, -1]], c: 'Between the wires the fields add, so the lines crowd together. These wires repel. NEB asked for this sketch in 2083.' },
    sol: { n: 'Solenoid', w: Array.from({ length: 9 }, (_, i) => [.22 + i * .07, .3, 1]).concat(Array.from({ length: 9 }, (_, i) => [.22 + i * .07, .7, -1])), c: 'A solenoid cut in half. Inside, the lines are straight and even: a uniform field. Outside it is weak, like a bar magnet.' }
  };
  let stopHero = null;
  function home() {
    const max = Math.max(...LESSONS.map(l => asked(l.id)));
    show(`<div class="hero"><div><h1>Magnetic field, ready for the board exam</h1><p>All 13 topics in units 16.1 to 16.8, with ${NUMS.length} solved numericals, ${QS.length} written questions and ${MCQ.length} MCQs.</p><a class="btn" href="#learn-${(LESSONS.find(l => !S.read[l.id]) || LESSONS[0]).id}">${Object.keys(S.read).length ? 'Continue learning' : 'Start learning'}</a></div>
      <figure><canvas id="filings" role="img" aria-label="Iron filings showing the field around current-carrying wires"></canvas><div class="row">${Object.entries(WIRES).map(([k, v]) => `<button class="chip" data-w="${k}" aria-pressed="false">${v.n}</button>`).join('')}</div><figcaption id="cap" aria-live="polite"></figcaption></figure></div>
      <section class="wrap"><h2>Topics, and how often they appear</h2><p class="lead">Bars count the questions labelled with an NEB or model paper (2078 to 2083) in the sources I could find. The set is incomplete, so study the short bars too.</p>
      <ul class="topics">${LESSONS.map(l => { const n = asked(l.id); return `<li><a href="#learn-${l.id}"><span class="u">${l.unit}</span><span>${l.name}</span><span class="cnt">${n ? `<span class="bar" style="width:${n / max * 100}%"></span>` : ''}${n ? n + (n > 1 ? ' questions' : ' question') : 'none found'}</span><span class="done">${S.read[l.id] ? 'Read' : ''}</span></a></li>`; }).join('')}</ul></section>
      <section class="wrap"><h2>A way to work through it</h2><ol style="margin-top:14px"><li><b>Learn</b> one topic. Close the page and write its derivation from memory.</li><li>Do that topic's <a href="#numericals">numericals</a>. Enter your answer before opening the solution.</li><li>Say or write answers to the <a href="#questions">questions</a>, then compare.</li><li>Take a <a href="#quiz">quiz</a> on mixed topics, and retry what you missed.</li><li>The day before, read the <a href="#formulas">formula sheet</a> and the "Watch out" box in every lesson.</li></ol>
      <h3>Where the marks are</h3><p>The CDC grid gives 21 of 75 marks to the whole Electricity and Magnetism area, units 14 to 19 together. The paper has 11 MCQs of 1 mark, 8 short questions of 5 marks and 3 long questions of 8 marks. Questions come in parts, so one often joins a derivation, a definition and a numerical.</p></section>`);
    const cv = $('#filings'), ctx = cv.getContext('2d');
    let wires = [], drag = null;
    const draw = () => {
      const W = cv.clientWidth, H = cv.clientHeight, d = Math.min(devicePixelRatio || 1, 2);
      if (!W) return;
      cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      const st = getComputedStyle(cv), css = n => { const e = document.createElement('i'); e.style.color = `var(${n})`; cv.after(e); const c = getComputedStyle(e).color; e.remove(); return c; };
      const ink = st.color, red = css('--red'), blue = css('--blue'), bg = css('--bg');
      ctx.lineCap = 'round'; ctx.strokeStyle = ink;
      let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
      const g = 13;
      for (let y = g / 2; y < H; y += g) for (let x = g / 2; x < W; x += g) {
        const px = x + (rnd() - .5) * 8, py = y + (rnd() - .5) * 8; let bx = 0, by = 0, near = false;
        for (const [wx, wy, s] of wires) { const dx = px - wx * W, dy = py - wy * H, r2 = dx * dx + dy * dy; if (r2 < 190) near = true; bx += s * dy / r2; by += -s * dx / r2; }
        const m = Math.hypot(bx, by); if (near || !m) continue;
        const k = Math.min(1, m * 60), len = 2 + 4.5 * k; ctx.globalAlpha = .18 + .75 * k; ctx.lineWidth = 1 + k;
        ctx.beginPath(); ctx.moveTo(px - bx / m * len, py - by / m * len); ctx.lineTo(px + bx / m * len, py + by / m * len); ctx.stroke();
      }
      ctx.globalAlpha = 1;
      const R = wires.length > 4 ? 8 : 12;
      for (const [wx, wy, s] of wires) {
        const x = wx * W, y = wy * H; ctx.strokeStyle = ctx.fillStyle = s > 0 ? red : blue; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill(); ctx.fillStyle = ctx.strokeStyle = bg;
        if (s > 0) { ctx.beginPath(); ctx.arc(x, y, R / 3.4, 0, 7); ctx.fill(); }
        else { const q = R * .5; ctx.beginPath(); ctx.moveTo(x - q, y - q); ctx.lineTo(x + q, y + q); ctx.moveTo(x + q, y - q); ctx.lineTo(x - q, y + q); ctx.stroke(); }
      }
    };
    const pick = k => { wires = WIRES[k].w.map(w => [...w]); $('#cap').textContent = WIRES[k].c + (k === 'sol' ? '' : ' Drag a wire to move it.') + ' Red dot: current towards you. Blue cross: away.'; $$('[data-w]').forEach(b => b.setAttribute('aria-pressed', b.dataset.w === k)); draw(); };
    $$('[data-w]').forEach(b => b.onclick = () => pick(b.dataset.w));
    const at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
    cv.onpointerdown = e => { if (wires.length > 4) return; const [x, y] = at(e), W = cv.clientWidth, H = cv.clientHeight; drag = wires.find(w => Math.hypot((w[0] - x) * W, (w[1] - y) * H) < 34) || null; if (drag) cv.setPointerCapture(e.pointerId); };
    cv.onpointermove = e => { if (!drag) return; const [x, y] = at(e); drag[0] = Math.min(.96, Math.max(.04, x)); drag[1] = Math.min(.94, Math.max(.06, y)); draw(); };
    cv.onpointerup = cv.onpointercancel = () => { drag = null; };
    const ro = new ResizeObserver(draw); ro.observe(cv);
    const mo = new MutationObserver(draw); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const mq = matchMedia('(prefers-color-scheme: dark)'); mq.addEventListener('change', draw);
    stopHero = () => { ro.disconnect(); mo.disconnect(); mq.removeEventListener('change', draw); };
    pick('opp');
  }

  /* ---------- Learn ---------- */
  const PLAY = `<h3>Try it: change the path</h3><div class="play fig"><div id="orbit"></div>
    <label for="pv">Speed <input id="pv" type="range" min="1" max="10" value="8"><output id="pvo"></output></label>
    <label for="pb">Field <input id="pb" type="range" min="2" max="10" value="3"><output id="pbo"></output></label>
    <div class="row"><button class="chip" id="p1" aria-pressed="true">Proton (+)</button><button class="chip" id="p2" aria-pressed="false">Same mass, charge −e</button></div><p id="psay" style="margin:10px 0 0" aria-live="polite"></p></div>`;
  function playCharge() {
    let sign = 1;
    const draw = () => {
      const v = $('#pv').value * 1e5, B = $('#pb').value / 10, r = 1.67e-27 * v / (1.6e-19 * B) * 100, T = 2 * Math.PI * 1.67e-27 / (1.6e-19 * B) * 1e9;
      const R = r * 12, // 12 units per cm
        cx = 230, y0 = 130, cy = y0 - sign * R;           // enters at (230,130) moving right; field into page
      let x = ''; for (let i = 20; i < 460; i += 35) for (let j = 20; j < 260; j += 35) x += `<path d="M${i - 3} ${j - 3}l6 6m0-6l-6 6" class="b thin"/>`;
      $('#orbit').innerHTML = `<svg viewBox="0 0 460 260" role="img" aria-label="Circular path of the particle"><defs><clipPath id="oc"><rect width="460" height="260"/></clipPath></defs>${x}<g clip-path="url(#oc)"><circle cx="${cx}" cy="${cy}" r="${R}" class="r"/></g><circle cx="${cx}" cy="${y0}" r="9" class="k paper"/><text x="${cx}" y="${y0 + 5}" class="tk" text-anchor="middle">${sign > 0 ? '+' : '−'}</text><line x1="${cx + 11}" y1="${y0}" x2="${cx + 60}" y2="${y0}" class="k" marker-end="url(#a-k)"/><text x="${cx + 70}" y="${y0 + 5}" class="tk">v</text><line x1="${cx}" y1="${y0 - sign * 11}" x2="${cx}" y2="${y0 - sign * 48}" class="r" marker-end="url(#a-r)"/><text x="${cx - 14}" y="${y0 - sign * 36 + 5}" class="tr">F</text><line x1="20" y1="248" x2="56" y2="248" class="k thick"/><text x="64" y="253" class="tk">3 cm</text></svg>`;
      $('#pvo').textContent = $('#pv').value + ' × 10⁵ m/s'; $('#pbo').textContent = B.toFixed(1) + ' T';
      $('#psay').textContent = `Radius ${r.toFixed(2)} cm. Period ${T.toFixed(0)} ns. Change the speed: the radius changes but the period does not.`;
    };
    $('#pv').oninput = $('#pb').oninput = draw;
    const set = s => { sign = s; $('#p1').setAttribute('aria-pressed', s > 0); $('#p2').setAttribute('aria-pressed', s < 0); draw(); };
    $('#p1').onclick = () => set(1); $('#p2').onclick = () => set(-1); draw();
  }
  function learn(id) {
    const l = lesson(id) || LESSONS.find(x => !S.read[x.id]) || LESSONS[0], i = LESSONS.indexOf(l), next = LESSONS[i + 1];
    const qs = QS.filter(q => q.t === l.id).length, ns = NUMS.filter(n => n.t === l.id).length;
    show(`<div class="wrap lesson"><aside class="side" style="padding-top:36px">${LESSONS.map(x => `<a href="#learn-${x.id}"${x === l ? ' aria-current="page"' : ''}>${x.name}${S.read[x.id] ? ' ✓' : ''}</a>`).join('')}</aside>
      <article style="padding-top:36px"><select class="pick" id="pick" aria-label="Choose a lesson">${LESSONS.map(x => `<option value="${x.id}"${x === l ? ' selected' : ''}>${x.unit} ${x.name}</option>`).join('')}</select>
      <h1 style="margin-top:14px">${l.name}</h1><p class="lead">Syllabus ${l.unit}. ${l.aim}</p>
      <div class="body">${l.html.replace(/\[\[(\w+)\]\]/g, (_, k) => fig(k))}${l.play ? PLAY : ''}</div>
      <div class="slip"><b>Watch out.</b> ${l.slip}</div>
      <div class="row">${ns ? `<button class="btn" id="goN">Numericals on this (${ns})</button>` : ''}${qs ? `<button class="btn" id="goQ">Questions on this (${qs})</button>` : ''}</div>
      <div class="row" style="margin-top:14px"><label class="tick"><input type="checkbox" id="read"${S.read[l.id] ? ' checked' : ''}> I can write this from memory</label>${next ? `<a class="btn main" href="#learn-${next.id}">Next: ${next.name}</a>` : '<a class="btn main" href="#quiz">Take a quiz</a>'}</div></article></div>`);
    $('#pick').onchange = e => { location.hash = 'learn-' + e.target.value; };
    $('#read').onchange = e => { if (e.target.checked) S.read[l.id] = 1; else delete S.read[l.id]; save(); };
    if (ns) $('#goN').onclick = () => { F.nt = l.id; F.nm = 'all'; location.hash = 'numericals'; };
    if (qs) $('#goQ').onclick = () => { F.qt = l.id; F.qk = 'all'; location.hash = 'questions'; };
    if (l.play) playCharge();
  }

  /* ---------- Numericals ---------- */
  const F = { nt: '', nm: 'all', qt: '', qk: 'all' };
  const chips = (name, val, list) => `<div class="row">${list.map(([k, t]) => `<button class="chip" data-f="${name}" data-v="${k}" aria-pressed="${k === val}">${t}</button>`).join('')}</div>`;
  const tags = (e, t) => `<div class="meta"><span>${lesson(t).name}</span>${e.map(x => real(x) ? `<b>${x}</b>` : `<span>${x}</span>`).join('')}</div>`;
  // Accepts 1.2e-5, 1.2x10^-5, 1.2 × 10⁻⁵, 10^-4
  const parse = s => {
    s = s.trim().replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => '^' + [...m].map(c => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).map(i => i ? i - 1 : '-').join('')).replace(/[−–]/g, '-').replace(/,/g, '').replace(/\s+/g, '');
    s = s.replace(/^([-+]?[\d.]+)[x×*·]10\^?\(?([-+]?\d+)\)?/i, '$1e$2').replace(/^10\^\(?([-+]?\d+)\)?/, '1e$1');
    const m = s.match(/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?/i); return m ? parseFloat(m[0]) : NaN;
  };
  window.parseAnswer = parse;
  function numericals() {
    const list = NUMS.filter(n => (!F.nt || n.t === F.nt) && (F.nm === 'all' || (F.nm === 'exam' ? n.exam.some(real) : !S.solved[n.key])));
    show(`<section class="wrap"><h1>Numericals</h1><p class="lead">Work each one on paper and enter your answer to check it, within 2%. Type powers as 1.2e-5 or 1.2x10^-5. ${Object.keys(S.solved).length} of ${NUMS.length} solved.</p>
      <div class="filters">${topicSelect('nt', F.nt)}${chips('nm', F.nm, [['all', 'All'], ['exam', 'From NEB and model papers'], ['todo', 'Not solved yet']])}</div>
      ${list.map(n => `<article class="item" id="n-${n.key}">${tags(n.exam.length ? n.exam : ['Practice'], n.t)}<p>${n.q}</p>
        <form class="try"><input id="i-${n.key}" aria-label="Your answer in ${n.unit}" autocomplete="off" value="${(S.typed[n.key] || '').replace(/[&<>"]/g, '')}"><span>${n.unit}</span><button class="btn main">Check</button><button class="btn" type="button" data-step>Show a step</button><button class="btn" type="button" data-all>Full solution</button></form>
        <p class="say${S.solved[n.key] ? ' ok' : ''}" aria-live="polite">${S.solved[n.key] ? 'Solved' : ''}</p><ol class="steps" hidden></ol>${n.note ? `<p class="note" hidden>${n.note}</p>` : ''}</article>`).join('') || '<p class="item">Nothing here with these filters. Choose "All" to see the rest.</p>'}</section>`);
    $('#nt').onchange = e => { F.nt = e.target.value; numericals(); };
    list.forEach(n => {
      const el = $('#n-' + n.key), ol = $('.steps', el), say = $('.say', el), note = $('.note', el), inp = $('input', el); let shown = 0;
      const upto = k => { while (shown < k && shown < n.s.length) { const li = document.createElement('li'); li.innerHTML = n.s[shown++]; ol.append(li); math(li); } ol.hidden = !shown; if (shown === n.s.length) { if (note) note.hidden = false; $('[data-step]', el).disabled = $('[data-all]', el).disabled = true; } };
      $('[data-step]', el).onclick = () => upto(shown + 1); $('[data-all]', el).onclick = () => upto(n.s.length);
      inp.oninput = () => { S.typed[n.key] = inp.value; save(); };
      $('form', el).onsubmit = e => {
        e.preventDefault(); const v = parse(inp.value), r = v / n.ans;
        if (isNaN(v)) { say.className = 'say no'; say.textContent = 'Enter a number, such as 0.05 or 1.2e-5.'; return; }
        if (Math.abs(r - 1) <= .021) { say.className = 'say ok'; say.textContent = 'Correct.'; S.solved[n.key] = 1; save(); return; }
        const p = Math.log10(Math.abs(r)), ten = Math.abs(p - Math.round(p)) < .01 && Math.round(p);
        say.className = 'say no'; say.textContent = ten ? 'The digits are right but the power of ten is not. Check your unit conversions.' : Math.abs(r + 1) < .021 ? 'Right size. Enter the magnitude without the minus sign.' : 'Not yet. Check the formula and units, or show a step.';
      };
    });
  }

  /* ---------- Questions ---------- */
  function questions() {
    const list = QS.map((q, i) => ({ ...q, i })).filter(q => (!F.qt || q.t === F.qt) && (F.qk === 'all' || (F.qk === 'exam' ? q.exam.some(real) : F.qk === 'todo' ? !S.known[q.i] : q.kind === F.qk)));
    show(`<section class="wrap"><h1>Exam questions with answers</h1><p class="lead">Answer first, then open the model answer. Marks are a guide to length. "Often set" means it recurs in NEB question banks without a year. ${Object.keys(S.known).length} of ${QS.length} marked as known.</p>
      <div class="filters">${topicSelect('qt', F.qt)}${chips('qk', F.qk, [['all', 'All'], ['exam', 'From NEB and model papers'], ['long', 'Derivations'], ['short', 'Define and state'], ['why', 'Give reasons'], ['todo', 'Not known yet']])}</div>
      ${list.map(q => `<article class="item">${tags(q.exam.concat(q.m + (q.m > 1 ? ' marks' : ' mark')), q.t)}<details><summary>${q.q}</summary><div class="ans">${q.fig ? fig(q.fig) : ''}${q.a}<p><a href="#learn-${q.t}">Read the lesson</a></p></div></details><label class="tick"><input type="checkbox" data-k="${q.i}"${S.known[q.i] ? ' checked' : ''}> I can answer this</label></article>`).join('') || '<p class="item">Nothing here with these filters. Choose "All" to see the rest.</p>'}</section>`);
    $('#qt').onchange = e => { F.qt = e.target.value; questions(); };
    $$('[data-k]').forEach(c => c.onchange = () => { if (c.checked) S.known[c.dataset.k] = 1; else delete S.known[c.dataset.k]; save(); });
  }

  /* ---------- Quiz ---------- */
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let Q = null;
  const startQuiz = pool => { Q = { list: shuffle(pool).map(m => ({ m, o: shuffle(m.o), pick: null })), at: 0 }; quiz(); };
  function quiz() {
    if (!Q) {
      show(`<section class="wrap"><h1>Quiz</h1><p class="lead">Group A of the paper is 11 MCQs. Each answer here comes with its reason.</p><div class="filters">${topicSelect('zt', '')}</div><div class="row"><button class="btn main" id="z10">Start 11 questions</button><button class="btn" id="zall">Do all in this topic</button></div></section>`);
      const pool = () => MCQ.filter(m => !$('#zt').value || m.t === $('#zt').value);
      $('#z10').onclick = () => startQuiz(shuffle(pool()).slice(0, 11)); $('#zall').onclick = () => startQuiz(pool()); return;
    }
    const score = Q.list.filter(x => x.pick === x.m.o[0]).length;
    if (Q.at >= Q.list.length) {
      const miss = Q.list.filter(x => x.pick !== x.m.o[0]);
      show(`<section class="wrap"><h1>${score} out of ${Q.list.length}</h1><p class="lead">${miss.length ? 'Go over these, then retry them.' : 'All correct.'}</p>${miss.map(x => `<div class="item"><p>${x.m.q}</p><p><b>Answer:</b> ${x.m.o[0]}</p><p>${x.m.e} <a href="#learn-${x.m.t}">Read the lesson</a></p></div>`).join('')}<div class="row">${miss.length ? '<button class="btn main" id="zr">Retry the ones I missed</button>' : ''}<button class="btn" id="zn">New quiz</button></div></section>`);
      if (miss.length) $('#zr').onclick = () => startQuiz(miss.map(x => x.m)); $('#zn').onclick = () => { Q = null; quiz(); }; return;
    }
    const x = Q.list[Q.at], done = x.pick !== null;
    show(`<section class="wrap"><p class="lead">Question ${Q.at + 1} of ${Q.list.length}. Score ${score}.</p>${tags(x.m.exam ? x.m.exam.split(', ') : [], x.m.t)}<div style="font-size:21px;max-width:60ch">${x.m.q}</div>
      <div class="opts">${x.o.map((o, i) => `<button data-o="${i}"${done ? ' disabled' : ''} class="${done ? (o === x.m.o[0] ? 'right' : o === x.pick ? 'wrong' : '') : ''}">${o}</button>`).join('')}</div>
      ${done ? `<p class="say ${x.pick === x.m.o[0] ? 'ok' : 'no'}" role="status">${x.pick === x.m.o[0] ? 'Correct.' : 'Not this one.'}</p><p>${x.m.e}</p>` : ''}<div class="row">${done ? `<button class="btn main" id="zx">${Q.at + 1 < Q.list.length ? 'Next question' : 'See the result'}</button>` : ''}<button class="btn" id="zq">End quiz</button></div></section>`);
    $$('[data-o]').forEach(b => b.onclick = () => { x.pick = x.o[b.dataset.o]; quiz(); $('#zx').focus(); });
    if (done) $('#zx').onclick = () => { Q.at++; quiz(); scrollTo(0, 0); };
    $('#zq').onclick = () => { Q = null; quiz(); };
  }

  /* ---------- Formulas ---------- */
  function formulas() {
    show(`<section class="wrap"><h1>Formula sheet</h1><p class="lead">Every formula in the chapter, with what each angle and letter means. Letters change between books, so check the meaning before you substitute.</p>
      ${FORMULAS.map(g => `<h2 style="margin-top:30px">${g.g}</h2><div class="fgrid">${g.rows.map(([n, f, w]) => `<div><b>${n}</b><span class="f">${f}</span><span class="w">${w}</span></div>`).join('')}</div>`).join('')}
      <h2>Constants</h2><div class="fgrid">${CONSTANTS.map(([n, f]) => `<div><b>${n}</b><span class="f">${f}</span><span></span></div>`).join('')}</div>
      <h2>Which angle goes where</h2><ul style="margin-top:12px"><li><b>Flux:</b> field and <b>normal</b>, cos θ.</li><li><b>Force on a charge or wire:</b> field and <b>direction of motion or wire</b>, sin θ.</li><li><b>Torque:</b> field and <b>plane</b>, cos α; or field and <b>normal</b>, sin θ.</li><li><b>Biot-Savart:</b> <b>element</b> and line to the point, sin θ.</li></ul></section>`);
  }

  /* ---------- Routing ---------- */
  main.addEventListener('click', e => { const c = e.target.closest('[data-f]'); if (!c) return; F[c.dataset.f] = c.dataset.v; (c.dataset.f === 'nm' ? numericals : questions)(); $(`[data-f="${c.dataset.f}"][data-v="${c.dataset.v}"]`).focus(); });
  const go = first => {
    const h = location.hash.slice(1) || 'home', page = h.split('-')[0];
    if (h === 'main') return;
    if (stopHero) { stopHero(); stopHero = null; }
    ({ home, learn: () => learn(h.slice(6)), numericals, questions, quiz, formulas }[page] || home)();
    $$('nav a').forEach(a => a.hash === '#' + page ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    scrollTo(0, 0); if (first !== true) main.focus({ preventScroll: true });
  };
  addEventListener('hashchange', go); go(true);
}
