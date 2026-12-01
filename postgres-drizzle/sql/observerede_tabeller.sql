-- De observerede tabeller: butikker, varer og målinger fra Salling Groups API (princip III: gemmes uændret).
-- Med IF NOT EXISTS, så en tom database kan bygges uden "npm run db:push" (R14, G18). Køres af collectoren ved hver start.
-- Filen svarer præcis til tabellerne i databasen netto (tjekket med \d i psql 30/11), også navnene på reglerne.
-- Der er ingen CHECK på percent_discount: observerede rabatter over 50 % gemmes, som de er.
CREATE TABLE IF NOT EXISTS store (
  store_id  char(36)     PRIMARY KEY,               -- Sallings eget butiks-id
  name      varchar(100) NOT NULL,
  street    varchar(150),
  zip       varchar(10),
  city      varchar(100)
);

CREATE TABLE IF NOT EXISTS product (
  ean          varchar(20)  PRIMARY KEY,
  description  varchar(200) NOT NULL,
  category     varchar(200)                          -- sti delt med ">", fx "Mejeri & køl>Yoghurt"
);

CREATE TABLE IF NOT EXISTS measurement (
  measurement_id    serial       PRIMARY KEY,
  measured_at       timestamp    NOT NULL,           -- UTC, fra mappe og filnavn i data/
  store_id          char(36)     NOT NULL CONSTRAINT measurement_store_id_store_store_id_fk REFERENCES store(store_id),
  product_ean       varchar(20)  NOT NULL CONSTRAINT measurement_product_ean_product_ean_fk REFERENCES product(ean),
  offer_ean         varchar(20)  NOT NULL,           -- stregkoden på den gule etiket
  original_price    numeric(8,2),
  new_price         numeric(8,2),
  discount          numeric(8,2),
  percent_discount  numeric(5,2),
  stock             numeric(8,2),
  stock_unit        varchar(10),
  offer_start       timestamp,                       -- UTC
  offer_end         timestamp,                       -- UTC
  CONSTRAINT uq_measurement UNIQUE (measured_at, store_id, offer_ean)  -- samme måling gemmes aldrig to gange
);
