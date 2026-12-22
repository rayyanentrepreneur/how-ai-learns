// =====================================================================
// script.js
// Modular vanilla JavaScript for all 8 interactive chapters.
// All percentages, votes, and outputs are computed live from data.js.
// =====================================================================

const STORAGE_DONE = 'howAiLearns_done_v1';
const STORAGE_LAST = 'howAiLearns_last_v1';

function loadDone() {
  try {
    const raw = localStorage.getItem(STORAGE_DONE);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch { return new Set(); }
}

function saveDone(set) {
  try { localStorage.setItem(STORAGE_DONE, JSON.stringify([...set])); } catch {}
}

function saveLast(chId) {
  try { localStorage.setItem(STORAGE_LAST, chId); } catch {}
}

function loadLast() {
  try { return localStorage.getItem(STORAGE_LAST); } catch { return null; }
}

const completedQuizzes = loadDone();

function svgEl(tag, attrs = {}) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}

function getDistance(a, b) {
  return Math.hypot(a.links - b.links, a.urgency - b.urgency);
}

// Core k-Nearest Neighbours classifier for emails (Chapters 04 & 05)
function predictKNN(target, dataset, k = 3) {
  const ranked = dataset
    .map((d) => ({ ...d, dist: getDistance(target, d) }))
    .sort((a, b) => a.dist - b.dist);
  const neighbours = ranked.slice(0, Math.min(k, ranked.length));
  const votes = { normal: 0, spam: 0 };
  neighbours.forEach((n) => { votes[n.label] += 1; });
  const winner = votes.spam >= votes.normal ? 'spam' : 'normal';
  const total = neighbours.length || 1;
  return {
    winner,
    votes,
    neighbours,
    normalPct: Math.round((votes.normal / total) * 100),
    spamPct: Math.round((votes.spam / total) * 100)
  };
}

function updateProgress() {
  const count = completedQuizzes.size;
  const pct = (count / 8) * 100;
  const textEl = document.getElementById('progress-text');
  const fillEl = document.getElementById('progress-fill');
  if (textEl) textEl.textContent = `${count} / 8 chapters complete`;
  if (fillEl) fillEl.style.width = `${pct}%`;

  const currentCh = document.body.dataset.chapter;
  document.querySelectorAll('#chapter-rail a').forEach((a) => {
    a.classList.toggle('is-done', completedQuizzes.has(a.dataset.ch));
    a.classList.toggle('is-active', a.dataset.ch === currentCh);
  });

  const badge = document.getElementById('lesson-badge');
  if (badge && currentCh) {
    const done = completedQuizzes.has(currentCh);
    badge.textContent = done ? 'Completed' : 'In progress';
    badge.classList.toggle('is-done', done);
  }
}

function renderRoadmapHub() {
  const grid = document.getElementById('roadmap-grid');
  if (!grid) return;
  grid.innerHTML = CHAPTER_META.map((ch) => {
    const done = completedQuizzes.has(ch.id);
    return `<a class="roadmap-card${done ? ' is-done' : ''}" href="chapters/${ch.file}">
      <div class="roadmap-top">
        <span class="roadmap-num">Chapter ${ch.num}</span>
        <span class="roadmap-status">${done ? 'Completed' : 'Start'}</span>
      </div>
      <h3>${ch.title}</h3>
      <p>${ch.desc}</p>
      <span class="roadmap-cta">${done ? 'Revisit chapter →' : 'Open chapter →'}</span>
    </a>`;
  }).join('');

  const resumeBtn = document.getElementById('resume-btn');
  const last = loadLast();
  const meta = CHAPTER_META.find((c) => c.id === last);
  if (resumeBtn && meta) {
    resumeBtn.href = `chapters/${meta.file}`;
    resumeBtn.textContent = `Resume Ch ${meta.num}: ${meta.short}`;
    resumeBtn.classList.remove('hidden');
  }

  const resetProgress = document.getElementById('reset-progress-btn');
  if (resetProgress) {
    resetProgress.addEventListener('click', () => {
      completedQuizzes.clear();
      saveDone(completedQuizzes);
      try { localStorage.removeItem(STORAGE_LAST); } catch {}
      if (resumeBtn) resumeBtn.classList.add('hidden');
      updateProgress();
      renderRoadmapHub();
    });
  }
}

// Reusable knowledge-check renderer
function initQuizzes() {
  document.querySelectorAll('.quiz-box').forEach((box) => {
    const key = box.dataset.quiz;
    const quiz = CHAPTER_QUIZZES[key];
    if (!quiz) return;
    box.innerHTML = `<span class="control-label">Check your understanding</span><p class="quiz-q">${quiz.question}</p><div class="quiz-opts"></div><p class="quiz-feedback" aria-live="polite"></p>`;
    const wrap = box.querySelector('.quiz-opts');
    const fb = box.querySelector('.quiz-feedback');
    quiz.options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'quiz-opt'; btn.textContent = opt.text;
      btn.addEventListener('click', () => {
        wrap.querySelectorAll('.quiz-opt').forEach((b) => b.classList.remove('is-right', 'is-wrong'));
        btn.classList.add(opt.ok ? 'is-right' : 'is-wrong');
        fb.textContent = opt.feedback;
        if (opt.ok) {
          completedQuizzes.add(key);
          saveDone(completedQuizzes);
          updateProgress();
        }
      });
      wrap.appendChild(btn);
    });
  });
}

// =====================================================================
// CHAPTER 01: How Do Humans Learn? (5 custom SVG animals)
// =====================================================================
function animalSvg(id) {
  if (id === 'a1') return `<svg viewBox="0 0 64 56" width="58" height="50" aria-hidden="true"><ellipse cx="16" cy="28" rx="7" ry="13" fill="#B57A4B" stroke="#181818" stroke-width="1.3"/><ellipse cx="48" cy="28" rx="7" ry="13" fill="#B57A4B" stroke="#181818" stroke-width="1.3"/><circle cx="32" cy="28" r="16" fill="#D49A6A" stroke="#181818" stroke-width="1.3"/><circle cx="26" cy="24" r="2.2" fill="#181818"/><circle cx="38" cy="24" r="2.2" fill="#181818"/><ellipse cx="32" cy="32" rx="4" ry="2.8" fill="#181818"/></svg>`;
  if (id === 'a2') return `<svg viewBox="0 0 64 56" width="58" height="50" aria-hidden="true"><polygon points="18,22 16,6 28,16" fill="#8C8C8C" stroke="#181818" stroke-width="1.3"/><polygon points="46,22 48,6 36,16" fill="#8C8C8C" stroke="#181818" stroke-width="1.3"/><circle cx="32" cy="30" r="15" fill="#B8B8B8" stroke="#181818" stroke-width="1.3"/><circle cx="26" cy="27" r="2.2" fill="#181818"/><circle cx="38" cy="27" r="2.2" fill="#181818"/><polygon points="29,32 35,32 32,35" fill="#F07846"/><line x1="12" y1="31" x2="23" y2="32" stroke="#181818"/><line x1="41" y1="32" x2="52" y2="31" stroke="#181818"/></svg>`;
  if (id === 'a3') return `<svg viewBox="0 0 64 56" width="58" height="50" aria-hidden="true"><polygon points="17,22 13,5 28,17" fill="#F07846" stroke="#181818" stroke-width="1.3"/><polygon points="47,22 51,5 36,17" fill="#F07846" stroke="#181818" stroke-width="1.3"/><polygon points="14,28 32,46 50,28 32,14" fill="#F07846" stroke="#181818" stroke-width="1.3"/><circle cx="26" cy="26" r="2.2" fill="#181818"/><circle cx="38" cy="26" r="2.2" fill="#181818"/><circle cx="32" cy="43" r="3" fill="#181818"/></svg>`;
  if (id === 'a4') return `<svg viewBox="0 0 64 56" width="58" height="50" aria-hidden="true"><rect x="10" y="20" width="12" height="19" rx="6" fill="#6F5744" stroke="#181818" stroke-width="1.3"/><rect x="42" y="20" width="12" height="19" rx="6" fill="#6F5744" stroke="#181818" stroke-width="1.3"/><circle cx="32" cy="29" r="16" fill="#EAE0D5" stroke="#181818" stroke-width="1.3"/><circle cx="26" cy="25" r="2.2" fill="#181818"/><circle cx="38" cy="25" r="2.2" fill="#181818"/><ellipse cx="32" cy="33" rx="4.5" ry="3" fill="#181818"/></svg>`;
  return `<svg viewBox="0 0 64 56" width="58" height="50" aria-hidden="true"><ellipse cx="25" cy="14" rx="5" ry="12" fill="#E3DDD3" stroke="#181818" stroke-width="1.3"/><ellipse cx="39" cy="14" rx="5" ry="12" fill="#E3DDD3" stroke="#181818" stroke-width="1.3"/><circle cx="32" cy="34" r="14" fill="#EFECE6" stroke="#181818" stroke-width="1.3"/><circle cx="27" cy="31" r="2" fill="#181818"/><circle cx="37" cy="31" r="2" fill="#181818"/><circle cx="32" cy="36" r="2.2" fill="#F07846"/></svg>`;
}

function initCh1() {
  const selected = new Set();
  const grid = document.getElementById('ch1-animals');
  const meta = document.getElementById('ch1-meta');
  const fb = document.getElementById('ch1-feedback');

  const render = (reveal = false) => {
    grid.innerHTML = '';
    CH1_ANIMALS.forEach((a) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'animal-card';
      if (selected.has(a.id)) btn.classList.add('is-selected');
      if (reveal) {
        if (selected.has(a.id) && a.isDog) btn.classList.add('is-correct');
        if (selected.has(a.id) && !a.isDog) btn.classList.add('is-wrong');
      }
      btn.innerHTML = `${animalSvg(a.id)}<span class="animal-name">${a.name}${reveal ? ` · ${a.species}` : ''}</span><span class="animal-traits">${reveal ? a.traits : 'Tap to select'}</span>`;
      btn.addEventListener('click', () => {
        selected.has(a.id) ? selected.delete(a.id) : selected.add(a.id);
        meta.textContent = `${selected.size} selected`;
        render(false);
      });
      grid.appendChild(btn);
    });
  };

  document.getElementById('ch1-check').addEventListener('click', () => {
    const dogs = CH1_ANIMALS.filter((a) => a.isDog && selected.has(a.id)).length;
    const other = CH1_ANIMALS.filter((a) => !a.isDog && selected.has(a.id)).length;
    render(true);
    fb.innerHTML = dogs === 2 && other === 0
      ? '<strong>2 / 2 dogs found!</strong> Milo and Biscuit share floppy/soft ears, rounded snouts, and dark noses.'
      : `You selected <strong>${dogs} of 2</strong> dogs (and ${other} other animal${other === 1 ? '' : 's'}). Compare the revealed clues above.`;
  });
  document.getElementById('ch1-reset').addEventListener('click', () => {
    selected.clear(); meta.textContent = '0 selected';
    fb.textContent = 'Tap the animals you think are dogs, then check your guesses.';
    render(false);
  });
  render(false);
}

// =====================================================================
// CHAPTER 02: Teaching a Machine (Terms revealed after completion)
// =====================================================================
function trayFruitSvg(type, color) {
  if (type === 'banana') return `<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><path d="M12 36 C24 38,38 28,38 12 C34 22,24 28,12 30 Z" fill="${color}" stroke="#181818" stroke-width="1.4"/></svg>`;
  return `<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><path d="M24 12 C24 7,27 5,29 5" fill="none" stroke="#181818" stroke-width="1.5"/><circle cx="24" cy="27" r="14" fill="${color}" stroke="#181818" stroke-width="1.4"/></svg>`;
}

function initCh2() {
  const state = { idx: 0, mem: { apple: [], banana: [], orange: [] } };
  const render = () => {
    ['apple', 'banana', 'orange'].forEach((k) => {
      document.getElementById(`bucket-${k}`).innerHTML = state.mem[k].map((n) => `<span class="mini-tag">${n}</span>`).join('');
    });
    const item = CH2_TRAINING_ITEMS[state.idx];
    const btns = document.getElementById('ch2-btns');
    const testBox = document.getElementById('ch2-test-box');
    const terms = document.getElementById('ch2-terms');
    if (item) {
      document.getElementById('ch2-svg').innerHTML = trayFruitSvg(item.type, item.color);
      document.getElementById('ch2-name').textContent = item.name;
      document.getElementById('ch2-desc').textContent = item.desc;
      document.getElementById('ch2-hint').textContent = `Fruit ${state.idx + 1} of 6 — choose a label to store it in machine memory.`;
      btns.style.display = 'flex';
      testBox.classList.add('hidden');
      terms.classList.add('hidden');
    } else {
      btns.style.display = 'none';
      document.getElementById('ch2-hint').textContent = 'All 6 fruits are sorted! Now test an unfamiliar fruit.';
      testBox.classList.remove('hidden');
      document.getElementById('ch2-unfamiliar-desc').textContent = `Unfamiliar fruit: ${CH2_UNFAMILIAR.name} (${CH2_UNFAMILIAR.desc}).`;
      terms.classList.remove('hidden'); // Introduced only AFTER completing the activity
    }
  };

  document.querySelectorAll('#ch2-btns button').forEach((b) => {
    b.addEventListener('click', () => {
      const item = CH2_TRAINING_ITEMS[state.idx++];
      if (item) state.mem[b.dataset.label].push(item.name);
      render();
    });
  });

  document.getElementById('ch2-test-btn').addEventListener('click', () => {
    const out = document.getElementById('ch2-test-out');
    const bananas = state.mem.banana.length;
    out.innerHTML = bananas > 0
      ? `Prediction: <strong>Banana</strong> — matched its curved shape to the ${bananas} example(s) you labeled Banana.`
      : `Prediction: <strong>${state.mem.apple.length ? 'Apple' : 'Orange'}</strong> — with no Banana examples, the machine could not recognise it!`;
  });

  document.getElementById('ch2-reset').addEventListener('click', () => {
    state.idx = 0; state.mem = { apple: [], banana: [], orange: [] };
    document.getElementById('ch2-test-out').textContent = '';
    render();
  });
  render();
}

// =====================================================================
// Shared Email SVG Scatter Plot (Chapters 03 & 04, 0–6 scale)
// =====================================================================
const PLOT = { w: 460, h: 320, l: 52, r: 20, t: 20, b: 44 };
PLOT.iw = PLOT.w - PLOT.l - PLOT.r;
PLOT.ih = PLOT.h - PLOT.t - PLOT.b;

const toSvg = (links, urgency) => ({ x: PLOT.l + (links / 6) * PLOT.iw, y: PLOT.t + ((6 - urgency) / 6) * PLOT.ih });
const toData = (x, y) => ({
  links: Number(Math.max(0.2, Math.min(5.8, ((x - PLOT.l) / PLOT.iw) * 6)).toFixed(1)),
  urgency: Number(Math.max(0.2, Math.min(5.8, 6 - ((y - PLOT.t) / PLOT.ih) * 6)).toFixed(1))
});

function drawEmailPlot(svgId, dataset, mystery = null, pred = null, onInspect = null) {
  const svg = document.getElementById(svgId);
  svg.innerHTML = '';
  for (let i = 0; i <= 6; i += 1) {
    const px = toSvg(i, 0); const py = toSvg(0, i);
    svg.appendChild(svgEl('line', { x1: px.x, y1: PLOT.t, x2: px.x, y2: PLOT.h - PLOT.b, stroke: i === 0 ? '#181818' : '#E2DFD5', 'stroke-width': i === 0 ? 1.25 : 1 }));
    svg.appendChild(svgEl('line', { x1: PLOT.l, y1: py.y, x2: PLOT.w - PLOT.r, y2: py.y, stroke: i === 0 ? '#181818' : '#E2DFD5', 'stroke-width': i === 0 ? 1.25 : 1 }));
    const xt = svgEl('text', { x: px.x, y: PLOT.h - PLOT.b + 16, 'text-anchor': 'middle', fill: '#57554E', 'font-size': 10, 'font-family': 'monospace' }); xt.textContent = i; svg.appendChild(xt);
    const yt = svgEl('text', { x: PLOT.l - 10, y: py.y + 4, 'text-anchor': 'end', fill: '#57554E', 'font-size': 10, 'font-family': 'monospace' }); yt.textContent = i; svg.appendChild(yt);
  }
  const xl = svgEl('text', { x: PLOT.l + PLOT.iw / 2, y: PLOT.h - 10, 'text-anchor': 'middle', fill: '#181818', 'font-size': 10, 'font-family': 'monospace' }); xl.textContent = 'SUSPICIOUS LINKS (0 → 6)'; svg.appendChild(xl);
  const yl = svgEl('text', { x: 14, y: PLOT.t + PLOT.ih / 2, 'text-anchor': 'middle', fill: '#181818', 'font-size': 10, 'font-family': 'monospace', transform: `rotate(-90 14 ${PLOT.t + PLOT.ih / 2})` }); yl.textContent = 'URGENCY WORDS'; svg.appendChild(yl);

  const nIds = new Set();
  if (mystery && pred) {
    const mp = toSvg(mystery.links, mystery.urgency);
    pred.neighbours.forEach((n) => {
      nIds.add(n.id);
      const np = toSvg(n.links, n.urgency);
      svg.appendChild(svgEl('line', { x1: mp.x, y1: mp.y, x2: np.x, y2: np.y, stroke: n.label === 'normal' ? '#3157D5' : '#F07846', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }));
    });
  }

  dataset.forEach((d) => {
    const p = toSvg(d.links, d.urgency);
    const fill = d.label === 'normal' ? '#3157D5' : '#F07846';
    if (nIds.has(d.id)) svg.appendChild(svgEl('circle', { cx: p.x, cy: p.y, r: 12, fill: 'none', stroke: fill, 'stroke-width': 1.5 }));
    const c = svgEl('circle', { cx: p.x, cy: p.y, r: 7.5, fill, stroke: '#181818', 'stroke-width': 1.25 });
    const t = svgEl('title'); t.textContent = `"${d.subject}" (${d.label}) — Links ${d.links}, Urgency ${d.urgency}`;
    c.appendChild(t);
    if (onInspect) {
      c.style.cursor = 'pointer';
      c.addEventListener('mouseenter', () => onInspect(d));
      c.addEventListener('click', (e) => { e.stopPropagation(); onInspect(d); });
    }
    svg.appendChild(c);
  });

  if (mystery) {
    const mp = toSvg(mystery.links, mystery.urgency);
    const fill = pred ? (pred.winner === 'normal' ? '#3157D5' : '#F07846') : '#FBFAF5';
    svg.appendChild(svgEl('circle', { cx: mp.x, cy: mp.y, r: 11, fill, stroke: '#181818', 'stroke-width': 2, 'stroke-dasharray': pred ? 'none' : '3 2' }));
    const q = svgEl('text', { x: mp.x, y: mp.y + 4, 'text-anchor': 'middle', fill: pred ? '#fff' : '#181818', 'font-size': 12, 'font-weight': 700, 'font-family': 'serif' }); q.textContent = '?'; svg.appendChild(q);
  }
}

// =====================================================================
// CHAPTER 03: Email Spam Patterns (inspect dots + switch dataset size)
// =====================================================================
function initCh3() {
  const state = { data: EMAIL_SMALL_DATA.map((d) => ({ ...d })), mode: 'normal' };

  const inspect = (d) => {
    document.getElementById('ch3-email-subject').textContent = `“${d.subject}”`;
    document.getElementById('ch3-email-meta').textContent = `Label: ${d.label === 'normal' ? 'Normal' : 'Spam'} · Suspicious links: ${d.links} · Urgency words: ${d.urgency}`;
  };
  const render = () => drawEmailPlot('ch3-plot', state.data, null, null, inspect);

  const setSize = (isSmall) => {
    state.data = (isSmall ? EMAIL_SMALL_DATA : EMAIL_FULL_DATA).map((d) => ({ ...d }));
    document.getElementById('ch3-small').className = isSmall ? 'btn btn-sm btn-primary' : 'btn btn-sm btn-ghost';
    document.getElementById('ch3-full').className = isSmall ? 'btn btn-sm btn-ghost' : 'btn btn-sm btn-primary';
    inspect(state.data[0]);
    render();
  };

  document.getElementById('ch3-small').addEventListener('click', () => setSize(true));
  document.getElementById('ch3-full').addEventListener('click', () => setSize(false));
  document.querySelectorAll('[data-ch3-mode]').forEach((b) => {
    b.addEventListener('click', () => {
      state.mode = b.dataset.ch3Mode;
      document.querySelectorAll('[data-ch3-mode]').forEach((x) => x.classList.remove('is-active'));
      b.classList.add('is-active');
    });
  });
  document.getElementById('ch3-plot').addEventListener('click', (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const coords = toData((e.clientX - r.left) * (PLOT.w / r.width), (e.clientY - r.top) * (PLOT.h / r.height));
    const added = {
      id: `u-${Date.now()}`,
      subject: state.mode === 'normal' ? 'Custom normal email' : 'Custom spam email',
      label: state.mode,
      ...coords
    };
    state.data.push(added);
    inspect(added);
    render();
  });
  inspect(state.data[0]);
  render();
}

// =====================================================================
// CHAPTER 04: Email Prediction (k=3 & k=5, vote share explanation)
// =====================================================================
function initCh4() {
  const state = { mystery: { ...EMAIL_MYSTERY_PRESETS[0] }, guess: null, k: 3, asked: false };
  const askBtn = document.getElementById('ch4-ask');
  const wrap = document.getElementById('ch4-presets');

  const showPrediction = () => {
    const pred = predictKNN(state.mystery, EMAIL_FULL_DATA, state.k);
    const label = pred.winner === 'normal' ? 'Normal' : 'Spam';
    const match = state.guess === pred.winner ? 'Matches your guess!' : 'Different from your guess.';
    document.getElementById('ch4-out').textContent = `Result: ${label} · ${Math.max(pred.normalPct, pred.spamPct)}% vote share (${match})`;
    document.getElementById('ch4-npct').textContent = `${pred.votes.normal} / ${state.k} (${pred.normalPct}%)`;
    document.getElementById('ch4-spct').textContent = `${pred.votes.spam} / ${state.k} (${pred.spamPct}%)`;
    document.getElementById('ch4-nbar').style.width = `${pred.normalPct}%`;
    document.getElementById('ch4-sbar').style.width = `${pred.spamPct}%`;
    document.getElementById('ch4-why').textContent = `Vote share reflects the ${state.k} closest known emails (${pred.votes.spam} Spam, ${pred.votes.normal} Normal)—not a calibrated probability.`;
    drawEmailPlot('ch4-plot', EMAIL_FULL_DATA, state.mystery, pred);
  };

  const resetView = () => {
    state.guess = null;
    state.asked = false;
    askBtn.disabled = true;
    askBtn.textContent = 'Ask the machine (guess first)';
    document.getElementById('ch4-subject').textContent = `“${state.mystery.subject}”`;
    document.getElementById('ch4-info').textContent = `Suspicious links: ${state.mystery.links} · Urgency words: ${state.mystery.urgency}`;
    document.getElementById('ch4-out').textContent = 'Make a guess above to unlock the machine.';
    document.getElementById('ch4-npct').textContent = '—';
    document.getElementById('ch4-spct').textContent = '—';
    document.getElementById('ch4-nbar').style.width = '0%';
    document.getElementById('ch4-sbar').style.width = '0%';
    drawEmailPlot('ch4-plot', EMAIL_FULL_DATA, state.mystery, null);
  };

  EMAIL_MYSTERY_PRESETS.forEach((p) => {
    const chip = document.createElement('button');
    chip.type = 'button'; chip.className = 'chip'; chip.textContent = p.name;
    chip.addEventListener('click', () => { state.mystery = { ...p }; resetView(); });
    wrap.appendChild(chip);
  });

  document.querySelectorAll('[data-guess]').forEach((b) => {
    b.addEventListener('click', () => {
      state.guess = b.dataset.guess;
      askBtn.disabled = false;
      askBtn.textContent = 'Ask the machine';
      document.getElementById('ch4-out').textContent = `You guessed ${state.guess === 'normal' ? 'Normal' : 'Spam'}. Ready to ask the machine!`;
    });
  });

  document.querySelectorAll('[data-k]').forEach((b) => {
    b.addEventListener('click', () => {
      state.k = Number(b.dataset.k);
      document.querySelectorAll('[data-k]').forEach((x) => x.classList.remove('is-active'));
      b.classList.add('is-active');
      if (state.asked) showPrediction();
    });
  });

  askBtn.addEventListener('click', () => { state.asked = true; showPrediction(); });
  resetView();
}

// =====================================================================
// CHAPTER 05: Mislabelled Bank Statement Email (live 3-NN)
// =====================================================================
function initCh5() {
  const state = { data: CH5_EMAIL_DATA.map((d) => ({ ...d })) };
  const baseline = predictKNN(CH5_TEST_EMAIL, CH5_EMAIL_DATA, 3);

  const renderList = () => {
    const ul = document.getElementById('ch5-list');
    ul.innerHTML = '';
    state.data.forEach((d) => {
      const li = document.createElement('li');
      li.className = `fix-item${d.wrong ? ' is-wrong' : ''}`;
      li.innerHTML = `<span><strong>${d.subject}</strong><br><small class="mono">Links ${d.links} · Urgency ${d.urgency}</small></span><button type="button" class="fix-badge">${d.label}</button>`;
      li.querySelector('button').addEventListener('click', () => {
        d.label = d.label === 'normal' ? 'spam' : 'normal';
        d.wrong = d.id === 'm1' && d.label === 'spam';
        renderList();
      });
      ul.appendChild(li);
    });
  };

  const renderCompare = () => {
    document.getElementById('ch5-before-l').textContent = `${baseline.winner === 'spam' ? 'Spam' : 'Normal'} · ${Math.max(baseline.spamPct, baseline.normalPct)}% vote share`;
    document.getElementById('ch5-before-b').style.width = `${Math.max(baseline.spamPct, baseline.normalPct)}%`;

    const a = predictKNN(CH5_TEST_EMAIL, state.data, 3);
    const ok = a.winner === 'normal';
    document.getElementById('ch5-after-l').textContent = `${ok ? 'Normal' : 'Spam'} · ${Math.max(a.spamPct, a.normalPct)}% vote share`;
    const bar = document.getElementById('ch5-after-b');
    bar.style.width = `${Math.max(a.spamPct, a.normalPct)}%`;
    bar.classList.toggle('bar-blue', ok);
    bar.classList.toggle('bar-orange', !ok);
    document.getElementById('ch5-verdict').textContent = ok
      ? `Result: Normal (${a.votes.normal} Normal vs ${a.votes.spam} Spam). Correcting the stored bank statement example flipped the majority vote!`
      : `Result: Spam (${a.votes.spam} Spam vs ${a.votes.normal} Normal). Click the bank statement’s label to fix it from spam to normal, then run again.`;
  };

  document.getElementById('ch5-retrain').addEventListener('click', renderCompare);
  document.getElementById('ch5-reset').addEventListener('click', () => {
    state.data = CH5_EMAIL_DATA.map((d) => ({ ...d }));
    renderList();
    renderCompare();
  });
  renderList();
  renderCompare();
}

// =====================================================================
// CHAPTER 06: Artificial Neural Network (2 → 3 → 1 with sigmoid & pulse)
// =====================================================================
const sigmoid = (x) => 1 / (1 + Math.exp(-x));

function initCh6() {
  const sIn = document.getElementById('nn-size');
  const rIn = document.getElementById('nn-sour');
  const w1In = document.getElementById('nn-w1');
  const w2In = document.getElementById('nn-w2');

  const draw = () => {
    const x1 = Number(sIn.value); const x2 = Number(rIn.value);
    const w1 = Number(w1In.value); const w2 = Number(w2In.value);
    document.getElementById('nn-size-v').textContent = x1.toFixed(2);
    document.getElementById('nn-sour-v').textContent = x2.toFixed(2);
    document.getElementById('nn-w1-v').textContent = w1.toFixed(1);
    document.getElementById('nn-w2-v').textContent = w2.toFixed(1);

    const h1 = sigmoid(x1 * w1 + x2 * 0.6 - 0.6);
    const h2 = sigmoid(x1 * 0.5 + x2 * w2 - 0.7);
    const h3 = sigmoid(x1 * 0.8 + x2 * 0.8 - 0.9);
    const out = sigmoid(h1 * 1.3 + h2 * 1.3 + h3 * 1.0 - 1.6);
    const pct = Math.round(out * 100);
    document.getElementById('ch6-out').textContent = `Citrus score: ${pct}% (${pct >= 50 ? 'Citrus' : 'Berry'})`;

    const svg = document.getElementById('ch6-svg');
    svg.innerHTML = '';
    const ins = [{ x: 75, y: 82, l: 'Size', v: x1 }, { x: 75, y: 170, l: 'Sour', v: x2 }];
    const hid = [{ x: 230, y: 58, l: 'H-A', v: h1 }, { x: 230, y: 126, l: 'H-B', v: h2 }, { x: 230, y: 194, l: 'H-C', v: h3 }];
    const outN = { x: 385, y: 126, l: 'Output', v: out };
    const weights = [[w1, 0.5, 0.8], [0.6, w2, 0.8]];

    ins.forEach((n, i) => hid.forEach((h, j) => {
      const w = weights[i][j];
      svg.appendChild(svgEl('line', { x1: n.x, y1: n.y, x2: h.x, y2: h.y, stroke: w >= 0 ? '#3157D5' : '#F07846', 'stroke-width': Math.max(1, Math.abs(w) * 1.8), 'data-layer': 'l1' }));
    }));
    hid.forEach((h) => svg.appendChild(svgEl('line', { x1: h.x, y1: h.y, x2: outN.x, y2: outN.y, stroke: '#181818', 'stroke-width': 1.5 + h.v * 2, 'data-layer': 'l2' })));

    [...ins, ...hid, outN].forEach((n, idx) => {
      const layer = idx < 2 ? 'n0' : idx < 5 ? 'n1' : 'n2';
      svg.appendChild(svgEl('circle', { cx: n.x, cy: n.y, r: 22, fill: n.v >= 0.5 ? '#E6EBFA' : '#FCEBE3', stroke: '#181818', 'stroke-width': 1.5, 'data-node': layer }));
      const t = svgEl('text', { x: n.x, y: n.y + 4, 'text-anchor': 'middle', fill: '#181818', 'font-size': 11, 'font-family': 'monospace', 'font-weight': 700 }); t.textContent = n.v.toFixed(2); svg.appendChild(t);
      const lb = svgEl('text', { x: n.x, y: n.y + 37, 'text-anchor': 'middle', fill: '#57554E', 'font-size': 10, 'font-family': 'monospace' }); lb.textContent = n.l; svg.appendChild(lb);
    });
  };

  // Sequential pulse across input → hidden → output layers
  document.getElementById('ch6-pulse').addEventListener('click', () => {
    const svg = document.getElementById('ch6-svg');
    const flash = (sel, ms) => {
      setTimeout(() => {
        const els = svg.querySelectorAll(sel);
        els.forEach((el) => el.classList.add('pulse-active'));
        setTimeout(() => els.forEach((el) => el.classList.remove('pulse-active')), 280);
      }, ms);
    };
    flash('[data-node="n0"]', 0);
    flash('[data-layer="l1"]', 220);
    flash('[data-node="n1"]', 440);
    flash('[data-layer="l2"]', 660);
    flash('[data-node="n2"]', 880);
  });

  [sIn, rIn, w1In, w2In].forEach((el) => el.addEventListener('input', draw));
  draw();
}

// =====================================================================
// CHAPTER 07: Tokeniser, Next-Token Prediction & Generator
// =====================================================================
function simpleTokenize(text) {
  const raw = text.match(/[A-Za-z0-9]+|[^\sA-Za-z0-9]/g) || [];
  const tokens = [];
  raw.forEach((word) => {
    const m = word.match(/^(un|re)?([A-Za-z]+?)(ing|able|ed|s)?$/i);
    if (word.length > 7 && m && (m[1] || m[3])) {
      if (m[1]) tokens.push(m[1]);
      if (m[2]) tokens.push(m[2]);
      if (m[3]) tokens.push(m[3]);
    } else {
      tokens.push(word);
    }
  });
  return tokens;
}

const langCounts = { bi: {}, tri: {} };
CH7_CORPUS.forEach((s) => {
  const w = s.toLowerCase().split(/\s+/);
  for (let i = 0; i < w.length - 1; i++) {
    (langCounts.bi[w[i]] ||= {})[w[i + 1]] = (langCounts.bi[w[i]][w[i + 1]] || 0) + 1;
    if (i < w.length - 2) {
      const pair = `${w[i]} ${w[i + 1]}`;
      (langCounts.tri[pair] ||= {})[w[i + 2]] = (langCounts.tri[pair][w[i + 2]] || 0) + 1;
    }
  }
});

function predictNext(phrase) {
  const w = phrase.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!w.length) return { ctx: 'Type a phrase', results: [] };
  const pair = w.length >= 2 ? `${w[w.length - 2]} ${w[w.length - 1]}` : '';
  const table = langCounts.tri[pair] || langCounts.bi[w[w.length - 1]];
  if (!table) return { ctx: `No match for "${w[w.length - 1]}"`, results: [] };
  const ctx = langCounts.tri[pair] ? `Matched "${pair}"` : `Matched "${w[w.length - 1]}"`;
  const total = Object.values(table).reduce((a, b) => a + b, 0);
  const results = Object.entries(table)
    .map(([word, count]) => ({ word, count, total, pct: Math.round((count / total) * 100) }))
    .sort((a, b) => b.count - a.count || a.word.localeCompare(b.word));
  return { ctx, results };
}

function initCh7() {
  const tokIn = document.getElementById('ch7-tok-in');
  const renderTok = () => {
    const toks = simpleTokenize(tokIn.value);
    document.getElementById('ch7-tok-count').textContent = `${toks.length} tokens`;
    document.getElementById('ch7-tokens').innerHTML = toks.map((t, i) => `<span class="token-chip${i % 2 ? ' alt' : ''}">${t}</span>`).join('');
  };
  tokIn.addEventListener('input', renderTok);
  renderTok();

  const cList = document.getElementById('ch7-corpus');
  CH7_CORPUS.forEach((s) => { const li = document.createElement('li'); li.textContent = s; cList.appendChild(li); });

  const input = document.getElementById('ch7-in');
  const starters = document.getElementById('ch7-starters');
  CH7_STARTERS.forEach((st) => {
    const c = document.createElement('button'); c.type = 'button'; c.className = 'chip'; c.textContent = st;
    c.addEventListener('click', () => { input.value = st; renderBars(); });
    starters.appendChild(c);
  });

  const renderBars = () => {
    const { ctx, results } = predictNext(input.value);
    document.getElementById('ch7-ctx').textContent = ctx;
    const wrap = document.getElementById('ch7-bars');
    wrap.innerHTML = '';
    if (!results.length) {
      wrap.innerHTML = '<p class="hint">Word not in our 21-sentence demo. Try a starter phrase.</p>';
      return [];
    }
    results.slice(0, 5).forEach((item) => {
      const row = document.createElement('div'); row.className = 'bar-row';
      row.innerHTML = `<div class="compare-meta"><button type="button" class="word-btn">${item.word}</button><span class="stat">${item.pct}% (${item.count}/${item.total})</span></div><div class="bar-track"><div class="bar-fill"></div></div>`;
      row.querySelector('button').addEventListener('click', () => { input.value = `${input.value.trim()} ${item.word}`; renderBars(); });
      wrap.appendChild(row);
      requestAnimationFrame(() => { row.querySelector('.bar-fill').style.width = `${item.pct}%`; });
    });
    return results;
  };

  let autoTimer = null;
  const stepGenerate = () => {
    const prev = input.value.trim();
    const { results } = predictNext(prev);
    if (!results.length) return false;
    const total = results.reduce((s, r) => s + r.count, 0);
    let pick = Math.random() * total;
    let chosen = results[0].word;
    for (const r of results) { pick -= r.count; if (pick <= 0) { chosen = r.word; break; } }
    input.value = `${prev} ${chosen}`;
    document.getElementById('ch7-gen-log').textContent = `Context "${prev}" → chose "${chosen}" from [${results.map((r) => `${r.word} ${r.pct}%`).join(', ')}]`;
    renderBars();
    return true;
  };

  document.getElementById('ch7-predict').addEventListener('click', renderBars);
  document.getElementById('ch7-step').addEventListener('click', stepGenerate);
  document.getElementById('ch7-auto').addEventListener('click', () => {
    if (autoTimer) clearInterval(autoTimer);
    let n = 0;
    autoTimer = setInterval(() => { n += 1; if (!stepGenerate() || n >= 4) { clearInterval(autoTimer); autoTimer = null; } }, 450);
  });
  document.getElementById('ch7-reset').addEventListener('click', () => {
    if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
    input.value = 'the sun rises in the';
    document.getElementById('ch7-gen-log').textContent = 'Reset to starting context.';
    renderBars();
  });
  renderBars();
}

// =====================================================================
// CHAPTER 08: Bias Sorter (62% → 67% → 77%) & Hallucination Check
// =====================================================================
function fruitSvg(label, color) {
  const fill = color === 'red' ? '#F07846' : '#6FA35D';
  return label === 'apple'
    ? `<svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true"><path d="M20 11 C20 7,23 5,25 5" stroke="#181818" stroke-width="1.5" fill="none"/><ellipse cx="20" cy="23" rx="12" ry="11" fill="${fill}" stroke="#181818" stroke-width="1.25"/></svg>`
    : `<svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true"><path d="M20 8 C20 5,22 4,24 4" stroke="#181818" stroke-width="1.5" fill="none"/><path d="M20 8 C14 8,15 16,12 22 C8 29,13 35,20 35 C27 35,32 29,28 22 C25 16,26 8,20 8 Z" fill="${fill}" stroke="#181818" stroke-width="1.25"/></svg>`;
}

function predictFruit(target, dataset) {
  const near = dataset
    .map((d) => ({ ...d, w: 1 / (Math.hypot(target.colorScore - d.colorScore, target.shapeScore - d.shapeScore) + 0.12) }))
    .sort((a, b) => b.w - a.w)
    .slice(0, Math.min(5, dataset.length));
  let apple = 0; let pear = 0;
  near.forEach((n) => { n.label === 'apple' ? (apple += n.w) : (pear += n.w); });
  const applePct = Math.round((apple / (apple + pear)) * 100);
  const winner = applePct >= 50 ? 'apple' : 'pear';
  return { winner, pct: winner === 'apple' ? applePct : 100 - applePct };
}

function initCh8() {
  const base = CH8_UNBALANCED_DATA.map((d) => ({ ...d, isNew: false }));
  const baseline = predictFruit(CH8_TEST_ITEM, base);
  document.getElementById('ch8-test-svg').innerHTML = fruitSvg('apple', 'green');

  const setStage = (stage) => {
    ['ch8-s1', 'ch8-s2', 'ch8-s3'].forEach((id, i) => document.getElementById(id).classList.toggle('is-active', i + 1 === stage));
    const data = stage === 1
      ? base
      : stage === 2
        ? base.concat([{ ...CH8_COUNTEREXAMPLE, isNew: true }])
        : base.concat(CH8_BALANCED_ADDITIONS.map((d) => ({ ...d, isNew: true })));

    document.getElementById('ch8-count').textContent = `${data.length} examples`;
    document.getElementById('ch8-grid').innerHTML = data.map((d) => `<div class="fruit-card${d.isNew ? ' is-new' : ''}">${fruitSvg(d.label, d.color)}<span>${d.desc}</span></div>`).join('');
    document.getElementById('ch8-bias-note').textContent = stage === 1
      ? 'Stage 1: 6 red apples, 3 green pears, 0 green apples.'
      : stage === 2
        ? 'Stage 2: Added 1 green apple counterexample.'
        : 'Stage 3: Balanced with green apples and red pears.';

    const a = predictFruit(CH8_TEST_ITEM, data);
    const ok = a.winner === 'apple';
    document.getElementById('ch8-before-l').textContent = `${baseline.winner === 'apple' ? 'Apple' : 'Pear'} · ${baseline.pct}% · Wrong`;
    document.getElementById('ch8-after-l').textContent = `${ok ? 'Apple' : 'Pear'} · ${a.pct}% · ${ok ? 'Correct' : 'Wrong'}`;
    document.getElementById('ch8-before-b').style.width = `${baseline.pct}%`;
    const ab = document.getElementById('ch8-after-b');
    ab.style.width = `${a.pct}%`;
    ab.classList.toggle('bar-blue', ok);
    ab.classList.toggle('bar-orange', !ok);
    document.getElementById('ch8-verdict').textContent = ok
      ? 'Correct! Counterexamples broke the color-only shortcut.'
      : 'Wrong! Unbalanced data tricks the model into guessing Pear.';
  };

  document.getElementById('ch8-s1').addEventListener('click', () => setStage(1));
  document.getElementById('ch8-s2').addEventListener('click', () => setStage(2));
  document.getElementById('ch8-s3').addEventListener('click', () => setStage(3));
  setStage(1);

  // Experiment B: Plausible vs. True
  const hWord = document.getElementById('ch8-hword');
  const hFb = document.getElementById('ch8-hfeedback');
  const answer = (userSaidTrue) => {
    hWord.textContent = 'Canberra';
    hWord.classList.add('is-fixed');
    hFb.classList.remove('hidden');
    hFb.innerHTML = userSaidTrue
      ? '<strong>Sydney is incorrect—the capital is Canberra.</strong> Language models can output “Sydney” because it sounds plausible and appears constantly near “Australia.” Predicting likely text does not guarantee truth—this is an <em>AI hallucination</em>.'
      : '<strong>Good catch! Sydney is incorrect—Canberra is the capital.</strong> A language model can still guess “Sydney” because it sounds plausible. Generating likely words is not the same as checking facts.';
  };
  document.getElementById('ch8-true-btn').addEventListener('click', () => answer(true));
  document.getElementById('ch8-false-btn').addEventListener('click', () => answer(false));
}

// =====================================================================
// Multi-page Boot: initializes only the current page's interactive module
// =====================================================================
document.addEventListener('DOMContentLoaded', () => {
  const ch = document.body.dataset.chapter;
  if (ch) saveLast(ch);

  updateProgress();
  initQuizzes();
  renderRoadmapHub();

  if (ch === 'ch1' && document.getElementById('ch1-animals')) initCh1();
  if (ch === 'ch2' && document.getElementById('ch2-svg')) initCh2();
  if (ch === 'ch3' && document.getElementById('ch3-plot')) initCh3();
  if (ch === 'ch4' && document.getElementById('ch4-plot')) initCh4();
  if (ch === 'ch5' && document.getElementById('ch5-list')) initCh5();
  if (ch === 'ch6' && document.getElementById('ch6-svg')) initCh6();
  if (ch === 'ch7' && document.getElementById('ch7-tok-in')) initCh7();
  if (ch === 'ch8' && document.getElementById('ch8-grid')) initCh8();
});
