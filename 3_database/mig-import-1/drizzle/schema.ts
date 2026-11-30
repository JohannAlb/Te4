import { pgSchema, pgTable, integer, time, char, text, timestamp, numeric, foreignKey, primaryKey } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"

export const products = pgSchema("Products");


export const customerInProducts = products.table("customer", {
	id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "customerid" }),
	firstname: char({ length: 20 }).notNull(),
	lastname: char({ length: 40 }).notNull(),
	adress: char({ length: 20 }),
	post: char({ length: 20 }),
	phone: integer().notNull(),
});

export const orderInProducts = products.table("order", {
	id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "orderid" }).references(() => customerInProducts.id),
	date: time().notNull(),
});

export const orderitemInProducts = products.table("orderitem", {
	id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "orderitemid" }).references(() => orderInProducts.id).references(() => productInProducts.id),
	amount: integer().notNull(),
});

export const productInProducts = products.table("product", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	name: text().notNull(),
	dateAdded: timestamp("date_added").notNull(),
	price: numeric({ precision: 10, scale: 2 }).notNull(),
	available: integer(),
});
