import type { Proposal } from '../types';

export const tema10: Proposal[] = [
  {
    id: 91,
    themeId: 10,
    title: 'Tjörn Turism — helårsbolag',
    subtitle: 'Professionell turismorganisation med helårsuppdrag',
    story:
      'Du söker online på "vad göra på Tjörn i november" och hittar en heltäckande sida med natur, kultur, mat och aktiviteter. Du bokar tre nätter. Det är din första Tjörn-vinter. Du förstår inte varför du väntade med att komma.',
    what:
      'Tjörn Turism ombildas till ett professionellt turismbolag med uppdrag och finansiering som sträcker sig helåret. Fokus på att fylla säsongen utanför sommaren med konkreta erbjudanden.',
    why:
      'Tjörns turism är kraftigt säsongsbetonad. Utan en aktiv organisation som paketerar och marknadsför höst, vinter och vår stannar besökarna borta. Professionell turism stärker hela öns ekonomi.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Region Västra Götaland', 'Tjörns Företagare', 'Nordiska Akvarellmuseet'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Hela Tjörn',
    sustainability: { social: 4, ecological: 3, economic: 5 },
    associations: ['Tjörns Företagare', 'Klädesholmens Hembygdsförening'],
    type: 'Tjänst',
  },
  {
    id: 92,
    themeId: 10,
    title: 'Tjörn Havs-resort',
    subtitle: 'Naturhotell med fokus på bohuslänsk naturupplevelse',
    story:
      'Det är en septemberkväll och du sitter i en glasveranda med utsikt mot en mörknande fjord. Din stuga är byggd av obehandlat trä, inredningen är lokal textil och frukost är räkor och surdegsbröd. Det är Tjörn på riktigt — ett boende som ingen annanstans har.',
    what:
      'Ett naturhotell eller resort etableras på Tjörn med tjugo till trettio rum eller stugor, havsutsikt och fokus på ekologisk hållbarhet. Lokal mat, naturguider och aktivitetsprogram ingår.',
    why:
      'Tjörn saknar ett riktigt boende som representerar öns kvaliteter. Utan bra boendealternativ stannar inte besökare mer än en dag. Ett resort skapar uppemot hundra lokala jobb och stärker hela turismkedjan.',
    who: {
      primary: 'Privat hotelloperatör',
      supporting: ['Tjörns kommun', 'Region Västra Götaland', 'Tjörn Turism'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Vuxna och familjer',
    season: 'Året runt',
    location: 'Tjörns kust',
    sustainability: { social: 4, ecological: 4, economic: 5 },
    associations: ['Tjörns Företagare', 'Tjörn Turism'],
    type: 'Infrastruktur',
  },
  {
    id: 93,
    themeId: 10,
    title: 'Tjörn Paketresor',
    subtitle: 'Färdiga upplevelsepaketer med logi, mat och aktivitet',
    story:
      'Du bokar "Tjörn Havspaketet" online: tre nätter med halvpension, guidad snorkling, räkkväll i Klädesholmen och en dag i Pilane skulpturpark. Allt ingår i ett pris. Du behöver inte planera ett enda steg själv. Du anländer och börjar njuta.',
    what:
      'Färdiga upplevelsepaketer tas fram i samarbete med boenden, restauranger och aktivitetsleverantörer på Tjörn. Paket för par, familjer och vängrupper. Bokningsbara online via tjörn.se och resebranschen.',
    why:
      'Moderna resenärer vill inte planera varje detalj. Färdiga paket sänker tröskeln att välja Tjörn framför ett välpaketerat utländskt alternativ och ökar besökarnas genomsnittliga konsumtion på ön.',
    who: {
      primary: 'Tjörn Turism',
      supporting: ['Tjörns boenden', 'Lokala aktivitetsleverantörer', 'Tjörns restauranger'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Vuxna och familjer',
    season: 'Året runt',
    location: 'Hela Tjörn',
    sustainability: { social: 4, ecological: 3, economic: 5 },
    associations: ['Tjörns Företagare', 'Tjörn Turism'],
    type: 'Tjänst',
  },
  {
    id: 94,
    themeId: 10,
    title: 'Tjörns Hantverkscentrum',
    subtitle: 'Gemensam lokal för produktion, visning och försäljning av lokalt hantverk',
    story:
      'Du kliver in i hantverkscentret i Klädesholmen och ser en korgmakare, en keramiker och en vävare jobba parallellt i öppna ateljer. Du kan köpa deras produkter direkt och beställa något specialtillverkat. Det är ett levande hantverk du kan ta med hem.',
    what:
      'Ett hantverkscentrum etableras i ett befintligt magasin i Klädesholmen eller Skärhamn med ateljer för lokala hantverkare, en butik och ett café. Öppet för besökare med visning av produktionsprocessen.',
    why:
      'Hantverk är ett av de starkaste sätten att sälja en plats. Besökare som köper lokalt tillverkat tar hem ett minne som berättar historien om Tjörn. Hantverkscentret är marknadsföring som betalar sig självt.',
    who: {
      primary: 'Tjörns Hantverksförening',
      supporting: ['Tjörns kommun', 'Tjörn Turism', 'Klädesholmens Hembygdsförening'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Sommar/höst',
    location: 'Klädesholmen',
    sustainability: { social: 4, ecological: 3, economic: 4 },
    associations: ['Tjörns Hantverksförening', 'Tjörns Konstförening'],
    type: 'Plats',
  },
  {
    id: 95,
    themeId: 10,
    title: 'Konferens på Tjörn',
    subtitle: 'Tjörn som destination för hållbara företagskonferenser',
    story:
      'Du är på en tvådagars konferens på Tjörn med ditt team. På morgonen är det workshopar i kulturhuset. På eftermiddagen är det teambuilding med kajakpaddling i skärgården. På kvällen äter ni räkor direkt från bryggan. Alla kollegor pratar om Tjörn månader senare.',
    what:
      'Tjörn marknadsförs aktivt som konferensdestination med ett paketerat erbjudande för företag: möteslokaler i naturmiljö, teambuilding-aktiviteter och lokal mat. Koordinerat av Tjörn Turism.',
    why:
      'Konferenser ger besöksintäkter utanför högsäsongen och skapar ambassadörer för Tjörn bland yrkesaktiva beslutfattare. Kombinationen natur och kultur ger Tjörn en unik position på konferensmarknaden.',
    who: {
      primary: 'Tjörn Turism',
      supporting: ['Nordiska Akvarellmuseet', 'Tjörns Folkhögskola', 'Lokala aktivitetsleverantörer'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Yrkesaktiva',
    season: 'Höst/vinter/vår',
    location: 'Hela Tjörn',
    sustainability: { social: 4, ecological: 3, economic: 5 },
    associations: ['Tjörns Företagare', 'Tjörns Folkhögskola'],
    type: 'Tjänst',
  },
  {
    id: 96,
    themeId: 10,
    title: 'Hållbarhetsdeklaration för Tjörn',
    subtitle: 'Formellt ramverk för hållbar turism på ön',
    story:
      'Du ser "Tjörn Hållbar Destination" -märket på ett hotell du bokar. Det innebär att hotellet är certifierat för lokalt inköp, energieffektivitet och skonsamt naturbruk. Du väljer det. Du vet att din resa inte förstör det du kom för att njuta av.',
    what:
      'Tjörns kommun och Tjörn Turism skapar ett ramverk och en certifiering för hållbar turism. Verksamheter som uppfyller kriterierna för lokal produktion, energieffektivitet och naturhänsyn får märket.',
    why:
      'Hållbar turism är ett konkurrensmedel. Besökare väljer alltmer destinationer som tar ansvar. En Tjörn-certifiering skapar förtroende, driver upp standarden och skyddar de naturkvaliteter som lockar besökare.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Tjörn Turism', 'Tjörns Naturskyddsförening', 'Region Västra Götaland'],
    },
    cost: 'Liten',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Hela Tjörn',
    sustainability: { social: 4, ecological: 5, economic: 4 },
    associations: ['Tjörns Naturskyddsförening', 'Tjörns Företagare'],
    type: 'Tjänst',
  },
  {
    id: 97,
    themeId: 10,
    title: 'Vintersemester på Tjörn',
    subtitle: 'Marknadsföringskampanj för helgbesök utanför säsong',
    story:
      'Du ser en annons på Instagram: "Tjörn på vintern — kallbadhus, fisksoppa och tomma klippor". Det är januari och du bokar ett spontant veckoslut. Det är hälften så dyrt som sommaren och dubbelt så stilla. Du hittar din favoritrestaurang utan kö och vandrar på öde klippor. Du vill aldrig komma på sommaren igen.',
    what:
      'En aktiv marknadsföringskampanj riktad mot Stockholms- och Göteborgsregionen lyfter Tjörn som vinterrejsedestination. Paketerade erbjudanden, bildkampanjer och samarbete med reisebyråer.',
    why:
      'Tjörn är vackrast och mest autentisk utanför högsäsongen. Problemet är att potentiella besökare inte vet om det. En riktad kampanj fyller beläggning på platser som annars är tomma och gör turismekonomin mer robust.',
    who: {
      primary: 'Tjörn Turism',
      supporting: ['Region Västra Götaland', 'Tjörns Företagare', 'Tjörns boenden'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Vuxna 25–55',
    season: 'Höst/vinter',
    location: 'Hela Tjörn',
    sustainability: { social: 4, ecological: 3, economic: 5 },
    associations: ['Tjörns Företagare', 'Tjörn Turism'],
    type: 'Tjänst',
  },
  {
    id: 98,
    themeId: 10,
    title: 'Marint innovationscentrum',
    subtitle: 'FoU-nav för havsteknik, fiskeri och blå ekonomi',
    story:
      'Du arbetar med havsbaserade energilösningar och har precis etablerat dig i Tjörns marintekniska innovationscentrum. Du delar lab med ett räkfiskeri-startup och en marinbiologiforskargrupp. Det är ett nätverk du inte förväntat dig att hitta på en ö i Bohuslän.',
    what:
      'Ett innovationscentrum för marin teknik och blå ekonomi etableras på Tjörn med tillgång till labb, testmiljöer i verkligt havsmiljö och FoU-stöd. Samarbete med Chalmers och Göteborgs Universitet.',
    why:
      'Tjörn är omgivet av hav och har ett unikt maritimteknik-arv. Ett innovationscentrum drar till sig kunskapsintensiva jobb, stärker öns kompetensförsörjning och gör Tjörn till en aktör i framtidens havsbaserade näringsliv.',
    who: {
      primary: 'Tjörns Folkhögskola',
      supporting: ['Chalmers Tekniska Högskola', 'Göteborgs Universitet', 'Tjörns Företagare'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Yrkesaktiva',
    season: 'Året runt',
    location: 'Tjörn',
    sustainability: { social: 4, ecological: 5, economic: 5 },
    associations: ['Tjörns Företagare', 'Tjörns Folkhögskola'],
    type: 'Infrastruktur',
  },
  {
    id: 99,
    themeId: 10,
    title: 'Tjörns Campingupplevelse',
    subtitle: 'Modern och hållbar campingupplevelse nära havet',
    story:
      'Det är en junikväll och du sitter utanför ditt tält på Tjörns nyöppnade naturcamping. Du lyssnar på havet bakom träden. Elden i gemensam eldplats. En kock från Klädesholmen lagar fisksoppa till alla gäster. Det är det billigaste och bästa du gjort i år.',
    what:
      'En ny eller uppgraderad naturcamping etableras på Tjörn med ekologisk profil, gemensamma köksytor, lokalt tillverkade sanitetsanläggningar och miljöcertifiering. Direktkoppling till Tjörns naturleder.',
    why:
      'Camping är det snabbast växande reseformatet bland unga vuxna. En modern och hållbar camping på Tjörn fyller en tomrum i boendestrukturen och lockar en målgrupp som blir nästa generation Tjörn-älskare.',
    who: {
      primary: 'Privat campingoperatör',
      supporting: ['Tjörns kommun', 'Tjörn Turism', 'Tjörns Naturskyddsförening'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Unga och familjer',
    season: 'Sommar',
    location: 'Tjörns natur nära havet',
    sustainability: { social: 4, ecological: 4, economic: 4 },
    associations: ['Friluftsfrämjandet Tjörn', 'Tjörn Turism'],
    type: 'Infrastruktur',
  },
  {
    id: 100,
    themeId: 10,
    title: 'Tjörn på kartan — varumärkesstrategi',
    subtitle: 'Samlad identitet och kommunikation för Tjörn som destination',
    story:
      'Du träffar en Stockholmare som ler och säger "Tjörn — konstön med de bästa räkorna!" Det var inte så Tjörn brukade presenteras. Men efter varumärkessatsningen vet alla vad Tjörn är. Och det stämmer.',
    what:
      'En professionell varumärkesstrategi tas fram för Tjörn som samlat destination med en visuell identitet, en kärnberättelse och en kommunikationsplan. Alla aktörer på ön delar varumärket.',
    why:
      'Tjörn konkurrerar med hundratals besöksdestinationer men saknar ett tydligt varumärke. En stark och distinkt identitet — som kopplar konst, hav och mat — gör Tjörn till ett förstahandsval snarare än ett alternativ.',
    who: {
      primary: 'Tjörn Turism',
      supporting: ['Tjörns kommun', 'Nordiska Akvarellmuseet', 'Tjörns Företagare'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Hela Tjörn',
    sustainability: { social: 4, ecological: 2, economic: 5 },
    associations: ['Tjörns Företagare', 'Tjörn Turism'],
    type: 'Tjänst',
  },
];
