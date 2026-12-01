-- Rettighederne for de to databasebrugere efter data-model.md, "Rettigheder pr. databasebruger" (R14, HC-05).
-- Collectoren kører filen ved hver start efter aendringer_001.sql, så nye tabeller altid har de rigtige rettigheder.
-- Rollerne laves uden login, hvis de mangler. Login og adgangskode gives kun af approlle.sql og laeserolle.sql,
-- som administratoren kører én gang. Filen rører aldrig login eller adgangskode.
--   dashboard_app:    webserveren. Læser views og butikker, ændrer API'ets egne tabeller, rører aldrig målingerne
--   dashboard_laeser: Tableau. Læser kun de to views
\set ON_ERROR_STOP on
SELECT 'CREATE ROLE dashboard_app NOLOGIN'
WHERE NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'dashboard_app') \gexec
SELECT 'CREATE ROLE dashboard_laeser NOLOGIN'
WHERE NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'dashboard_laeser') \gexec

BEGIN;
SELECT format('GRANT CONNECT ON DATABASE %I TO dashboard_app, dashboard_laeser', current_database()) \gexec
GRANT USAGE ON SCHEMA public TO dashboard_app, dashboard_laeser;

-- Start fra ingenting, så en ret, der ikke står i tabellen, aldrig bliver hængende
REVOKE ALL ON ALL TABLES IN SCHEMA public FROM dashboard_app, dashboard_laeser;
REVOKE ALL ON ALL SEQUENCES IN SCHEMA public FROM dashboard_app, dashboard_laeser;

-- dashboard_app (web). product, measurement og skemaaendring: ingen ret
GRANT SELECT ON store, tableau_maalinger, tableau_dashboard, radar_omraader, bruger, api_kald TO dashboard_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON kvittering, genvurdering, rabatregel, login_forsoeg TO dashboard_app;
GRANT SELECT, INSERT ON indsamling TO dashboard_app;
GRANT USAGE ON SEQUENCE kvittering_id_seq, genvurdering_id_seq, indsamling_id_seq TO dashboard_app;

-- dashboard_laeser (Tableau)
GRANT SELECT ON tableau_maalinger, tableau_dashboard TO dashboard_laeser;
COMMIT;
