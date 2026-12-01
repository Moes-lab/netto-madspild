// Opretter eller opdaterer en login-bruger. Skriver SQL til stdout, som køres af administratoren (netto).
// Adgangskoden læses fra miljøvariablen NY_ADGANGSKODE, så den aldrig står i kommandoen eller i historikken.
//   PowerShell: $env:NY_ADGANGSKODE = "..."; node scripts/opret-bruger.mjs souschef-1 souschef <butikId> | docker exec -i netto-postgres psql -U netto -d netto
import { randomBytes, scrypt } from "node:crypto";

// Brugernavnet er rolle og nummer, aldrig et personnavn (HC-10, NFR-007). Samme regel som databasens CHECK
// bruger_brugernavn_check, så fejlen kommer her, før der skrives SQL (G11).
const BRUGERNAVN = /^(medarbejder|souschef)-[0-9]{1,4}$/;
const [navn, rolle, butikId] = process.argv.slice(2);
const pw = process.env.NY_ADGANGSKODE;
if (!["medarbejder", "souschef"].includes(rolle) || !/^[0-9a-f-]{36}$/i.test(butikId ?? "")) {
  console.error("Brug: node scripts/opret-bruger.mjs <rolle-nummer> <medarbejder|souschef> <butikId>");
  process.exit(1);
}
if (!BRUGERNAVN.test(navn ?? "") || navn.split("-")[0] !== rolle) {
  console.error(`Ugyldigt brugernavn. Brug rollen og et nummer på 1-4 cifre, fx ${rolle}-12. Personnavne er ikke tilladt (HC-10)`);
  process.exit(1);
}
if (!pw || pw.length < 12) {
  console.error("Sæt NY_ADGANGSKODE (mindst 12 tegn) først");
  process.exit(1);
}
const salt = randomBytes(16);
scrypt(pw, salt, 32, (err, h) => {
  if (err) throw err;
  const hash = `scrypt$${salt.toString("base64url")}$${h.toString("base64url")}`;
  console.log(`INSERT INTO bruger (brugernavn, rolle, store_id, hash) VALUES ('${navn}', '${rolle}', '${butikId}', '${hash}')
ON CONFLICT (brugernavn) DO UPDATE SET rolle = EXCLUDED.rolle, store_id = EXCLUDED.store_id, hash = EXCLUDED.hash, aktiv = true;`);
});
