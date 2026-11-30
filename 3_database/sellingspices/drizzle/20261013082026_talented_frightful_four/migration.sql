CREATE SCHEMA "Products";
--> statement-breakpoint
CREATE TABLE "Products"."customer" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "Products"."customer_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"firstname" varchar(30),
	"lastname" varchar(30),
	"address" varchar(50),
	"post" varchar(50),
	"birthdate" timestamp
);
--> statement-breakpoint
CREATE TABLE "Products"."product" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "Products"."product_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" text NOT NULL,
	"Stock" integer DEFAULT 0 NOT NULL,
	"price" integer DEFAULT 10 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Products"."sale" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "Products"."sale_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"date" timestamp DEFAULT now() NOT NULL,
	"customerid" integer
);
--> statement-breakpoint
CREATE TABLE "Products"."salecontent" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "Products"."salecontent_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"saleid" integer,
	"itemid" integer,
	"quantity" integer
);
--> statement-breakpoint
ALTER TABLE "Products"."sale" ADD CONSTRAINT "sale_customerid_customer_id_fkey" FOREIGN KEY ("customerid") REFERENCES "Products"."customer"("id");--> statement-breakpoint
ALTER TABLE "Products"."salecontent" ADD CONSTRAINT "salecontent_saleid_sale_id_fkey" FOREIGN KEY ("saleid") REFERENCES "Products"."sale"("id");--> statement-breakpoint
ALTER TABLE "Products"."salecontent" ADD CONSTRAINT "salecontent_itemid_product_id_fkey" FOREIGN KEY ("itemid") REFERENCES "Products"."product"("id");