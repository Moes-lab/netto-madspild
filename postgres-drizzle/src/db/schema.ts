// Databaseskemaet skrevet i TypeScript.
// Det er de samme tre tabeller som docs/sql/schema.sql (MySQL), bare i Drizzle og Postgres.
import { pgTable, varchar, char, numeric, timestamp, serial, unique, date, check, integer, boolean } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

// Butikker: én række pr. butik
export const store = pgTable("store", {
  storeId: char("store_id", { length: 36 }).primaryKey(),   // Sallings eget butiks-id
  name: varchar("name", { length: 100 }).notNull(),
  street: varchar("street", { length: 150 }),
  zip: varchar("zip", { length: 10 }),
  city: varchar("city", { length: 100 }),
});

// Varer: én række pr. vare (stregkode)
export const product = pgTable("product", {
  ean: varchar("ean", { length: 20 }).primaryKey(),
  description: varchar("description", { length: 200 }).notNull(),
  category: varchar("category", { length: 200 }),
});

// Målinger: én række pr. nedsat vare pr. måling
export const measurement = pgTable(
  "measurement",
  {
    measurementId: serial("measurement_id").primaryKey(),
    measuredAt: timestamp("measured_at").notNull(),          // fra mappe og filnavn i data/
    storeId: char("store_id", { length: 36 }).notNull().references(() => store.storeId),
    productEan: varchar("product_ean", { length: 20 }).notNull().references(() => product.ean),
    offerEan: varchar("offer_ean", { length: 20 }).notNull(),  // stregkoden på den gule etiket
    originalPrice: numeric("original_price", { precision: 8, scale: 2 }),
    newPrice: numeric("new_price", { precision: 8, scale: 2 }),
    discount: numeric("discount", { precision: 8, scale: 2 }),
    percentDiscount: numeric("percent_discount", { precision: 5, scale: 2 }),
    stock: numeric("stock", { precision: 8, scale: 2 }),
    stockUnit: varchar("stock_unit", { length: 10 }),
    offerStart: timestamp("offer_start"),
    offerEnd: timestamp("offer_end"),
  },
  // Samme måling kan ikke gemmes to gange, selv hvis seed køres igen
  (t) => [unique("uq_measurement").on(t.measuredAt, t.storeId, t.offerEan)],
);

// ----- API'ets egne tabeller (TO-BE). Samme som sql/api_tabeller.sql -----

// Morgenholdet kvitterer for et område (TO-BE-09: overlevering, løser RC1)
export const kvittering = pgTable(
  "kvittering",
  {
    id: serial("id").primaryKey(),
    storeId: char("store_id", { length: 36 }).notNull().references(() => store.storeId),
    omraade: varchar("omraade", { length: 100 }).notNull(),
    dato: date("dato").notNull().default(sql`((now() AT TIME ZONE 'Europe/Copenhagen')::date)`),
    rolle: varchar("rolle", { length: 40 }).notNull(),
    kommentar: varchar("kommentar", { length: 300 }),
    oprettet: timestamp("oprettet", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    unique("uq_kvittering").on(t.storeId, t.omraade, t.dato),
    check("kvittering_rolle_check", sql`${t.rolle} IN ('morgenhold', 'aftenhold', 'souschef', 'butikschef')`),
  ],
);

// Souschefens genvurdering kl. 14 (TO-BE-10 og 11, løser RC4)
export const genvurdering = pgTable(
  "genvurdering",
  {
    id: serial("id").primaryKey(),
    storeId: char("store_id", { length: 36 }).notNull().references(() => store.storeId),
    offerEan: varchar("offer_ean", { length: 20 }).notNull(),
    dato: date("dato").notNull().default(sql`((now() AT TIME ZONE 'Europe/Copenhagen')::date)`),
    status: varchar("status", { length: 20 }).notNull().default("afventer"),
    nyRabat: numeric("ny_rabat", { precision: 5, scale: 2 }),
    kommentar: varchar("kommentar", { length: 300 }),
    opdateret: timestamp("opdateret", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    unique("uq_genvurdering").on(t.storeId, t.offerEan, t.dato),
    check("genvurdering_status_check", sql`${t.status} IN ('afventer', 'sat_ned', 'solgt', 'kasseret')`),
    check("genvurdering_ny_rabat_check", sql`${t.nyRabat} IS NULL OR (${t.nyRabat} > 0 AND ${t.nyRabat} <= 50)`),
  ],
);

// Anmodninger om en måling nu (POST /api/indsamlinger). Collectoren tager dem.
export const indsamling = pgTable(
  "indsamling",
  {
    id: serial("id").primaryKey(),
    status: varchar("status", { length: 20 }).notNull().default("afventer"),
    anmodet: timestamp("anmodet", { withTimezone: true }).notNull().defaultNow(),
    startet: timestamp("startet", { withTimezone: true }),
    afsluttet: timestamp("afsluttet", { withTimezone: true }),
    besked: varchar("besked", { length: 300 }),
  },
  (t) => [check("indsamling_status_check", sql`${t.status} IN ('afventer', 'koerer', 'faerdig', 'fejl')`)],
);

// Rabatregler pr. varegruppe (TO-BE-05 og RC5). "Standard" bruges, når en kategori ikke har sin egen regel.
export const rabatregel = pgTable(
  "rabatregel",
  {
    kategori: varchar("kategori", { length: 100 }).primaryKey(),
    dageFoer: integer("dage_foer").notNull(),
    startRabat: numeric("start_rabat", { precision: 5, scale: 2 }).notNull(),
    maksRabat: numeric("maks_rabat", { precision: 5, scale: 2 }).notNull(),
    aktiv: boolean("aktiv").notNull().default(true),
    opdateret: timestamp("opdateret", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    check("rabatregel_dage_foer_check", sql`${t.dageFoer} BETWEEN 1 AND 7`),
    check("rabatregel_start_rabat_check", sql`${t.startRabat} > 0 AND ${t.startRabat} <= 50`),
    check("rabatregel_maks_rabat_check", sql`${t.maksRabat} > 0 AND ${t.maksRabat} <= 50`),
    check("rabatregel_start_under_maks", sql`${t.startRabat} <= ${t.maksRabat}`),
  ],
);

// Brugere til login (rolle + butik, intet personnavn). Adgangskoden ligger kun som scrypt-hash.
export const bruger = pgTable("bruger", {
  id: serial("id").primaryKey(),
  brugernavn: varchar("brugernavn", { length: 40 }).notNull().unique(),
  rolle: varchar("rolle", { length: 20 }).notNull(),
  storeId: char("store_id", { length: 36 }).notNull().references(() => store.storeId),
  hash: varchar("hash", { length: 200 }).notNull(),
  aktiv: boolean("aktiv").notNull().default(true),
  oprettet: timestamp("oprettet", { withTimezone: true }).notNull().defaultNow(),
});
