-- Tabeller til API'ets egne data (TO-BE): kvitteringer, genvurderinger og anmodninger om indsamling.
-- Kan køres igen og igen (IF NOT EXISTS). Køres af collectoren ved start.
-- Ingen navne: "rolle" er fx morgenhold, ikke en person.
CREATE TABLE IF NOT EXISTS kvittering (
  id         serial PRIMARY KEY,
  store_id   char(36)     NOT NULL REFERENCES store(store_id),
  omraade    varchar(100) NOT NULL,                       -- fx "Mejeri, reol 3"
  dato       date         NOT NULL DEFAULT ((now() AT TIME ZONE 'Europe/Copenhagen')::date),
  rolle      varchar(40)  NOT NULL CHECK (rolle IN ('morgenhold', 'aftenhold', 'souschef', 'butikschef')),
  kommentar  varchar(300),
  oprettet   timestamptz  NOT NULL DEFAULT now(),
  CONSTRAINT uq_kvittering UNIQUE (store_id, omraade, dato)  -- et område kvitteres én gang pr. dag
);

CREATE TABLE IF NOT EXISTS genvurdering (
  id         serial PRIMARY KEY,
  store_id   char(36)     NOT NULL REFERENCES store(store_id),
  offer_ean  varchar(20)  NOT NULL,                       -- den gule etiket
  dato       date         NOT NULL DEFAULT ((now() AT TIME ZONE 'Europe/Copenhagen')::date),
  status     varchar(20)  NOT NULL DEFAULT 'afventer' CHECK (status IN ('afventer', 'sat_ned', 'solgt', 'kasseret')),
  ny_rabat   numeric(5,2) CHECK (ny_rabat IS NULL OR (ny_rabat > 0 AND ny_rabat <= 50)),  -- reglen: højst 50 %
  kommentar  varchar(300),
  opdateret  timestamptz  NOT NULL DEFAULT now(),
  CONSTRAINT uq_genvurdering UNIQUE (store_id, offer_ean, dato)
);

CREATE TABLE IF NOT EXISTS indsamling (
  id         serial PRIMARY KEY,
  status     varchar(20)  NOT NULL DEFAULT 'afventer' CHECK (status IN ('afventer', 'koerer', 'faerdig', 'fejl')),
  anmodet    timestamptz  NOT NULL DEFAULT now(),
  startet    timestamptz,
  afsluttet  timestamptz,
  besked     varchar(300)
);

-- Rabatregler pr. varegruppe (TO-BE-05 og RC5). "Standard" bruges, når en kategori ikke har sin egen regel.
--   dage_foer:   hvor mange dage før datoen varen kommer på dagens liste (1 = i dag og i morgen)
--   start_rabat: den rabat, varen bør have, når den sættes ned første gang
--   maks_rabat:  loftet. Butikkens regel er højst 50 %
CREATE TABLE IF NOT EXISTS rabatregel (
  kategori     varchar(100) PRIMARY KEY,
  dage_foer    integer      NOT NULL CHECK (dage_foer BETWEEN 1 AND 7),
  start_rabat  numeric(5,2) NOT NULL CHECK (start_rabat > 0 AND start_rabat <= 50),
  maks_rabat   numeric(5,2) NOT NULL CHECK (maks_rabat > 0 AND maks_rabat <= 50),
  aktiv        boolean      NOT NULL DEFAULT true,
  opdateret    timestamptz  NOT NULL DEFAULT now(),
  CONSTRAINT rabatregel_start_under_maks CHECK (start_rabat <= maks_rabat)
);
-- Forslag til start. Kød får to dage og højere startrabat, fordi det ikke kan gå til Too Good To Go (RC5).
-- Lægges kun i en tom tabel, så en regel, souschefen har slettet, ikke kommer igen ved næste start (G22).
-- aendringer_001.sql gør derefter kødreglen til en pilot, der starter slået fra (D7).
INSERT INTO rabatregel (kategori, dage_foer, start_rabat, maks_rabat)
SELECT * FROM (VALUES
  ('Standard',      1, 25, 50),
  ('Kød & fisk',    2, 30, 50),
  ('Mejeri & køl',  1, 25, 50),
  ('Brød & kager',  1, 30, 50)
) AS start (kategori, dage_foer, start_rabat, maks_rabat)
WHERE NOT EXISTS (SELECT 1 FROM rabatregel);

-- Brugere til login. Kun en rolle og en butik, aldrig et personnavn (brugernavnet er fx "souschef-1").
-- Adgangskoden gemmes kun som scrypt-hash (salt + hash), aldrig i klartekst.
CREATE TABLE IF NOT EXISTS bruger (
  id          serial PRIMARY KEY,
  brugernavn  varchar(40)  NOT NULL UNIQUE CHECK (brugernavn ~ '^[a-z0-9-]{3,40}$'),
  rolle       varchar(20)  NOT NULL CHECK (rolle IN ('medarbejder', 'souschef')),
  store_id    char(36)     NOT NULL REFERENCES store(store_id),
  hash        varchar(200) NOT NULL,
  aktiv       boolean      NOT NULL DEFAULT true,
  oprettet    timestamptz  NOT NULL DEFAULT now()
);
