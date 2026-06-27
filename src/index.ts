import { Elysia } from "elysia";
import { db } from "./db";
import { users } from "./db/schema";

const app = new Elysia()
  .get("/", () => ({ status: "ok", message: "Hello from Elysia, Bun, and Drizzle!" }))
  .get("/users", async () => {
    try {
      return await db.select().from(users);
    } catch (error) {
      return { error: (error as Error).message };
    }
  })
  .post("/users", async ({ body }) => {
    try {
      const { name, email } = body as { name: string; email: string };
      if (!name || !email) {
        return { error: "Name and email are required" };
      }
      await db.insert(users).values({ name, email });
      return { success: true, message: "User created successfully" };
    } catch (error) {
      return { error: (error as Error).message };
    }
  })
  .listen(process.env.PORT || 3000);

console.log(
  `🦊 Elysia is running at hi ${app.server?.hostname}:${app.server?.port}`
);
