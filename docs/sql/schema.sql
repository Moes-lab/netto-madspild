-- Madspilds-radaren: databaseskema (MySQL 8, database "netto" i containeren netto-db)
-- Kørt 17/11-2026. Den gamle testtabel fra dag 3 blev omdøbt, ikke slettet:
--   RENAME TABLE clearance TO clearance_test_dag3;

-- Butikker: én række pr. butik
CREATE TABLE store (
  store_id  CHAR(36)     PRIMARY KEY,      -- Sallings eget butiks-id
  name      VARCHAR(100) NOT NULL,
  street    VARCHAR(150),
  zip       VARCHAR(10),
  city      VARCHAR(100)
);

-- Varer: én række pr. vare (stregkode)
CREATE TABLE product (
  ean          VARCHAR(20)  PRIMARY KEY,   -- varens stregkode (product.ean)
  description  VARCHAR(200) NOT NULL,
  category     VARCHAR(200)                -- product.categories.da
);

-- Målinger: én række pr. nedsat vare pr. måling
CREATE TABLE measurement (
  measurement_id    INT AUTO_INCREMENT PRIMARY KEY,
  measured_at       DATETIME     NOT NULL,  -- hvornår hent.sh hentede data (fra mappe og filnavn)
  store_id          CHAR(36)     NOT NULL,
  product_ean       VARCHAR(20)  NOT NULL,
  offer_ean         VARCHAR(20)  NOT NULL,  -- stregkoden på den gule etiket (offer.ean)
  original_price    DECIMAL(8,2),
  new_price         DECIMAL(8,2),
  discount          DECIMAL(8,2),           -- rabat i kroner
  percent_discount  DECIMAL(5,2),
  stock             DECIMAL(8,2),           -- decimal, fordi nogle varer sælges pr. kg
  stock_unit        VARCHAR(10),            -- "each" eller "kg"
  offer_start       DATETIME,
  offer_end         DATETIME,
  last_update       DATETIME,
  FOREIGN KEY (store_id)    REFERENCES store(store_id),
  FOREIGN KEY (product_ean) REFERENCES product(ean),
  UNIQUE (measured_at, store_id, offer_ean) -- samme måling kan ikke gemmes to gange
);
