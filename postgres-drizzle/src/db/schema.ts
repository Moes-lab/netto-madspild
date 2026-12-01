// Databaseskemaet skrevet i TypeScript, så typerne i seed.ts passer (G14).
// Kilden er SQL-filerne i ../../sql: observerede_tabeller.sql, api_tabeller.sql og aendringer_001.sql. Hold filen i takt med dem.
//
// VIGTIGT: Brug ALDRIG "npm run db:push" mod en database med data. Drizzle kender ikke triggerne
// (rabatregel_standard_findes og kvittering_omraade_i_butik), viewet radar_omraader eller den nye CHECK på brugernavn,
// og kan derfor slette eller ændre dem. Skemaet bygges og ændres kun med SQL-filerne, som collectoren kører ved start.
import { pgTable, varchar, char, numeric, timestamp, serial, unique, date, check, integer, boolean, smallint, index } from "drizzle-orm/pg-core";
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

// ----- API'ets egne tabeller (TO-BE). Samme som sql/api_tabeller.sql og sql/aendringer_001.sql -----

// Brugere til login (rolle + nummer + butik, intet personnavn). Adgangskoden ligger kun som scrypt-hash.
export const bruger = pgTable(
  "bruger",
  {
    id: serial("id").primaryKey(),
    brugernavn: varchar("brugernavn", { length: 40 }).notNull().unique(),
    rolle: varchar("rolle", { length: 20 }).notNull(),
    storeId: char("store_id", { length: 36 }).notNull().references(() => store.storeId),
    hash: varchar("hash", { length: 200 }).notNull(),
    aktiv: boolean("aktiv").notNull().default(true),
    oprettet: timestamp("oprettet", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    // Brugernavnet er rolle og nummer, fx souschef-1 (HC-10, aendringer_001 trin 4)
    check("bruger_brugernavn_check", sql`${t.brugernavn} ~ '^(medarbejder|souschef)-[0-9]{1,4}$' AND split_part(${t.brugernavn}, '-', 1) = ${t.rolle}`),
    check("bruger_rolle_check", sql`${t.rolle} IN ('medarbejder', 'souschef')`),
  ],
);

// Faste bemærkninger i stedet for fri tekst (K04, HC-10)
const BEMAERKNINGER = sql`('udsolgt', 'flyttet', 'beskadiget', 'andet')`;

// Morgenholdet kvitterer for et område (TO-BE-09: overlevering, løser RC1).
// Triggeren kvittering_omraade_i_butik kræver, at området er et af butikkens i radar_omraader (HC-02).
export const kvittering = pgTable(
  "kvittering",
  {
    id: serial("id").primaryKey(),
    storeId: char("store_id", { length: 36 }).notNull().references(() => store.storeId),
    omraade: varchar("omraade", { length: 100 }).notNull(),
    dato: date("dato").notNull().default(sql`((now() AT TIME ZONE 'Europe/Copenhagen')::date)`),
    rolle: varchar("rolle", { length: 40 }).notNull(),
    kommentarUdgaaet: varchar("kommentar_udgaaet", { length: 300 }),   // gammel fri tekst, bruges og vises ikke
    oprettet: timestamp("oprettet", { withTimezone: true }).notNull().defaultNow(),
    bemaerkning: varchar("bemaerkning", { length: 20 }),
    oprettetAf: integer("oprettet_af").references(() => bruger.id, { onDelete: "set null" }),
  },
  (t) => [
    unique("uq_kvittering").on(t.storeId, t.omraade, t.dato),
    check("kvittering_rolle_check", sql`${t.rolle} IN ('morgenhold', 'aftenhold', 'souschef', 'butikschef')`),
    check("kvittering_bemaerkning_check", sql`${t.bemaerkning} IN ${BEMAERKNINGER}`),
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
    kommentarUdgaaet: varchar("kommentar_udgaaet", { length: 300 }),
    opdateret: timestamp("opdateret", { withTimezone: true }).notNull().defaultNow(),
    bemaerkning: varchar("bemaerkning", { length: 20 }),
    oprettetAf: integer("oprettet_af").references(() => bruger.id, { onDelete: "set null" }),
  },
  (t) => [
    unique("uq_genvurdering").on(t.storeId, t.offerEan, t.dato),
    check("genvurdering_status_check", sql`${t.status} IN ('afventer', 'sat_ned', 'solgt', 'kasseret')`),
    check("genvurdering_ny_rabat_check", sql`${t.nyRabat} IS NULL OR (${t.nyRabat} > 0 AND ${t.nyRabat} <= 50)`),
    check("genvurdering_bemaerkning_check", sql`${t.bemaerkning} IN ${BEMAERKNINGER}`),
  ],
);

// Bestillinger af en måling nu (POST /api/indsamlinger). Collectoren tager dem. Kaldet står i api_kald.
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
// Triggeren rabatregel_standard_findes afviser sletning og omdøbning af Standard (23001, HC-03).
export const rabatregel = pgTable(
  "rabatregel",
  {
    kategori: varchar("kategori", { length: 100 }).primaryKey(),
    dageFoer: integer("dage_foer").notNull(),
    startRabat: numeric("start_rabat", { precision: 5, scale: 2 }).notNull(),
    maksRabat: numeric("maks_rabat", { precision: 5, scale: 2 }).notNull(),
    aktiv: boolean("aktiv").notNull().default(true),
    opdateret: timestamp("opdateret", { withTimezone: true }).notNull().defaultNow(),
    pilot: boolean("pilot").notNull().default(false),
  },
  (t) => [
    check("rabatregel_dage_foer_check", sql`${t.dageFoer} BETWEEN 1 AND 7`),
    check("rabatregel_start_rabat_check", sql`${t.startRabat} > 0 AND ${t.startRabat} <= 50`),
    check("rabatregel_maks_rabat_check", sql`${t.maksRabat} > 0 AND ${t.maksRabat} <= 50`),
    check("rabatregel_start_under_maks", sql`${t.startRabat} <= ${t.maksRabat}`),
    check("rabatregel_standard_altid_aktiv", sql`${t.kategori} <> 'Standard' OR (${t.aktiv} AND NOT ${t.pilot})`),
  ],
);

// Kaldloggen: ét kald til Salling pr. række, skrevet af collectoren før og efter kaldet (ADR-03, HC-08)
export const apiKald = pgTable(
  "api_kald",
  {
    id: serial("id").primaryKey(),
    art: varchar("art", { length: 10 }).notNull(),
    indsamlingId: integer("indsamling_id").references(() => indsamling.id),
    startet: timestamp("startet", { withTimezone: true }).notNull().defaultNow(),
    afsluttet: timestamp("afsluttet", { withTimezone: true }),
    httpStatus: smallint("http_status"),                      // 0 = intet svar
    resultat: varchar("resultat", { length: 10 }).notNull().default("koerer"),
    fil: varchar("fil", { length: 200 }),                     // relativt til data/
    maalt: timestamp("maalt"),                                // dansk tid, kun ved ok
  },
  (t) => [
    check("api_kald_art_check", sql`${t.art} IN ('planlagt', 'manuel')`),
    check("api_kald_resultat_check", sql`${t.resultat} IN ('koerer', 'ok', 'fejl')`),
    check("api_kald_manuel_har_bestilling", sql`(${t.art} = 'manuel') = (${t.indsamlingId} IS NOT NULL)`),
    check("api_kald_ok_er_gemt", sql`${t.resultat} <> 'ok' OR (${t.httpStatus} = 200 AND ${t.fil} IS NOT NULL AND ${t.maalt} IS NOT NULL)`),
    index("api_kald_startet_idx").on(t.startet),
  ],
);

// Forkerte loginforsøg pr. brugernavn. Nøglen er en HMAC af navnet, så navnet aldrig gemmes (ADR-04, HC-09, HC-10)
export const loginForsoeg = pgTable(
  "login_forsoeg",
  {
    noegle: char("noegle", { length: 64 }).primaryKey(),
    antal: smallint("antal").notNull(),
    vindueTil: timestamp("vindue_til", { withTimezone: true }).notNull(),
  },
  (t) => [check("login_forsoeg_antal_check", sql`${t.antal} >= 1`)],
);

// Hvilke skemaændringer er kørt, og hvilken backup collectoren tog før
export const skemaaendring = pgTable("skemaaendring", {
  id: varchar("id", { length: 40 }).primaryKey(),
  koert: timestamp("koert", { withTimezone: true }).notNull().defaultNow(),
  backup: varchar("backup", { length: 200 }),
});
