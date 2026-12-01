// Visningsnavne og fejltekster ét sted (R8, D8). Data og API bruger værdierne til venstre, skærmene viser teksten til højre.
// Kilde: specs/001-madspilds-radar/contracts/skaermbilleder.md, "Faste tekster" og fælles regel 7.
// Filen er ren og har ingen imports, så den kan bruges både på serveren, i browseren og i unit tests (R19).

export const NAVN = {
  rolle: { morgenhold: "Morgenhold", aftenhold: "Aftenhold", souschef: "Souschef", butikschef: "Butikschef" },
  status: { afventer: "Afventer", sat_ned: "Sat ned", solgt: "Solgt", kasseret: "Kasseret" },
  bemaerkning: { udsolgt: "Udsolgt", flyttet: "Flyttet", beskadiget: "Beskadiget", andet: "Andet" },
  handling: { "sæt ned": "Sæt ned", "ved loftet": "Ved loftet", behold: "Behold", "manuel vurdering": "Kræver manuel vurdering" },
  kald: { planlagt: "Planlagt", manuel: "Bestilt" },
  niveau: { "Under 30 %": "rabat < 30 %", "30-49 %": "30 % ≤ rabat < 50 %", "50 % og mere": "rabat ≥ 50 %" },
} as const;

export type Felt = keyof typeof NAVN;

// Visningsnavnet for en fast værdi. En ukendt værdi vises, som den er, så den ikke forsvinder fra skærmen.
export function vis(felt: Felt, vaerdi: string): string {
  return (NAVN[felt] as Record<string, string>)[vaerdi] ?? vaerdi;
}

// Områdets navn: varegruppen, som den står i data, undtagen "Ukendt", som vises som "Uden kategori"
export const omraadeNavn = (omraade: string) => (omraade === "Ukendt" ? "Uden kategori" : omraade);

// Faste bemærkninger (K04, HC-10). Samme liste som CHECK i databasen.
export const BEMAERKNINGER = Object.keys(NAVN.bemaerkning) as (keyof typeof NAVN.bemaerkning)[];

// Fejltekster på skærmene (fælles regel 7). 400, 409 og 429 viser API'ets egen besked.
export const FEJLTEKST = {
  401: "Du skal logge ind",
  deaktiveret: "Brugeren er deaktiveret",
  403: "Du har ikke adgang til dette",
  503: "Databasen svarer ikke lige nu. Prøv igen om lidt.",
  ingenForbindelse: "Ingen forbindelse. Prøv igen.",
  login401: "Forkert brugernavn eller adgangskode",
  ukendt: "Noget gik galt. Prøv igen.",
} as const;

// Dagens listes dækning (FR-003, K05 note). Står på listen og i API-svaret
export const DAEKNING = "Listen viser kun varer med gul etiket. Varer uden gul etiket tjekkes og kasseres som i dag.";

// Tilstande (skærmkontrakten, "Tilstande")
export const TILSTAND = {
  ingenData: "Ingen data endnu. Første måling kommer ved næste hele time kl. 7–22.",
  nulVarer: (kl: string) => `Ingen nedsatte varer i målingen kl. ${kl}.`,
  foraeldet: (kl: string) => `Tallene er fra kl. ${kl} og over 2 timer gamle.`,
  maalt: (kl: string, minutter: number) => `Målt kl. ${kl} (for ${minutter} min siden)`,
} as const;
