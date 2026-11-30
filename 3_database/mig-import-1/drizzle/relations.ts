import { defineRelations } from "drizzle-orm";
import * as schema from "./schema";

export const relations = defineRelations(schema, (r) => ({
	orderInProducts: {
		customerInProduct: r.one.customerInProducts({
			from: r.orderInProducts.id,
			to: r.customerInProducts.id
		}),
		productInProducts: r.many.productInProducts({
			from: r.orderInProducts.id.through(r.orderitemInProducts.id),
			to: r.productInProducts.id.through(r.orderitemInProducts.id)
		}),
	},
	customerInProducts: {
		orderInProducts: r.many.orderInProducts(),
	},
	productInProducts: {
		orderInProducts: r.many.orderInProducts(),
	},
}))