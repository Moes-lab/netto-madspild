# Collector: henter målinger fra Salling Groups API hver time og lægger dem i PostgreSQL.
FROM node:22-alpine
# postgresql17-client: pg_dump skal have samme major-version som serveren (postgres:17), ellers fejler backuppen (G24).
RUN apk add --no-cache bash curl postgresql17-client tzdata
ENV TZ=Europe/Copenhagen
WORKDIR /app
COPY postgres-drizzle/package.json postgres-drizzle/package-lock.json postgres-drizzle/
RUN cd postgres-drizzle && npm ci --no-audit --no-fund
COPY postgres-drizzle/src postgres-drizzle/src
COPY postgres-drizzle/tsconfig.json postgres-drizzle/
COPY postgres-drizzle/sql postgres-drizzle/sql
COPY hent.sh ./
COPY collector/loop.sh collector/indsaml.sh collector/
RUN sed -i 's/\r$//' hent.sh collector/*.sh
CMD ["bash", "/app/collector/loop.sh"]
