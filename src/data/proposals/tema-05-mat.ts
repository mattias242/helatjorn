import type { Proposal } from '../types';

export const tema05: Proposal[] = [
  {
    id: 41,
    themeId: 5,
    title: 'Räkkalaset i Klädesholmen',
    subtitle: 'Sommarfestival kring Bohusläns skaldjurskungar',
    story:
      'Det är en augustihelg och du sitter vid ett bord på Klädesholmens kaj med en plåt nyrökta räkor och ett knappt öl. Runt dig är det fullpackat med folk. Doften av hav och rökmaterial ligger i luften. Det finns ingen bättre plats på jorden just nu.',
    what:
      'En årlig räkfestival i Klädesholmen under högsäsongen med räkprovning, kocktävlingar, fiskebåtsvisning och guidningar i fiskehamnen. Lokala restauranger och fiskare är med som arrangörer.',
    why:
      'Klädesholmen är Bohusläns mest kända skaldjurshamn. En samlad festival lyfter råvarans status, stärker lokal handel och skapar ett unikt evenemang som lockar besökare från hela regionen.',
    who: {
      primary: 'Klädesholmens Hembygdsförening',
      supporting: ['Tjörns kommun', 'Klädesholmens fiskare', 'Tjörn Turism'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Sommar',
    location: 'Klädesholmen',
    sustainability: { social: 5, ecological: 2, economic: 5 },
    associations: ['Klädesholmens Hembygdsförening', 'Tjörn Turism'],
    type: 'Event',
  },
  {
    id: 42,
    themeId: 5,
    title: 'Hummersafari och matlagning',
    subtitle: 'Paketupplevelse från hav till bord',
    story:
      'Du kliver ombord på en liten trälbåt i gryningen utanför Skärhamn. Fiskaren kör ut till hummerkorgar och du hjälper till att vittja. Tre timmar senare sitter du i restaurangen och äter hummerhalvor som du faktiskt var med och fångade. Det smakar annorlunda.',
    what:
      'Guidade hummerturér med lokal fiskare som vittjar korgar och berättar om hummerbiologi. Turén avslutas med matlagningskurs och lunch på lokal restaurang med dagens fångst.',
    why:
      'Tjörn har hummer men de flesta besökare vet inte hur de fångas eller tillagas. En hel upplevelse från hav till bord skapar ett unikt turistpaket och stärker kopplingen mellan råvara och matkultur.',
    who: {
      primary: 'Privat fiskare och restauratör',
      supporting: ['Tjörn Turism', 'Tjörns kommun', 'Tjörns Företagare'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Vuxna',
    season: 'Höst',
    location: 'Skärhamn och Rönnäng',
    sustainability: { social: 4, ecological: 3, economic: 4 },
    associations: ['Tjörns Företagare', 'Tjörn Turism'],
    type: 'Tjänst',
  },
  {
    id: 43,
    themeId: 5,
    title: 'Tjörns fiskehandel online',
    subtitle: 'Direktförsäljning av färsk fångst till kunder i regionen',
    story:
      'Du bor i Mölndal och beställer räkor på måndag. På torsdagen ringer det på dörren och en kylväska med nyfångade Tjörns-räkor och ett paket kokt hummer levereras. Förpackningen berättar om fiskaren och viken där de fångades. Du delar på Instagram.',
    what:
      'En digital direktförsäljningsplattform för Tjörns fiskare kopplar fångst direkt till konsumenter i Göteborg och regionen. Abonnemangslådor med säsongens bästa och enstaka beställningar.',
    why:
      'Tjörns fisk och skaldjur är eftertraktade men svåra att köpa direkt. Direktförsäljning ger fiskare bättre marginaler, minskar mellanhänder och sprider Tjörns matvarumärke i regionen.',
    who: {
      primary: 'Tjörns Företagare',
      supporting: ['Klädesholmens fiskare', 'Tjörns kommun', 'Lokala logistikföretag'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Vuxna',
    season: 'Året runt',
    location: 'Klädesholmen',
    sustainability: { social: 3, ecological: 3, economic: 5 },
    associations: ['Klädesholmens Hembygdsförening', 'Tjörns Företagare'],
    type: 'Tjänst',
  },
  {
    id: 44,
    themeId: 5,
    title: 'Matmarknad vid Skärhamns hamn',
    subtitle: 'Lokal matmarknad med råvaror från havet och landet',
    story:
      'Det är en lördagsmorgon och du bär hem en kasse med nyrökta makrillar, ett par flaskor lokal fisksås och en burk hummerbisque kokt på Tjörns eget hummervatten. Varje producent har berättat sin historia. Du handlar hit igen nästa lördag.',
    what:
      'En samlad matmarknad varje lördag under säsongen vid Skärhamns hamn med lokala fiskare, odlare, charkutister och matproducenter från Tjörn och närtrakterna. Provsmakningsborden är obligatoriska.',
    why:
      'En tydlig matidentitet är en av de starkaste attraktionerna ett turistmål kan ha. Tjörn har råvarorna men saknar en plats att samla dem. Matmarknaden skapar den platsen.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Skärhamns Handel & Näring', 'Lokala matproducenter', 'Tjörn Turism'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Sommar',
    location: 'Skärhamns hamn',
    sustainability: { social: 5, ecological: 3, economic: 4 },
    associations: ['LRF Västra Götaland', 'Tjörns Företagare'],
    type: 'Marknad',
  },
  {
    id: 45,
    themeId: 5,
    title: 'Skaldjursskola i Klädesholmen',
    subtitle: 'Lär dig välja, hantera och tillaga räkor och hummer',
    story:
      'Det är en lördagsförmiddag och du lär dig för första gången hur man pillar räkor rätt — tummen längs ryggen, ett enda ryck. Kocken visar hur fettet under skalet är det godaste. Du smakar och förstår att det aldrig smakar likadant efter att man lärt sig.',
    what:
      'En skaldjursskola erbjuder helgkurser i Klädesholmen om att välja, hantera, tillaga och äta räkor, hummer, krabba och blåmusslor. Kursen hålls av lokal fiskare och kock. Max tolv deltagare.',
    why:
      'Många köper räkor men vet inte vad god kvalitet är eller hur man tillagar dem med respekt. Skaldjursskolan höjer matupplevelsen och förankrar det kulinariska arvet i Klädesholmen.',
    who: {
      primary: 'Privat kock och fiskare',
      supporting: ['Klädesholmens Hembygdsförening', 'Tjörn Turism', 'Tjörns Folkhögskola'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Vuxna',
    season: 'Sommar/höst',
    location: 'Klädesholmen',
    sustainability: { social: 4, ecological: 2, economic: 3 },
    associations: ['Klädesholmens Hembygdsförening', 'Tjörns Folkhögskola'],
    type: 'Program',
  },
  {
    id: 46,
    themeId: 5,
    title: 'Tjörns restaurangvecka',
    subtitle: 'Samlad presentaiton av öns restauranger med gemensamt tema',
    story:
      'Det är en vecka i september och Tjörns restauranger har gått samman kring temat "Havet på tallriken". Varje restaurang serverar sin tolkning av säsongens fångst till ett fast pris. Du bokar bord på tre ställen under veckan och upptäcker restauranger du aldrig besökt.',
    what:
      'En annual restaurangvecka där Tjörns alla restauranger samverkar kring ett gemensamt havsmat-tema. Fast pris, speciell meny och gemensam marknadsföring under en vecka i september.',
    why:
      'Tjörns restauranger syns individuellt men saknar kollektiv styrka. En restaurangvecka skapar kritisk massa som lockar matresenärer och lyfter hela öns gastronomiprofil.',
    who: {
      primary: 'Tjörns Företagare',
      supporting: ['Tjörns kommun', 'Tjörn Turism', 'Klädesholmens fiskare'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Vuxna',
    season: 'Höst',
    location: 'Hela Tjörn',
    sustainability: { social: 4, ecological: 2, economic: 5 },
    associations: ['Tjörns Företagare', 'Tjörn Turism'],
    type: 'Event',
  },
  {
    id: 47,
    themeId: 5,
    title: 'Lokalt bryggeri på Tjörn',
    subtitle: 'Hantverksöl med bohuslänskt karaktär',
    story:
      'Det är en fredagkväll och du sitter på kajen i Rönnäng med en kall flaska öl märkt "Tjörns Ljus — Bryggt med lokalt vatten". Etiketten visar Tjörnbrons silhuett. Du smakr havssalthet och humle. Det smakar som ön.',
    what:
      'Ett lokalt hantverksbryggeri etableras på Tjörn med öl inspirerade av skärgårdslandskapet: namn, ingredienser och estetik kopplad till ön. Bryggeri med besöksverksamhet och koppling till lokala pubar och restauranger.',
    why:
      'Hantverksöl är en stark attraktionsfaktor för besökare och skapar en lokal produkt som marknadsför Tjörn i detaljhandeln. Tjörns rena vatten och skärgårdsidentitet är utmärkta bryggerivärden.',
    who: {
      primary: 'Privat bryggare',
      supporting: ['Tjörns Företagare', 'Tjörns kommun', 'Tjörn Turism'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Vuxna',
    season: 'Året runt',
    location: 'Tjörn',
    sustainability: { social: 3, ecological: 2, economic: 4 },
    associations: ['Tjörns Företagare', 'Tjörns hembygdsförening'],
    type: 'Infrastruktur',
  },
  {
    id: 48,
    themeId: 5,
    title: 'Fisksopps-leden',
    subtitle: 'Karta och guide till Tjörns bästa fisksoppsadresser',
    story:
      'Du öppnar broschyren du fick på turistbyrån och ser att sex restauranger på Tjörn serverar sin version av bohuslänsk fisksoppa. Var och en använder lite olika råvaror och recept. Du har en hel dag och beslutar att provsmaka alla sex. Det är det bästa beslutet du fattat.',
    what:
      'En tematisk matguide — fysisk broschyr och digital karta — som lyfter fram Tjörns fisksoppsrestauranger med beskrivning av varje recept och råvara. Restaurangerna samverkar kring gemensam marknadsföring.',
    why:
      'Fisksoppa är Bohusläns mest ikoniska maträtt. Att skapa en "led" skapar ett konkret turistprogram och lyfter fram restaurangernas individuella karaktär utan att de konkurrerar utan i stället samarbetar.',
    who: {
      primary: 'Tjörn Turism',
      supporting: ['Tjörns Företagare', 'Lokala restauranger', 'Tjörns kommun'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Hela Tjörn',
    sustainability: { social: 3, ecological: 2, economic: 4 },
    associations: ['Tjörn Turism', 'Tjörns Företagare'],
    type: 'Tjänst',
  },
  {
    id: 49,
    themeId: 5,
    title: 'Matkök för unga på Tjörn',
    subtitle: 'Matlagningskurser för barn och unga i Klädesholmens tradition',
    story:
      'Du är tretton och har precis deltagit i en matlagningskurs i Klädesholmen. Du har lärt dig filéa en makrill och göra en enkel buljong. Hemma imponerar du på föräldrarna. Du vet nu att fisk inte bara är pinnar från frysen.',
    what:
      'Matlagningskurser för barn och unga i Klädesholmen med fokus på lokal fisk och skaldjur. Kursen hålls av lokal kock i samarbete med fiskehamnen. Barnen lär sig om råvara, hantering och enkel matlagning.',
    why:
      'Kunskapen om hur man hanterar lokala råvaror riskerar att försvinna med en generation. Matlagningskurser för unga bevarar traditioner och skapar respekt för det hav de lever vid.',
    who: {
      primary: 'Klädesholmens Hembygdsförening',
      supporting: ['Tjörns kulturskola', 'Lokala kockar', 'Tjörns skolor'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Barn och unga 8–16',
    season: 'Höst/vinter',
    location: 'Klädesholmen',
    sustainability: { social: 5, ecological: 2, economic: 2 },
    associations: ['Klädesholmens Hembygdsförening', 'Tjörns kulturskola'],
    type: 'Program',
  },
  {
    id: 50,
    themeId: 5,
    title: 'Tjörns delikatessaffär',
    subtitle: 'Lokal matbutik med ön bästa råvaror',
    story:
      'Det är en fredagseftermiddag och du handlar inför helgen i den lilla delikatessaffären vid Skärhamns hamn. Fisksås från Klädesholmen, rökt lax, inlagd ansjovis och ett par flaskor lokal öl. Du vet vem som gjort allt. Det är lyxigt utan att vara dyrt.',
    what:
      'En delikatessaffär öppnas i Skärhamn som specialiserar sig på Tjörns och Bohusläns matprodukter: rökt och inlagd fisk, skaldjur, lokala drycker, konserver och hantverk. Postförsäljning möjliggör spridning.',
    why:
      'Tjörns matproducenter saknar en gemensam butik att synas i. En delikatessaffär gör ön till ett matmål och ger producenter en fysisk plats att sälja från utan att var och en behöver driva egna kanaler.',
    who: {
      primary: 'Privat handlare',
      supporting: ['Tjörns Företagare', 'Klädesholmens fiskare', 'Tjörn Turism'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Skärhamn',
    sustainability: { social: 4, ecological: 3, economic: 5 },
    associations: ['Tjörns Företagare', 'Klädesholmens Hembygdsförening'],
    type: 'Plats',
  },
];
