// Databaseskemaet skrevet i TypeScript.
// Det er de samme tre tabeller som docs/sql/schema.sql (MySQL), bare i Drizzle og Postgres.
import { pgTable, varchar, char, numeric, timestamp, serial, unique } from "drizzle-orm/pg-core";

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
