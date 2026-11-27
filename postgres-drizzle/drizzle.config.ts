// Fortæller drizzle-kit, hvor skemaet ligger, og hvilken database det skal sendes til.
import "dotenv/config";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  out: "./drizzle",                       // her gemmes migrationer (SQL-filer), hvis du bruger db:generate
  dbCredentials: { url: process.env.DATABASE_URL! },
});
