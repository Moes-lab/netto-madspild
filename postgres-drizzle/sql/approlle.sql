-- Login for dashboardets server (web-containeren). Køres én gang af administratoren med adgangskoden som psql-variabel,
-- så den aldrig står i en fil i Git:
--   psql -v pw="<adgangskode>" -f approlle.sql
-- Rettighederne gives af rettigheder.sql, som collectoren kører ved hver start (R14, HC-05).
SELECT 'CREATE ROLE dashboard_app'
WHERE NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'dashboard_app') \gexec
ALTER ROLE dashboard_app WITH LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE PASSWORD :'pw';
