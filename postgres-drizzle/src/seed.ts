// Læser alle målinger i ../data og gemmer dem i Postgres.
// Kan køres igen og igen: rækker, der allerede findes, springes over.
import "dotenv/config";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { store, product, measurement } from "./db/schema.js";

const client = postgres(process.env.DATABASE_URL!);
const db = drizzle(client);
const DATA = join(import.meta.dirname, "..", "..", "data");

let rows = 0;
for (const day of readdirSync(DATA).sort()) {
  if (day === "fejl" || day.startsWith(".")) continue;         // fejlsvar er ikke målinger
  for (const file of readdirSync(join(DATA, day)).filter((f) => f.endsWith(".json"))) {
    const hhmm = file.slice(0, 4);
    const measuredAt = new Date(`${day}T${hhmm.slice(0, 2)}:${hhmm.slice(2, 4)}:00`);
    const stores = JSON.parse(readFileSync(join(DATA, day, file), "utf-8"));

    for (const s of stores) {
      const st = s.store;
      await db.insert(store).values({
        storeId: st.id, name: st.name, street: st.address?.street, zip: st.address?.zip, city: st.address?.city,
      }).onConflictDoNothing();

      for (const c of s.clearances) {
        const o = c.offer, p = c.product;
        await db.insert(product).values({
          ean: p.ean, description: p.description, category: p.categories?.da ?? null,
        }).onConflictDoNothing();

        await db.insert(measurement).values({
          measuredAt, storeId: st.id, productEan: p.ean, offerEan: o.ean,
          originalPrice: String(o.originalPrice), newPrice: String(o.newPrice), discount: String(o.discount),
          percentDiscount: String(o.percentDiscount), stock: String(o.stock), stockUnit: o.stockUnit,
          offerStart: o.startTime ? new Date(o.startTime) : null, offerEnd: o.endTime ? new Date(o.endTime) : null,
        }).onConflictDoNothing();
        rows++;
      }
    }
  }
}
console.log(`Færdig: ${rows} rækker behandlet.`);
await client.end();
