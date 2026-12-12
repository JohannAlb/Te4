import { describe, expect, it } from "vitest";
import {
  addTask,
  createDefaultBoard,
  deleteTask,
  findTask,
  moveTaskToColumn,
  taskMatchesFilter,
  updateTask,
} from "./board.ts";

const task = { id: "t1", text: "Write README" };

describe("board", () => {
  it("starts with five empty columns", () => {
    const board = createDefaultBoard();
    expect(board.map((c) => c.id)).toEqual(["backlog", "todo", "in-progress", "review", "done"]);
    expect(board.every((c) => c.tasks.length === 0)).toBe(true);
  });

  it("adds a task without changing the old board", () => {
    const before = createDefaultBoard();
    const after = addTask(before, "todo", task);
    expect(findTask(after, "t1")).toEqual(task);
    expect(findTask(before, "t1")).toBeNull();
    // untouched columns are reused, not copied
    expect(after[0]).toBe(before[0]);
  });

  it("updates and deletes a task", () => {
    const board = addTask(createDefaultBoard(), "todo", task);
    expect(findTask(updateTask(board, "t1", "Ship it"), "t1")?.text).toBe("Ship it");
    expect(findTask(deleteTask(board, "t1"), "t1")).toBeNull();
  });

  it("moves a task to the bottom of another column", () => {
    let board = addTask(createDefaultBoard(), "todo", task);
    board = addTask(board, "done", { id: "t2", text: "Old" });
    const moved = moveTaskToColumn(board, "t1", "done");
    expect(moved.find((c) => c.id === "todo")?.tasks).toEqual([]);
    expect(moved.find((c) => c.id === "done")?.tasks.map((t) => t.id)).toEqual(["t2", "t1"]);
  });

  it("returns the same board when moving a missing task", () => {
    const board = createDefaultBoard();
    expect(moveTaskToColumn(board, "nope", "done")).toBe(board);
  });

  it("filters case-insensitively and shows everything for an empty filter", () => {
    expect(taskMatchesFilter(task, "readme")).toBe(true);
    expect(taskMatchesFilter(task, "")).toBe(true);
    expect(taskMatchesFilter(task, "deploy")).toBe(false);
  });
});
