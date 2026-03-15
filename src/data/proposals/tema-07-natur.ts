import type { Proposal } from '../types';

export const tema07: Proposal[] = [
  {
    id: 61,
    themeId: 7,
    title: 'Klippvandringsled — Tjörns vildmark',
    subtitle: 'Markerad vandring längs Tjörns råaste kustklippor',
    story:
      'Det är en blåsig oktoberdag och du vandrar på den nya klippleden norr om Skärhamn. Havet är grått och vilt, gräset plattryckt av vinden. Du hittar en vindskyddad klyfta och äter smörgåsen med utsikt mot Kattegatt. Det är Tjörn på allvar.',
    what:
      'En markerad vandringssled längs Tjörns mest orörda klippkust med informationsskyltar om geologi, flora och fauna. Leden är 15 km och kan vandras i etapper med busshållplatser som access-punkter.',
    why:
      'Tjörns klippkust är en av Bohusläns vildaste men nås bara av de som känner till platsen. En markerad led öppnar det för alla och ger naturturismen ett konkret utbud.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Länsstyrelsen Västra Götaland', 'Friluftsfrämjandet Tjörn', 'Tjörn Turism'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Norra Tjörn',
    sustainability: { social: 4, ecological: 4, economic: 3 },
    associations: ['Friluftsfrämjandet Tjörn', 'Tjörns hembygdsförening'],
    type: 'Infrastruktur',
  },
  {
    id: 62,
    themeId: 7,
    title: 'Naturguide-utbildning Tjörn',
    subtitle: 'Utbildning av lokala naturguider för besöksnäringen',
    story:
      'Du är ursprungligen fiskare men har bott på Tjörn hela livet. Nu har du genomgått naturguide-utbildningen och berättar för en grupp tyskar om havsörnarnas häckningsplatser och storspoven som brukar dyka upp vid lågvatten. Du ser hur deras ögon tänds. Det är ett nytt jobb.',
    what:
      'En certifierad naturguide-utbildning erbjuds på Tjörn med fokus på lokal ekologi, havsnatur och kulturhistoria. Utbildade guider kan erbjuda guidade naturvandringar till besökare och skolgrupper.',
    why:
      'Tjörn har naturen men saknar guider som kan förmedla den. Lokala naturguider skapar jobb på ön, stärker naturturismen och gör det möjligt för besökare att verkligen förstå vad de ser.',
    who: {
      primary: 'Tjörns Folkhögskola',
      supporting: ['Tjörn Turism', 'Länsstyrelsen Västra Götaland', 'Tjörns Naturskyddsförening'],
    },
    cost: 'Liten',
    timeline: 'Medel',
    targetGroup: 'Vuxna',
    season: 'Höst/vinter',
    location: 'Tjörns Folkhögskola',
    sustainability: { social: 4, ecological: 4, economic: 3 },
    associations: ['Tjörns Folkhögskola', 'Friluftsfrämjandet Tjörn'],
    type: 'Program',
  },
  {
    id: 63,
    themeId: 7,
    title: 'Fågelskådningsplatser',
    subtitle: 'Skyltade och tillgängliggjorda fågelkikarpunkter längs kusten',
    story:
      'Du har alltid velat börja fågelskåda men vet inte var man ska stå. Nu finns en skyltad punkt på en udde norr om Rönnäng med kikare fast på stativet och en skylt som berättar vilka arterna är just nu på säsongen. Du ser en havsörn och en sothöna. Det börjar nu.',
    what:
      'Fem fågelskådningsplatser anläggs längs Tjörns kust med fasta kikare, informationsskyltar och QR-kod till artguide. Platserna väljs ut i samarbete med ornitologer och markeras på kommunens friluftskarta.',
    why:
      'Fågelskådning är en snabbt växande friluftsaktivitet och Tjörns läge i Kattegatt gör ön till ett nationallt viktig fågellokal. Tillgängliga fågelplatser ger besökare ett nytt skäl att komma på höst och vinter.',
    who: {
      primary: 'Tjörns Naturskyddsförening',
      supporting: ['Sveriges Ornitologiska Förening', 'Tjörns kommun', 'Tjörn Turism'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Höst/vinter',
    location: 'Tjörns kust',
    sustainability: { social: 3, ecological: 5, economic: 2 },
    associations: ['Tjörns Naturskyddsförening', 'Sveriges Ornitologiska Förening'],
    type: 'Plats',
  },
  {
    id: 64,
    themeId: 7,
    title: 'Naturreservat på Åstolsön',
    subtitle: 'Stärkt skydd och tillgänglighet för Tjörns mest värdefulla ö',
    story:
      'Du tar färjan från Rönnäng till Åstolsön en tidig morgon i september. Betesmarker med enbuskar och gamla stenmurar sträcker sig mot havet. En ko tittar på dig. Du går hela dagen och möter tre andra vandrare. Det är ett av Sveriges vackraste men minst kända naturreservat.',
    what:
      'Åstolsöns naturvärden förstärks med utvidgat naturreservat, förbättrade vandringsstigar, informationsskyltning och bättre kommunikation kring färjeläget i Rönnäng.',
    why:
      'Åstolsön är en naturpärla med beteslandskap, havsutsikt och växt- och djurliv i världsklass. Bättre tillgänglighet och synlighet gör ön tillgänglig för fler utan att skada det den skyddar.',
    who: {
      primary: 'Länsstyrelsen Västra Götaland',
      supporting: ['Tjörns kommun', 'Friluftsfrämjandet Tjörn', 'Tjörn Turism'],
    },
    cost: 'Medel',
    timeline: 'Långsiktig',
    targetGroup: 'Alla',
    season: 'Vår/sommar/höst',
    location: 'Åstolsön',
    sustainability: { social: 4, ecological: 5, economic: 3 },
    associations: ['Tjörns Naturskyddsförening', 'Friluftsfrämjandet Tjörn'],
    type: 'Infrastruktur',
  },
  {
    id: 65,
    themeId: 7,
    title: 'Stjärnklart på Tjörn',
    subtitle: 'Guidat stjärnskådande på öns mörka platser',
    story:
      'Det är en klar januarikväll och du ligger på rygg på en klippa i Tjörns mörka norra del. En astrofotograf pekar med laserpekaren mot Orion och berättar om de stjärnor som fiskarna på Klädesholmen navigerade efter. Du ser vintergatan för första gången.',
    what:
      'Guidade stjärnskådningskvällar på Tjörns mörkaste platser, bort från centrumbelysning. Kikare medföljer. Berättaren blandar astronomi och lokal sjöfartshistoria. Hålls under vinter och vår när luften är klar.',
    why:
      'Tjörn har lite ljusföroreningar på sina yttersta delar. Stjärnskådning är en aktivitet som lockar besökare, skapar nya upplevelser av ön på vintern och ger ett sätt att berätta om haven och stjärnnavigation.',
    who: {
      primary: 'Tjörn Turism',
      supporting: ['Tjörns hembygdsförening', 'Studiefrämjandet Tjörn', 'Privat astrofotograf'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Vinter',
    location: 'Norra Tjörn',
    sustainability: { social: 4, ecological: 1, economic: 2 },
    associations: ['Tjörns hembygdsförening', 'Tjörn Turism'],
    type: 'Event',
  },
  {
    id: 66,
    themeId: 7,
    title: 'Marin snorkelguide',
    subtitle: 'Guidad snorkling i Tjörns grunda havsvikar',
    story:
      'Du tar på dig masken och simmar ut i den klara vikens bottenvatten. Havstulpaner, sjöstjärnor, en blåkrabba som skojar under ett tångbälte — det är ett skogslandskap under ytan du aldrig visste existerade. Guiden pekar på en bläckfisk. Du håller andan.',
    what:
      'Guidad snorkling i Tjörns grundaste och klaraste havsvikar med utlåning av mask och fena. Guiden berättar om undervattenslivet och livet kopplat till det. Kurser för barn och vuxna.',
    why:
      'Havet runt Tjörn är rikt och klart men de flesta betraktar det bara uppifrån. Snorkling ger direkt kontakt med den marina miljön och ökar förståelsen och respekten för det man lever av och vid.',
    who: {
      primary: 'Privat marinbiolog-guide',
      supporting: ['Göteborgs Universitet', 'Tjörn Turism', 'Tjörns Naturskyddsförening'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Sommar',
    location: 'Tjörns havsvikar',
    sustainability: { social: 4, ecological: 4, economic: 3 },
    associations: ['Tjörns Naturskyddsförening', 'Tjörn Turism'],
    type: 'Tjänst',
  },
  {
    id: 67,
    themeId: 7,
    title: 'Badplatskarta för hela Tjörn',
    subtitle: 'Digital och fysisk guide till öns alla badplatser',
    story:
      'Du öppnar appen och väljer "klippbad med barnvänlig entré" och "lättillgänglig med bil". Appen visar tre alternativ du inte kände till. Du väljer en vik norr om Björlanda och hittar ett klippbad som uppenbarligen bara lokalorna känner till. Vattnet är silvertransparent.',
    what:
      'En digital och tryckt karta med alla Tjörns badplatser — med information om typ av bad, tillgänglighet, vattendjup, parkering och kollektivtrafikåtkomst. Uppdateras varje säsong med vattenkvalitet.',
    why:
      'Tjörn har dussintals badplatser men de flesta besökare och nyinflyttade känner bara till de mest uppenbara. En samlad badplatskarta sprider trycket och hjälper folk hitta till naturens pärlor.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Tjörn Turism', 'Tjörns Naturskyddsförening', 'Lokala friluftsföreningar'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Sommar',
    location: 'Hela Tjörn',
    sustainability: { social: 4, ecological: 2, economic: 3 },
    associations: ['Tjörn Turism', 'Friluftsfrämjandet Tjörn'],
    type: 'Tjänst',
  },
  {
    id: 68,
    themeId: 7,
    title: 'Botanisk vandringsled',
    subtitle: 'Led med focus på Tjörns kustflora och medicinalväxter',
    story:
      'Du vandrar en led i maj och ser skyltar vid varje ny växt. Strandkrassing, vildpersiljans kusin, havtorn med bär som fortfarande sitter. Du plockar lite med guiden och lagar afton-te vid en halvdörr i vindskyddet. Du vet nu vad som växer runt dig.',
    what:
      'En 8 km botanisk vandringsled på Tjörn med informationsskyltar vid kustspecifika växter — från tångsäv och vildkaprifol till havtorn och krasse. Tillhörande app med ytterligare information.',
    why:
      'Tjörns kustflora är rik och specifik men nästan okänd. En botanisk led skapar en ny dimension av naturupplevelsen och lockar en botanikintresserad målgrupp som idag inte har skäl att komma.',
    who: {
      primary: 'Tjörns Naturskyddsförening',
      supporting: ['Friluftsfrämjandet Tjörn', 'Göteborgs Botaniska Trädgård', 'Tjörns kommun'],
    },
    cost: 'Liten',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Vår/sommar',
    location: 'Södra Tjörn',
    sustainability: { social: 3, ecological: 5, economic: 2 },
    associations: ['Tjörns Naturskyddsförening', 'Friluftsfrämjandet Tjörn'],
    type: 'Infrastruktur',
  },
  {
    id: 69,
    themeId: 7,
    title: 'Naturreservat-app för Tjörn',
    subtitle: 'Digital guide med artdatabas för alla Tjörns skyddade naturmiljöer',
    story:
      'Du scanner QR-koden på skylten vid inträdet till reservatet och får upp en karta med stigar, artregister och en ljud-guide som berättar om ekosystemet. Du stannar vid ett dike och hör hur guiden förklarar att grodornas kvackande om natten kan höras hundra meter bort.',
    what:
      'En digital naturguide för Tjörns alla naturreservat och skyddade områden med karta, artidentifikation via kamera, ljud-guider och information om vad som är tillåtet. Gratis och tillgänglig offline.',
    why:
      'Naturbesökare vill förstå vad de ser men informationsskyltar räcker inte. En digital guide ger djupare upplevelse, minskar markslitage genom bättre orientering och stärker naturturismens värde.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Länsstyrelsen Västra Götaland', 'Göteborgs Naturhistoriska Museum', 'Tjörn Turism'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Hela Tjörn',
    sustainability: { social: 4, ecological: 4, economic: 3 },
    associations: ['Tjörns Naturskyddsförening', 'Tjörn Turism'],
    type: 'Tjänst',
  },
  {
    id: 70,
    themeId: 7,
    title: 'Friluftsbad med solcellsuppvärmning',
    subtitle: 'Modern utomhusanläggning med hållbar energi i Myggenäs',
    story:
      'Det är en kylig majmorgon och du simmar i det solcellsuppvärmda utomhusbadet i Myggenäs. Vattnet är 24 grader. Utanför staketet är havet knappt 10 grader. Du simmar dina banor och tänker att det här är ett av kommunens bästa beslut.',
    what:
      'Ett friluftsbad med uppvärmd pool och solelenergi anläggs i Myggenäs med tillhörande omklädningsrum, lekyta och grönyta. Öppnar säsongen i april och stänger i oktober. Avgiftsfritt för Tjörnsbor.',
    why:
      'Tjörn har havet men klimatet är kallt. Ett uppvärmt utomhusbad med hållbar drift förlänger badsäsongen för familjer och seniorer, stärker folkhälsan och ger centrum i Myggenäs en ny samlingspunkt.',
    who: {
      primary: 'Tjörns kommun',
      supporting: ['Tjörns Simklubb', 'Lokala energibolag', 'Region Västra Götaland'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Alla',
    season: 'Vår/sommar/höst',
    location: 'Myggenäs',
    sustainability: { social: 5, ecological: 4, economic: 3 },
    associations: ['Tjörns Simklubb', 'Tjörns Naturskyddsförening'],
    type: 'Infrastruktur',
  },
];
