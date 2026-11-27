// Lille test: kan Node logge ind på Postgres med DATABASE_URL fra .env?
// Kør: node test-db.mjs
import "dotenv/config";
import postgres from "postgres";

const url = process.env.DATABASE_URL;
if (!url) { console.error("FEJL: DATABASE_URL blev ikke fundet i .env"); process.exit(1); }
console.log("Prøver at forbinde til:", url.replace(/:[^:@/]+@/, ":****@"));   // adgangskoden vises ikke

const sql = postgres(url, { connect_timeout: 10 });
try {
  const [r] = await sql`select version() as version, current_user as bruger`;
  console.log("OK! Forbundet som", r.bruger, "-", r.version.split(" on ")[0]);
} catch (e) {
  console.error("FEJL:", e.code ?? "", e.message);
} finally {
  await sql.end();
}
