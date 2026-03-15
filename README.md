# Hela Tjörn

100 konkreta förslag för att vitalisera Tjörns kommun.

Oberoende, opolitisk plattform med positiva idéer för Tjörns framtid — inspirerad av [HBG City 100](https://hbgcity100.se/).

**Live:** [helatjorn.se](https://helatjorn.se)

## Teknik

- [Astro](https://astro.build) med React-öar
- Tailwind CSS
- Statiska filer, ingen backend

## Komma igång

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # Bygg till dist/
```

## Struktur

```
src/
  data/
    proposals/   # Förslagsdata (tema-01-centrum.ts … tema-10-besok.ts)
    types.ts
    themes.ts
  pages/
    index.astro
    forslag/[id].astro
    tema/[id].astro
  components/
  layouts/
public/
  images/proposals/  # 30 AI-genererade bilder (tema01-a.png … tema10-c.png)
```

## Teman

1. Centrum & mötesplatser
2. Havet & skärgården
3. Konst & kultur
4. Unga & framtid
5. Mat & skaldjur
6. Föreningar & gemenskap
7. Natur & friluftsliv
8. Byar & öar
9. Koppla ihop
10. Besöksnäring & innovation
