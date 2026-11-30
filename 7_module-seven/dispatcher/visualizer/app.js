import { DISPATCHERS, WORK_CAPACITY, createProcessList } from "./sim.js";

const board = document.getElementById("board");
const playBtn = document.getElementById("play");
const stepBtn = document.getElementById("step");
const resetBtn = document.getElementById("reset");
const speedInput = document.getElementById("speed");
const speedVal = document.getElementById("speedVal");
const tickEl = document.getElementById("tick");

const MAX_WORK = Math.max(...createProcessList().map((p) => p.total));
const hue = (id) => (id * 137.5) % 360; // golden-angle spread so neighbours differ
const color = (id, l = 55) => `hsl(${hue(id)} 70% ${l}%)`;

let tick = 0;
let timer = null;
let lanes = [];

function build() {
  board.innerHTML = "";
  tick = 0;
  tickEl.textContent = "0";
  lanes = DISPATCHERS.map((d) => {
    const list = createProcessList();
    const all = list.map((p) => ({ ...p })); // stable display copy, original order
    const col = document.createElement("section");
    col.className = "col";
    col.innerHTML = `
      <h2>${d.name} <span class="status">${list.length} left</span></h2>
      <p class="blurb">${d.blurb}</p>
      <div class="meter-label"><span>Capacity used this tick</span><span class="used">0 / ${WORK_CAPACITY}</span></div>
      <div class="meter"></div>
      <div class="rows"></div>`;
    const rowsEl = col.querySelector(".rows");
    const rowEls = new Map();
    for (const p of all) {
      const row = document.createElement("div");
      row.className = "row";
      row.innerHTML = `
        <span class="name" title="${p.name}">${p.name}</span>
        <span class="prio" title="priority ${p.priority}">${"●".repeat(p.priority)}</span>
        <div class="bar"><div class="rem"></div><div class="slice"></div></div>
        <span class="num"></span>`;
      row.querySelector(".rem").style.background = color(p.id);
      row.querySelector(".slice").style.background = color(p.id, 50);
      rowsEl.appendChild(row);
      rowEls.set(p.id, row);
    }
    board.appendChild(col);
    const lane = { d, list, col, rowEls, finishedAt: null, doneAt: new Map() };
    render(lane, new Map());
    return lane;
  });
}

function render(lane, worked) {
  const alive = new Map(lane.list.map((p) => [p.id, p]));
  for (const [id, row] of lane.rowEls) {
    const p = alive.get(id);
    const spent = worked.get(id) || 0;
    const remaining = p ? p.workload : 0;
    const total = row._total ?? (row._total = (p ? p.total : 0));
    const rem = row.querySelector(".rem");
    const slice = row.querySelector(".slice");
    const num = row.querySelector(".num");

    rem.style.width = `${((p ? remaining : total) / MAX_WORK) * 100}%`;
    slice.style.left = `${(remaining / MAX_WORK) * 100}%`;
    slice.style.width = `${(spent / MAX_WORK) * 100}%`;

    row.classList.toggle("active", spent > 0);
    if (!p) {
      if (!lane.doneAt.has(id)) lane.doneAt.set(id, tick);
      row.classList.add("done");
      num.textContent = `✓ t${lane.doneAt.get(id)}`;
      if (spent === 0) slice.style.width = "0";
    } else {
      num.textContent = `${remaining}/${p.total}`;
    }
  }

  // capacity meter
  const meter = lane.col.querySelector(".meter");
  meter.innerHTML = "";
  let used = 0;
  for (const [id, spent] of worked) {
    if (!spent) continue;
    used += spent;
    const seg = document.createElement("span");
    seg.style.width = `${(spent / WORK_CAPACITY) * 100}%`;
    seg.style.background = color(id, 50);
    seg.title = `${lane.rowEls.get(id).querySelector(".name").textContent}: ${spent}`;
    meter.appendChild(seg);
  }
  lane.col.querySelector(".used").textContent = `${used} / ${WORK_CAPACITY}`;

  const status = lane.col.querySelector(".status");
  if (lane.list.length === 0) {
    if (lane.finishedAt === null) lane.finishedAt = tick;
    status.textContent = `all done at tick ${lane.finishedAt}`;
    status.classList.add("finished");
  } else {
    status.textContent = `${lane.list.length} left`;
  }
}

function step() {
  if (lanes.every((l) => l.list.length === 0)) {
    stop();
    return;
  }
  tick++;
  tickEl.textContent = tick;
  for (const lane of lanes) {
    const worked = lane.list.length ? lane.d.step(lane.list) : new Map();
    render(lane, worked);
  }
  if (lanes.every((l) => l.list.length === 0)) stop();
}

function play() {
  if (timer) return stop();
  if (lanes.every((l) => l.list.length === 0)) build();
  timer = setInterval(step, Number(speedInput.value));
  playBtn.textContent = "Pause";
}

function stop() {
  clearInterval(timer);
  timer = null;
  playBtn.textContent = "Play";
}

playBtn.addEventListener("click", play);
stepBtn.addEventListener("click", () => { stop(); step(); });
resetBtn.addEventListener("click", () => { stop(); build(); });
speedInput.addEventListener("input", () => {
  speedVal.textContent = `${speedInput.value} ms`;
  if (timer) { clearInterval(timer); timer = setInterval(step, Number(speedInput.value)); }
});

build();
