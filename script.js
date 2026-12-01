// Renders the dashboard from data.js. Weekly updates should only touch data.js.
const charts = {};
const BRANDS = {
  bug: { name: 'Bugaboo',   color: '#e63946' },
  joo: { name: 'Joolz',     color: '#6366f1' },
  art: { name: 'Artipoppe', color: '#f59e0b' },
};
const BRAND_KEY = { Bugaboo: 'bug', Joolz: 'joo', Artipoppe: 'art' };
const GRID = '#f0f0f0';
const STORE_KEY = 'bsl-actions-v1';

const cur = HISTORY[HISTORY.length - 1];
const prev = HISTORY[HISTORY.length - 2];

function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function weeksOpen(since) { return Math.max(0, Math.round((new Date(DASH.weekEnding) - new Date(since)) / 6048e5)); }
function fmtDelta(d, digits) {
  if (d === null || isNaN(d) || Math.abs(d) < 1e-9) return '<span class="d-flat">→ no change</span>';
  const cls = d > 0 ? 'd-up' : 'd-down';
  return `<span class="${cls}">${d > 0 ? '▲ +' : '▼ '}${d.toFixed(digits)}</span>`;
}
function loadState() { try { return JSON.parse(localStorage.getItem(STORE_KEY) || '{}'); } catch (e) { return {}; } }
function saveState(s) { try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch (e) { /* storage unavailable */ } }

// ── Navigation ──
function showPage(id, tabEl) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  const page = document.getElementById('page-' + id);
  if (page) page.classList.add('active');
  if (tabEl) tabEl.classList.add('active');
  const draw = {
    overview: drawOverviewCharts, bugaboo: () => drawBrandChart('bug'), joolz: () => drawBrandChart('joo'),
    artipoppe: () => drawBrandChart('art'), compare: drawCompareChart,
    'comp-strollers': drawCompStrollerChart, 'comp-carriers': drawCompCarrierChart,
  }[id];
  if (draw) draw();
}

document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.tab[data-page]').forEach(tab => tab.addEventListener('click', () => showPage(tab.dataset.page, tab)));
  document.addEventListener('click', e => {
    const link = e.target.closest('.goto-tab');
    if (!link) return;
    e.preventDefault();
    showPage(link.dataset.page, document.querySelector('.tab[data-page="' + link.dataset.page + '"]'));
    window.scrollTo(0, 0);
  });
  renderHeader();
  renderOverviewKPIs();
  ['bug', 'joo', 'art'].forEach(renderBrandKPIs);
  renderChanges('changes-all', null);
  ['Bugaboo', 'Joolz', 'Artipoppe'].forEach(b => renderChanges('changes-' + BRAND_KEY[b], b));
  document.querySelectorAll('.no-change-line').forEach(el => { el.textContent = 'Checked, no change: ' + NO_CHANGE; });
  document.querySelectorAll('.comp-note').forEach(el => { el.textContent = COMP_CHANGES[el.dataset.key] || 'Nothing moved this week.'; });
  renderActions();
  renderLegal();
  drawOverviewCharts();
});

// ── Header ──
function renderHeader() {
  const sub = document.getElementById('week-sub');
  if (sub) sub.innerHTML = `Bugaboo · Joolz · Artipoppe &nbsp;|&nbsp; Week ending ${esc(DASH.weekLabel)} <span style="opacity:.7;">(${esc(DASH.covers)})</span>`;
  const st = loadState();
  const p1 = ACTIONS.filter(a => a.priority === 'P1' && (st[a.id] || a.status) !== 'done').length;
  const pills = document.getElementById('header-pills');
  if (pills) pills.innerHTML = `<span class="pill live">● ${CHANGES.length} changes this week</span><span class="pill warn">${p1} priority-1 CX actions open</span>`;
  const badge = document.getElementById('action-count');
  if (badge) badge.textContent = p1;
}

// ── KPIs ──
function kpiTile(label, value, valueCls, deltaHtml, sub) {
  return `<div class="kpi"><div class="label">${label}</div><div class="value ${valueCls}">${value}</div><div class="delta">${deltaHtml}${sub ? ' · ' + sub : ''}</div></div>`;
}
function tpClass(v) { return v === null ? '' : v >= 4 ? 'pos' : v >= 3.5 ? 'warn' : 'neg'; }
function sentClass(v) { return v >= 0.4 ? 'pos' : v >= 0.05 ? 'warn' : 'neg'; }

function renderOverviewKPIs() {
  const el = document.getElementById('kpi-overview');
  if (!el) return;
  let html = '';
  ['bug', 'joo', 'art'].forEach(k => {
    const c = cur[k], p = prev[k];
    html += `<div class="kpi brand-kpi" style="border-top:3px solid ${BRANDS[k].color}">
      <div class="label">${BRANDS[k].name}</div>
      <div class="kpi-pair">
        <div><div class="value ${tpClass(c.tp)}">${c.tp !== null ? c.tp.toFixed(1) + '<span class="unit">★</span>' : '—'}</div><div class="delta">Trustpilot ${p.tp !== null && c.tp !== null ? fmtDelta(c.tp - p.tp, 1) : ''}</div></div>
        <div><div class="value ${sentClass(c.sent)}">${c.sent > 0 ? '+' : ''}${c.sent.toFixed(2)}</div><div class="delta">Sentiment ${fmtDelta(c.sent - p.sent, 2)}</div></div>
      </div></div>`;
  });
  const st = loadState();
  const open = ACTIONS.filter(a => (st[a.id] || a.status) !== 'done');
  const p1 = open.filter(a => a.priority === 'P1').length;
  html += `<div class="kpi"><div class="label">Open CX actions</div><div class="value neg">${p1} <span class="unit">P1</span></div><div class="delta">${open.length} open in total · <a href="#" class="goto-tab" data-page="actions">see the Action Plan →</a></div></div>`;
  el.innerHTML = html;
}

function renderBrandKPIs(k) {
  const el = document.getElementById('kpi-' + k);
  if (!el) return;
  const c = cur[k], p = prev[k];
  const name = BRANDS[k].name;
  const open = ACTIONS.filter(a => a.brand === name && (loadState()[a.id] || a.status) !== 'done');
  const revDelta = c.rev !== null && p.rev !== null ? c.rev - p.rev : null;
  el.innerHTML =
    kpiTile('Trustpilot', c.tp !== null ? c.tp.toFixed(1) + '★' : '—', tpClass(c.tp), p.tp !== null && c.tp !== null ? fmtDelta(c.tp - p.tp, 1) : '', 'vs last week') +
    kpiTile('Sentiment', (c.sent > 0 ? '+' : '') + c.sent.toFixed(2), sentClass(c.sent), fmtDelta(c.sent - p.sent, 2), 'vs last week') +
    kpiTile('Trustpilot reviews', c.rev !== null ? c.rev.toLocaleString('en-GB') : '—', '', revDelta === null ? '' : (revDelta === 0 ? '<span class="d-flat">→ +0</span>' : `<span class="d-up">+${revDelta}</span>`), 'this week') +
    kpiTile('Open CX actions', open.length, open.some(a => a.priority === 'P1') ? 'neg' : 'warn', `${open.filter(a => a.priority === 'P1').length} at P1`, '<a href="#" class="goto-tab" data-page="actions">view →</a>');
}

// ── What changed ──
function renderChanges(id, brand) {
  const el = document.getElementById(id);
  if (!el) return;
  const list = brand ? CHANGES.filter(c => c.brand === brand || (brand !== 'Joolz' && c.brand === 'Group')) : CHANGES;
  if (!list.length) { el.innerHTML = '<div class="empty">Nothing moved for this brand this week.</div>'; return; }
  el.innerHTML = list.map(c => {
    const icon = c.impact === 'pos' ? '▲' : c.impact === 'neg' ? '▼' : '●';
    const k = BRAND_KEY[c.brand];
    const tag = brand ? '' : `<span class="chg-brand" style="color:${k ? BRANDS[k].color : '#555'}">${esc(c.brand)}</span>`;
    const title = c.url ? `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.title)}</a>` : esc(c.title);
    return `<div class="chg chg-${c.impact}"><span class="chg-icon">${icon}</span><div>${tag}<div class="chg-title">${title}</div><div class="chg-detail">${esc(c.detail)}</div></div></div>`;
  }).join('');
}

// ── Action plan ──
let actionFilter = 'All';
function renderActions() {
  const el = document.getElementById('action-list');
  if (!el) return;
  const st = loadState();
  const order = { P1: 0, P2: 1, P3: 2 };
  const items = ACTIONS.slice()
    .filter(a => actionFilter === 'All' || a.brand === actionFilter)
    .sort((a, b) => ((st[a.id] || a.status) === 'done') - ((st[b.id] || b.status) === 'done') || order[a.priority] - order[b.priority] || weeksOpen(b.since) - weeksOpen(a.since));
  el.innerHTML = items.map(a => {
    const status = st[a.id] || a.status;
    const w = weeksOpen(a.since);
    const k = BRAND_KEY[a.brand];
    const age = w === 0 ? '<span class="age new">New this week</span>' : `<span class="age ${w >= 8 ? 'old' : ''}">${w} wk${w === 1 ? '' : 's'} open</span>`;
    return `<label class="act ${status === 'done' ? 'done' : ''}">
      <input type="checkbox" data-id="${a.id}" ${status === 'done' ? 'checked' : ''}>
      <span class="prio prio-${a.priority}">${a.priority}</span>
      <div class="act-body">
        <div class="act-task">${esc(a.task)}</div>
        <div class="act-why">${esc(a.why)}</div>
        <div class="act-meta"><span class="act-brand" style="color:${k ? BRANDS[k].color : '#555'}">${esc(a.brand)}</span> · Moves: ${esc(a.lever)} · ${age}</div>
      </div></label>`;
  }).join('');
  el.querySelectorAll('input[type=checkbox]').forEach(cb => cb.addEventListener('change', () => {
    const s = loadState();
    s[cb.dataset.id] = cb.checked ? 'done' : 'open';
    saveState(s);
    renderActions(); renderHeader(); renderOverviewKPIs(); ['bug', 'joo', 'art'].forEach(renderBrandKPIs);
    if (charts.focus) { charts.focus.destroy(); charts.focus = null; drawFocusChart(); }
  }));
  const all = ACTIONS.length, done = ACTIONS.filter(a => (st[a.id] || a.status) === 'done').length;
  const prog = document.getElementById('action-progress');
  if (prog) prog.innerHTML = `<div class="prog-bar"><div class="prog-fill" style="width:${Math.round(done / all * 100)}%"></div></div><div class="text-sm">${done} of ${all} done · ticks are saved in this browser only</div>`;
  const filters = document.getElementById('action-filters');
  if (filters && !filters.dataset.ready) {
    filters.dataset.ready = '1';
    ['All', 'Joolz', 'Bugaboo', 'Artipoppe', 'Group'].forEach(b => {
      const btn = document.createElement('button');
      btn.textContent = b; btn.className = 'filter-btn' + (b === 'All' ? ' on' : '');
      btn.addEventListener('click', () => { actionFilter = b; filters.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === btn)); renderActions(); });
      filters.appendChild(btn);
    });
  }
}

// ── Legal tracker ──
function renderLegal() {
  const el = document.getElementById('legal-tracker');
  if (!el) return;
  el.innerHTML = `<table><thead><tr><th>Matter</th><th>Brand</th><th>Status</th><th>Last real change</th><th>This week</th></tr></thead><tbody>` +
    LEGAL.map(l => `<tr class="${l.changedThisWeek ? 'row-changed' : ''}"><td class="bold">${esc(l.matter)}</td><td>${esc(l.brand)}</td><td>${esc(l.status)}</td><td>${esc(l.lastChange)}</td><td>${l.changedThisWeek ? '<span class="d-up">● Changed</span> ' : '<span class="d-flat">No change</span> '}<div class="text-sm">${esc(l.note)}</div></td></tr>`).join('') +
    `</tbody></table>`;
}

// ── Charts ──
const weeks = HISTORY.map(h => h.week);
function lineDS(k, field) {
  return { label: BRANDS[k].name, data: HISTORY.map(h => h[k][field]), borderColor: BRANDS[k].color, backgroundColor: BRANDS[k].color,
    borderWidth: 2, pointRadius: 2.5, pointHoverRadius: 5, tension: 0.25, spanGaps: true };
}
const baseOpts = (yTitle, min, max) => ({
  responsive: true, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false },
  plugins: { legend: { position: 'top', align: 'end', labels: { boxWidth: 10, boxHeight: 10, font: { size: 11 } } } },
  scales: {
    y: { min, max, grid: { color: GRID }, ticks: { font: { size: 11 } }, title: { display: !!yTitle, text: yTitle, font: { size: 11 }, color: '#888' } },
    x: { grid: { display: false }, ticks: { font: { size: 11 }, maxRotation: 0, autoSkip: true } },
  },
});

function drawOverviewCharts() {
  const s = document.getElementById('sentTrend');
  if (s && !charts.sent) {
    const o = baseOpts('Sentiment (−1 to +1)', -0.2, 0.8);
    o.plugins.annotationZero = true;
    charts.sent = new Chart(s, { type: 'line', data: { labels: weeks, datasets: ['bug', 'joo', 'art'].map(k => lineDS(k, 'sent')) }, options: o });
  }
  const t = document.getElementById('tpTrend');
  if (t && !charts.tp) charts.tp = new Chart(t, { type: 'line', data: { labels: weeks, datasets: ['bug', 'joo', 'art'].map(k => lineDS(k, 'tp')) }, options: baseOpts('Trustpilot ★', 2.5, 4.5) });
  drawFocusChart();
}

function drawFocusChart() {
  const f = document.getElementById('focusChart');
  if (!f || charts.focus) return;
  const st = loadState();
  const open = ACTIONS.filter(a => a.priority !== 'P3' && (st[a.id] || a.status) !== 'done')
    .sort((a, b) => weeksOpen(b.since) - weeksOpen(a.since)).slice(0, 8);
  const short = a => a.task.replace(/ —.*$/, '').replace(/\s*\(.*?\)\s*/g, ' ').trim();
  const labels = open.map(a => { const t = short(a); return t.length > 46 ? t.slice(0, 44) + '…' : t; });
  const colors = open.map(a => BRANDS[BRAND_KEY[a.brand]] ? BRANDS[BRAND_KEY[a.brand]].color : '#888');
  charts.focus = new Chart(f, {
    type: 'bar',
    data: { labels, datasets: [{ label: 'Weeks open', data: open.map(a => Math.max(weeksOpen(a.since), 0.3)), backgroundColor: colors.map(c => c + 'cc'), borderColor: colors, borderWidth: 1, borderRadius: 4 }] },
    options: {
      indexAxis: 'y', responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { callbacks: { title: i => open[i[0].dataIndex].task, label: i => ` ${open[i.dataIndex].priority} · ${open[i.dataIndex].brand} · ${weeksOpen(open[i.dataIndex].since)} weeks open` } } },
      scales: { x: { grid: { color: GRID }, ticks: { font: { size: 11 } }, title: { display: true, text: 'Weeks since first flagged', font: { size: 11 }, color: '#888' } }, y: { grid: { display: false }, ticks: { font: { size: 11 } } } },
    },
  });
}

function drawBrandChart(k) {
  const el = document.getElementById('trend-' + k);
  if (!el || charts['b' + k]) return;
  const o = baseOpts('', undefined, undefined);
  o.scales = {
    y: { position: 'left', min: -0.2, max: 0.8, grid: { color: GRID }, ticks: { font: { size: 11 } }, title: { display: true, text: 'Sentiment', font: { size: 11 }, color: '#888' } },
    y2: { position: 'right', min: 2.5, max: 4.5, grid: { display: false }, ticks: { font: { size: 11 } }, title: { display: true, text: 'Trustpilot ★', font: { size: 11 }, color: '#888' } },
    x: { grid: { display: false }, ticks: { font: { size: 11 }, maxRotation: 0, autoSkip: true } },
  };
  const sent = lineDS(k, 'sent'); sent.label = 'Sentiment'; sent.yAxisID = 'y';
  const tp = lineDS(k, 'tp'); tp.label = 'Trustpilot ★'; tp.yAxisID = 'y2'; tp.borderDash = [5, 4]; tp.borderColor = '#64748b'; tp.backgroundColor = '#64748b';
  charts['b' + k] = new Chart(el, { type: 'line', data: { labels: weeks, datasets: [sent, tp] }, options: o });
}

function drawCompareChart() {
  const ctx = document.getElementById('compareChart');
  if (!ctx || charts.compare) return;
  const ks = ['bug', 'joo', 'art'];
  charts.compare = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ks.map(k => BRANDS[k].name),
      datasets: [
        { label: 'Trustpilot (/5)', data: ks.map(k => cur[k].tp), backgroundColor: ks.map(k => BRANDS[k].color + '33'), borderColor: ks.map(k => BRANDS[k].color), borderWidth: 2, borderRadius: 4, yAxisID: 'y1' },
        { label: 'Sentiment', data: ks.map(k => cur[k].sent), backgroundColor: ks.map(k => BRANDS[k].color + 'aa'), borderColor: ks.map(k => BRANDS[k].color), borderWidth: 2, borderRadius: 4, yAxisID: 'y2' },
      ],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position: 'top', labels: { font: { size: 11 } } } },
      scales: {
        y1: { position: 'left', min: 0, max: 5, title: { display: true, text: 'Trustpilot ★', font: { size: 11 } }, grid: { color: GRID } },
        y2: { position: 'right', min: -0.2, max: 1, title: { display: true, text: 'Sentiment (−1 to +1)', font: { size: 11 } }, grid: { display: false } },
        x: { grid: { display: false } },
      },
    },
  });
}

function compBar(id, key, src, highlight, min) {
  const ctx = document.getElementById(id);
  if (!ctx || charts[key]) return;
  const colors = src.labels.map(l => l === 'Bugaboo' ? BRANDS.bug.color : l === 'Joolz' ? BRANDS.joo.color : l === 'Artipoppe' ? BRANDS.art.color : '#94a3b8');
  charts[key] = new Chart(ctx, {
    type: 'bar',
    data: { labels: src.labels, datasets: [{ label: 'Sentiment', data: src.data, backgroundColor: colors.map(c => c + 'cc'), borderColor: colors, borderWidth: 1, borderRadius: 6 }] },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => ` Sentiment: ${c.raw.toFixed(2)}` } } },
      scales: { y: { min, max: 1, grid: { color: GRID }, ticks: { font: { size: 11 } }, title: { display: true, text: 'Sentiment', font: { size: 11 }, color: '#888' } }, x: { grid: { display: false }, ticks: { font: { size: 11 } } } },
    },
  });
}
function drawCompStrollerChart() { compBar('compStrollerChart', 'compStroller', COMP_STROLLERS, null, -0.2); }
function drawCompCarrierChart() { compBar('compCarrierChart', 'compCarrier', COMP_CARRIERS, null, 0); }
