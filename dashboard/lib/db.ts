// Forbindelse til PostgreSQL (netto-postgres i Docker). Adressen og adgangskoden står i .env.local.
import postgres from "postgres";

export const sql = postgres(process.env.DATABASE_URL!, { max: 5 });
