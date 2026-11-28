const KEY = 'focus-grid.v2';
const DEFAULTS = {
  habits: [
    { name: 'Deep work session (90m)', cat: 'Build' },
    { name: 'Ship one clean commit', cat: 'Build' },
    { name: 'Read 20 pages', cat: 'Study' },
    { name: 'Evening walk', cat: 'Health' },
  ],
  doneToday: [],
  history: {},
};
export const todayKey = () => new Date().toISOString().slice(0, 10);
export function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (!raw || !Array.isArray(raw.habits)) return structuredClone(DEFAULTS);
    return raw;
  } catch { return structuredClone(DEFAULTS); }
}
export function saveState(state) { localStorage.setItem(KEY, JSON.stringify(state)); }
