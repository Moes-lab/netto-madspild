// Læser målinger fra data-mappen og gemmer dem i Postgres. Rådatafilerne ændres aldrig (princip III).
// Kan køres igen og igen: rækker, der allerede findes, springes over.
//   npx tsx src/seed.ts                      alle filer (fx ved gendannelse fra data/)
//   npx tsx src/seed.ts 2026-11-30/0900.json kun den ene fil, relativt til data-mappen (collectoren efter hvert kald)
// Mappen er DATA_DIR, ellers projektets data/ (R13, G6). Fixturen bruger DATA_DIR til en midlertidig mappe.
import "dotenv/config";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { store, product, measurement } from "./db/schema.js";

const DATA = process.env.DATA_DIR ? resolve(process.env.DATA_DIR) : join(import.meta.dirname, "..", "..", "data");
const DAG = /^\d{4}-\d{2}-\d{2}$/;
const FIL = /^\d{4}.*\.json$/;   // TTMM.json, TTMMSS.json eller TTMMSS_n.json (hent.sh)

// Hvilke filer skal indlæses? [dag, fil]
function filer(arg?: string): [string, string][] {
  if (arg) {
    const [dag, fil, ...rest] = arg.replace(/\\/g, "/").split("/");
    if (rest.length || !DAG.test(dag ?? "") || !FIL.test(fil ?? "")) {
      throw new Error(`Ugyldig fil "${arg}". Forventer ÅÅÅÅ-MM-DD/TTMM.json relativt til ${DATA}`);
    }
    if (!existsSync(join(DATA, dag, fil))) throw new Error(`Filen ${join(DATA, dag, fil)} findes ikke`);
    return [[dag, fil]];
  }
  return readdirSync(DATA).sort()
    .filter((dag) => DAG.test(dag))                       // fejl/ og skjulte filer er ikke målinger
    .flatMap((dag) => readdirSync(join(DATA, dag)).filter((f) => FIL.test(f)).sort().map((f): [string, string] => [dag, f]));
}

const liste = filer(process.argv[2]);
const client = postgres(process.env.DATABASE_URL!);
const db = drizzle(client);

let rows = 0;
for (const [day, file] of liste) {
  const hhmm = file.slice(0, 4);
  // Filnavnet er dansk tid. Containeren kører med TZ=Europe/Copenhagen, så tiden gemmes i UTC.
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
console.log(`Færdig: ${liste.length} fil(er), ${rows} rækker behandlet.`);
await client.end();
