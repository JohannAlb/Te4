// board.ts
// Pure functions that work on the board.
//
// Each function takes a board and returns a NEW board. The old board is never
// changed. Nothing here touches the page, localStorage or random numbers, so
// the same input always gives the same output. That makes them easy to test.
//
// Unchanged task objects are reused as they are (the same objects in memory).
// The board array and the columns around them are copied.

import type { Board, Task } from "./types.ts";

// ---------- Starting board ----------

// The board shown the first time, or when nothing valid is saved.
export function createDefaultBoard(): Board {
  return [
    { id: "backlog", title: "Backlog", tasks: [] },
    { id: "todo", title: "To Do", tasks: [] },
    { id: "in-progress", title: "In Progress", tasks: [] },
    { id: "review", title: "In Review", tasks: [] },
    { id: "done", title: "Done", tasks: [] },
  ];
}

// ---------- Looking things up ----------

// Returns the task with this id, or null if it isn't on the board.
export function findTask(board: Board, taskId: string): Task | null {
  for (const column of board) {
    for (const task of column.tasks) {
      if (task.id === taskId) {
        return task;
      }
    }
  }
  return null;
}

// ---------- Changing the board ----------

// Adds a task to the bottom of a column.
export function addTask(board: Board, columnId: string, newTask: Task): Board {
  return board.map((column) => {
    if (column.id !== columnId) {
      return column; // unchanged columns are reused as they are
    }
    return { ...column, tasks: [...column.tasks, newTask] }; // a copy with the new task
  });
}

// Replaces the text of one task.
export function updateTask(board: Board, taskId: string, newText: string): Board {
  return board.map((column) => {
    // A copy of the task list where only the edited task is a new object
    const newTasks = column.tasks.map((task) => {
      if (task.id !== taskId) {
        return task;
      }
      return { ...task, text: newText };
    });

    return { ...column, tasks: newTasks };
  });
}

// Removes one task from whichever column holds it.
export function deleteTask(board: Board, taskId: string): Board {
  return board.map((column) => {
    // filter() builds a new list that leaves out the deleted task
    const remainingTasks = column.tasks.filter((task) => {
      return task.id !== taskId;
    });

    return { ...column, tasks: remainingTasks };
  });
}

// Moves a task to the bottom of another column.
export function moveTaskToColumn(board: Board, taskId: string, targetColumnId: string): Board {
  const task = findTask(board, taskId);
  if (task === null) {
    return board;
  }

  // Step 1: a board without the task. Step 2: that board with the task added.
  const boardWithoutTask = deleteTask(board, taskId);
  return addTask(boardWithoutTask, targetColumnId, task);
}

// ---------- Filtering ----------

// True if the task should be shown for the current filter text.
// The check ignores upper/lower case, and an empty filter shows everything.
export function taskMatchesFilter(task: Task, filterText: string): boolean {
  const search = filterText.toLowerCase();
  return task.text.toLowerCase().includes(search);
}
