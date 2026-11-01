const KEY = 'focus-grid.v1';
const DEFAULTS = {
  habits: ['Deep work block (90m)', 'Commit clean code', 'Study Japanese (20m)', 'Read 15 pages'],
  doneToday: [],
  history: {},
};
export const todayKey = () => new Date().toISOString().slice(0, 10);
export function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (!raw) return structuredClone(DEFAULTS);
    return { ...structuredClone(DEFAULTS), ...raw };
  } catch { return structuredClone(DEFAULTS); }
}
export function saveState(state) { localStorage.setItem(KEY, JSON.stringify(state)); }
