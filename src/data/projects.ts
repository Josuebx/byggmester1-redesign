export type Category = 'nybygg' | 'tilbygg' | 'renovering';

export interface Project {
  slug: string;
  title: string;
  heading: string;
  category: Category;
  place: string;
  cover: string;
  images: string[];
  excerpt: string;
  body: string[];
  partners?: string;
}

const p = (n: string) => `/img/proj/${n}.webp`;

export const categories: { id: Category; label: string }[] = [
  { id: 'nybygg', label: 'Nybygg' },
  { id: 'tilbygg', label: 'Tilbygg' },
  { id: 'renovering', label: 'Renovering' },
];

export const projects: Project[] = [
  {
    slug: 'tilbygg-byfjorden',
    title: 'Tilbygg',
    heading: 'Tilbygg med utsikt over byfjorden',
    category: 'tilbygg',
    place: 'Arendal',
    cover: p('dsc00251'),
    images: ['dsc00251', 'dsc00262', 'dsc00265', 'dsc00275', 'dsc00277', 'dsc00280', 'dsc00284', 'dsc00302', 'dsc00322', 'dsc00328', 'img-3767', 'img-4932', '20180207-124447'].map(p),
    excerpt: 'En liten utvidelse med større takterrasse, kledning av jernvitrolbehandlet malmfuru og en «kube» i bjørkefiner.',
    body: [
      'Oppe på en av byens mange høydedrag, med utsikt over byfjorden ligger dette flotte bygget. Huseierne ønsket seg en liten utvidelse av huset og arkitekt Ingunn Hylen Thomassen hos Trafo Arkitektur ble kontaktet. Resultatet ble fantastisk!',
      'Utvendig har de fått en større takterrasse og bygget er kledd med spiler av jernvitrolbehandlet malmfuru. Det store hjørnevinduet er et imponerende syn, også fra innsiden.',
      'Innvendig fikk arkitekten også lov til å utfolde seg, noe som resulterte i en «kube» mellom kjøkken og tv-stue. Her er det kjøkken og oppbevaring på den ene siden, plassbygget sofa på den andre siden og tv-benk på den tredje siden. Alt er laget i bjørkefiner av en av våre dyktige tømrere.',
    ],
    partners: 'Arkitekt: Trafo Arkitektur',
  },
  {
    slug: 'idyllisk-feriehus',
    title: 'Idyllisk feriehus',
    heading: 'Idyllisk feriehus på Bjellandstrand',
    category: 'nybygg',
    place: 'Bjellandstrand, Tromøy',
    cover: p('dsc00148'),
    images: ['dsc00148', 'dsc00143', 'dsc00159', 'dsc00161', 'dsc00178', 'img-3414', 'img-1123', 'dsc-0083', '20170927-110711'].map(p),
    excerpt: 'Ny hytte tilpasset omgivelsene ved rullesteinene – kledd i malmfuru som gråner jevnt med naturen rundt.',
    body: [
      'Den gamle gule hytta hadde gjort jobben som feriehus i mange tiår og til slutt var den så dårlig at eierne bestemte seg for å rive den og bygge ny.',
      'I samarbeid med arkitekt Bjørn Barexstein ved Tyholmen Arkitektkontor ble det utformet en ny hytte, tilpasset omgivelsene ute ved rullesteinene.',
      'Noen av de gamle mursteinene som var pipe på den gamle hytta er nå blitt brannmur i den nye. Utvendig kledning er laget av jernvitrolbehandlet malmfuru som gråner jevnt og gjør hytta nesten usynlig der den ligger i overgangen mellom rullestein og furuskog.',
    ],
    partners: 'Arkitekt: Tyholmen Arkitektkontor',
  },
  {
    slug: 'skjaeret',
    title: 'Skjæret',
    heading: 'Renovering – Skjæret',
    category: 'renovering',
    place: 'Revesand',
    cover: p('dsc00222'),
    images: ['dsc00222', 'dsc00218', 'dsc00210', 'dsc00235', '20170606-150852-kopi-scaled', 'img-1005-kopi-scaled'].map(p),
    excerpt: 'Et av de eldste husene på Revesand, fra 1600-tallet, fikk en real ansiktsløfting av tilbygget mot sjøen.',
    body: [
      '«Skjæret» er et av de eldste husene på Revesand, fra siste halvdel av 1600-tallet. Tilbygget mot sjøen var nok ikke så gammelt, men gammelt nok til at det trengte en real ansiktsløfting.',
      'Med hjelp av arkitekt Anette Saxe hos Trafo Arkitektur ble detaljene tatt godt hånd om og resultatet ble veldig bra. Det er her i tilbygget familien samles på kvelden og nyter utsikten ut over Merdøfjorden når det er for kaldt til å sitte ute.',
    ],
    partners: 'Arkitekt: Trafo Arkitektur',
  },
  {
    slug: 'loftstue',
    title: 'Loftstue',
    heading: 'Tilbygg – Loftstue',
    category: 'tilbygg',
    place: 'Arendal',
    cover: p('dsc00091'),
    images: ['dsc00091', 'dsc00059', 'dsc00079'].map(p),
    excerpt: 'Det flate taket på en 70-tallsbolig ble til en luftig loftstue med takterrasse og «360-graderen».',
    body: [
      'Når man bor i en godt vedlikeholdt enebolig fra 70-tallet, med flatt tak og utsikt nesten til Danmark, da må man jo bruke dette flate taket til noe. Som tenkt så gjort. Huset har fått en stor og luftig loftsstue med 2 skyvedører ut på en stor fantastisk takterrasse. Her kan man enten sitte under tak eller ute under åpen himmel og kose seg med «360-graderen».',
      'Arbeidet ble utført høst og vinter med vind, regn og snø, men takket være en stor og solid hall av krympeplast, som dekket hele huset, så kunne huseierne være sikre på at det ikke ble noen vannlekkasjer under byggeperioden.',
      'Alle vinduene i huset er byttet til vinduer fra NorDan, med 3-lag glass og levert med utvendig vedlikeholdsfri aluminiumskledning og 30 års garanti.',
    ],
  },
  {
    slug: 'drommevika',
    title: 'Drømmevika',
    heading: 'Oppgradering – Drømmevika',
    category: 'renovering',
    place: 'Stokken',
    cover: p('20180713-152727'),
    images: ['20180713-152727', 'img-8106', 'img-3674', '20180524-115813', '20180628-124944', '20180912-200046', 'img-6914', 'img-6915'].map(p),
    excerpt: 'Ca. 800 m² bratt tak på tidligere Stokken Aldershjem – nytt undertak, 1200 m² stillas og 30 tonn takstein.',
    body: [
      'Drømmevika barnehage holder til i bygget til tidligere Stokken Aldershjem. Et stort og flott bygg men taket trengte en real oppgradering. Taket er veldig bratt og på ca 800 m², og med arker, takvinduer, halv-valm og med en høyde over bakken på 8–12 meter, var dette en stor og krevende jobb. Det gikk med ca 1200 m² stillas.',
      'På den eldste delen av bygget var undertaket hardt angrepet av husbukk, så hele undertaket ned til åsene måtte byttes.',
      'Det var mye blikkenslagerarbeid som ble tatt godt hånd om av dyktige blikkenslagere fra AKblikk, blant annet tekking av buen over kvisten. Det gikk med ca 30 tonn takstein.',
    ],
    partners: 'Blikkenslager: AKblikk',
  },
  {
    slug: 'granehallen',
    title: 'Granehallen',
    heading: 'Granehallen',
    category: 'renovering',
    place: 'Arendal',
    cover: p('dsc00106'),
    images: ['dsc00106', 'dsc00102', 'dsc00115', 'dsc00124'].map(p),
    excerpt: 'Slitne kontorer ble til et lyst treningsrom med nye garderober, ventilasjon og vedlikeholdsfri fasade.',
    body: [
      'Granehallen hadde flere gamle slitne kontorer i 2. etg som har vært utleid til ulike formål. Arendal Videregående Skoler bruker hallen som gymsal på dagtid og ønsket seg et treningsrom/vektrom.',
      'Arkitekter fra Rambøll ble satt på saken og resultatet har blitt et stort og lyst treningsrom med store vinduer. Det har blitt 2 nye garderober og et helt nytt ventilasjonsanlegg i denne delen av bygget. Hele fasaden ut mot fotballbanen ble også oppgradert med nye vinduer fra NorDan med 3-lag glass og levert med utvendig vedlikeholdsfri aluminiumskledning. Den gamle slitne røde kledningen ble byttet ut med fasadeplater. Den nye fasaden er nå så godt som vedlikeholdsfri.',
      'Byggmester1 AS var hovedentreprenør for hele prosjektet.',
    ],
    partners: 'Arkitekt: Rambøll · Hovedentreprenør: Byggmester1 AS',
  },
  {
    slug: 'sommerfrydtunet',
    title: 'Sommerfrydtunet',
    heading: 'Sommerfrydtunet',
    category: 'nybygg',
    place: 'Birkenlund',
    cover: p('sommerfryd-render'),
    images: ['sommerfryd-render', 'sommerfryd-scaled'].map(p),
    excerpt: '5 eneboliger i rekke på Sommerfrydveien – 3 soverom, 2 bad og flere med solrik takterrasse.',
    body: [
      'Sommerfrydtunet er et prosjekt med 5 eneboliger i rekke som ligger på Sommerfrydveien 3 ved Birkenlund. Ny innkjørsel til boligene vil være fra Gamle Songevei. Alle 5 boligene har 3 soverom og 2 bad. 3 av dem har i tillegg stor og solrik takterrasse.',
      'Sommerfrydtunet ligger i nærhet til skole, barnehage, lysløype, butikk, post, buss og båtplasser og med kort gangavstand til Barbu Park og sentrum. Fellesarealet vil inneholde lekeplass, søppelbod og sykkelparkering under tak.',
    ],
  },
];

export const team = [
  { img: 'tore', name: 'Tore Pettersen', role: 'Daglig leder, byggmester og energirådgiver' },
  { img: 'inge', name: 'Inge Grimsland', role: 'Byggmester og energirådgiver' },
  { img: 'geir', name: 'Geir Einar Kolstø', role: 'Byggmester og energirådgiver' },
  { img: 'walther', name: 'Walther Opheim', role: 'Byggmester og prosjektleder' },
  { img: 'atle', name: 'Atle Peersen Bakken', role: 'Byggmester' },
  { img: 'tommy', name: 'Tommy Zeqiri Hansen', role: 'Byggmester' },
  { img: 'joakim', name: 'Joakim Henriksen', role: 'Tømrer' },
  { img: 'jon-andre', name: 'Jon Andre Dølemo', role: 'Tømrer' },
  { img: 'jon-atle', name: 'Jon Atle Holvik', role: 'Tømrer' },
  { img: 'tom-erik', name: 'Tom Erik Kolstø', role: 'Tømrer' },
  { img: 'jonel', name: 'Jonel Alexander Tvedt', role: 'Tømrer' },
  { img: 'asmund', name: 'Åsmund Vaaje Strat', role: 'Tømrer' },
  { img: 'cato', name: 'Cato Jøsang Vågen', role: 'Tømrer' },
  { img: 'vetle', name: 'Vetle Berdo Terjesen', role: 'Tømrer' },
  { img: 'jushurun', name: 'Jushurun Tesfay', role: 'Lærling' },
  { img: 'bente', name: 'Bente Jensen', role: 'Regnskap' },
];

export const contact = {
  phone: '909 26 493',
  tel: '+4790926493',
  email: 'post@byggmester1.no',
  address: 'Bedriftsveien 15',
  city: '4841 Arendal',
  facebook: 'https://www.facebook.com/byggmester1as',
  instagram: 'https://www.instagram.com/byggmester1.no/',
};
