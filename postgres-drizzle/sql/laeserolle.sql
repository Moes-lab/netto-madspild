-- Databasebruger til dashboardet, der KUN må læse de to views (ikke tabellerne, og intet skrive eller slette).
-- Køres med adgangskoden som psql-variabel, så den aldrig står i en fil i Git:
--   psql -v pw="<adgangskode>" -f laeserolle.sql
SELECT 'CREATE ROLE dashboard_laeser LOGIN'
WHERE NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'dashboard_laeser') \gexec
ALTER ROLE dashboard_laeser WITH LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE PASSWORD :'pw';
GRANT CONNECT ON DATABASE netto TO dashboard_laeser;
GRANT USAGE ON SCHEMA public TO dashboard_laeser;
GRANT SELECT ON tableau_maalinger, tableau_dashboard TO dashboard_laeser;
