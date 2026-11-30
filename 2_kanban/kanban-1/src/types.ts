// types.ts
// The shapes of the data the app works with. No code runs in this file.
//
// How the board looks in memory:
//   Board  = an array of Column objects
//   Column = { id, title, tasks }, where tasks is an array of Task objects
//   Task   = { id, text }
//
// Every property is readonly, so TypeScript refuses to compile code that
// changes the board in place (for example column.tasks.push(...)).
// A change must always build a new board instead.

// ---------- Board data ----------

export type Task = {
  readonly id: string;
  readonly text: string;
};

export type Column = {
  readonly id: string;
  readonly title: string;
  readonly tasks: readonly Task[];
};

export type Board = readonly Column[];

// ---------- App state ----------

// Everything the page needs to draw itself.
// Only `board` is saved to localStorage. The rest is temporary.
export type AppState = {
  board: Board;
  filterText: string;
  editingTaskId: string | null;
  draggedTaskId: string | null;
};
