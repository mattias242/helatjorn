import type { Proposal } from '../types';

export const tema08: Proposal[] = [
  {
    id: 71,
    themeId: 8,
    title: 'Klädesholmen — Sillön lever',
    subtitle: 'Fiskemuseeum och levande fiskehamn',
    story:
      'Du kliver av bryggan på Klädesholmen och möts av en fiskehamnsdoft som inte ändrats på hundra år. I det gamla salteriet finns nu ett litet museum om sillindustrin. En äldre fiskare berättar om sin farfars räkpressar. Du förstår att du är på en av Bohusläns mest unika platser.',
    what:
      'Klädesholmen rustas upp som levande fiskemuseum med guidade turer, ett utökat hantverkscafé och ett centrum för fiskets historia. Samarbete med aktiva fiskare som levandegör berättelsen.',
    why:
      'Klädesholmen är landets mest kompakta fiskesamhälle och ett unikt kulturarv. Med rätt investering kan ön bli ett av Bohusläns mest besökta historiska platser — utan att tappa sin autenticitet.',
    who: {
      primary: 'Klädesholmens Hembygdsförening',
      supporting: ['Tjörns kommun', 'Tjörn Turism', 'Nordiska Museet'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Sommar',
    location: 'Klädesholmen',
    sustainability: { social: 5, ecological: 1, economic: 4 },
    associations: ['Klädesholmens Hembygdsförening', 'Tjörn Turism'],
    type: 'Plats',
  },
  {
    id: 72,
    themeId: 8,
    title: 'Rönnäng — Porten till skärgården',
    subtitle: 'Rönnäng som nav för öar och friluftsliv',
    story:
      'Det är en sommarmorgen och du kör ner till Rönnängs hamn. En liten café har öppnat vid färjebryggan. Cyklister rullar på och av Åstolsöfärjan. Kajaksuthyrningen har kö. Rönnäng är det naturliga navet du alltid anade att det skulle bli.',
    what:
      'Rönnäng stärks som nav med ett förbättrat färjeläge, utökat kafé med utsikt, cykel- och kajakuthyrning och information om utflykter till Åstolsön och de yttre öarna. Samordnad skyltning.',
    why:
      'Rönnäng har ett unikt läge som port till skärgården men är underutvecklat som besöksmål. Med rätt infrastruktur kan byn bli ett av Bohusläns naturligaste friluftsnav.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Rönnängs Hamn- och Hembygdsförening', 'Tjörn Turism', 'Privata entreprenörer'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Sommar',
    location: 'Rönnäng',
    sustainability: { social: 4, ecological: 3, economic: 4 },
    associations: ['Rönnängs Hamn- och Hembygdsförening', 'Tjörn Turism'],
    type: 'Infrastruktur',
  },
  {
    id: 73,
    themeId: 8,
    title: 'Björlanda — Öns orörda by',
    subtitle: 'Hembygdsvandringar och lokal mat i Björlanda',
    story:
      'Du parkerar i Björlanda och följer skylten längs en gammal körstig. En hund skäller, en häst tittar över staketet och det luktar nyklippt hö. Björlanda är Tjörns tystaste by och det är precis vad du ville ha idag. Du hittar ett kafé som bara är öppet på helger. Det är fullpackat.',
    what:
      'Björlanda lyfts som destination med guidade hembygdsvandringar, ett helgkafé i en gammal ladugård och skyltning till byns historia och naturvärden. Lokala matproducenter involveras.',
    why:
      'Björlanda är Tjörns bäst bevarade lantliga miljö men nästan okänd för besökare. Med minimala insatser kan byn bli ett unikt besöksmål för dem som söker något helt annat än strand och hamn.',
    who: {
      primary: 'Tjörns hembygdsförening',
      supporting: ['Tjörns kommun', 'Lokala lantbrukare', 'Studiefrämjandet Tjörn'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Sommar/höst',
    location: 'Björlanda',
    sustainability: { social: 4, ecological: 3, economic: 3 },
    associations: ['Tjörns hembygdsförening', 'LRF Västra Götaland'],
    type: 'Event',
  },
  {
    id: 74,
    themeId: 8,
    title: 'Myggenäs — Öns torg',
    subtitle: 'Myggenäs centrum stärks som mötesplats för norra Tjörn',
    story:
      'Det är en onsdagslunch och du handlar i ICA Myggenäs och stannar sedan för en kopp kaffe utanför. Det finns nu bänkar, planteringar och en lekyta. Folk sitter och pratar. Det är inte mycket, men det är tillräckligt för att göra Myggenäs till ett riktigt centrum.',
    what:
      'Myggenäs centrum uppgraderas med torgmöbler, belysning, grönska och ett litet torg utanför mataffären. Regelbundna aktiviteter — loppis, utomhusfilm, marknader — ger torget ett pulsschema.',
    why:
      'Myggenäs är trafikknutan på Tjörn men saknar ett levande centrum. En minimal uppgradering av torget kan förändra hela byns känsla och ge norra Tjörns bor en naturlig mötespunkt.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Lokala handlare', 'Tjörns IF', 'Myggenäs byalag'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Vår/sommar',
    location: 'Myggenäs',
    sustainability: { social: 4, ecological: 2, economic: 3 },
    associations: ['Myggenäs byalag', 'Tjörns IF'],
    type: 'Plats',
  },
  {
    id: 75,
    themeId: 8,
    title: 'Hälsö och Almön — De yttre pärlorna',
    subtitle: 'Lyfta de minsta öarna som naturresor',
    story:
      'Du tar en liten motorbåt från Rönnäng ut till Hälsö. Ön är knappt en kilometer lång. Fem bofasta hushåll och ett sommarkafé. Du vandrar runt på en timme och sitter sedan länge på en klippa med havshorisont åt alla håll. Det är stillhet på riktigt.',
    what:
      'Hälsö och Almön marknadsförs som destinationer för dagsutflykter med förbättrad reguljär båttrafik, enkel vandringsled och bättre information om öarnas karaktär och historia.',
    why:
      'De minsta ytterliggande öarna runt Tjörn är okända för de flesta. Med bättre tillgänglighet och synlighet kan de bli destinationer för turister och öbor som söker total stillhet och orörd natur.',
    who: {
      primary: 'Tjörn Turism',
      supporting: ['Tjörns kommun', 'Lokala båtoperatörer', 'Bofasta på öarna'],
    },
    cost: 'Liten',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Sommar',
    location: 'Hälsö och Almön',
    sustainability: { social: 3, ecological: 4, economic: 3 },
    associations: ['Tjörn Turism', 'Friluftsfrämjandet Tjörn'],
    type: 'Tjänst',
  },
  {
    id: 76,
    themeId: 8,
    title: 'Vallhamra industrihistoria',
    subtitle: 'Byvandring och guide till Vallhamras industriella arv',
    story:
      'Du visste inte att Vallhamra var en av Bohusläns viktigaste stenbrottsbygder. En guide visar dig de gamla spårvagnsrälsen som fortfarande finns i gräset, det raserade stenmagasinet och berättar om de tunisiska och spanska stenarbetarna som levde här. Det är Tjörn du aldrig läste om.',
    what:
      'Guidade vandringar i Vallhamra med fokus på stenbrottshistoria och den mångkulturella historia som industrin skapade. Informationsskyltar längs en markerad led. Koppling till regional industrihistoria.',
    why:
      'Vallhamra är förbisedd som destination trots ett rikt industriarv. En tematisk vandringsled ger byn en ny identitet och lockar besökare som är intresserade av annan historia än fiske och sjöfart.',
    who: {
      primary: 'Tjörns hembygdsförening',
      supporting: ['Tjörns kommun', 'Tjörns bibliotek', 'Tjörn Turism'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Sommar/höst',
    location: 'Vallhamra',
    sustainability: { social: 4, ecological: 1, economic: 2 },
    associations: ['Tjörns hembygdsförening', 'Tjörns bibliotek'],
    type: 'Event',
  },
  {
    id: 77,
    themeId: 8,
    title: 'Byarnas dag',
    subtitle: 'Samlad festival där varje by presenterar sig',
    story:
      'Det är en lördag i juni och du cyklar mellan byarna på Tjörn. Varje by har ett tält med lokal mat, musik och handverk. I Björlanda är det getost och folkmusik. I Rönnäng är det räkmackor och hamnguidning. På kvällen samlas alla i Skärhamn. Det är Tjörns bästa dag.',
    what:
      'En annual festival där varje by på Tjörn presenterar sin unika karaktär med mat, musik och aktiviteter. En samlad karta leder besökare runt ön. Festivaldag avslutas med gemensam konsert i Skärhamn.',
    why:
      'Tjörns byar är väldigt olika men syns inte tillsammans. En byafestival ger varje samhälle en dag i rampljuset och skapar en samlad berättelse om mångfalden på ön.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Tjörns byalag', 'Tjörn Turism', 'Lokala hembygdsföreningar'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Sommar',
    location: 'Hela Tjörn',
    sustainability: { social: 5, ecological: 2, economic: 4 },
    associations: ['Tjörns hembygdsförening', 'Tjörn Turism'],
    type: 'Event',
  },
  {
    id: 78,
    themeId: 8,
    title: 'Lokalt lantbruk synliggörs',
    subtitle: 'Öppna gårdar och bondemarknad på Tjörn',
    story:
      'Det är en lördag i september och du besöker en gård i Tyft. Du ser hur kor mjölkas och lär dig skilja på rödklöver och timotej. Bonden säljer ost och kött direkt. Du handlar hem ett paket lamm från en djur du faktiskt sett beta. Det smakrar annorlunda.',
    what:
      'En annual öppna gårdar-dag på Tjörn där jordbrukare välkomnar besökare till sin gård för visning och direktförsäljning. Kombineras med en bondemarknad i anslutning till ett centralt läge.',
    why:
      'Lantbruket på Tjörn är osynligt för de flesta invånare. Öppna gårdar skapar kontakt mellan producent och konsument, stärker lokalmat-kulturen och ger lantbrukarna en ny inkomstkälla.',
    who: {
      primary: 'LRF Västra Götaland',
      supporting: ['Tjörns kommun', 'Tjörns hembygdsförening', 'Studiefrämjandet Tjörn'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Familjer',
    season: 'Höst',
    location: 'Tjörns gårdar',
    sustainability: { social: 4, ecological: 4, economic: 3 },
    associations: ['LRF Västra Götaland', 'Studiefrämjandet Tjörn'],
    type: 'Event',
  },
  {
    id: 79,
    themeId: 8,
    title: 'Byskolan lever — distansundervisning',
    subtitle: 'Satellit-klassrum med fjärrundervisning för glesbygdsskolor',
    story:
      'Skolan i Björlanda stängde men nu är den öppen igen — fast med fjärrundervisning. Tre barn sitter i klassrummet med en lärare på skärmen i Skärhamn. En lokal resursperson är på plats. Barnen slipper pendla och byn behåller sin skola.',
    what:
      'Nedlagda byskolor på Tjörn återöppnas som satellit-klassrum med fjärrundervisning och en lokal resursperson på plats. Samarbete med Skolverket och regionens erfarenheter av glesbygdsundervisning.',
    why:
      'Byskolor är livsnerven i Tjörns glesbygdsbyar. När skolan stänger minskar barnfamiljer och byn dör. Med modern teknik är det möjligt att behålla skolnärhet utan att kompromissa med undervisningskvaliteten.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Skolverket', 'Region Västra Götaland', 'Lokala byalag'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Familjer med barn',
    season: 'Året runt',
    location: 'Bjötlanda och andra byar',
    sustainability: { social: 5, ecological: 3, economic: 3 },
    associations: ['Tjörns skolor', 'Tjörns byalag'],
    type: 'Infrastruktur',
  },
  {
    id: 80,
    themeId: 8,
    title: 'Strandremsan i Höviksnäs',
    subtitle: 'Badstrand och umgängesyta i Höviksnäs',
    story:
      'Det är en tisdagseftermiddag och du tar ett spontanidopp i Höviksnäs efter jobbet. Den lilla bryggan är ny, bänkarna vänder sig mot solen och en isglassbod har satt upp en lapp om säsong. Det tog en timmes bil för dig att komma hit — nästa gång tar du cykeln.',
    what:
      'Strandremsan i Höviksnäs uppgraderas med ny brygga, bänkar, sopstationer och en liten grönyta. En sommarkiosk premieras att öppna. Skyltar visar vägen från Myggenäs.',
    why:
      'Höviksnäs har ett av Tjörns bästa lägen för familjebad men är underutnyttjat för att det saknas infrastruktur. En minimal investering kan göra detta till norra Tjörns naturliga badplats.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Lokala fastighetsägare', 'Myggenäs byalag', 'Tjörns IF'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Familjer',
    season: 'Sommar',
    location: 'Höviksnäs',
    sustainability: { social: 4, ecological: 2, economic: 2 },
    associations: ['Myggenäs byalag', 'Tjörns IF'],
    type: 'Plats',
  },
];
