# Hela Tjörn

## Projekt
100 konkreta förslag för att vitalisera hela Tjörns kommun.
Oberoende, opolitisk plattform. Inspirerad av HBG City 100.

## Teknik
- **Framework:** Astro + React-öar (islands)
- **Styling:** Tailwind CSS
- **Deploy:** Statiska filer via nginx
- **Deploy-path:** /volume2/web/helatjorn (Synology NAS: neomeda-nas.lan)
- **Ingen backend**

## Kommandon

```bash
npm run dev      # Utvecklingsserver på http://localhost:4321
npm run build    # Bygg statiska filer till dist/
npm run preview  # Förhandsgranska bygget lokalt
```

## Deploy-workflow
Deploya alltid ändringar direkt till NAS efter varje kodändring:

```bash
npm run build
rsync -avz --delete dist/ mattiaswahlberg@neomeda-nas.lan:/volume2/web/helatjorn/
```

**Live:** https://helatjorn.se

## Språk & ton
- Lättläst svenska, korta meningar
- Positivt och framåtlutat — inga klagomål, bara förslag
- "Utifrån och in"-perspektiv

## Bilder
AI-genererade med Tjörn-specifik prägel:
- Orter: Skärhamn, Rönnäng, Klädesholmen, Myggenäs, Björlanda, Hälsö, Almön
- Kultur: Nordiska Akvarellmuseet, Pilane skulpturpark
- Fiske: räkor, hummer, makrill — Klädesholmens fiskehamn
- Natur: Skärgård, klippor, havet, Tjörns kust
- Landmärken: Tjörnbron, Skärhamns hamn
- INTE generiska Bohuslän-fiskebyar

### Bildgenerering — workflow
Verktyg: **nano-banana MCP** (Gemini 3 Pro Image)

```
1. Konfigurera API-nyckel (första gången): mcp__nano-banana__configure_gemini_token
2. Generera bild: mcp__nano-banana__generate_image med use_pro=true
   → Sparas i generated_imgs/ med auto-genererat filnamn
3. Kopiera till rätt plats:
   cp generated_imgs/<filnamn>.png public/images/proposals/tema0X-y.png
4. Bygg och deploya
```

Filnamnskonvention: `tema01-a.png` … `tema10-c.png` (3 bilder × 10 teman = 30 bilder totalt)

## Katalogstruktur

```
src/
  data/
    proposals/        # Förslagsdata — en fil per tema: tema-01-centrum.ts, tema-02-havet.ts ...
    types.ts          # TypeScript-typer (Proposal, Theme m.m.)
    themes.ts         # Temadefinitioner
  pages/
    index.astro       # Startsida
    forslag/[id].astro  # Förslagsdetaljsida (routing på id)
    tema/[id].astro     # Temaöversiktssida
  components/         # Astro- och React-komponenter
  layouts/            # Sidlayouter
```

## Lägga till/redigera förslag

Varje förslag är ett objekt i `src/data/proposals/tema-XX-namn.ts`.
Fälten `id`, `themeId`, `title`, `subtitle`, `story`, `what`, `why`, `who`, `cost`, `timeline` m.fl. — se `src/data/types.ts`.
Förslags-id är globalt unikt (1–100).

## Teman (10 st, 10 förslag per tema)
1. Centrum & mötesplatser (Skärhamn)
2. Havet & skärgården
3. Konst & kultur (Akvarellmuseet, Pilane)
4. Unga & framtid
5. Mat & skaldjur
6. Föreningar & gemenskap
7. Natur & friluftsliv
8. Byar & öar (Rönnäng, Klädesholmen, Myggenäs, Björlanda)
9. Koppla ihop (Stenungsund, Göteborg, kollektivtrafik, färjor)
10. Besöksnäring & innovation
