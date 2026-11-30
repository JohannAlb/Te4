// main.ts
// Starts the app: holds the state, creates new ids and listens for events.
//
// Every change follows the same pattern:
//   1. a handler reads the data attributes of the clicked/dragged element
//   2. it calls a pure function from board.ts, which returns a NEW board
//   3. it passes that board to updateBoard, which saves it and redraws the page
//
// Event delegation: renderBoard rebuilds the cards on every change. If each
// button had its own listener, new listeners would pile up on every render.
// Instead, a few listeners are attached ONCE to #board, which is never
// replaced. Events from the cards "bubble up" to #board, where they are handled.

import {
  addTask,
  createDefaultBoard,
  deleteTask,
  moveTaskToColumn,
  updateTask,
} from "./board.ts";
import { renderBoard } from "./render.ts";
import { loadBoard, saveBoard } from "./storage.ts";
import type { AppState, Board, Task } from "./types.ts";

// ---------- Page elements ----------

const boardElement = document.getElementById("board") as HTMLElement;
const filterInput = document.getElementById("filter") as HTMLInputElement;

// ---------- State ----------

function loadStartingBoard(): Board {
  const savedBoard = loadBoard();
  if (savedBoard === null) {
    return createDefaultBoard();
  }
  return savedBoard;
}

// The single source of truth. The page is always drawn from this object.
const state: AppState = {
  board: loadStartingBoard(),
  filterText: "",
  editingTaskId: null,
  draggedTaskId: null,
};

// Redraws the page from the current state.
function render(): void {
  renderBoard(boardElement, state);
}

// The only place the board is replaced: store it, save it, redraw.
function updateBoard(newBoard: Board): void {
  state.board = newBoard;
  saveBoard(newBoard);
  render();
}

// ---------- Helpers ----------

// Event targets can be text nodes, which have no closest(). This returns the
// element itself, or the element that contains the text.
function getElementFromTarget(target: EventTarget | null): Element | null {
  if (target instanceof Element) {
    return target;
  }
  if (target instanceof Node) {
    return target.parentElement;
  }
  return null;
}

// Finds the column element that an event happened inside, if any.
function findColumnElement(target: EventTarget | null): HTMLElement | null {
  const element = getElementFromTarget(target);
  if (element === null) {
    return null;
  }
  return element.closest<HTMLElement>(".kanban-col");
}

// ---------- Create ----------

function handleSubmit(event: SubmitEvent): void {
  event.preventDefault(); // stop the browser from reloading the page

  const form = event.target as HTMLFormElement;
  const input = form.querySelector("input") as HTMLInputElement;
  const columnId = form.dataset.columnId;
  if (columnId === undefined) {
    return;
  }

  const text = input.value.trim();
  if (text === "") {
    return;
  }

  // The id is made here, not in board.ts, so addTask stays pure
  const newTask: Task = { id: crypto.randomUUID(), text: text };
  updateBoard(addTask(state.board, columnId, newTask));
}

// ---------- Edit ----------

function startEditing(taskId: string): void {
  state.editingTaskId = taskId;
  render();
}

function cancelEditing(): void {
  state.editingTaskId = null;
  render();
}

function saveEditing(taskId: string): void {
  const input = boardElement.querySelector(".edit-input") as HTMLInputElement;
  const text = input.value.trim();
  if (text === "") {
    return; // an empty task isn't allowed, so keep editing
  }

  state.editingTaskId = null;
  updateBoard(updateTask(state.board, taskId, text));
}

// ---------- Buttons ----------

// One listener for every button on the board. data-action says which one it is.
function handleClick(event: MouseEvent): void {
  const element = getElementFromTarget(event.target);
  if (element === null) {
    return;
  }
  const button = element.closest<HTMLElement>("[data-action]");
  if (button === null) {
    return;
  }

  const action = button.dataset.action;
  const taskId = button.dataset.taskId;
  if (taskId === undefined) {
    return;
  }

  if (action === "edit") {
    startEditing(taskId);
  } else if (action === "save") {
    saveEditing(taskId);
  } else if (action === "cancel") {
    cancelEditing();
  } else if (action === "delete") {
    updateBoard(deleteTask(state.board, taskId));
  }
}

// ---------- Drag and drop ----------

function handleDragStart(event: DragEvent): void {
  const element = getElementFromTarget(event.target);
  if (element === null) {
    return;
  }
  const card = element.closest<HTMLElement>(".kanban-ticket");
  if (card === null || card.dataset.taskId === undefined) {
    return;
  }

  state.draggedTaskId = card.dataset.taskId;

  // Firefox only starts a drag if some data is attached to it
  if (event.dataTransfer !== null) {
    event.dataTransfer.setData("text/plain", card.dataset.taskId);
  }
}

// Runs when a drag ends without a drop (for example, released outside a column).
function handleDragEnd(): void {
  state.draggedTaskId = null;
}

function handleDragOver(event: DragEvent): void {
  if (state.draggedTaskId === null) {
    return; // ignore things that aren't our cards, such as files
  }
  if (findColumnElement(event.target) === null) {
    return;
  }
  event.preventDefault(); // the browser only allows a drop if this is called
}

function handleDrop(event: DragEvent): void {
  const column = findColumnElement(event.target);
  const taskId = state.draggedTaskId;
  if (column === null || taskId === null) {
    return;
  }
  event.preventDefault();

  // Reset here too: the card is re-rendered, so its dragend may never reach #board
  state.draggedTaskId = null;

  const columnId = column.dataset.columnId;
  if (columnId === undefined) {
    return;
  }
  updateBoard(moveTaskToColumn(state.board, taskId, columnId));
}

// ---------- Filter ----------

// The filter only changes what is shown. It never changes or saves the board.
function handleFilterInput(): void {
  state.filterText = filterInput.value;
  render();
}

// ---------- Start ----------

// These listeners are attached once and stay for the life of the page.
boardElement.addEventListener("click", handleClick);
boardElement.addEventListener("submit", handleSubmit);
boardElement.addEventListener("dragstart", handleDragStart);
boardElement.addEventListener("dragend", handleDragEnd);
boardElement.addEventListener("dragover", handleDragOver);
boardElement.addEventListener("drop", handleDrop);
filterInput.addEventListener("input", handleFilterInput);

render();
