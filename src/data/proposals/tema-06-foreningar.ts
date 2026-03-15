import type { Proposal } from '../types';

export const tema06: Proposal[] = [
  {
    id: 51,
    themeId: 6,
    title: 'Tjörns föreningshus',
    subtitle: 'Gemensam lokal för öns föreningar',
    story:
      'Det är en tisdag och tre föreningar delar på lokalen i Myggenäs. Schackklubben packar undan sina bräden, en bridgeklubb sätter sig ner och i rummet bredvid övar en körgrupp. Allt under ett tak. Lokalen lever från morgon till kväll.',
    what:
      'Ett föreningshus i Myggenäs med flexibla lokaler för möten, träning, kulturaktiviteter och verksamhet. Bokningssystem online gör det enkelt för föreningar att dela på ytorna.',
    why:
      'Många av Tjörns föreningar saknar tillgång till egna lokaler och tvingas hyra dyrt eller mötas i privata hem. Ett gemensamt föreningshus stärker föreningslivet och skapar en ny mötesplats på ön.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Tjörns föreningar', 'Studieförbundet Vuxenskolan Tjörn', 'Röda Korset Tjörn'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Myggenäs',
    sustainability: { social: 5, ecological: 1, economic: 3 },
    associations: ['Studieförbundet Vuxenskolan Tjörn', 'Röda Korset Tjörn'],
    type: 'Infrastruktur',
  },
  {
    id: 52,
    themeId: 6,
    title: 'Välkommen till Tjörn',
    subtitle: 'Introduktionsprogram för nyinflyttade',
    story:
      'Du har precis flyttat till Rönnäng från Göteborg. Efter tre veckor ringde kommunen och bjöd in till en träff med andra nyinflyttade. Du fick en guide till öns föreningar, träffade grannar och fick numret till en kontaktperson. Ön kändes plötsligt lite mindre stor.',
    what:
      'Ett strukturerat introduktionsprogram för nyinflyttade på Tjörn: välkomstträff, guide till föreningslivet, grannskapsambassadörer och en digital plattform för att hitta aktiviteter och kontakter.',
    why:
      'Tjörn är en ö och kan upplevas som svår att ta sig in i socialt. Ett aktivt välkomstprogram minskar utanförskap och ökar sannolikheten att inflyttade stannar och engagerar sig.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Röda Korset Tjörn', 'Tjörns föreningar', 'Studiefrämjandet Tjörn'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Nyinflyttade',
    season: 'Året runt',
    location: 'Hela Tjörn',
    sustainability: { social: 5, ecological: 1, economic: 2 },
    associations: ['Röda Korset Tjörn', 'Studiefrämjandet Tjörn'],
    type: 'Tjänst',
  },
  {
    id: 53,
    themeId: 6,
    title: 'Generationsbryggan',
    subtitle: 'Meningsfull kontakt mellan äldre och unga',
    story:
      'Du är åttiosju och bor ensam sedan maken gick bort. Varje tisdag kommer en sjutton-åring och läser högt ur en bok du valt. Ni dricker te och pratar om livet. Det är veckans viktigaste stund — för er båda.',
    what:
      'Ett matchningsprogram kopplar äldre Tjörnsbor med unga volontärer för gemensamma aktiviteter: besök, promenader, läsning, datastöd och berättarsamtal. Koordineras av volontärsamordnare på kommunen.',
    why:
      'Ensamhet bland äldre och meningslöshet bland unga är parallella problem. Generationsbryggan tar tag i båda — och bevarar historier och kunskaper som annars försvinner.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Röda Korset Tjörn', 'Tjörns skolor', 'Studiefrämjandet Tjörn'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Äldre och unga',
    season: 'Året runt',
    location: 'Hela Tjörn',
    sustainability: { social: 5, ecological: 1, economic: 1 },
    associations: ['Röda Korset Tjörn', 'Pensionärsföreningen Tjörn'],
    type: 'Tjänst',
  },
  {
    id: 54,
    themeId: 6,
    title: 'Idrottsdag för hela Tjörn',
    subtitle: 'Samlad idrottsdag där alla föreningar möts',
    story:
      'Det är en lördag i maj och du åker runt på Tjörn och besöker tre olika idrottsdemonstrationer. Simklubb på morgonen, innebandyturné vid lunchtid, fotboll på eftermiddagen. Barnen testar allt och du möter föräldrar från hela ön. Det är den bästa lördagen på länge.',
    what:
      'En annual idrottsdag där alla Tjörns idrottsföreningar presenterar sin verksamhet samtidigt, på koordinerade tider. Barn och unga kan prova på alla idrotter. Föreningarna samverkar kring rekrytering.',
    why:
      'Tjörns idrottsföreningar är splittrade och konkurrerar om samma barn och vuxna. En samlad idrottsdag synliggör det totala utbudet och skapar samverkan snarare än konkurrens.',
    who: {
      primary: 'Tjörns IF',
      supporting: ['Tjörns Simklubb', 'Tjörns Segelsällskap', 'Tjörns kommun'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Familjer',
    season: 'Vår',
    location: 'Hela Tjörn',
    sustainability: { social: 5, ecological: 1, economic: 2 },
    associations: ['Tjörns IF', 'Tjörns Simklubb'],
    type: 'Event',
  },
  {
    id: 55,
    themeId: 6,
    title: 'Frivilligcentralen Tjörn',
    subtitle: 'Samlad portal för volontärarbete på ön',
    story:
      'Du vill hjälpa till men vet inte hur. Du söker på "volontär Tjörn" och hittar Frivilligcentralens sida. Där finns femton olika uppdrag: läxhjälp, matutdelning, strandsanering, besöksvän. Du väljer ett och träffar en koordinator nästa dag. Det var enklare än du trodde.',
    what:
      'En central volontärplattform för Tjörn med en webbsida och en telefonnummer. Föreningar och organisationer lägger upp sina behov. Volontärer registrerar sin profil och matchas med uppdrag.',
    why:
      'Tjörn har ett starkt föreningsliv men svårt att nå nya volontärer. En samlad central gör det enkelt att säga ja och minskar klyftan mellan viljan att hjälpa och vägen till ett uppdrag.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Röda Korset Tjörn', 'Studiefrämjandet Tjörn', 'Tjörns kyrkor'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Hela Tjörn',
    sustainability: { social: 5, ecological: 1, economic: 1 },
    associations: ['Röda Korset Tjörn', 'Tjörns kyrkor'],
    type: 'Tjänst',
  },
  {
    id: 56,
    themeId: 6,
    title: 'Sportfiske för integration',
    subtitle: 'Fiskeaktiviteter för nyanlända och ensamkommande',
    story:
      'Du kom till Tjörn från Somalia för ett år sedan och kan fortfarande inte riktigt svenska. Men vid bryggan i Klädesholmen behövs inga ord. Fiskespöt, havet och en nyfångad makrill kommunicerar utan tolk. Du skrattar för första gången på länge.',
    what:
      'Regelbundna fiskeaktiviteter för nyanlända och ensamkommande i samarbete med lokala fiskeföreningar. Aktiviteterna kombinerar naturupplevelse, social gemenskap och praktisk svenska.',
    why:
      'Integration handlar om kontaktytor. Fiske vid havet ger en gemensam aktivitet som kräver minimalt av språkliga förkunskaper och maximalt av gemensamt fokus och naturlig stämning.',
    who: {
      primary: 'Röda Korset Tjörn',
      supporting: ['Tjörns Sportfiskeklubb', 'Tjörns kommun', 'Studiefrämjandet Tjörn'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Nyanlända',
    season: 'Sommar',
    location: 'Klädesholmen och Rönnäng',
    sustainability: { social: 5, ecological: 2, economic: 1 },
    associations: ['Röda Korset Tjörn', 'Tjörns Sportfiskeklubb'],
    type: 'Program',
  },
  {
    id: 57,
    themeId: 6,
    title: 'Tjörns hembygdsforum',
    subtitle: 'Samlad digital plats för öns historia och minnen',
    story:
      'Din mormor berättar om hur det var att växa upp i Klädesholmen på 1940-talet. Du spelar in och laddar upp på Tjörns hembygdsforum. En vecka senare har femhundra personer lyssnat. Hennes röst bär en historia som annars aldrig dokumenterats.',
    what:
      'En digital plattform för Tjörns historia samlar foton, berättelser, kartor och muntliga vittnesmål från hela ön. Hembygdsföreningar koordinerar insamlingen. Tillgänglig för alla och gratis att bidra till.',
    why:
      'Tjörn bär på en hundraårig fiskeri- och sjöfartshistoria som håller på att glömmas. Ett levande digitalt arkiv bevarar den för kommande generationer och stärker den lokala identiteten.',
    who: {
      primary: 'Tjörns hembygdsförening',
      supporting: ['Tjörns bibliotek', 'Tjörns kommun', 'Skolor på Tjörn'],
    },
    cost: 'Liten',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Hela Tjörn',
    sustainability: { social: 4, ecological: 1, economic: 1 },
    associations: ['Tjörns hembygdsförening', 'Tjörns bibliotek'],
    type: 'Tjänst',
  },
  {
    id: 58,
    themeId: 6,
    title: 'Gemenskapsträdgård i Skärhamn',
    subtitle: 'Öppen odling för alla som vill delta',
    story:
      'Det är en lördagsmorgon och du vattnar din odlingsrad i gemenskapsträdgården på Skärhamns norra sida. Bredvid dig planterar en pensionär potatis och förklarar varför man ska lägga dem med skottknölen uppåt. Du antecknar och går hem med en påse av förra säsongens lök.',
    what:
      'En gemenskapsträdgård i Skärhamn med odlingslotter för uthyrning och en fri zon där vem som helst kan delta. Regelbundna träffar och kunskapsdelning. Barnvänlig med pedagogiska inslag.',
    why:
      'Odling skapar gemenskap och naturkontakt. En gemensam trädgård ger alla — även de utan tomt — möjlighet att odla och bygger band mellan grannar och generationer.',
    who: {
      primary: 'Studiefrämjandet Tjörn',
      supporting: ['Tjörns kommun', 'Tjörns Naturskyddsförening', 'Lokala lantbrukare'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Vår/sommar',
    location: 'Skärhamn',
    sustainability: { social: 5, ecological: 4, economic: 1 },
    associations: ['Studiefrämjandet Tjörn', 'Tjörns Naturskyddsförening'],
    type: 'Plats',
  },
  {
    id: 59,
    themeId: 6,
    title: 'Föreningsnatten',
    subtitle: 'Öppen kväll där Tjörns föreningar presenterar sig',
    story:
      'Det är en onsdagskväll i september och kommunhuset är fullpackat. Tjugofem föreningar har ställt upp informationsbord. Du passerar segelsällskapet, körgruppen och djurskyddsföreningen. Du skriver upp dig på seglingskursen och körens provsjungning. Kvällen förändrar din höst.',
    what:
      'En annual föreningsnatt i kommunhuset där alla Tjörns föreningar presenterar sig för nyinflyttade och de som vill engagera sig. Mingel, information och registrering direkt på plats.',
    why:
      'Många Tjörnsbor vet inte vad som finns på ön att engagera sig i. Föreningsnatten synliggör det totala utbudet och sänker tröskeln att ta det första steget till ett engagemang.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Tjörns föreningar', 'Studiefrämjandet Tjörn', 'Studieförbundet Vuxenskolan Tjörn'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Höst',
    location: 'Tjörns kommunhus',
    sustainability: { social: 5, ecological: 1, economic: 1 },
    associations: ['Tjörns IF', 'Tjörns hembygdsförening'],
    type: 'Event',
  },
  {
    id: 60,
    themeId: 6,
    title: 'Tjörns körfestival',
    subtitle: 'Samlad körfestival i Skärhamn',
    story:
      'Det är en aprillördag och Skärhamns kyrka är fullpackad. Sju körer från Tjörn och grannöarna sjunger var för sig och tillsammans i ett sjuklockigt avslut. Solen lyser in genom fönstren. Du har aldrig hört något så vackert i den här kyrkan.',
    what:
      'En annual körfestival samlar Tjörns och grannbygdernas körer för konserter i Skärhamns kyrka och kulturhuset. Workshoppar och gemensam repetition för de deltagande körerna under en hel helg.',
    why:
      'Körrörelsen är en av de starkaste mötesplatserna för vuxna på Tjörn men körer sjunger sällan tillsammans. En festival stärker nätverket och ger en samlad konstnärlig upplevelse som drar publik långt utifrån.',
    who: {
      primary: 'Tjörns Musiksällskap',
      supporting: ['Tjörns kyrkor', 'Tjörns kulturhus', 'Tjörns kommun'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Vår',
    location: 'Skärhamns kyrka och kulturhus',
    sustainability: { social: 5, ecological: 1, economic: 2 },
    associations: ['Tjörns Musiksällskap', 'Tjörns kyrkor'],
    type: 'Event',
  },
];
