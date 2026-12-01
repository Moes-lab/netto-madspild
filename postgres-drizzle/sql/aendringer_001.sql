-- Skemaændring 001 for feature 001 Madspilds-radaren (data-model.md, "Ændringer og migrering").
-- Kører i én transaktion: fejler et trin, rulles alt tilbage. Er ændringen kørt før, gør filen intet.
-- Collectoren kører den ved start efter backuppen (collector/loop.sh):
--   psql -v ON_ERROR_STOP=1 -v backup=backup/foer_aendringer_001_ÅÅÅÅ-MM-DD_TTMM.sql -f aendringer_001.sql
-- Uden -v backup gemmes ingen backupfil i skemaaendring (fx i fixturen netto_fixtur).
\set ON_ERROR_STOP on
\if :{?backup}
\else
  \set backup ''
\endif

BEGIN;

-- Trin 1: loggen over skemaændringer
CREATE TABLE IF NOT EXISTS skemaaendring (
  id      varchar(40)  PRIMARY KEY,                  -- fx aendringer_001
  koert   timestamptz  NOT NULL DEFAULT now(),
  backup  varchar(200)                               -- backupfilen, collectoren tog før ændringen
);
LOCK TABLE skemaaendring IN EXCLUSIVE MODE;          -- to samtidige kørsler venter på hinanden
SELECT EXISTS (SELECT 1 FROM skemaaendring WHERE id = 'aendringer_001') AS allerede_koert \gset

\if :allerede_koert
  \echo 'aendringer_001 er allerede kørt. Intet ændret.'
  COMMIT;
\else

-- Trin 2: faste bemærkninger i stedet for fri tekst (K04, R7, HC-10) og hvem der oprettede rækken (D2, R12)
ALTER TABLE kvittering
  ADD COLUMN bemaerkning varchar(20)
    CONSTRAINT kvittering_bemaerkning_check CHECK (bemaerkning IN ('udsolgt', 'flyttet', 'beskadiget', 'andet')),
  ADD COLUMN oprettet_af integer CONSTRAINT kvittering_oprettet_af_fkey REFERENCES bruger(id) ON DELETE SET NULL;
ALTER TABLE kvittering RENAME COLUMN kommentar TO kommentar_udgaaet;   -- gamle data bliver, bruges og vises ikke

ALTER TABLE genvurdering
  ADD COLUMN bemaerkning varchar(20)
    CONSTRAINT genvurdering_bemaerkning_check CHECK (bemaerkning IN ('udsolgt', 'flyttet', 'beskadiget', 'andet')),
  ADD COLUMN oprettet_af integer CONSTRAINT genvurdering_oprettet_af_fkey REFERENCES bruger(id) ON DELETE SET NULL;
ALTER TABLE genvurdering RENAME COLUMN kommentar TO kommentar_udgaaet;

-- Trin 3: pilot og værn om Standard (R9, R10, D7, D10, HC-03)
ALTER TABLE rabatregel ADD COLUMN pilot boolean NOT NULL DEFAULT false;
-- Kun denne ene gang: kødreglen er en pilot og starter slået fra (D7). Slås den til senere, nulstilles den ikke.
UPDATE rabatregel SET pilot = true, aktiv = false, opdateret = now() WHERE kategori = 'Kød & fisk';
-- Standard er altid slået til og aldrig en pilot (FR-024). Brud giver 23514.
ALTER TABLE rabatregel ADD CONSTRAINT rabatregel_standard_altid_aktiv CHECK (kategori <> 'Standard' OR (aktiv AND NOT pilot));

-- Standard kan hverken slettes eller omdøbes. Fejlkode 23001, som koer() laver om til 409.
CREATE OR REPLACE FUNCTION rabatregel_standard_findes() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF OLD.kategori = 'Standard' AND (TG_OP = 'DELETE' OR NEW.kategori IS DISTINCT FROM OLD.kategori) THEN
    RAISE EXCEPTION 'Standard-reglen kan ikke slettes eller omdøbes'
      USING ERRCODE = '23001', CONSTRAINT = 'rabatregel_standard_findes', TABLE = 'rabatregel';
  END IF;
  RETURN CASE WHEN TG_OP = 'DELETE' THEN OLD ELSE NEW END;
END $$;
CREATE TRIGGER rabatregel_standard_findes
  BEFORE DELETE OR UPDATE OF kategori ON rabatregel
  FOR EACH ROW EXECUTE FUNCTION rabatregel_standard_findes();

-- Trin 4: brugernavnet er rolle og nummer, aldrig et personnavn (G11, HC-10).
-- Først tjekkes de eksisterende. Passer ét ikke, stopper ændringen, og intet ændres (omdøb dem efter T006).
DO $$
DECLARE n integer;
BEGIN
  SELECT count(*) INTO n FROM bruger
  WHERE NOT (brugernavn ~ '^(medarbejder|souschef)-[0-9]{1,4}$' AND split_part(brugernavn, '-', 1) = rolle);
  IF n > 0 THEN
    RAISE EXCEPTION 'aendringer_001 er stoppet: % brugernavn(e) er ikke rolle-nummer, fx souschef-1 (HC-10). Omdøb dem, og start collectoren igen', n;
  END IF;
END $$;
ALTER TABLE bruger DROP CONSTRAINT bruger_brugernavn_check;
ALTER TABLE bruger ADD CONSTRAINT bruger_brugernavn_check
  CHECK (brugernavn ~ '^(medarbejder|souschef)-[0-9]{1,4}$' AND split_part(brugernavn, '-', 1) = rolle);

-- Trin 5: kaldloggen (ADR-03, R2) og spærringen ved login (ADR-04, R3)
CREATE TABLE api_kald (
  id             serial       PRIMARY KEY,
  art            varchar(10)  NOT NULL CHECK (art IN ('planlagt', 'manuel')),
  indsamling_id  integer      REFERENCES indsamling(id),
  startet        timestamptz  NOT NULL DEFAULT now(),          -- skrives, før kaldet sendes
  afsluttet      timestamptz,                                  -- når kaldet og indlæsningen er færdige
  http_status    smallint,                                     -- 0 = intet svar (timeout eller netværksfejl)
  resultat       varchar(10)  NOT NULL DEFAULT 'koerer' CHECK (resultat IN ('koerer', 'ok', 'fejl')),
  fil            varchar(200),                                 -- relativt til data/, fx 2026-11-30/0900.json
  maalt          timestamp,                                    -- målingens tid i dansk tid, kun ved ok
  CONSTRAINT api_kald_manuel_har_bestilling CHECK ((art = 'manuel') = (indsamling_id IS NOT NULL)),
  CONSTRAINT api_kald_ok_er_gemt CHECK (resultat <> 'ok' OR (http_status = 200 AND fil IS NOT NULL AND maalt IS NOT NULL))
);
CREATE INDEX api_kald_startet_idx ON api_kald (startet);

CREATE TABLE login_forsoeg (
  noegle      char(64)     PRIMARY KEY,                        -- HMAC-SHA256 af brugernavnet, hex. Navnet gemmes aldrig
  antal       smallint     NOT NULL CHECK (antal >= 1),
  vindue_til  timestamptz  NOT NULL
);

-- Trin 6: butikkens områder (R4, D9, HC-02). Kategorien regnes som i tableau_maalinger, fordi den kommer derfra.
CREATE OR REPLACE VIEW radar_omraader AS
SELECT s.store_id, d.kategori AS omraade
FROM tableau_dashboard d
JOIN store s ON s.name = d.butik
WHERE d.dato >= (now() AT TIME ZONE 'Europe/Copenhagen')::date - 6
UNION
SELECT s.store_id, 'Ukendt' FROM store s;

-- En kvittering skal gælde et af butikkens områder. Gamle kvitteringer bliver stående:
-- triggeren tjekker kun nye rækker, og rækker, hvor område eller butik ændres.
-- Fejlkode 23514 med reglens navn, så koer() kan skelne den fra andre CHECK (T032).
CREATE OR REPLACE FUNCTION kvittering_omraade_i_butik() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF TG_OP = 'UPDATE' AND NEW.omraade = OLD.omraade AND NEW.store_id = OLD.store_id THEN
    RETURN NEW;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM radar_omraader r WHERE r.store_id = NEW.store_id AND r.omraade = NEW.omraade) THEN
    RAISE EXCEPTION 'Området er ikke et af butikkens områder'
      USING ERRCODE = '23514', CONSTRAINT = 'kvittering_omraade_i_butik', TABLE = 'kvittering', COLUMN = 'omraade';
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER kvittering_omraade_i_butik
  BEFORE INSERT OR UPDATE OF omraade, store_id ON kvittering
  FOR EACH ROW EXECUTE FUNCTION kvittering_omraade_i_butik();

-- Trin 7: ændringen er kørt
INSERT INTO skemaaendring (id, backup) VALUES ('aendringer_001', NULLIF(:'backup', ''));
COMMIT;
\echo 'aendringer_001 er kørt.'
\endif
