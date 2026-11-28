import { loadState, saveState, todayKey } from './store.js';

const CIRC = 2 * Math.PI * 26;
const CATS = ['All', 'Build', 'Study', 'Health'];
const state = loadState();
const tk = todayKey();
let activeCat = 'All';

document.getElementById('dateLbl').textContent = new Date().toLocaleDateString('en-US', {
  weekday: 'long', month: 'long', day: 'numeric',
});

function renderFilters() {
  const wrap = document.getElementById('catFilters');
  wrap.innerHTML = '';
  CATS.forEach((cat) => {
    const b = document.createElement('button');
    b.className = `pill${cat === activeCat ? ' active' : ''}`;
    b.textContent = cat;
    b.onclick = () => { activeCat = cat; render(); };
    wrap.append(b);
  });
}

function render() {
  renderFilters();
  const doneSet = new Set(state.doneToday);
  const el = document.getElementById('habits');
  el.innerHTML = '';

  state.habits.forEach((h, idx) => {
    if (activeCat !== 'All' && h.cat !== activeCat) return;
    const isDone = doneSet.has(h.name);
    const row = document.createElement('div');
    row.className = `habit${isDone ? ' done' : ''}`;
    row.innerHTML = `
      <div class="habit-left">
        <span class="check">${isDone ? '✓' : ''}</span>
        <span class="habit-name">${h.name}</span>
      </div>
      <div style="display:flex;align-items:center;gap:6px">
        <span class="cat-tag">${h.cat}</span>
        <button class="del-btn" data-del="${idx}" title="Remove">×</button>
      </div>`;
    row.onclick = (e) => {
      if (e.target.dataset.del !== undefined) {
        state.habits.splice(idx, 1);
        state.doneToday = state.doneToday.filter((n) => n !== h.name);
      } else {
        if (isDone) state.doneToday = state.doneToday.filter((n) => n !== h.name);
        else state.doneToday.push(h.name);
      }
      const ratio = state.habits.length ? state.doneToday.length / state.habits.length : 0;
      state.history[tk] = Math.round(ratio * 4);
      saveState(state); render();
    };
    el.append(row);
  });

  const total = state.habits.length;
  const done = state.doneToday.length;
  const ratio = total ? done / total : 0;
  document.getElementById('scoreLbl').textContent = `${done}/${total}`;
  document.getElementById('ringFg').style.strokeDashoffset = String(CIRC * (1 - ratio));
  const activeDays = Object.values(state.history).filter((v) => v > 0).length;
  document.getElementById('streakLbl').textContent = `${activeDays}d logged`;

  const hm = document.getElementById('heatmap');
  hm.innerHTML = '';
  const now = new Date();
  for (let i = 83; i >= 0; i--) {
    const d = new Date(now); d.setDate(d.getDate() - i);
    const k = d.toISOString().slice(0, 10);
    const lvl = state.history[k] || 0;
    const cell = document.createElement('div');
    cell.className = `cell${lvl ? ` l${lvl}` : ''}`;
    cell.title = `${k}: ${lvl}/4`;
    hm.append(cell);
  }
}

document.getElementById('addForm').onsubmit = (e) => {
  e.preventDefault();
  const inp = document.getElementById('habitInput');
  const cat = document.getElementById('catSelect').value;
  const val = inp.value.trim();
  if (!val || state.habits.some((h) => h.name === val)) return;
  state.habits.push({ name: val, cat });
  inp.value = ''; saveState(state); render();
};
render();
