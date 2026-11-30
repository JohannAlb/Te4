import type { usersTable } from "./schema.js";

export type InsertUser = typeof usersTable.$inferInsert;
