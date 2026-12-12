import { describe, expect, it } from "vitest";
import { WORK_CAPACITY, bal, createProcessList, fifo, lifo } from "../visualizer/sim.js";

const sum = (worked) => [...worked.values()].reduce((a, b) => a + b, 0);
const proc = (id, workload, priority = 1) => ({ id, name: `p${id}`, workload, total: workload, priority, status: "wait" });

describe("fifo", () => {
  it("serves the front of the queue first and never exceeds capacity", () => {
    const list = createProcessList();
    const worked = fifo(list);
    expect(sum(worked)).toBe(WORK_CAPACITY);
    // spotify (50) + chrome (80) + discord (30) finish, vscode gets the last 40
    expect(list[0].name).toBe("vscode");
    expect(list[0].workload).toBe(20);
  });

  it("removes finished processes and keeps unfinished ones", () => {
    const list = [proc(0, 150), proc(1, 100)];
    fifo(list);
    expect(list.map((p) => [p.id, p.workload])).toEqual([[1, 50]]);
  });
});

describe("lifo", () => {
  it("serves the newest process first", () => {
    const list = [proc(0, 100), proc(1, 30), proc(2, 250)];
    const worked = lifo(list);
    expect(worked.get(2)).toBe(WORK_CAPACITY);
    expect(worked.has(0)).toBe(false);
    expect(list.map((p) => p.workload)).toEqual([100, 30, 50]);
  });
});

describe("bal", () => {
  it("splits capacity by priority", () => {
    const list = [proc(0, 1000, 3), proc(1, 1000, 1)];
    const worked = bal(list);
    expect(worked.get(0)).toBe(150);
    expect(worked.get(1)).toBe(50);
  });

  it("gives every process at least one unit so low priority work cannot starve", () => {
    const list = [proc(0, 1000, 1000), proc(1, 5, 1)];
    expect(bal(list).get(1)).toBe(1);
  });
});

describe("all dispatchers", () => {
  it.each([fifo, lifo, bal])("%o finishes the seed workload", (step) => {
    const list = createProcessList();
    const total = list.reduce((s, p) => s + p.workload, 0);
    let ticks = 0;
    while (list.length > 0 && ticks < 1000) {
      expect(sum(step(list))).toBeLessThanOrEqual(WORK_CAPACITY);
      ticks++;
    }
    expect(list).toHaveLength(0);
    expect(ticks).toBeGreaterThanOrEqual(Math.ceil(total / WORK_CAPACITY));
  });
});
