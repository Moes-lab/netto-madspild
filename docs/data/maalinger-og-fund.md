# Målinger og fund

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Fra 11/11 til 27/11 er der lavet 13 målinger af de nedsatte varer i tre Netto-butikker i 2450 (og 4 testkørsler). Det giver 796 nedsatte varer. Seks ud af ti er mejeri og køl. Kød er under 10 % og får den laveste rabat af fødevarerne. Frugt og grønt findes slet ikke i data. Det er en stikprøve, ikke en konklusion.

| Begreb | Forklaring |
|---|---|
| **Måling** | Én kørsel af `hent.sh`: et øjebliksbillede af alle nedsatte varer i de tre butikker. |
| **Række** | Én nedsat vare i én butik ved én måling. Den samme vare kan tælle med i flere målinger. |
| **Testkørsel (dublet)** | En måling, der blev kørt flere gange lige efter hinanden for at teste scriptet. Svaret er det samme, så den tæller ikke med i analysen. |
| **Gennemsnit** | Summen delt med antallet. |
| **Median** | Den midterste værdi, når alle værdier står i rækkefølge. Påvirkes mindre af meget store eller små værdier. |
| **Stikprøve** | Et lille udsnit. Det kan vise et mønster, men ikke bevise det. |

---

## Alle målinger

Butikkerne er de tre Netto-butikker, API'et viser for postnummer 2450.

| Dato | Ugedag | Kl. | Støberiet | Tranehavevej | Vestre Teglgade | I alt | Gns. rabat | Bemærkning |
|---|---|---|---|---|---|---|---|---|
| 11/11 | onsdag | 10:22 | 21 | 16 | 15 | 52 | 36,2 % | Første måling (curl) |
| 16/11 | mandag | 12:57 | 19 | 8 | 12 | 39 | 35,7 % | |
| 16/11 | mandag | 17:33 | 20 | 9 | 15 | 44 | 38,0 % | |
| 16/11 | mandag | 17:35 | 20 | 9 | 15 | 44 | 38,0 % | Testkørsel |
| 16/11 | mandag | 17:37 | 20 | 9 | 15 | 44 | 38,0 % | Testkørsel |
| 16/11 | mandag | 18:24 | 20 | 8 | 16 | 44 | 38,2 % | |
| 16/11 | mandag | 22:35 | 16 | 9 | 17 | 42 | 38,2 % | |
| 17/11 | tirsdag | 08:47 | 20 | 8 | 10 | 38 | 39,4 % | |
| 17/11 | tirsdag | 09:59 | 19 | 8 | 9 | 36 | 38,0 % | |
| 17/11 | tirsdag | 21:18 | 14 | 23 | 37 | 74 | 35,6 % | |
| 17/11 | tirsdag | 21:42 | 14 | 23 | 37 | 74 | 35,6 % | Testkørsel |
| 17/11 | tirsdag | 21:55 | 14 | 23 | 37 | 74 | 35,6 % | Testkørsel |
| 18/11 | onsdag | 08:57 | 11 | 19 | 34 | 64 | 35,4 % | |
| 18/11 | onsdag | 14:17 | 15 | 18 | 27 | 60 | 35,0 % | |
| 19/11 | torsdag | 08:47 | 42 | 7 | 23 | 72 | 32,7 % | |
| 20/11 | fredag | 10:06 | 61 | 37 | 12 | 110 | 32,1 % | Dagen for mødet med Netto |
| 27/11 | fredag | 15:09 | 60 | 31 | 30 | 121 | 32,8 % | |

Fra 27/11 kl. 18:35 kører målingerne automatisk hver time (se [Tableau](../teknik/tableau.md#live-forbindelse-til-postgresql-opdaterer-selv)). Kørslerne 27/11 kl. 18:38 og 18:40 var test af opgaven og er markeret som testkørsler i databasen (`testkoersel`). Tabellen og tallene herunder dækker 11/11–27/11 kl. 15:09.

**I alt:** 17 filer, 1.032 rækker. Uden de 4 testkørsler: **13 målinger og 796 rækker**. Alle tal herunder er regnet uden testkørslerne.

> [!WARNING]
> Der er et hul fra 21/11 til 26/11, hvor der ikke er målt. Målingerne er lavet på forskellige tidspunkter af dagen. Det gør det svært at sammenligne dage og tidspunkter.

---

## Kategorier

| Kategori | Antal | Andel | Gns. rabat | Median | Andel med 50 % eller mere |
|---|---|---|---|---|---|
| Mejeri & køl | 481 | 60,4 % | 36,5 % | 35,5 % | 15 % |
| Brød & kager | 214 | 26,9 % | 35,5 % | 38,0 % | 7 % |
| Ukendt (ingen kategori) | 51 | 6,4 % | 28,9 % | 21,4 % | 14 % |
| Kød & fisk | 34 | 4,3 % | 25,9 % | 23,2 % | 3 % |
| Personlig pleje | 10 | 1,3 % | 20,0 % | 20,0 % | 0 % |
| Drikkevarer | 5 | 0,6 % | 35,3 % | 33,3 % | 0 % |
| Kolonial | 1 | 0,1 % | 56,4 % | 56,4 % | 100 % |
| **I alt** | **796** | **100 %** | **35,1 %** | **34,2 %** | **12 %** |

## Rabat

| | |
|---|---|
| Laveste rabat | 6,7 % |
| Højeste rabat | 71,3 % |
| Gennemsnit | 35,1 % |
| Median | 34,2 % |

| Rabatniveau | Antal | Andel |
|---|---|---|
| Under 30 % | 350 | 44 % |
| 30–49 % | 349 | 44 % |
| 50 % og mere | 97 | 12 % |

## Butikker, varer og tilbud

| | |
|---|---|
| Rækker pr. butik | Støberiet 338, Vestre Teglgade 257, Tranehavevej 201 |
| Forskellige varer (`product_ean`) | 276 |
| Forskellige tilbud (gul etiket i én butik) | 452 |
| Tilbud set i kun én måling | 309 |
| Tilbud set i to eller flere målinger | 143 (højst 9 gange) |
| Enhed | Alle varer er opgjort i stk. (`each`) |

---

## Fund

### Fund 1: Mejeri og køl fylder mest

Seks ud af ti nedsatte varer er mejeri og køl, og knap tre ud af ti er brød og kager. Det passer med, at det er varer med kort holdbarhed, der sættes ned.

### Fund 2: Kød sættes sjældent og kun lidt ned

Kategorien "Kød & fisk" er kun 4,3 % af varerne. Men 38 af de 51 varer uden kategori er kødvarer, når man ser på varenavnet, fx medister, hakket kød og flæsk.

| | Antal | Andel | Gns. rabat | Median | 50 % eller mere |
|---|---|---|---|---|---|
| Kød med kategori | 34 | 4,3 % | 25,9 % | 23,2 % | 1 |
| Kød uden kategori (ud fra varenavnet) | 38 | 4,8 % | 24,2 % | 20,4 % | 0 |
| **Kød i alt** | **72** | **9,0 %** | **25,0 %** | **23,2 %** | **1** |

Kød får i gennemsnit ca. 25 % rabat, mod ca. 37 % for mejeri og køl. Kun 1 ud af 72 kødvarer har 50 % rabat eller mere. Souschefen siger, at der er mest spild ved kød og grønt (interview 5.2). Data støtter derfor [RC5](../analyse/problemer-og-rodaarsager.md): kød får kort tid og lav rabat og bliver smidt ud i stedet for at blive solgt.

> [!NOTE]
> Opdelingen "ud fra varenavnet" er lavet af os og er ikke en officiel kategori. Den bør tjekkes, hvis tallet skal bruges i rapporten.

### Fund 3: Frugt og grønt findes ikke i data

Ingen af de 796 nedsatte varer er frugt og grønt, selv om souschefen siger, at der er meget spild ved grønt. Det kan betyde, at grønt ikke sættes ned med gul etiket i systemet, men går direkte til Too Good To Go eller skraldespanden. Det er et spørgsmål til næste samtale med butikken.

### Fund 4: Nogle varer har mere end 50 % rabat

12 % af varerne har 50 % rabat eller mere, op til 71 %. Souschefen siger, at rabatten højst må være 50 %, når man selv bestemmer (interview 3.3). Forskellen kan komme fra systemets prisforslag, eller fra at en vare med gule mærker sættes "endnu længere ned" (interview 3.1). Det skal afklares.

### Fund 5: Antallet svinger meget

Antallet af nedsatte varer svinger fra 36 til 121 pr. måling og er højest i de seneste målinger (20/11 og 27/11). Der er for få målinger til at sige, om det skyldes ugedagen, tidspunktet eller noget tredje, fx julevarer som medister.

---

## Begrænsninger

| Begrænsning | Betydning |
|---|---|
| Ingen salgsdata | Vi kan ikke se, hvad der bliver solgt, kun hvad der er sat ned |
| Øjebliksbilleder | Hver måling viser kun det øjeblik, den blev lavet |
| Tre butikker i ét postnummer | Kan ikke uden videre bruges om andre butikker |
| 13 målinger på uens tidspunkter | Kan vise mønstre, men ikke bevise dem |
| Manglende kategorier | 6,4 % af varerne har ingen kategori |
| Samme vare i flere målinger | Et tilbud kan tælle med op til 9 gange. Tallene er "nedsatte varer set", ikke forskellige varer |

---

## Sådan er tallene regnet

1. `scripts/lav_csv.py` laver alle filer i `data/` om til `export/maalinger.csv` (1.032 rækker).
2. De fire testkørsler fjernes: `2026-11-16/1735.json`, `2026-11-16/1737.json`, `2026-11-17/2142.json` og `2026-11-17/2155.json` (kolonnen `kilde_fil`).
3. Tallene er regnet i Python på de 796 rækker, der er tilbage. Filerne slettes ikke: de filtreres kun fra i analysen.

Samme tal i PostgreSQL (tiderne er gemt i UTC og regnes om til dansk tid først, se [Datamodel](datamodel.md#tidszoner-i-postgresql)):

```sql
WITH m AS (
  SELECT *,
         (measured_at AT TIME ZONE 'UTC') AT TIME ZONE 'Europe/Copenhagen' AS dansk_tid
  FROM measurement
)
SELECT COALESCE(NULLIF(split_part(p.category, '>', 1), ''), 'Ukendt') AS kategori,
       COUNT(*)                            AS antal,
       ROUND(AVG(m.percent_discount), 1)   AS gns_rabat
FROM m
JOIN product p ON p.ean = m.product_ean
WHERE m.dansk_tid NOT IN ('2026-11-16 17:35', '2026-11-16 17:37',
                          '2026-11-17 21:42', '2026-11-17 21:55')
GROUP BY kategori
ORDER BY antal DESC;
```
