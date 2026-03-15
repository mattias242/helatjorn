import type { Proposal } from '../types';

export const tema04: Proposal[] = [
  {
    id: 31,
    themeId: 4,
    title: 'Tjörns sommarpraktik',
    subtitle: 'Betald praktik hos lokala företag för gymnasieelever',
    story:
      'Du är sjutton och har praktik hos ett mariinteknikföretag i Skärhamn. Du lär dig svetsa aluminium och förstår att det finns jobb på ön — jobb du aldrig visste om. I slutet av sommaren frågar chefen om du vill komma tillbaka nästa år. Det vill du.',
    what:
      'Tjörns kommun samordnar betald sommarpraktik för gymnasieelever hos lokala företag: marintekniker, fiskerederi, museum, restauranger och hantverkare. Minst femtio platser per år med lön finansierad av kommunen och företagen gemensamt.',
    why:
      'Unga lämnar Tjörn för att de inte vet att jobben finns. Praktik skapar konkreta band till lokalt näringsliv och ökar sannolikheten att unga väljer att stanna eller komma tillbaka.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Tjörns Företagare', 'Klädesholmens fiskare', 'Nordiska Akvarellmuseet'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Unga 16–19',
    season: 'Sommar',
    location: 'Hela Tjörn',
    sustainability: { social: 5, ecological: 1, economic: 4 },
    associations: ['Tjörns Företagare', 'Tjörns IF'],
    type: 'Program',
  },
  {
    id: 32,
    themeId: 4,
    title: 'Ungdomarnas Tjörn',
    subtitle: 'Ungt råd med faktisk budget och beslutsmandant',
    story:
      'Du är sexton och sitter i kommunfullmäktige för en kväll. Du presenterar ert förslag om en ny skateparkkonstruktion i Skärhamn. Kommunalrådet lyssnar faktiskt. Tre månader senare är det beslutat — och det var ni som drev igenom det.',
    what:
      'Ett ungdomsråd inrättas med representanter från alla delar av Tjörn och en riktig budget att förvalta. Rådet har beslutsmandant över utpekade frågor som rör unga och kan initiera förslag till kommunen.',
    why:
      'Unga känner sig inte sedda i beslutsfattandet på Tjörn. Formellt inflytande och en faktisk budget är skillnaden mellan ett demokratiskt staffageprojekt och verklig delaktighet.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Tjörns skolor', 'Tjörns Ungdomsråd', 'Tjörns Folkhögskola'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Unga 13–25',
    season: 'Året runt',
    location: 'Tjörns kommunhus',
    sustainability: { social: 5, ecological: 1, economic: 2 },
    associations: ['Tjörns Ungdomsråd', 'Tjörns skolor'],
    type: 'Tjänst',
  },
  {
    id: 33,
    themeId: 4,
    title: 'Startupinkubator Tjörn',
    subtitle: 'Stöd för unga som vill starta företag på ön',
    story:
      'Du har en idé om en app för att hyra kajaker direkt mellan ägare och hyrgäster. Du går till inkubatorn på Tjörns Folkhögskola och träffar en mentor. Sex månader senare har du femtio registrerade uthyrare och betalande kunder. Du bor fortfarande på Tjörn.',
    what:
      'En startupinkubator för unga företagare erbjuder mentorskap, arbetsplats, nätverk och litet startkapital för idéer med anknytning till Tjörn. Fokus på havet, turism, mat och kreativa näringarliv.',
    why:
      'Unga lämnar Tjörn för att de tror att karriärmöjligheterna finns på fastlandet. En inkubator visar att det går att bygga något på ön — och ger konkret stöd att göra det.',
    who: {
      primary: 'Tjörns Folkhögskola',
      supporting: ['Tjörns kommun', 'Almi Väst', 'Tjörns Företagare'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Unga 18–30',
    season: 'Året runt',
    location: 'Tjörns Folkhögskola',
    sustainability: { social: 4, ecological: 2, economic: 5 },
    associations: ['Tjörns Folkhögskola', 'Tjörns Företagare'],
    type: 'Program',
  },
  {
    id: 34,
    themeId: 4,
    title: 'Sommarkollo på Tjörn',
    subtitle: 'Naturkollo för barn från staden i Tjörns skärgård',
    story:
      'Du är tio år och bor i Biskopsgården. Det är ditt första kollo och du har aldrig sett ett bläckfisk. Idag lyfter ni en lyftsten i Klädesholmen och under den lever ett helt universum. Kolloläraren visar och berättar. Du vill komma tillbaka.',
    what:
      'Sommarkollo på Tjörn för barn från stadsdelar med begränsad naturkontakt. Fokus på havsnatur, fiske och skärgårdslivet. Lokala föreningar och lantbrukare som värdresurser. Subventionerat via kommunen och Västra Götalandsregionen.',
    why:
      'Kolloverksamhet skapar naturband hos barn som annars inte har tillgång till det. Det stärker också Tjörns identitet som naturö och skapar framtida besökare och inflyttare.',
    who: {
      primary: 'Tjörns IF',
      supporting: ['Tjörns kommun', 'Västra Götalandsregionen', 'Lokala lantbrukare'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Barn 7–13',
    season: 'Sommar',
    location: 'Tjörns natur',
    sustainability: { social: 5, ecological: 3, economic: 2 },
    associations: ['Tjörns IF', 'Studiefrämjandet Tjörn'],
    type: 'Program',
  },
  {
    id: 35,
    themeId: 4,
    title: 'Skatepark i Skärhamn',
    subtitle: 'Modern skatepark för unga i Skärhamns centrum',
    story:
      'Det är en lördag i april och du åker skateboard i den nya parken nära hamnen. Tre kompisar rider rails bredvid dig. Förr for ni till Stenungsund eller Göteborg. Nu stannar ni kvar och det känns faktiskt rätt.',
    what:
      'En modern skatepark byggs i Skärhamn med varierade element för alla nivåer — nybörjare till erfarna. Placering nära centrum med belysning för kvällsåkning och sittplatser för åskådare.',
    why:
      'Unga på Tjörn saknar konkreta mötesplatser utomhus bortom stranden. En skatepark ger en destination, skapar gemenskap och ger ett tydligt signal om att unga är välkomna i centrum.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Tjörns Ungdomsråd', 'Tjörns IF', 'Lokala skatare'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Unga 10–25',
    season: 'Året runt',
    location: 'Skärhamn',
    sustainability: { social: 4, ecological: 1, economic: 2 },
    associations: ['Tjörns IF', 'Tjörns Ungdomsråd'],
    type: 'Plats',
  },
  {
    id: 36,
    themeId: 4,
    title: 'Hyresrätt för unga',
    subtitle: 'Prioriterad bostadskö för unga som vill flytta hem till Tjörn',
    story:
      'Du studerade i Göteborg i tre år och vill nu flytta tillbaka till Tjörn. Men alla hyresrätter är ockuperade och det finns ingen kö för dig. Du väljer att stanna i Göteborg. Det behöver förändras.',
    what:
      'En prioriterad bostadskö inrättas för unga under 30 som växte upp på Tjörn och vill flytta tillbaka. Kommunen verkar för att nya hyresrätter planeras och byggs med dessa hushåll i åtanke.',
    why:
      'Tjörn tappar sina unga permanent för att det saknas bostäder de kan efterfråga. En prioriterad kö och ett löfte om bostäder är den starkaste signalen kommunen kan sända om att unga hör hemma här.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Tjörns Bostäder AB', 'Region Västra Götaland', 'Lokala byggföretag'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Unga 18–30',
    season: 'Året runt',
    location: 'Hela Tjörn',
    sustainability: { social: 5, ecological: 2, economic: 4 },
    associations: ['Tjörns Ungdomsråd', 'Tjörns Folkhögskola'],
    type: 'Infrastruktur',
  },
  {
    id: 37,
    themeId: 4,
    title: 'Maritima gymnasiekurser',
    subtitle: 'Praktiska havsorienterande kurser på gymnasienivå',
    story:
      'Du studerar tredje året på gymnasiet och har valt det maritima spåret. Idag är du ute med en fiskebåt från Klädesholmen och lär dig räkfiske. Nästa vecka är det kustnavigering. Din skola ligger på en ö — nu märks det.',
    what:
      'Gymnasieskolan på Tjörn erbjuder kursblock med maritim profil: fiskeri, navigation, marin biologi och marinteknologi. Samarbete med lokala fiskare, Göteborgs Universitet och marinteknikföretag.',
    why:
      'Tjörns starka marina identitet bör avspeglas i vad som är möjligt att lära sig på ön. Kurser med maritim koppling ger unga kompetens för jobb som faktiskt finns på Tjörn.',
    who: {
      primary: 'Tjörns gymnasium',
      supporting: ['Göteborgs Universitet', 'Klädesholmens fiskare', 'Marinteknikföretag på Tjörn'],
    },
    cost: 'Medel',
    timeline: 'Långsiktig',
    targetGroup: 'Unga 16–19',
    season: 'Året runt',
    location: 'Tjörns gymnasium',
    sustainability: { social: 4, ecological: 3, economic: 4 },
    associations: ['Tjörns Folkhögskola', 'Klädesholmens Hembygdsförening'],
    type: 'Program',
  },
  {
    id: 38,
    themeId: 4,
    title: 'Ung Tjörn-ambassadör',
    subtitle: 'Unga berättar om ön i sociala medier',
    story:
      'Du är nitton och har fått rollen som Tjörn-ambassadör för sommaren. Du filmar din morgonkajak, din räkfrukost och kvällssolen bakom Akvarellmuseet. Videorna får tusentals visningar och din kompis i Göteborg skickar meddelande: "Kan vi besöka dig i sommar?"',
    what:
      'Fem till tio unga per år engageras som Tjörn-ambassadörer med uppdrag att dokumentera ölivet i sociala medier. De får utbildning, utrustning och en liten ersättning. Innehållet används i kommunens marknadsföring.',
    why:
      'Unga berättar bättre om Tjörn till unga än vad turistbroschyrer gör. Ambassadörsprogrammet ger meningsfullt uppdrag, skapar stolthet och sprider en modern bild av livet på ön.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Tjörn Turism', 'Tjörns skolor', 'Tjörns Folkhögskola'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Unga 16–25',
    season: 'Sommar',
    location: 'Hela Tjörn',
    sustainability: { social: 4, ecological: 1, economic: 3 },
    associations: ['Tjörns Ungdomsråd', 'Tjörns Folkhögskola'],
    type: 'Program',
  },
  {
    id: 39,
    themeId: 4,
    title: 'Friluftsliv i skolan',
    subtitle: 'Havet och naturen som klassrum',
    story:
      'Det är en onsdag i maj och din klass åker ut till klipporna norr om Skärhamn. En marinbiolog från Göteborgs Universitet visar havstulpaner och blåstång. Du noterar artnamn, tar bilder och skriver rapport. Det är biologi men det känns som äventyr.',
    what:
      'Alla klasser på Tjörns skolor genomför minst fyra friluftsdagar per år med lärande i naturmiljö. Samarbete med Göteborgs Universitets marinstation och lokala naturguider. Kopplas till kursplanens mål.',
    why:
      'Barn på Tjörn bör ha en djupare relation till havet och naturen de lever med. Friluftsundervisning stärker naturkunnandet, ökar trivseln i skolan och förankrar unga i sin hembygd.',
    who: {
      primary: 'Tjörns skolor',
      supporting: ['Göteborgs Universitet', 'Tjörns Naturskyddsförening', 'Tjörns kommun'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Barn och unga 6–16',
    season: 'Vår/höst',
    location: 'Tjörns natur',
    sustainability: { social: 5, ecological: 4, economic: 1 },
    associations: ['Naturskyddsföreningen Tjörn', 'Studiefrämjandet Tjörn'],
    type: 'Program',
  },
  {
    id: 40,
    themeId: 4,
    title: 'Återflyttarpaketet',
    subtitle: 'Ekonomiskt stöd för unga som väljer att flytta hem till Tjörn',
    story:
      'Du är tjugofem, jobbar på distans och funderar på att flytta tillbaka till Tjörn. Kommunen erbjuder ett ettårigt stöd: hyreshjälp, gratis coworking och ett introduktionsnätverk med andra inflyttare. Du bokar ett möte. Du väljer Tjörn.',
    what:
      'Tjörns kommun inrättar ett återflyttarpaket för unga under 35 som väljer att flytta till ön. Paketet innehåller hyressubvention det första året, gratis coworking och ett välkomstnätverk med andra nyinflyttade.',
    why:
      'Att locka tillbaka unga som växte upp på Tjörn är den enklaste demografiska strategin. De vet redan varför ön är bra — de behöver bara ett ekonomiskt tryck borttaget.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Tjörns Bostäder AB', 'Tjörns Folkhögskola', 'Region Västra Götaland'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Unga 18–35',
    season: 'Året runt',
    location: 'Hela Tjörn',
    sustainability: { social: 5, ecological: 2, economic: 4 },
    associations: ['Tjörns Folkhögskola', 'Tjörns Företagare'],
    type: 'Tjänst',
  },
];
