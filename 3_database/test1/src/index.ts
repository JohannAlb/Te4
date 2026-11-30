import { user } from "@drizzle/schema";
import { drizzle } from "drizzle-orm/node-postgres";
import { Hono } from "hono";

const db = drizzle(process.env.DB_URL!);

const app = new Hono();

app.get("/", async (c) => {
  const result = await db.select().from(user).execute();
  return c.json(result);
});

export default app;
