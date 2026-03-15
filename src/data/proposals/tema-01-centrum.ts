import type { Proposal } from '../types';

export const tema01: Proposal[] = [
  {
    id: 1,
    themeId: 1,
    title: 'Skärhamns lördagsmarknad',
    subtitle: 'Marknadshelger med lokala producenter vid hamnen',
    story:
      'Det är en lördagsmorgon i juni och du parkerar vid Skärhamns hamn. Doften av nyrökta räkor och nybakat bröd möter dig redan på parkeringen. Stånd med skaldjur, honungsmelon och lokala ostar kantar kajen. Du provsmakar och stannar kvar länge.',
    what:
      'Skärhamns hamnplan förvandlas till en levande marknadsplats varannan lördag med lokala producenter, fiskare, hantverkare och matförsäljare. Marknaden kombineras med barnaktiviteter och livemusik från en enkel scen.',
    why:
      'Skärhamn har hamnen och läget men saknar en återkommande anledning att komma dit. Marknadshelger skapar veckans mötespunkt, stärker lokala producenter och gör centrum levande bortom sommartoppar.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Skärhamns Handel & Näring', 'Lokala fiskare', 'LRF Västra Götaland'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Sommar',
    location: 'Skärhamns hamnplan',
    sustainability: { social: 5, ecological: 3, economic: 4 },
    associations: ['Skärhamns Handel & Näring', 'LRF Västra Götaland'],
    type: 'Marknad',
  },
  {
    id: 2,
    themeId: 1,
    title: 'Pop-up-park på torget',
    subtitle: 'Tillfällig grön oas i Skärhamns centrum',
    story:
      'Det är en tisdagslunch i juli och du sitter i en hängmatta bland odlingslådor och solrosor på det som förra veckan var en tom parkeringsruta. Barn planskar i en uppblåsbar pool bredvid. Från ett stånd köper du en smoothie på lokal jordgubbe.',
    what:
      'En tillfällig park med växter, hängmattor, sittmöbler och odlingslådor anläggs på parkeringsytan vid torget under sommaren. Parken byggs av återbruksmaterial och kan monteras ned och lagras inför nästa säsong.',
    why:
      'Skärhamns centrum behöver fler gröna ytor som lockar till vistelse. En pop-up-park testar konceptet utan permanent investering och visar invånare och politiker vad torget kan bli.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Lokala arkitekter', 'Tjörns Naturskyddsförening', 'Skärhamns skola'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Sommar',
    location: 'Skärhamn centrum',
    sustainability: { social: 4, ecological: 4, economic: 2 },
    associations: ['Tjörns Naturskyddsförening', 'Studiefrämjandet Tjörn'],
    type: 'Plats',
  },
  {
    id: 3,
    themeId: 1,
    title: 'Kulturkvällar i kulturhuset',
    subtitle: 'Öppna kvällar varje månad i Tjörns kulturhus',
    story:
      'Det är en torsdag i oktober och du kliver in i Tjörns kulturhus i Skärhamn. En lokal konstnär ställer ut havsmotiv i ingångshallen. Inne i salen läser en poet ur sin nya samling om livet på ön. Du tar en kopp kaffe och hamnar i samtal med folk du aldrig träffat.',
    what:
      'Tjörns kulturhus bjuder in till öppen kväll en gång i månaden med varierande program: konst, musik, litteratur och samtal. Gratis inträde. Fika från lokal bageri ingår.',
    why:
      'Kulturhuset är Tjörns gemensamma rum men når inte alla invånare. Öppna kvällar sänker tröskeln och skapar en naturlig mötesplats för hela ön — inte bara sommarsäsongen.',
    who: {
      primary: 'Tjörns kulturhus',
      supporting: ['Tjörns kommun', 'Lokala konstnärer', 'Tjörns bibliotek'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Höst/vinter',
    location: 'Tjörns kulturhus, Skärhamn',
    sustainability: { social: 5, ecological: 1, economic: 2 },
    associations: ['Tjörns Konstförening', 'Studieförbundet Vuxenskolan Tjörn'],
    type: 'Event',
  },
  {
    id: 4,
    themeId: 1,
    title: 'Historievandring i Skärhamn',
    subtitle: 'Guidade turer med fiskebyns historia',
    story:
      'Det är en söndagseftermiddag i september och du följer med Tjörns hembygdsförening längs Skärhamns gamla gränder. Guiden stannar vid ett gammalt rökarrum och berättar om sillperioden. Du ser den välbekanta hamnen med helt nya ögon.',
    what:
      'Guidade vandringar i Skärhamn som berättar om fiskebyns historia: sillperioden, skaldjursindustrin, konstnärerna och sjöfartshistorien. Vandringarna hålls varje sommar och kan bokas av grupper.',
    why:
      'Lokal historia stärker identitet och stolthet. Skärhamn bär på hundra år av historia som de flesta varken känner till eller berättar om. Vandringarna lyfter det arvet.',
    who: {
      primary: 'Tjörns hembygdsförening',
      supporting: ['Tjörns kommun', 'Tjörn Turism', 'Nordiska Akvarellmuseet'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Sommar',
    location: 'Skärhamn',
    sustainability: { social: 4, ecological: 1, economic: 2 },
    associations: ['Tjörns hembygdsförening', 'Tjörn Turism'],
    type: 'Event',
  },
  {
    id: 5,
    themeId: 1,
    title: 'Barnens lördag i hamnen',
    subtitle: 'Gratis aktiviteter för barn i Skärhamn varje lördag',
    story:
      'Din sjuåring drar dig mot hamnen på lördagsmorgonen. Idag är det marint pyssel och trollerishow. Förra lördagen var det uppblåsbar hinderbana. Du möter grannar du inte sett på länge medan barnen springer fria.',
    what:
      'Varje lördag under sommaren erbjuds gratis barnaktiviteter vid Skärhamns hamn: pyssel, teater, lär-dig-fiska, havstema och musik. Föreningar och kulturskolan turas om att arrangera.',
    why:
      'Familjer behöver konkreta anledningar att ta sig till Skärhamn. Barnens lördag gör hamnen till en destination och stärker gemenskapen mellan familjer på hela ön.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Kulturskolan Tjörn', 'Tjörns IF', 'Skärhamns Handel & Näring'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Familjer',
    season: 'Sommar',
    location: 'Skärhamns hamn',
    sustainability: { social: 5, ecological: 1, economic: 3 },
    associations: ['Kulturskolan Tjörn', 'Studiefrämjandet Tjörn'],
    type: 'Event',
  },
  {
    id: 6,
    themeId: 1,
    title: 'Gatumusikscen vid hamnen',
    subtitle: 'Fast plats för spontan musik i Skärhamn',
    story:
      'Det är fredag eftermiddag och du hör ett folkigt drag från kajkanten. En ung man spelar dragspel och sjunger Evert Taube. En turistfamilj stannar och lyssnar. Fyra-femåringar hoppar runt. Kvällen börjar.',
    what:
      'En permanent liten scen med tak och eluttag placeras vid Skärhamns hamn där vem som helst kan spela musik. Bokningssystem online gör det enkelt att reservera tid.',
    why:
      'Musik ger liv åt offentliga platser. Skärhamns hamn är redan en naturlig samlingsplats — en fast scen gör den till en scen i ordets rätta bemärkelse.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Kulturskolan Tjörn', 'Lokala musiker', 'Skärhamns Handel & Näring'],
    },
    cost: 'Liten',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Sommar',
    location: 'Skärhamns hamn',
    sustainability: { social: 4, ecological: 1, economic: 3 },
    associations: ['Kulturskolan Tjörn', 'Tjörns Musiksällskap'],
    type: 'Plats',
  },
  {
    id: 7,
    themeId: 1,
    title: 'Coworking med havsutsikt',
    subtitle: 'Delat kontor för distansarbetare i Skärhamn',
    story:
      'Det är tisdag morgon och du cyklar ner till coworking-lokalen vid hamnen istället för att pendla till Göteborg. Du sätter upp laptopen vid ett skrivbord med utsikt mot fjorden. Vid lunchen äter du räkor med grannföretagaren från andra bänken.',
    what:
      'En coworking-yta öppnas i Skärhamn med flexibla arbetsplatser, mötesrum och kafé. Riktar sig till distansarbetare, frilansare och kreativa företagare som valt att bo på Tjörn.',
    why:
      'Många Tjörnsbor pendlar dagligen till Göteborg trots att jobbet kan göras var som helst. Coworking minskar pendlingen, ger centrum liv på vardagar och stärker det lokala nätverket.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Tjörns Företagare', 'Lokala fastighetsägare', 'Region Västra Götaland'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Vuxna',
    season: 'Året runt',
    location: 'Skärhamn',
    sustainability: { social: 4, ecological: 3, economic: 4 },
    associations: ['Tjörns Företagare', 'Tjörns Folkhögskola'],
    type: 'Plats',
  },
  {
    id: 8,
    themeId: 1,
    title: 'Ljusfestival i Skärhamn',
    subtitle: 'Belysningsevent som gör hamnen magisk på vintern',
    story:
      'Det är en novemberkväll och du promenerar längs Skärhamns hamn omgiven av ljusinstallationer. Båtarnas master är klädda i ljusslingor, projiceringar dansar på magasinets fasad och barn bär lyktor gjorda i skolan. Mörkret har blivit årets vackraste kväll.',
    what:
      'En årlig ljusfestival i november-december med ljusinstallationer, projiceringar och lyktvandringar i Skärhamn. Butiker och restauranger har utökade öppettider under festivalhelgen.',
    why:
      'De mörka månaderna är svåra för handel och trivsel på ön. En ljusfestival skapar anledning att söka sig till centrum, stärker handeln och samlar hela samhället.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Skärhamns Handel & Näring', 'Nordiska Akvarellmuseet', 'Lokala konstnärer'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Vinter',
    location: 'Skärhamn centrum och hamn',
    sustainability: { social: 5, ecological: 2, economic: 4 },
    associations: ['Tjörns Konstförening', 'Skärhamns Handel & Näring'],
    type: 'Event',
  },
  {
    id: 9,
    themeId: 1,
    title: 'Torghandel året runt',
    subtitle: 'Fast torghandel i Skärhamn varje vecka',
    story:
      'Det är en onsdag i mars och du svänger förbi Skärhamns torg på väg hem. Tre stånd säljer räkor, rotfrukter och hembakat. Handlaren vet redan vad du brukar köpa. Torget lever — även på vintern.',
    what:
      'Torghandel varje onsdag och lördag året runt vid Skärhamns torg med plats för minst åtta försäljare. Kommunen ordnar väderskydd och el. Ståndplatser subventioneras under lågsäsong.',
    why:
      'Skärhamn riskerar att bara leva sommartid. Permanent torghandel hela året gör torget till en pålitlig mötespunkt och skapar underlag för hela handelslaget.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Lokala producenter', 'Klädesholmens Fiskehamn', 'LRF Västra Götaland'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Skärhamns torg',
    sustainability: { social: 4, ecological: 3, economic: 4 },
    associations: ['LRF Västra Götaland', 'Tjörns Företagare'],
    type: 'Marknad',
  },
  {
    id: 10,
    themeId: 1,
    title: 'HelaTjörn-appen',
    subtitle: 'Digital guide med händelser och erbjudanden från hela ön',
    story:
      'Du öppnar appen på tisdag kväll och ser att det är räkkväll på restaurangen vid hamnen imorgon, att kajakuthyrningen har ledig tid på lördag och att Pilane har vernissage på söndag. Allt på ett ställe — du vet alltid vad som händer.',
    what:
      'En app och webbplats som samlar alla evenemang, erbjudanden och nyheter från hela Tjörn. Butiker, föreningar och museer kan enkelt lägga upp eget innehåll. Filtrera per ort, tema och datum.',
    why:
      'Information om vad som händer på Tjörn är utspridd på Facebook-grupper och anslagstavlor. En gemensam plattform gör det enkelt att hitta och delta — och stärker hela öns handel.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Tjörn Turism', 'Tjörns Företagare', 'Nordiska Akvarellmuseet'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Hela Tjörn',
    sustainability: { social: 3, ecological: 1, economic: 4 },
    associations: ['Tjörns Företagare', 'Tjörn Turism'],
    type: 'Tjänst',
  },
];
