import type { Proposal } from '../types';

export const tema09: Proposal[] = [
  {
    id: 81,
    themeId: 9,
    title: 'Direktbuss Tjörn–Göteborg',
    subtitle: 'Expressförbindelse utan byten för pendlare',
    story:
      'Det är måndag morgon och du sitter på expressbussen i Skärhamn. Inga byten, inga väntetider. Sextio minuter senare kliver du av på Göteborgs centralstation. Det finns tre avgångar per timme och alla är halvfulla. Du förstår inte varför detta inte funnits tidigare.',
    what:
      'En direktbuss utan byten mellan Skärhamn och Göteborg C under rusningstrafik. Expressbussen kör via Tjörnbron och E6 utan mellanstop. Samordning med Västtrafik och regional planering.',
    why:
      'Den dagliga pendlingen till Göteborg via Stenungsund är tidskrävande och frustrerande med dagens kollektivtrafik. En direktbuss ökar Tjörns attraktivitet som bostadsort och minskar bilpendlingen.',
    who: {
      primary: 'Västtrafik',
      supporting: ['Tjörns kommun', 'Region Västra Götaland', 'Tjörns Pendlarförening'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Pendlare',
    season: 'Året runt',
    location: 'Tjörn–Göteborg',
    sustainability: { social: 5, ecological: 4, economic: 4 },
    associations: ['Tjörns Pendlarförening', 'Tjörns Företagare'],
    type: 'Infrastruktur',
  },
  {
    id: 82,
    themeId: 9,
    title: 'Cykelväg längs Tjörnbron',
    subtitle: 'Säker och vacker cykelväg över bron',
    story:
      'Det är en solig majmorgon och du cyklar över Tjörnbron för första gången på egen stig. Vinden från Kattegatt drar i håret och vy mot öarna är fantastisk. Du är på fastlandet på tjugo minuter. Du inser att du cyklar till jobbet tre dagar i veckan hädanefter.',
    what:
      'En separerad och säker cykelväg byggs parallellt med Tjörnbron, sammanlänkad med gång- och cykelvägar på båda sidor. Standard för elcykel och säker vintertid.',
    why:
      'Tjörnbron är den enda landförbindelsen men saknar säker cykelbana. En cykelväg öppnar för cykel-pendling, minskar bilberoende och gör Tjörn till en mer hållbar ö att bo på.',
    who: {
      primary: 'Trafikverket',
      supporting: ['Tjörns kommun', 'Region Västra Götaland', 'Tjörns Cykelklubb'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Pendlare och cyklister',
    season: 'Året runt',
    location: 'Tjörnbron',
    sustainability: { social: 4, ecological: 5, economic: 3 },
    associations: ['Tjörns Cykelklubb', 'Friluftsfrämjandet Tjörn'],
    type: 'Infrastruktur',
  },
  {
    id: 83,
    themeId: 9,
    title: 'Pendlarfärja Tjörn–Göteborg',
    subtitle: 'Havsfärja som alternativ till landsvägen',
    story:
      'Det är en tisdagsmorgon och du sätter dig ombord på pendlarfärjan i Skärhamn. Havet är lugnt och du arbetar i lugn ro under de sjuttiofem minuterna mot Lilla Bommen. Du är i Göteborg utan stress och utan att ha sett en enda trafikstockning.',
    what:
      'En pendlarfärja utreds och planeras mellan Skärhamn och centrala Göteborg. Kapacitet för pendlare med cykel. Subventionerat av Region Västra Götaland som en del av det regionala kollektivtrafiksystemet.',
    why:
      'En havsfärja är ett attraktivt och hållbart komplement till landsvägen. Den minskar trycket på Tjörnbron och E6, och gör pendling till en positiv upplevelse snarare än en belastning.',
    who: {
      primary: 'Region Västra Götaland',
      supporting: ['Tjörns kommun', 'Västtrafik', 'Privata rederier'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Pendlare',
    season: 'Året runt',
    location: 'Skärhamn–Göteborg',
    sustainability: { social: 4, ecological: 4, economic: 4 },
    associations: ['Tjörns Pendlarförening', 'Tjörns Företagare'],
    type: 'Infrastruktur',
  },
  {
    id: 84,
    themeId: 9,
    title: 'Elcykelpool på Tjörn',
    subtitle: 'Delad elcykelflotta för lokala resor på ön',
    story:
      'Du ska till Klädesholmen från Skärhamn och det är för långt att gå men för nära att ta bilen. Du unlockear en elcykel vid hamnstationen och är framme på tolv minuter. På vägen passerar du tre vackra utsikter. Du lämnar tillbaka cykeln och promenerar hem. Det var perfekt.',
    what:
      'En elcykelpool med stationer i Skärhamn, Myggenäs, Rönnäng och Klädesholmen. Uthyrning per timme eller dygn via app. Laddstationer med solceller. Samordnat av kommunen med privat operatör.',
    why:
      'Tjörn är för stort att gå men för litet för att det ska löna sig med bil för korta turer. En elcykelpool kopplar ihop öns byar utan bil och ger besökare och boende ett klimatsmart alternativ.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Privat mobilitetsleverantör', 'Tjörns Cykelklubb', 'Tjörn Turism'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Vår/sommar/höst',
    location: 'Hela Tjörn',
    sustainability: { social: 4, ecological: 5, economic: 3 },
    associations: ['Tjörns Cykelklubb', 'Friluftsfrämjandet Tjörn'],
    type: 'Tjänst',
  },
  {
    id: 85,
    themeId: 9,
    title: 'Tjörns interna busskrets',
    subtitle: 'Ringled med buss som kopplar byarna på ön',
    story:
      'Det är en tisdag och du vill åka från Rönnäng till Klädesholmen utan bil. Med den nya ringbussen tar det tjugo minuter och avgår varje heltimme. Äldre invånare som inte kör bil kan äntligen ta sig runt på ön självständigt. Det förändrar deras vardag.',
    what:
      'En intern busslinje kopplar Tjörns byar i en rundlinjestruktur: Skärhamn–Klädesholmen–Rönnäng–Myggenäs–Skärhamn. Turtäthet: varje timme. Samordnas med Västtrafiks pendlarbuss.',
    why:
      'Tjörn är en ö med bilfritt beroende — utan bil är rörligheten starkt begränsad. En intern busskrets ger äldre, unga och billfria invånare frihet att ta sig runt och minskar den totala biltrafikken.',
    who: {
      primary: 'Västtrafik',
      supporting: ['Tjörns kommun', 'Region Västra Götaland', 'Pensionärsföreningen Tjörn'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Hela Tjörn',
    sustainability: { social: 5, ecological: 4, economic: 3 },
    associations: ['Tjörns Pendlarförening', 'Pensionärsföreningen Tjörn'],
    type: 'Infrastruktur',
  },
  {
    id: 86,
    themeId: 9,
    title: 'Laddinfrastruktur på Tjörn',
    subtitle: 'Snabbladdare i alla byar och hamnar',
    story:
      'Du kör elbil och har en räckviddsångest du inte vill erkänna. Men med det nya snabbladdarnätet i Skärhamn, Myggenäs och Rönnäng laddar du fullständigt medan du äter lunch. Elbil på Tjörn känns äntligen vettigt.',
    what:
      'Snabbladdstationer installeras i alla Tjörns byar och hamnar — Skärhamn, Myggenäs, Rönnäng, Klädesholmen och Björlanda. Samordning med kommunal parkering och befintlig elanslutning.',
    why:
      'Elbilar ersätter bensinbilar snabbt men laddinfrastruktur halkar efter. Utan laddmöjligheter väljer boende och besökare inte elbil. En fullständig laddtäckning på Tjörn gör klimatomställningen möjlig i praktiken.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Vattenfall Eldistribution', 'Privata laddoperatörer', 'Region Västra Götaland'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Hela Tjörn',
    sustainability: { social: 3, ecological: 5, economic: 3 },
    associations: ['Tjörns Företagare', 'Tjörns Pendlarförening'],
    type: 'Infrastruktur',
  },
  {
    id: 87,
    themeId: 9,
    title: 'Tjörns gästhamnar sammanlänkade',
    subtitle: 'Gemensam app och kommunikation för alla gästhamnar',
    story:
      'Du seglar norrut och vill veta om det finns plats i Rönnäng. Du öppnar appen och ser realtidsinfo om lediga platser i Rönnäng, Skärhamn och Klädesholmen. Du bokar en plats och betalar digitalt. När du anländer väntar en välkomstskylt med namn och bryggeplats.',
    what:
      'Tjörns gästhamnar kopplas samman i ett gemensamt digitalt bokningssystem med realtidsinformation om lediga platser, priser och faciliteter. App och webbsida i ett.',
    why:
      'Besökare med båt har svårt att navigera Tjörns olika hamnar. Ett gemensamt system gör det enkelt att planera en seglartur längs Tjörns kust och ökar besöksfrekvensen i mindre kända hamnar.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Tjörns Segelsällskap', 'Tjörn Turism', 'Privata hamnoperatörer'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Sjöfarare',
    season: 'Sommar',
    location: 'Hela Tjörns kust',
    sustainability: { social: 3, ecological: 2, economic: 4 },
    associations: ['Tjörns Segelsällskap', 'Tjörns Båtklubb'],
    type: 'Tjänst',
  },
  {
    id: 88,
    themeId: 9,
    title: 'Cykelkartan Tjörn',
    subtitle: 'Detaljerad karta med alla cykelvägar och -leder på ön',
    story:
      'Du laddar ner cykelkartan inför din cykeltur med familjen. Kartan visar alla asfalterade vägar kategoriserade efter trafikintensitet, alla markerade leder och alla platser med cykelservice. Du väljer en 22 km-runda längs kusten med minimal biltrafik. Det är Tjörns bästa dag.',
    what:
      'En detaljerad digital och tryckt cykelkarta tas fram för hela Tjörn med vägruttning baserat på trafikintensitet, höjdprofiler och tillgångsinformation. Gratis nedladdning och distribution via turistinformation.',
    why:
      'Cykling på Tjörn är möjligt men kräver lokal kunskap om vilka vägar som är säkra och sceniska. En professionell karta öppnar upp öns cykelmöjligheter för besökare och lockar den växande cyklistmålgruppen.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Tjörns Cykelklubb', 'Tjörn Turism', 'Friluftsfrämjandet Tjörn'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Cyklister',
    season: 'Sommaren',
    location: 'Hela Tjörn',
    sustainability: { social: 3, ecological: 4, economic: 3 },
    associations: ['Tjörns Cykelklubb', 'Tjörn Turism'],
    type: 'Tjänst',
  },
  {
    id: 89,
    themeId: 9,
    title: 'Samåkning Tjörn',
    subtitle: 'Digital plattform för samåkning på och från ön',
    story:
      'Det är måndag morgon och du ser att tre grannar åker till Göteborg vid samma tid som du. Du bokar en plats via samåknings-appen och delar bilen med en granne du inte känt. Ni blir snabbt bekanta och du sparar 1500 kronor i månaden. Logistik löser sig självt.',
    what:
      'En digital samåkningsplattform för Tjörn kopplar invånare som kör samma rutter. Appen matchar rutter och tider och möjliggör enkel kommunikation. Gratis för privatresor.',
    why:
      'Tjörnsbor kör mestadels ensamma till jobbet i Göteborg. En aktiv samåkningskultur minskar koldioxidutsläpp, sparar pengar och skapar social kontakt i en pendlingstid som annars är bortkastad.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Tjörns Pendlarförening', 'Tjörns Företagare', 'Region Västra Götaland'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Pendlare',
    season: 'Året runt',
    location: 'Hela Tjörn',
    sustainability: { social: 4, ecological: 4, economic: 3 },
    associations: ['Tjörns Pendlarförening', 'Tjörns Företagare'],
    type: 'Tjänst',
  },
  {
    id: 90,
    themeId: 9,
    title: 'Tjörn på tåget',
    subtitle: 'Snabb buss till tåget i Stenungsund',
    story:
      'Det är en fredagseftermiddag och du vill ta tåget till Stockholm. Med den nya expressbussen till Stenungsunds station tar det trettio minuter. Du hopper av vid stationen, kliver på X2000 och är i Göteborg om tjugo minuter. Tjörn är nära allting nu.',
    what:
      'En snabb, direktgående pendelbuss kopplar Skärhamn och Myggenäs till Stenungsunds pendeltågsstation på ett optimalt schema för tågen mot Göteborg. Samordnas med Västtrafik.',
    why:
      'Tåget i Stenungsund är 20 minuter bort men kräver bil för de flesta Tjörnsbor. En optimerad buss-till-tåg-förbindlese gör hela det nationella tågnätet tillgängligt utan bil och stärker öns attraktivitet.',
    who: {
      primary: 'Västtrafik',
      supporting: ['Tjörns kommun', 'Stenungsunds kommun', 'Region Västra Götaland'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Pendlare',
    season: 'Året runt',
    location: 'Tjörn–Stenungsund',
    sustainability: { social: 4, ecological: 4, economic: 3 },
    associations: ['Tjörns Pendlarförening', 'Tjörns Företagare'],
    type: 'Infrastruktur',
  },
];
