import type { Proposal } from '../types';

export const tema02: Proposal[] = [
  {
    id: 11,
    themeId: 2,
    title: 'Kallbadhus i Rönnäng',
    subtitle: 'Bastu och vinterbrygga vid kanalen',
    story:
      'Det är en kall januarimorgon och du kliver in i bastun vid Rönnängs kanal. Ångan stiger. Du tar trappan ner i det mörka vattnet och kylan skär till i bröstkorgen. Efteråt sitter du med händerna runt en mugg varm choklad och ser ut mot Åstolsön. Du är mer levande än på länge.',
    what:
      'Ett kallbadhus byggs vid Rönnängs kanal med bastu, omklädningsrum och brygga med handledare. Öppet året runt med tillgänglighetsanpassad entré. Kafé i anslutning sommartid.',
    why:
      'Kallbad är en folkrörelse i tillväxt. Tjörn omges av hav men saknar en anläggning som gör det enkelt och tryggt att bada hela året. Rönnäng är den naturliga platsen med sin skyddade kanal och befintlig brygga.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Rönnängs Hamn- och Hembygdsförening', 'Lokala byggföretag', 'Tjörn Turism'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Rönnängs kanal',
    sustainability: { social: 5, ecological: 2, economic: 4 },
    associations: ['Rönnängs Hamn- och Hembygdsförening', 'Tjörns Simklubb'],
    type: 'Infrastruktur',
  },
  {
    id: 12,
    themeId: 2,
    title: 'Kajakled runt Tjörn',
    subtitle: 'Markerad skärgårdsled för paddlare',
    story:
      'Det är en stilla augustimorgon och du sätter i kajaken i Skärhamn vid gryningen. Orange skyltpinnar visar leden söderut mot Åstolsön. Du paddlar förbi klippor med gula lavfläckar, hör tärnorna skrika och ser en säl som följer dig en stund. Klockan tolv är du i Rönnäng och beställer räkor.',
    what:
      'En markerad kajakled runt Tjörns kust med godkända iläggningsplatser, rastplatser med vindskydd och informationsskyltar. Kajakuthyrning kopplas till leden i Skärhamn och Rönnäng.',
    why:
      'Tjörns skärgårdslandskap är ett av Bohusläns vackraste. En markerad led gör det tryggt och enkelt att utforska det per kajak — för nybörjare och erfarna paddlare. Det stärker turismen och naturkontakten.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Tjörns Kanotförening', 'Länsstyrelsen Västra Götaland', 'Tjörn Turism'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Sommar',
    location: 'Tjörns kust',
    sustainability: { social: 3, ecological: 3, economic: 3 },
    associations: ['Tjörns Kanotförening', 'Friluftsfrämjandet Tjörn'],
    type: 'Infrastruktur',
  },
  {
    id: 13,
    themeId: 2,
    title: 'Fiskekvällar vid bryggan',
    subtitle: 'Gemensamma fiskekvällar i Klädesholmen',
    story:
      'Det är en ljum augustikväll och du sitter på bryggan i Klädesholmen med ett tiotal grannar och ett metspö. En gammal fiskare visar hur du knopar krokar och rekommenderar vilka drag som fungerar just nu. Plötsligt nappar det — du håller upp en blänkande makrill mot kvällssolen.',
    what:
      'Regelbundna fiskekvällar vid Klädesholmens fiskehamn där nybörjare och erfarna fiskar tillsammans. Utrustning lånas ut. Lokala fiskare berättar om hav och tradition. Grillad fisk efteråt.',
    why:
      'Fiske är den enklaste vägen att knyta an till havet. I Klädesholmen, ön med Bohusläns rikaste fiskartradition, är sådana kvällar också ett sätt att bevara och förmedla ett levande arv.',
    who: {
      primary: 'Klädesholmens Hembygdsförening',
      supporting: ['Tjörns kommun', 'Klädesholmens fiskehamn', 'Studiefrämjandet Tjörn'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Sommar',
    location: 'Klädesholmens fiskehamn',
    sustainability: { social: 5, ecological: 2, economic: 2 },
    associations: ['Klädesholmens Hembygdsförening', 'Studiefrämjandet Tjörn'],
    type: 'Event',
  },
  {
    id: 14,
    themeId: 2,
    title: 'Seglarskola för alla',
    subtitle: 'Sommarkurser i samarbete med Tjörns segelsällskap',
    story:
      'Det är din första seglarlektion och vinden är perfekt — en lätt sommarbroms. Instruktören visar hur du läser vattenytans mönster och snart glider den lilla jolle tyst ut från Skärhamns hamn. Du skrattar till. Varför väntade du så länge?',
    what:
      'Seglarskola med kurser för barn, ungdomar och vuxna nybörjare under sommaren. Samarbete med Tjörns Segelsällskap och Tjörns Båtklubb som tillhandahåller joller, instruktörer och hamn.',
    why:
      'Tjörn omges av hav men det är överraskande få öbor som seglar. En tillgänglig seglarskola sprider glädjen och kopplar fler invånare till det hav de lever med varje dag.',
    who: {
      primary: 'Tjörns Segelsällskap',
      supporting: ['Tjörns Båtklubb', 'Tjörns kommun', 'Tjörn Turism'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Sommar',
    location: 'Skärhamns hamn',
    sustainability: { social: 4, ecological: 2, economic: 3 },
    associations: ['Tjörns Segelsällskap', 'Tjörns Båtklubb'],
    type: 'Program',
  },
  {
    id: 15,
    themeId: 2,
    title: 'Strandstädardagar',
    subtitle: 'Månatlig strandrensning på Tjörns kust',
    story:
      'Det är söndag förmiddag och du samlar plast på en klippstrand norr om Skärhamn tillsammans med ett tiotal grannar. Barnen tävlar om vem som hittar konstigaste föremålet. Efteråt samlas ni vid parkeringen och fikar. Stranden är ren och du är mätt av havsluft.',
    what:
      'Månatliga strandstädardagar längs Tjörns kust med fokus på platser utan regelbunden skötsel. Kommunen tillhandahåller säckar, handskar och transport av avfall. Fika efteråt.',
    why:
      'Tjörns klippkust samlar plast och skräp från hela Nordsjön. Gemensam städning är ett direkt sätt att vårda det hav man älskar — och skapar gemenskap mellan öbor.',
    who: {
      primary: 'Tjörns Naturskyddsförening',
      supporting: ['Tjörns kommun', 'Håll Sverige Rent', 'Skolor på Tjörn'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Tjörns kuststräcka',
    sustainability: { social: 4, ecological: 5, economic: 1 },
    associations: ['Tjörns Naturskyddsförening', 'Håll Sverige Rent'],
    type: 'Event',
  },
  {
    id: 16,
    themeId: 2,
    title: 'Sammanhängande kustled',
    subtitle: 'Markerad vandringsled längs hela Tjörns kust',
    story:
      'Du börjar vandringen i Myggenäs tidigt på morgonen och följer den nya kustleden söderut. Röda markeringar leder dig runt vikar, upp på utsiktsklippor och genom kärr. Klockkan tre på eftermiddagen kliver du av bussen i Skärhamn, vindbränd och nöjd.',
    what:
      'En sammanhängande vandringsled längs Tjörns kust med markering, rastplatser och informationsskyltar. Leden kopplar samman badplatser, naturreservat, fiskebyar och utsiktspunkter och kan vandras i etapper.',
    why:
      'Tjörns klippkust är imponerande men saknar en sammanhängande led. En kustled stärker friluftsturism, ger besökare ett konkret skäl att komma på höst och vinter och ökar stoltheten hos öborna.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Länsstyrelsen Västra Götaland', 'Friluftsfrämjandet Tjörn', 'Tjörn Turism'],
    },
    cost: 'Medel',
    timeline: 'Långsiktig',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Tjörns kust',
    sustainability: { social: 4, ecological: 3, economic: 3 },
    associations: ['Friluftsfrämjandet Tjörn', 'Tjörn Turism'],
    type: 'Infrastruktur',
  },
  {
    id: 17,
    themeId: 2,
    title: 'Flytande scen i Skärhamns hamn',
    subtitle: 'Sommarkonserter på vattnet',
    story:
      'Det är midsommarafton och du sitter på kajen med benen dinglande mot vattnet. På en flytande scen mitt i Skärhamns hamn spelar ett lokalt band havsvisor. Nordiska Akvarellmuseets tak lyser vitt i kvällssolen. Musiken studsar mot båtskroven.',
    what:
      'En flytande scen i Skärhamns hamn för konserter, teater och evenemang under sommaren. Publiken sitter på kajen och i kringliggande båtar. Program med lokala och inbjudna artister.',
    why:
      'Skärhamns hamn har ett unikt läge men används som scen bara sporadiskt. En permanent flytande scen gör hamnen till en kulturarena och sätter Tjörn på kartan som festival-ö.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Nordiska Akvarellmuseet', 'Tjörns Musiksällskap', 'Tjörns Båtklubb'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Sommar',
    location: 'Skärhamns hamn',
    sustainability: { social: 5, ecological: 1, economic: 4 },
    associations: ['Tjörns Musiksällskap', 'Tjörns Båtklubb'],
    type: 'Event',
  },
  {
    id: 18,
    themeId: 2,
    title: 'SUP och kajakuthyrning',
    subtitle: 'Stand-up paddleboard och kajak vid hamnarna',
    story:
      'Det är en vindstilla kväll i juli och du glider ut från Rönnängs brygga på en paddleboard. Åstolsön speglar sig i det stilla vattnet. Under dig ser du tång och en plattfisk som rör sig sakta bort. Det är fullständig tystnad utom ditt paddelblad.',
    what:
      'Uthyrning av stand-up paddleboards och kajaker vid Skärhamns och Rönnängs hamnar. Säkerhetsintroduktion ingår. Guidade morgonturer och solnedgångsturer som tillval.',
    why:
      'SUP och kajak är enkla aktiviteter som ger en magisk upplevelse av skärgårdshavet. Uthyrning ger besökare och öbor ett nytt sätt att möta vattnet och skapar rörelse vid hamnarna.',
    who: {
      primary: 'Privat entreprenör',
      supporting: ['Tjörns kommun', 'Tjörn Turism', 'Tjörns Kanotförening'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Sommar',
    location: 'Skärhamn och Rönnäng',
    sustainability: { social: 3, ecological: 2, economic: 3 },
    associations: ['Tjörns Kanotförening', 'Tjörn Turism'],
    type: 'Tjänst',
  },
  {
    id: 19,
    themeId: 2,
    title: 'Hamnpromenad med konst',
    subtitle: 'Upprustad strandpromenad i Skärhamn med belysning och konstverk',
    story:
      'Det är en höstskymning och du promenerar längs den nyrustade promenaden från Nordiska Akvarellmuseet ner mot hamnplanen. Konstverk av lokala konstnärer fångar kvällsljuset. Bänkar med utsikt mot fjorden lockar dig att stanna. Promenaden känns som en del av något.',
    what:
      'Strandpromenaden i Skärhamn rustas upp med ny belysning, konstverk från lokala konstnärer, tillgänglighetsanpassade bänkar och skyltning mot Nordiska Akvarellmuseet. Promenaden förlängs till hamnplanen.',
    why:
      'Skärhamn har ett av Bohusläns vackraste hamnlägen men promenaden är eftersatt. En attraktiv hamnpromenad binder ihop museum, hamn och centrum och lyfter hela platsens karaktär.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Nordiska Akvarellmuseet', 'Lokala konstnärer', 'Fastighetsägare'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Skärhamns hamn',
    sustainability: { social: 5, ecological: 2, economic: 3 },
    associations: ['Tjörns Konstförening', 'Tjörn Turism'],
    type: 'Infrastruktur',
  },
  {
    id: 20,
    themeId: 2,
    title: 'Musselodling utanför Tjörn',
    subtitle: 'Lokal produktion med restaurangsamarbete',
    story:
      'Du sitter på en restaurang i Klädesholmen och beställer blåmusslor. Kocken pekar ut mot fjorden och berättar att de odlas alldeles där — i det kristallklara vattnet utanför ön. Du skålar med en Tjörns-öl och vet att det är lokalproducerat ända ner i glaset.',
    what:
      'En lokal musselodling etableras i samarbete med Göteborgs universitets marinbiologer och Klädesholmens fiskare. Produktionen kopplas direkt till restauranger och delikatesshandel på ön.',
    why:
      'Musselodling renar vattnet, binder kol och producerar ett av de hållbaraste proteiner som finns. Tjörns vatten håller perfekt kvalitet. Samarbetet ger en unik lokal produkt och stärker Klädesholmens fiskeriidentitet.',
    who: {
      primary: 'Privat fiskeriföretag',
      supporting: ['Göteborgs Universitet', 'Tjörns kommun', 'Klädesholmens fiskare'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Klädesholmen',
    sustainability: { social: 3, ecological: 5, economic: 4 },
    associations: ['Klädesholmens Hembygdsförening', 'Tjörn Turism'],
    type: 'Infrastruktur',
  },
];
