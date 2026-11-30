// Corrected ports of FIFO / LIFO / BAL from ../dispatcher.js.
// Each step function mutates the list for one clock tick and returns
// a Map of process id -> work units spent on it this tick.

export const WORK_CAPACITY = 200;

const SEED = [
  ["spotify", 50, 3],
  ["chrome", 80, 4],
  ["discord", 30, 3],
  ["vscode", 60, 5],
  ["steam", 45, 2],
  ["explorer", 15, 5],
  ["antivirus", 40, 4],
  ["slack", 25, 2],
  ["terminal", 10, 5],
  ["photoshop", 120, 3],
  ["unity", 150, 4],
  ["obs", 70, 3],
  ["teams", 35, 2],
  ["node", 20, 4],
  ["backup", 90, 1],
  ["printer-spooler", 5, 1],
  ["minecraft", 110, 3],
  ["outlook", 30, 2],
  ["updater", 55, 1],
  ["notepad", 5, 2],
];

export function createProcessList() {
  return SEED.map(([name, workload, priority], id) => ({
    id,
    name,
    workload,
    total: workload,
    priority,
    status: "wait",
  }));
}

// Spend capacity walking the list in `order` (array of indices).
function sequential(list, order) {
  const worked = new Map();
  let cap = WORK_CAPACITY;
  for (const i of order) {
    if (cap <= 0) break;
    const p = list[i];
    const spend = Math.min(cap, p.workload);
    p.workload -= spend;
    cap -= spend;
    worked.set(p.id, spend);
    p.status = p.workload === 0 ? "done" : "wait";
  }
  return worked;
}

export function fifo(list) {
  const worked = sequential(list, list.map((_, i) => i));
  removeDone(list);
  return worked;
}

export function lifo(list) {
  const worked = sequential(list, list.map((_, i) => list.length - 1 - i));
  removeDone(list);
  return worked;
}

export function bal(list) {
  const worked = new Map();
  const totalPrio = list.reduce((s, p) => s + p.priority, 0);
  for (const p of list) {
    const allocated = Math.max(1, Math.floor((p.priority / totalPrio) * WORK_CAPACITY));
    const spend = Math.min(allocated, p.workload);
    p.workload -= spend;
    worked.set(p.id, spend);
    p.status = p.workload === 0 ? "done" : "wait";
  }
  removeDone(list);
  return worked;
}

function removeDone(list) {
  for (let i = list.length - 1; i >= 0; i--) {
    if (list[i].status === "done") list.splice(i, 1);
  }
}

export const DISPATCHERS = [
  { key: "fifo", name: "FIFO", blurb: "First in, first out — front of the queue gets all the capacity it needs.", step: fifo },
  { key: "lifo", name: "LIFO", blurb: "Last in, first out — newest process is served first.", step: lifo },
  { key: "bal", name: "BAL", blurb: "Balanced — capacity split across every process by priority.", step: bal },
];
