import { loadState, saveState, todayKey } from './store.js';

const state = loadState();
const tk = todayKey();
if (!state.history[tk]) state.history[tk] = 0;

function render() {
  const habitsEl = document.getElementById('habits');
  habitsEl.innerHTML = '';
  const doneSet = new Set(state.doneToday);
  state.habits.forEach((name, idx) => {
    const row = document.createElement('div');
    row.className = `habit${doneSet.has(name) ? ' done' : ''}`;
    row.innerHTML = `<span>${doneSet.has(name) ? '✓ ' : '○ '}${name}</span><button class="btn" data-del="${idx}">×</button>`;
    row.onclick = (e) => {
      if (e.target.dataset.del !== undefined) {
        state.habits.splice(idx, 1); state.doneToday = state.doneToday.filter((h) => h !== name);
      } else {
        if (doneSet.has(name)) state.doneToday = state.doneToday.filter((h) => h !== name);
        else state.doneToday.push(name);
      }
      const ratio = state.habits.length ? state.doneToday.length / state.habits.length : 0;
      state.history[tk] = Math.round(ratio * 4);
      saveState(state); render();
    };
    habitsEl.append(row);
  });

  document.getElementById('scoreLbl').textContent = `${state.doneToday.length} / ${state.habits.length} TODAY`;
  renderHeatmap();
}

function renderHeatmap() {
  const hm = document.getElementById('heatmap'); hm.innerHTML = '';
  const now = new Date();
  for (let i = 83; i >= 0; i--) {
    const d = new Date(now); d.setDate(d.getDate() - i);
    const k = d.toISOString().slice(0, 10);
    const lvl = state.history[k] || (i % 7 !== 0 && i % 5 === 0 ? 2 : i % 3 === 0 ? 1 : 0);
    const cell = document.createElement('div'); cell.className = `cell${lvl ? ` l${lvl}` : ''}`; cell.title = `${k}: level ${lvl}`;
    hm.append(cell);
  }
}

document.getElementById('addForm').onsubmit = (e) => {
  e.preventDefault();
  const inp = document.getElementById('habitInput');
  const val = inp.value.trim(); if (!val) return;
  state.habits.push(val); inp.value = ''; saveState(state); render();
};
render();
