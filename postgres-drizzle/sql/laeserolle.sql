-- Login for Tableau (dashboard_laeser). Køres én gang af administratoren med adgangskoden som psql-variabel,
-- så den aldrig står i en fil i Git:
--   psql -v pw="<adgangskode>" -f laeserolle.sql
-- Rettighederne (kun SELECT på tableau_maalinger og tableau_dashboard) gives af rettigheder.sql,
-- som collectoren kører ved hver start (R14, HC-05).
SELECT 'CREATE ROLE dashboard_laeser'
WHERE NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'dashboard_laeser') \gexec
ALTER ROLE dashboard_laeser WITH LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE PASSWORD :'pw';
