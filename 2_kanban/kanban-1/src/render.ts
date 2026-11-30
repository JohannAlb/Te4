// render.ts
// Turns the app state into page elements.
//
// renderBoard throws away the old columns and builds new ones from the state
// every time something changes. It attaches NO event listeners. Instead, each
// element gets data attributes (data-action, data-task-id, data-column-id),
// and the listeners in main.ts read those attributes.
//
// Text is always set with textContent, never innerHTML, so a task that
// contains something like "<script>" is shown as plain text.

import { taskMatchesFilter } from "./board.ts";
import type { AppState, Column, Task } from "./types.ts";

// ---------- Board ----------

export function renderBoard(container: HTMLElement, state: AppState): void {
  const columnElements: HTMLElement[] = [];
  for (const column of state.board) {
    columnElements.push(renderColumn(column, state));
  }

  // Removes all old children and puts the new columns in their place
  container.replaceChildren(...columnElements);
}

// ---------- Column ----------

function renderColumn(column: Column, state: AppState): HTMLElement {
  const columnElement = document.createElement("section");
  columnElement.className = "kanban-col";
  columnElement.dataset.columnId = column.id;

  const heading = document.createElement("h2");
  heading.textContent = column.title;

  // filter() builds a new list of only the tasks that match the filter text
  const visibleTasks = column.tasks.filter((task) => {
    return taskMatchesFilter(task, state.filterText);
  });

  const taskList = document.createElement("div");
  taskList.className = "kanban-tasks";
  for (const task of visibleTasks) {
    if (task.id === state.editingTaskId) {
      taskList.append(renderEditingTask(task));
    } else {
      taskList.append(renderTask(task));
    }
  }

  columnElement.append(heading, taskList, renderAddForm(column.id));
  return columnElement;
}

// The input and "Add" button at the bottom of each column.
function renderAddForm(columnId: string): HTMLFormElement {
  const form = document.createElement("form");
  form.className = "add-form";
  form.dataset.columnId = columnId;

  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = "New task";

  const button = document.createElement("button");
  button.type = "submit";
  button.textContent = "Add";

  form.append(input, button);
  return form;
}

// ---------- Task ----------

// A normal card: its text plus Edit and Delete buttons.
function renderTask(task: Task): HTMLElement {
  const card = document.createElement("article");
  card.className = "kanban-ticket";
  card.draggable = true;
  card.dataset.taskId = task.id;

  const text = document.createElement("p");
  text.textContent = task.text;

  const actions = document.createElement("div");
  actions.className = "kanban-ticket-actions";
  actions.append(createActionButton("Edit", "edit", task.id));
  actions.append(createActionButton("Delete", "delete", task.id));

  card.append(text, actions);
  return card;
}

// The card being edited: a text input plus Save and Cancel buttons.
// It is not draggable, so selecting text with the mouse doesn't start a drag.
function renderEditingTask(task: Task): HTMLElement {
  const card = document.createElement("article");
  card.className = "kanban-ticket";
  card.dataset.taskId = task.id;

  const input = document.createElement("input");
  input.type = "text";
  input.className = "edit-input";
  input.value = task.text;

  const actions = document.createElement("div");
  actions.className = "kanban-ticket-actions";
  actions.append(createActionButton("Save", "save", task.id));
  actions.append(createActionButton("Cancel", "cancel", task.id));

  card.append(input, actions);
  return card;
}

// A button that main.ts recognises by its data-action and data-task-id.
function createActionButton(label: string, action: string, taskId: string): HTMLButtonElement {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.dataset.action = action;
  button.dataset.taskId = taskId;
  return button;
}
