// storage.ts
// Saves and loads the board. This is the only file that touches localStorage.
//
// localStorage can only store text. JSON.stringify turns the board into a
// string, and JSON.parse builds a brand-new board object from that string.

import type { Board } from "./types.ts";

const STORAGE_KEY = "kanban-board";

export function saveBoard(board: Board): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(board));
}

// Returns the saved board, or null if nothing usable is saved.
export function loadBoard(): Board | null {
  const savedText = localStorage.getItem(STORAGE_KEY);
  if (savedText === null) {
    return null;
  }

  // JSON.parse throws an error if the text is broken, so it is caught here
  let data: unknown;
  try {
    data = JSON.parse(savedText);
  } catch {
    return null;
  }

  if (!Array.isArray(data)) {
    return null;
  }
  return data as Board;
}
