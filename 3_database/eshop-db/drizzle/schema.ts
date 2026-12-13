import { pgSchema, pgTable, integer, varchar, text, timestamp, foreignKey, primaryKey } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"

export const products = pgSchema("Products");


export const customerInProducts = products.table("customer", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	firstname: varchar({ length: 30 }),
	lastname: varchar({ length: 30 }),
	address: varchar({ length: 50 }),
	post: varchar({ length: 50 }),
	birthdate: timestamp(),
});

export const productInProducts = products.table("product", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	name: text().notNull(),
	stock: integer("Stock").default(0).notNull(),
	price: integer().default(10).notNull(),
});

export const saleInProducts = products.table("sale", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	date: timestamp().default(sql`now()`).notNull(),
	customerid: integer().references(() => customerInProducts.id),
});

export const salecontentInProducts = products.table("salecontent", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	saleid: integer().references(() => saleInProducts.id),
	itemid: integer().references(() => productInProducts.id),
	quantity: integer(),
});
