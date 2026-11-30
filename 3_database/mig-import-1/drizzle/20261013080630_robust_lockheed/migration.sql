CREATE SCHEMA "Products";
--> statement-breakpoint
CREATE TABLE "Products"."customer" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "Products"."customerid" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"firstname" char(20) NOT NULL,
	"lastname" char(40) NOT NULL,
	"adress" char(20),
	"post" char(20),
	"phone" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Products"."order" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "Products"."orderid" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"date" time NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Products"."orderitem" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "Products"."orderitemid" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"amount" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Products"."product" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "Products"."product_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" text NOT NULL,
	"date_added" timestamp NOT NULL,
	"price" numeric(10,2) NOT NULL,
	"available" integer
);
--> statement-breakpoint
ALTER TABLE "Products"."order" ADD CONSTRAINT "order_id_customer_id_fkey" FOREIGN KEY ("id") REFERENCES "Products"."customer"("id");--> statement-breakpoint
ALTER TABLE "Products"."orderitem" ADD CONSTRAINT "orderitem_id_order_id_fkey" FOREIGN KEY ("id") REFERENCES "Products"."order"("id");--> statement-breakpoint
ALTER TABLE "Products"."orderitem" ADD CONSTRAINT "orderitem_id_product_id_fkey" FOREIGN KEY ("id") REFERENCES "Products"."product"("id");