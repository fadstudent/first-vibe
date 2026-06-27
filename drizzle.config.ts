import { defineConfig } from "drizzle-kit";

// export default defineConfig({
//   dialect: "mysql",
//   schema: "./src/db/schema.ts",
//   out: "./drizzle",
//   dbCredentials: {
//     url: process.env.DATABASE_URL || "mysql://root:password@localhost:3306/vibe_db",
//   },
// });
export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dbCredentials: {
    url: process.env.DATABASE_URL || "postgresql://postgres:password@localhost:5432/vibe_db",
  },
});
