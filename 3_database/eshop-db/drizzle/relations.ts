import { defineRelations } from "drizzle-orm";
import * as schema from "./schema";

export const relations = defineRelations(schema, (r) => ({
	saleInProducts: {
		customerInProduct: r.one.customerInProducts({
			from: r.saleInProducts.customerid,
			to: r.customerInProducts.id
		}),
		productInProducts: r.many.productInProducts(),
	},
	customerInProducts: {
		saleInProducts: r.many.saleInProducts(),
	},
	productInProducts: {
		saleInProducts: r.many.saleInProducts({
			from: r.productInProducts.id.through(r.salecontentInProducts.itemid),
			to: r.saleInProducts.id.through(r.salecontentInProducts.saleid)
		}),
	},
}))