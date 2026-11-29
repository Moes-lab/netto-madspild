-- Databasebruger til dashboardets server (web-containeren).
-- Må læse view'erne og butikkerne og ændre API'ets egne tabeller. Må IKKE røre målingerne (measurement, product).
--   psql -v pw="<adgangskode>" -f approlle.sql
SELECT 'CREATE ROLE dashboard_app LOGIN'
WHERE NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'dashboard_app') \gexec
ALTER ROLE dashboard_app WITH LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE PASSWORD :'pw';
GRANT CONNECT ON DATABASE netto TO dashboard_app;
GRANT USAGE ON SCHEMA public TO dashboard_app;
GRANT SELECT ON tableau_maalinger, tableau_dashboard, store TO dashboard_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON kvittering, genvurdering TO dashboard_app;
GRANT SELECT, INSERT ON indsamling TO dashboard_app;
GRANT USAGE ON SEQUENCE kvittering_id_seq, genvurdering_id_seq, indsamling_id_seq TO dashboard_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON rabatregel TO dashboard_app;
-- Login: appen må kun LÆSE brugerne. Brugere oprettes af administratoren (netto) med scripts/opret-bruger.mjs.
GRANT SELECT ON bruger TO dashboard_app;
