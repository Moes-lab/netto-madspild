#!/bin/bash
# Linjen ovenfor ("shebang") fortæller systemet, at filen skal køres med bash.
# Uden den ved ./hent.sh ikke, hvilket program der skal fortolke scriptet.

# Henter nedsatte varer fra Salling Food Waste API (postnr. 2450).
# Hver måling gemmes som sin egen fil: data/ÅÅÅÅ-MM-DD/TTMM.json

# Skift til den mappe, hvor scriptet ligger ($0 = scriptets sti, dirname = mappen).
# Hvorfor: så .env, data/ og hent.log altid findes, uanset hvorfra scriptet startes.
cd "$(dirname "$0")"

# Læs .env (indeholder SALLING_TOKEN=...) og gør variablen tilgængelig for scriptet.
# Hvorfor: API-nøglen må ikke stå i koden eller i Git - den ligger kun i .env,
# som er udelukket i .gitignore.
export $(cat .env)

# Hent dato, klokkeslæt og sekunder med ét enkelt kald til date,
# fx "2026-11-17 2155 39", og fordel dem i tre variabler.
# Hvorfor ét kald: så dato og tid ikke kan skifte midt i kørslen (fx ved midnat).
read DATO KL SEK <<< "$(date '+%Y-%m-%d %H%M %S')"

# Opret dagens mappe, fx data/2026-11-17.
# Hvorfor -p: laver også data/ hvis den mangler, og giver ingen fejl hvis mappen findes.
mkdir -p "data/$DATO"

# Navn på en midlertidig fil. $$ er scriptets proces-id, så navnet er unikt.
# Hvorfor: vi kender først HTTP-status, når svaret er hentet - først derefter
# ved vi, om filen skal i dagens mappe eller i data/fejl.
TMP="data/.hent-$$.tmp"

# Opret den midlertidige fil tom (":" er bash' "gør ingenting"-kommando, ">" laver filen).
# Hvorfor: så filen findes, selv hvis curl slet ikke får forbindelse (status 000).
: > "$TMP"

# Kald API'et med curl:
#   -s                 = stille, ingen fremdriftsbjælke
#   -o "$TMP"          = gem svaret (JSON) i den midlertidige fil
#   -w "%{http_code}"  = skriv kun HTTP-statuskoden ud, som gemmes i STATUS
#   -H "Authorization: Bearer ..." = send API-nøglen i headeren (ikke i URL'en)
#   ?zip=2450          = kun butikker i postnummer 2450
STATUS=$(curl -s -o "$TMP" -w "%{http_code}" -H "Authorization: Bearer $SALLING_TOKEN" "https://api.sallinggroup.com/v1/food-waste/?zip=2450")

# Er status 200 (OK), gemmes svaret i dagens mappe med klokkeslæt som navn.
if [ "$STATUS" = "200" ]; then
  MAPPE="data/$DATO"; NAVN="$KL"; MARK=""
# Ellers er det en fejl: svaret gemmes i data/fejl med dato i navnet
# (mappen deles af alle dage), og MARK sætter "FEJL" foran i loggen.
# Hvorfor gemme fejlen: så man kan se, hvad API'et svarede. Intet slettes.
else
  MAPPE="data/fejl"; NAVN="${DATO}_$KL"; MARK="FEJL "
  # Opret fejlmappen, hvis den ikke findes.
  mkdir -p "$MAPPE"
fi

# Første bud på filnavn, fx data/2026-11-17/2155.json.
FIL="$MAPPE/$NAVN.json"

# Findes filen allerede (to kørsler i samme minut), tilføjes sekunder: 215539.json.
# Hvorfor: rådata må aldrig overskrives.
[ -e "$FIL" ] && FIL="$MAPPE/$NAVN$SEK.json"

# Tæller til løbenummer, hvis selv navnet med sekunder er optaget.
n=1

# Så længe filnavnet er optaget, prøv 215539_1.json, 215539_2.json osv.
# Hvorfor: garanterer et ledigt navn i alle tilfælde.
while [ -e "$FIL" ]; do FIL="$MAPPE/$NAVN${SEK}_$n.json"; n=$((n+1)); done

# Flyt den midlertidige fil over på det endelige navn.
# Hvorfor -n: ekstra sikkerhed - mv overskriver aldrig en eksisterende fil.
mv -n "$TMP" "$FIL"

# Tilføj én linje i hent.log med tid, evt. FEJL, status og filnavn.
# Hvorfor >>: tilføjer nederst i loggen i stedet for at overskrive den (>).
echo "$(date) ${MARK}status=$STATUS fil=$FIL" >> hent.log

# Vis resultatet i terminalen, så brugeren straks kan se, om det lykkedes.
echo "${MARK}Status: $STATUS · Gemt i $FIL"
