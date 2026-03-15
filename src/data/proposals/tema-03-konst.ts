import type { Proposal } from '../types';

export const tema03: Proposal[] = [
  {
    id: 21,
    themeId: 3,
    title: 'Akvarellmuseet hela året',
    subtitle: 'Vinterprogram och lokalt förankrade utställningar',
    story:
      'Det är en februarisöndag och du kliver in i Nordiska Akvarellmuseet. Ljuset faller vackert i de glasklädda salarna och en ny utställning med Bohusläns konstnärer fyller rummen. Ute regnar det — inne är det varmt och fullt av liv. Du stannar i tre timmar.',
    what:
      'Nordiska Akvarellmuseet utökar sitt vinterprogram med regelbundna utställningar, workshops och evenemang som riktar sig till boende på Tjörn — inte bara sommargäster. Inbjudna konstnärer bor på ön under residens.',
    why:
      'Akvarellmuseet är Tjörns starkaste kulturvarumärke men stänger i princip vintern. Genom ett aktivt helårsprogram förvandlas museet från sommarattraktion till öns kulturcentrum.',
    who: {
      primary: 'Nordiska Akvarellmuseet',
      supporting: ['Tjörns kommun', 'Region Västra Götaland', 'Tjörns Konstförening'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Höst/vinter',
    location: 'Nordiska Akvarellmuseet, Skärhamn',
    sustainability: { social: 5, ecological: 1, economic: 4 },
    associations: ['Tjörns Konstförening', 'Studieförbundet Vuxenskolan Tjörn'],
    type: 'Program',
  },
  {
    id: 22,
    themeId: 3,
    title: 'Pilane skulpturpark — nattöppet',
    subtitle: 'Kvällsvisningar och ljussatta skulpturer i bronsålderslandskapet',
    story:
      'Det är en septemberkväll och du kliver in i Pilane skulpturpark när mörkret precis lagt sig. Spotlights lyfter fram bronsskulpturerna mot klippornas silhuetter och stjärnhimlen. En guide viskar om bronsåldersmänniskorna som begravde sina döda på samma plats. Det är magiskt.',
    what:
      'Pilane skulpturpark öppnar för guidade kvällsvisningar med ljussättning under höst och vinter. Enkla bänkar och värme i receptionsbyggnaden. Evenemang med musik och performance kopplade till skulpturerna.',
    why:
      'Pilane är ett av Bohusläns mest unika platser men besöks nästan bara sommartid. Kvällsvisningar utnyttjar mörkret som en tillgång och gör parken till en upplevelse som konkurrerar med det bästa i Göteborg.',
    who: {
      primary: 'Pilane skulpturpark',
      supporting: ['Tjörns kommun', 'Tjörn Turism', 'Lokala musikgrupper'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Höst/vinter',
    location: 'Pilane skulpturpark',
    sustainability: { social: 4, ecological: 1, economic: 3 },
    associations: ['Tjörns Konstförening', 'Tjörns hembygdsförening'],
    type: 'Event',
  },
  {
    id: 23,
    themeId: 3,
    title: 'Öppen ateljer-helg',
    subtitle: 'Konstnärernas ateljer öppnar sina dörrar en helg per år',
    story:
      'Det är oktober och du cyklar från adress till adress med en karta i handen. Tolv konstnärer på Tjörn har öppnat sina ateljer. Du dricker kaffe med en akvarellist i hennes sjöbodsatelier i Rönnäng och köper ett litet verk av en keramiker i Björlanda. Ön känns som en stor konstupplevelse.',
    what:
      'En helg per år öppnar Tjörns konstnärer och hantverkare sina ateljer och studios för allmänheten. Gemensam marknadsföring med karta, program och skyltning. Bus-pendel kopplar de deltagande adresserna.',
    why:
      'Tjörn har ovanligt många verksamma konstnärer men deras arbete är osynligt för de flesta invånare. Ateliéhelgen skapar direktkontakt mellan konstnär och publik och stärker öns rykte som kulturö.',
    who: {
      primary: 'Tjörns Konstförening',
      supporting: ['Tjörns kommun', 'Tjörn Turism', 'Nordiska Akvarellmuseet'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Höst',
    location: 'Hela Tjörn',
    sustainability: { social: 4, ecological: 1, economic: 3 },
    associations: ['Tjörns Konstförening', 'Tjörns Hantverksförening'],
    type: 'Event',
  },
  {
    id: 24,
    themeId: 3,
    title: 'Kulturskola för alla åldrar',
    subtitle: 'Utvidgad kulturskola med vuxenkurser i Skärhamn',
    story:
      'Det är en tisdagskväll i november och du sitter i en keramiksal i Skärhamn med händerna i lera. Du är femtiosex år och det är din första kurs. Instruktören berättar om Tjörns lerformning och du formar en skål inspirerad av en mussla du plockade i morse.',
    what:
      'Tjörns kulturskola utvidgas med kurser för vuxna i keramik, akvarell, musik och textil. Kurserna hålls kvällstid och helger. Samarbete med konstnärer bosatta på Tjörn som lärare.',
    why:
      'Kulturskolan vänder sig idag mest till barn. Vuxna på Tjörn söker sig till Göteborg för kulturella fritidssysselsättningar. En utvidgad kulturskola behåller pengar och engagemang på ön.',
    who: {
      primary: 'Tjörns kulturskola',
      supporting: ['Tjörns kommun', 'Lokala konstnärer', 'Studieförbundet Vuxenskolan Tjörn'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Vuxna',
    season: 'Höst/vinter',
    location: 'Skärhamn',
    sustainability: { social: 5, ecological: 1, economic: 2 },
    associations: ['Tjörns Konstförening', 'Studieförbundet Vuxenskolan Tjörn'],
    type: 'Program',
  },
  {
    id: 25,
    themeId: 3,
    title: 'Konst i det offentliga rummet',
    subtitle: 'Permanenta konstverk i Tjörns byar och hamnar',
    story:
      'Du parkerar i Myggenäs och ser en skulptur av en fiskare som du aldrig lagt märke till förut. En skylt berättar att den skapades av en konstnär bosatt i byn. Du fotograferar och delar. Nästa gång du besöker byn letar du efter fler verk.',
    what:
      'En kommunal satsning på permanent offentlig konst i Tjörns olika byar och hamnar. Konstnärer väljs ut via en öppen utlysning. Verken kopplas till platsens historia och karaktär.',
    why:
      'Offentlig konst förankrar platser och ger stolthet. Tjörns byar, som riskerar att urholkas demografiskt, förtjänar en skönhetsambition som markerar att de spelar roll.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Tjörns Konstförening', 'Nordiska Akvarellmuseet', 'Region Västra Götaland'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Hela Tjörn',
    sustainability: { social: 4, ecological: 1, economic: 2 },
    associations: ['Tjörns Konstförening', 'Tjörns hembygdsförening'],
    type: 'Plats',
  },
  {
    id: 26,
    themeId: 3,
    title: 'Tjörns filmfestival',
    subtitle: 'Utomhusfilm och kortfilmsgala vid hamnen',
    story:
      'Det är en varm augustikväll och du sitter på en filt framför Skärhamns magasin. På biosärran på väggen spelas en kortfilm inspelad på Tjörn. Berättarrösten beskriver Klädesholmen och du känner igen varje klippa. Publiken skrattar och applåderar.',
    what:
      'En årlig filmfestival med utomhusvisningar av nordiska filmer och en tävling för kortfilmer inspelade på Tjörn. Festivalen hålls en veckoslut i augusti. Filmskola för unga under festivalen.',
    why:
      'Film är ett av de starkaste sätten att berätta om en plats. En filmfestival ger Tjörn ett nytt kulturellt format, lockar besökare och inspirerar unga att skapa berättelser om sin ö.',
    who: {
      primary: 'Tjörns kulturhus',
      supporting: ['Nordiska Akvarellmuseet', 'Tjörns Folkhögskola', 'Tjörns kommun'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Sommar',
    location: 'Skärhamns hamn',
    sustainability: { social: 4, ecological: 1, economic: 3 },
    associations: ['Tjörns Konstförening', 'Tjörns Folkhögskola'],
    type: 'Event',
  },
  {
    id: 27,
    themeId: 3,
    title: 'Konstnärsresidenser på Tjörn',
    subtitle: 'Nationella och internationella konstnärer som bor och arbetar på ön',
    story:
      'Du promenerar förbi ett gammalt sjöbodsmagasin i Klädesholmen och hör musik inifrån. En lapp på dörren säger att en finsk kompositör är i residens i fyra veckor. På fredag är det öppet ateljer. Du antecknar det i kalendern.',
    what:
      'Tjörns kommun och Nordiska Akvarellmuseet erbjuder residensvistelser för nationella och internationella konstnärer. Konstnärerna bor på ön, skapar arbete med lokal anknytning och presenterar det för invånarna.',
    why:
      'Residensprogram är en beprövad metod för att attrahera konstnärer och skapa internationellt kulturutbyte. Tjörns natur och tradition lockar konstnärer — en organiserad struktur gör det möjligt.',
    who: {
      primary: 'Nordiska Akvarellmuseet',
      supporting: ['Tjörns kommun', 'Region Västra Götaland', 'Tjörns Folkhögskola'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Tjörn',
    sustainability: { social: 4, ecological: 1, economic: 3 },
    associations: ['Tjörns Konstförening', 'Tjörns Folkhögskola'],
    type: 'Program',
  },
  {
    id: 28,
    themeId: 3,
    title: 'Musik vid midnattssolen',
    subtitle: 'Midsommarkonsert på klipporna',
    story:
      'Det är midsommarkvällen och solen sätter sig inte. Du sitter på en klippa utanför Skärhamn bland hundra andra. En kvartett spelar folkmusik och psalmer med havet som bakgrund. Inga mikrofoner, inga podier — bara musik och klippor och ljus.',
    what:
      'En annual midsommarkonsert utomhus på Tjörns klippor med klassisk musik, folkmusik och kör. Konserten spelas vid solnedgång. Platsen varieras mellan år och väljs ut för sin naturliga akustik.',
    why:
      'Tjörns unika landskap förtjänar ett kulturellt evenemang som använder det som scenografi — inte trotsar det. En midsommarkonsert på klipporna är ett unikt format som inte finns någon annanstans.',
    who: {
      primary: 'Tjörns Musiksällskap',
      supporting: ['Tjörns kommun', 'Nordiska Akvarellmuseet', 'Tjörn Turism'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Sommar',
    location: 'Klipporna utanför Skärhamn',
    sustainability: { social: 5, ecological: 1, economic: 2 },
    associations: ['Tjörns Musiksällskap', 'Tjörns Konstförening'],
    type: 'Event',
  },
  {
    id: 29,
    themeId: 3,
    title: 'Ungdomsteater på Tjörn',
    subtitle: 'Permanent teatersällskap för och av unga',
    story:
      'Det är en fredagskväll och du ser en teaterföreställning i en fiskelada i Björlanda. Skådespelarna är femton till tjugo år gamla och täcket handlar om en familj som väljer att bo kvar på ön när alla kompisar lämnar. Det är rått och sant och bra.',
    what:
      'Ett permanent ungdomsteater sällskap startas på Tjörn med professionell handledning. Gruppen producerar minst en föreställning per år och spelar på ovanliga platser på ön — lador, hamnar, klippor.',
    why:
      'Teater är en av de starkaste metoderna för unga att bearbeta identitet och framtid. På Tjörn, där unga upplever stark utflyttning, är det ett sätt att berätta om ön och hitta platsen i den.',
    who: {
      primary: 'Tjörns kulturhus',
      supporting: ['Tjörns kulturskola', 'Tjörns Folkhögskola', 'Tjörns kommun'],
    },
    cost: 'Medel',
    timeline: 'Långsiktig',
    targetGroup: 'Unga 13–25',
    season: 'Höst/vinter',
    location: 'Tjörns byar',
    sustainability: { social: 5, ecological: 1, economic: 2 },
    associations: ['Tjörns Folkhögskola', 'Studieförbundet Vuxenskolan Tjörn'],
    type: 'Program',
  },
  {
    id: 30,
    themeId: 3,
    title: 'Tjörns kulturvecka',
    subtitle: 'Samlad kulturfestival i maj',
    story:
      'Det är maj och hela Tjörn pulserar. Vernissage på Akvarellmuseet, konsert i Pilane, teater i Björlanda, poesiuppläsning vid Rönnängs kanal. Hela veckan är fullpackad och du bor på ön hela veckan för att hinna med. Det är den bästa veckan på år.',
    what:
      'En samlad kulturfestival i maj med evenemang på hela Tjörn. Alla kulturaktörer, föreningar och konstnärer samverkar under en gemensam varumärkesparaply. Programmet sprids brett i regionen.',
    why:
      'Tjörn har alla förutsättningar för att bli ett kulturmål — men evenemangen är utspridda och osynliga. En samlad kulturfestival skapar synlighet och kritisk massa som lockar besökare till ön.',
    who: {
      primary: 'Tjörns kulturhus',
      supporting: ['Nordiska Akvarellmuseet', 'Pilane skulpturpark', 'Tjörns kommun'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Alla',
    season: 'Vår',
    location: 'Hela Tjörn',
    sustainability: { social: 5, ecological: 2, economic: 5 },
    associations: ['Tjörns Konstförening', 'Tjörn Turism'],
    type: 'Event',
  },
];
