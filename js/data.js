// Data Module - Shared Global Exports: BUCKET_LIST, EVENTS, MILESTONES, CATEGORY_BADGES, UI_TRANSLATIONS, ALLOWED_LANGS

const BUCKET_LIST = [
    {
        id: '1',
        coords: [53.2192, 6.5670],
        category: { en: 'Food & Drink', nl: 'Eten & Drinken' },
        title: { en: 'Eat your first Groninger Eierbal (Aaierbal)', nl: 'Eet je eerste Groningse Eierbal (Aaierbal)' },
        tip: { en: 'Grab one hot from a snackbar or the automatic wall (automatiek). Aaierbal is eierbal in Gronings.', nl: 'Haal er een warm uit de snackbar of uit de automatiek. Aaierbal is eierbal in het Gronings.' }
    },
    {
        id: '2',
        coords: [53.2168, 6.5645],
        category: { en: 'Food & Drink', nl: 'Eten & Drinken' },
        title: { en: 'Order Patat Oorlog at the Vismarkt', nl: 'Bestel Patat Oorlog op de Vismarkt' },
        tip: { en: 'Fries with mayo, peanut satay sauce, and raw diced onions.', nl: 'Friet met mayo, pindasaus en gesnipperde uitjes.' }
    },
    {
        id: '3',
        coords: [53.2170, 6.5648],
        category: { en: 'Food & Drink', nl: 'Eten & Drinken' },
        title: { en: 'Try fresh Stroopwafels at the Tuesday/Saturday market', nl: 'Probeer verse Stroopwafels op de markt' },
        tip: { en: 'Get them warm and fresh from the market stall at Vismarkt.', nl: 'Haal ze warm en vers bij de kraam op de Vismarkt.' }
    },
    {
        id: '4',
        coords: [53.2172, 6.5639],
        category: { en: 'Food & Drink', nl: 'Eten & Drinken' },
        title: { en: 'Buy Kruidkoek or Groninger Koek (Grunneger kouk)', nl: 'Koop Kruidkoek of Groninger Koek (Grunneger kouk)' },
        tip: { en: 'A spiced local cake (Grunneger kouk is Groninger koek), great with butter alongside coffee.', nl: 'Een gekruide lokale koek (Grunneger kouk is Groninger koek), heerlijk met boter bij de koffie.' }
    },
    {
        id: '5',
        coords: [53.2195, 6.5684],
        category: { en: 'Culture & Sights', nl: 'Cultuur & Bezienswaardigheden' },
        title: { en: 'Climb the Martinitoren (d\'Olle Grieze)', nl: 'Beklim de Martinitoren (d\'Olle Grieze)' },
        tip: { en: '300+ steps to the top for the best view over the province.', nl: '300+ treden naar de top voor het beste uitzicht over de provincie.' },
        url: 'https://www.visitgroningen.nl/nl/locaties/2176611183/martinitoren',
        urlLabel: { en: 'Martinitoren Info & Tickets 🎟️', nl: 'Martinitoren Info & Tickets 🎟️' }
    },
    {
        id: '6',
        coords: [53.2384, 6.5332],
        category: { en: 'Culture & Sights', nl: 'Cultuur & Bezienswaardigheden' },
        title: { en: 'Explore the colorful houses at Reitdiephaven', nl: 'Ontdek de kleurrijke huizen bij Reitdiephaven' },
        tip: { en: 'The classic postcard photo spot on the city’s edge.', nl: 'De bekende ansichtkaart fotospot aan de rand van de stad.' },
        url: 'https://www.visitgroningen.nl/nl/locaties/2778627751/reitdiephaven',
        urlLabel: { en: 'Reitdiephaven Visitor Guide ⚓', nl: 'Reitdiephaven Bezoekersgids ⚓' }
    },
    {
        id: '7',
        coords: [53.2190, 6.5701],
        category: { en: 'Culture & Sights', nl: 'Cultuur & Bezienswaardigheden' },
        title: { en: 'Visit the Forum Groningen rooftop', nl: 'Bezoek het dakterras van Forum Groningen' },
        tip: { en: 'Free panoramic view, great library, and open terrace.', nl: 'Gratis panoramisch uitzicht, een bibliotheek en een open terras.' },
        url: 'https://forum.nl',
        urlLabel: { en: 'Forum Groningen Website 🏛️', nl: 'Forum Groningen Website 🏛️' }
    },
    {
        id: '8',
        coords: [53.2124, 6.5663],
        category: { en: 'Culture & Sights', nl: 'Cultuur & Bezienswaardigheden' },
        title: { en: 'Tour the Groninger Museum', nl: 'Bezoek het Groninger Museum' },
        tip: { en: 'Distinctive postmodern architecture right opposite the central station.', nl: 'Opvallende postmoderne architectuur recht tegenover het hoofdstation.' },
        url: 'https://www.groningermuseum.nl',
        urlLabel: { en: 'Groninger Museum Exhibitions 🎨', nl: 'Groninger Museum Tentoonstellingen 🎨' }
    },
    {
        id: '9',
        coords: [53.2241, 6.5540],
        category: { en: 'Culture & Sights', nl: 'Cultuur & Bezienswaardigheden' },
        title: { en: 'Have a picnic at Noorderplantsoen', nl: 'Ga picknicken in het Noorderplantsoen' },
        tip: { en: 'The social heart of the city during sunny spring and summer days.', nl: 'Het sociale hart van de stad tijdens zonnige lente- en zomerdagen.' }
    },
    {
        id: '10',
        coords: [53.2110, 6.5640],
        category: { en: 'Daily Life', nl: 'Dagelijks Leven' },
        title: { en: 'Say "Moi!" to a bus driver or neighbor', nl: 'Zeg "Moi!" tegen een buschauffeur of buurman' },
        tip: { en: 'The quintessential universal northern greeting.', nl: 'De iconische en universele Noorderse begroeting.' }
    },
    {
        id: '11',
        coords: [53.2192, 6.5668],
        category: { en: 'Daily Life', nl: 'Dagelijks Leven' },
        title: { en: 'Navigate the Grote Markt intersection on a bicycle', nl: 'Fiets over het drukke kruispunt op de Grote Markt' },
        tip: { en: 'Master the art of free-flowing Dutch bike traffic.', nl: 'Meester de kunst van het vrije Nederlandse fietsverkeer.' }
    },
    {
        id: '12',
        coords: [53.2114, 6.5647],
        category: { en: 'Daily Life', nl: 'Dagelijks Leven' },
        title: { en: 'Park in the underground bike garage at Central Station', nl: 'Parkeer je fiets in de fietsenstalling bij het Station' },
        tip: { en: 'Experience multi-level bicycle infrastructure firsthand.', nl: 'Ervaar de indrukwekkende ondergrondse fietsinfrastructuur.' }
    },
    {
        id: '13',
        coords: [53.2200, 6.5600],
        category: { en: 'Daily Life', nl: 'Dagelijks Leven' },
        title: { en: 'Bike through the rain without a regenpak', nl: 'Fiets door de regen zonder regenpak' },
        tip: { en: 'Real Stadjers just get wet and dry off later — reaching for a full rain suit is the surest sign you\'re still an import.', nl: 'Echte Stadjers worden gewoon nat en drogen later wel op — een compleet regenpak pakken is het zekerste teken dat je nog een import bent.' }
    },
    {
        id: '14',
        coords: [53.2185, 6.5780],
        category: { en: 'Daily Life', nl: 'Dagelijks Leven' },
        title: { en: 'Visit a Kringloop (thrift store) for home items', nl: 'Bezoek een Kringloopwinkel voor spullen in huis' },
        tip: { en: 'Quintessential Dutch practical way to furnish a flat.', nl: 'De praktische Nederlandse manier om je woning in te richten.' },
        url: 'https://www.mamamini.nl',
        urlLabel: { en: 'Mamamini Thrift Stores ♻️', nl: 'Mamamini Kringloopwinkels ♻️' }
    },
    {
        id: '15',
        coords: [53.4070, 6.1950],
        category: { en: 'Groningen Classics', nl: 'Groningse Klassiekers' },
        title: { en: 'Take a day trip to Schiermonnikoog or Ameland', nl: 'Maak een dagtocht naar Schiermonnikoog of Ameland' },
        tip: { en: 'Catch the bus to Lauwersoog and take the ferry to the Wadden Islands.', nl: 'Neem de bus naar Lauwersoog en de boot naar de Waddeneilanden.' },
        url: 'https://www.wpd.nl',
        urlLabel: { en: 'Wagenborg Ferry Timetable ⛴️', nl: 'Wagenborg Dienstregeling Boot ⛴️' }
    },
    {
        id: '16',
        coords: [53.0069, 7.1919],
        category: { en: 'Groningen Classics', nl: 'Groningse Klassiekers' },
        title: { en: 'Visit the star fortress town of Bourtange', nl: 'Bezoek het vestingstadje Bourtange' },
        tip: { en: 'A restored 16th-century fortified village near the German border.', nl: 'Een gerestaureerde 16e-eeuwse vestingstad nabij de Duitse grens.' },
        url: 'https://www.bourtange.nl',
        urlLabel: { en: 'Vesting Bourtange Info 🏰', nl: 'Vesting Bourtange Info 🏰' }
    },
    {
        id: '17',
        coords: [53.2188, 6.5678],
        category: { en: 'Groningen Classics', nl: 'Groningse Klassiekers' },
        title: { en: 'Grab an evening beer at the Drie Gezusters', nl: 'Drink een biertje bij De Drie Gezusters' },
        tip: { en: 'One of the largest pub complexes in Europe on the Grote Markt.', nl: 'Een van de grootste cafécomplexen van Europa op de Grote Markt.' },
        url: 'https://dedriegezusters.nl',
        urlLabel: { en: 'De Drie Gezusters Website 🍺', nl: 'De Drie Gezusters Website 🍺' }
    },
    {
        id: '18',
        coords: [53.2064, 6.5917],
        category: { en: 'Groningen Classics', nl: 'Groningse Klassiekers' },
        title: { en: 'Watch an FC Groningen match at the Euroborg', nl: 'Bezoek een wedstrijd van FC Groningen in de Euroborg' },
        tip: { en: 'Experience local football pride with the Green-White Army.', nl: 'Beleef de lokale voetbaltrots in het stadion van de Trots van het Noorden.' },
        url: 'https://www.fcgroningen.nl',
        urlLabel: { en: 'FC Groningen Matches & Tickets ⚽', nl: 'FC Groningen Wedstrijden & Tickets ⚽' }
    },
    {
        id: '19',
        coords: [53.2163, 6.5675],
        category: { en: 'Groningen Classics', nl: 'Groningse Klassiekers' },
        title: { en: 'Walk around the historic Gasthuizen courtyards', nl: 'Wandel langs de historische Gasthuizen en hofjes' },
        tip: { en: 'Peaceful hidden medieval courtyards tucked behind city streets.', nl: 'Rustige verborgen middeleeuwse hofjes achter de drukke winkelstraten.' }
    },
    {
        id: '20',
        coords: [53.2166, 6.5652],
        category: { en: 'Groningen Classics', nl: 'Groningse Klassiekers' },
        title: { en: 'Do grocery shopping at the open-air market', nl: 'Doe boodschappen op de openluchtmarkt op de Vismarkt' },
        tip: { en: 'Buy fresh cheese, vegetables, and fish at the Vismarkt.', nl: 'Koop verse kaas, groenten en vis op de Vismarkt.' }
    },
    {
        id: '21',
        coords: [53.2192, 6.5630],
        category: { en: 'Daily Life', nl: 'Dagelijks Leven' },
        title: { en: 'Enroll in the free "Introduction to Dutch" course', nl: 'Volg de gratis online cursus "Introduction to Dutch"' },
        tip: { en: 'A popular free online course by the University of Groningen to learn basic Dutch.', nl: 'Een populaire gratis online cursus van de Rijksuniversiteit Groningen om de basis van de Nederlandse taal te leren.' },
        url: 'https://www.futurelearn.com/courses/dutch',
        urlLabel: { en: 'Free Dutch Course (UG) 🎓', nl: 'Gratis Cursus Nederlands (RUG) 🎓' }
    },
    {
        id: '22',
        coords: [53.2185, 6.5672],
        category: { en: 'Food & Drink', nl: 'Eten & Drinken' },
        title: { en: 'Taste authentic Groninger Mosterdsoep', nl: 'Proef authentieke Groningse Mosterdsoep' },
        tip: { en: 'A rich, creamy local specialty made with coarse Groninger mustard and crispy bacon bits (spekjes).', nl: 'Een rijke, romige lokale specialiteit gemaakt met grove Groningse mosterd en knapperige spekjes.' }
    },
    {
        id: '23',
        coords: [53.2301, 6.5435],
        category: { en: 'Food & Drink', nl: 'Eten & Drinken' },
        title: { en: 'Try the famous Broodje Kip Cowboy at Slagerij Oosterhof', nl: 'Eet een Broodje Kip Cowboy bij Slagerij Oosterhof' },
        tip: { en: 'A legendary local specialty in Winkelcentrum Paddepoel: tender warm seasoned chicken thigh fillet on a fresh roll with lettuce and sauce.', nl: 'Een legendarische lokale favoriet in Winkelcentrum Paddepoel: malse warme gekruide kipdijfilet op een vers broodje met sla en saus.' },
        url: 'https://www.slagerijoosterhof.nl/',
        urlLabel: { en: 'Slagerij Oosterhof Website 🥪', nl: 'Slagerij Oosterhof Website 🥪' }
    },
    {
        id: '24',
        coords: [53.3211, 6.8576],
        category: { en: 'Culture & Sights', nl: 'Cultuur & Bezienswaardigheden' },
        title: { en: 'See the Hangende Keukens in Appingedam', nl: 'Bekijk de Hangende keukens in Appingedam' },
        tip: { en: 'Famous historic kitchens suspended over the Damsterdiep canal in Appingedam.', nl: 'Beroemde historische keukens die boven het water van het Damsterdiep in Appingedam zweven.' },
        url: 'https://www.visitgroningen.nl/nl/locaties/196787074/hangende-keukens',
        urlLabel: { en: 'Hangende Keukens Info 🏛️', nl: 'Hangende Keukens Info 🏛️' }
    },
    {
        id: '25',
        coords: [53.3622, 6.3860],
        category: { en: 'Culture & Sights', nl: 'Cultuur & Bezienswaardigheden' },
        title: { en: 'Explore Landgoed Borg Verhildersum in Leens', nl: 'Bezoek Landgoed Borg Verhildersum in Leens' },
        tip: { en: 'A historic 19th-century estate, mansion, and gardens showcasing Groninger estate life.', nl: 'Een prachtig historisch landgoed met borg, tuinen en museum in het Hoogeland.' },
        url: 'https://www.verhildersum.nl',
        urlLabel: { en: 'Borg Verhildersum Website 🏰', nl: 'Borg Verhildersum Website 🏰' }
    },
    {
        id: '26',
        coords: [53.2185, 6.7725],
        category: { en: 'Culture & Sights', nl: 'Cultuur & Bezienswaardigheden' },
        title: { en: 'Visit Landgoed Fraeylemaborg in Slochteren', nl: 'Bezoek Landgoed Fraeylemaborg in Slochteren' },
        tip: { en: 'An impressive historic estate surrounded by a large English-style park in Slochteren.', nl: 'Een indrukwekkende historische borg omgeven door een groot park in Engelse landschapsstijl.' },
        url: 'https://fraeylemaborg.nl',
        urlLabel: { en: 'Fraeylemaborg Website 🏰', nl: 'Fraeylemaborg Website 🏰' }
    },
    {
        id: '27',
        coords: [53.4068, 6.6713],
        category: { en: 'Culture & Sights', nl: 'Cultuur & Bezienswaardigheden' },
        title: { en: 'Visit Menkemaborg in Uithuizen', nl: 'Bezoek de Menkemaborg in Uithuizen' },
        tip: { en: 'This is Groningen\'s own kind of castle, furnished as it was and out in the Ommelanden. Fraeylemaborg in Slochteren has the grander park; Ewsum in Middelstum is a ruin you can wander for free.', nl: 'Dit is Groningens eigen soort borg, ingericht zoals het ooit was en gelegen in de Ommelanden. Fraeylemaborg in Slochteren heeft het grotere park; Ewsum in Middelstum is een ruïne die je gratis kunt verkennen.' },
        url: 'https://www.menkemaborg.nl',
        urlLabel: { en: 'Menkemaborg Website 🏰', nl: 'Menkemaborg Website 🏰' }
    },
    {
        id: '28',
        coords: [53.2064, 6.5917],
        category: { en: 'Groningen Classics', nl: 'Groningse Klassiekers' },
        title: { en: 'Get an FC Groningen T-shirt or jersey', nl: 'Scoor een FC Groningen T-shirt of shirt' },
        tip: { en: 'Show your green-and-white pride around town or at the Euroborg stadium.', nl: 'Laat je groen-witte trots zien in de stad of in het Euroborg stadion.' },
        url: 'https://webshop.fcgroningen.nl',
        urlLabel: { en: 'FC Groningen Fanstore 🟢⚪', nl: 'FC Groningen Fanstore 🟢⚪' }
    },
    {
        id: '29',
        coords: [53.2107852, 6.5740967],
        category: { en: 'Food & Drink', nl: 'Eten & Drinken' },
        title: { en: 'Get fries at Friet van Piet on the Meeuwerderweg', nl: 'Haal friet bij Friet van Piet aan de Meeuwerderweg' },
        tip: { en: 'A beloved neighbourhood friettent in the Oosterpoort — fresh, hand-cut fries worth the queue.', nl: 'Een geliefde buurtfriettent in de Oosterpoort — verse friet waar je best even voor in de rij staat.' }
    },
    {
        id: '30',
        coords: [53.2340, 6.6040],
        category: { en: 'Nature & Wildlife', nl: 'Natuur & Dieren' },
        title: { en: 'Spot herons and waterfowl at Kardinge', nl: 'Spot reigers en watervogels bij Kardinge' },
        tip: { en: 'A short bike ride northeast of downtown; the reedbeds around Kardingerplas are home to grey herons, great white egrets, grebes, and geese year-round.', nl: 'Een korte fietstocht ten noordoosten van het centrum; het rietland rond de Kardingerplas is het hele jaar door thuis aan blauwe reigers, grote zilverreigers, futen en ganzen.' },
        url: 'https://www.natuurmonumenten.nl/natuurgebieden/kardinge',
        urlLabel: { en: 'Kardinge Nature Area Info 🦢', nl: 'Natuurgebied Kardinge Info 🦢' }
    },
    {
        id: '31',
        coords: [53.3710, 6.2380],
        category: { en: 'Nature & Wildlife', nl: 'Natuur & Dieren' },
        title: { en: 'Go birdwatching in Nationaal Park Lauwersmeer', nl: 'Ga vogels kijken in Nationaal Park Lauwersmeer' },
        tip: { en: 'Hides like Ezumakeeg and Jaap Deensgat draw spoonbills, geese, and birds of prey — best in autumn and winter when migratory flocks pass through.', nl: 'Vogelkijkhutten zoals Ezumakeeg en Jaap Deensgat trekken lepelaars, ganzen en roofvogels — het mooist in herfst en winter tijdens de vogeltrek.' },
        url: 'https://www.np-lauwersmeer.nl/doen-zien/vogels-kijken/',
        urlLabel: { en: 'Lauwersmeer Birdwatching Guide 🦅', nl: 'Lauwersmeer Vogels Kijken Gids 🦅' }
    },
    {
        id: '32',
        coords: [53.2209, 6.5689],
        category: { en: 'Culture & Sights', nl: 'Cultuur & Bezienswaardigheden' },
        title: { en: 'Wander through the historic Prinsentuin', nl: 'Wandel door de historische Prinsentuin' },
        tip: { en: 'A peaceful 17th-century Renaissance garden with a rose garden, herb garden, sundial gate, and seasonal tearoom.', nl: 'Een rustige 17e-eeuwse renaissancetuin met een rozentuin, kruidentuin, zonnewijzerpoort en een theeschenkerij.' },
        url: 'https://www.visitgroningen.nl/nl/locaties/2959780166/prinsentuin',
        urlLabel: { en: 'Prinsentuin Visitor Guide 🌿', nl: 'Prinsentuin Bezoekersgids 🌿' }
    },
    {
        id: '33',
        coords: [53.4038, 6.2188],
        category: { en: 'Nature & Wildlife', nl: 'Natuur & Dieren' },
        title: { en: 'Take a seal-spotting boat trip from Lauwersoog', nl: 'Maak een zeehondentocht vanuit Lauwersoog' },
        tip: { en: 'Small rescue boats leave straight from the fishing harbour and chug out to a sandbank in the Waddenzee where dozens of grey and common seals haul out to sunbathe — the ride is barely 45 minutes, but the wind off the Wad means a warm coat even on a summer day.', nl: 'Kleine rescueboten vertrekken direct vanaf de vissershaven en varen naar een zandbank in de Waddenzee waar tientallen grijze en gewone zeehonden liggen te zonnen — de tocht duurt nog geen drie kwartier, maar door de wind op het Wad trek je ook in de zomer een warme jas aan.' },
        url: 'https://lauwersoog.nl/activiteiten/rescueboot-expedities/zeehonden-experience/',
        urlLabel: { en: 'Lauwersoog Seal Boat Trips 🦭', nl: 'Zeehondentochten Lauwersoog 🦭' }
    },
    {
        id: '34',
        coords: [53.4084, 6.1986],
        category: { en: 'Nature & Wildlife', nl: 'Natuur & Dieren' },
        title: { en: 'Visit the WEC (Werelderfgoedcentrum Waddenzee) in Lauwersoog', nl: 'Bezoek het WEC (Werelderfgoedcentrum Waddenzee) in Lauwersoog' },
        tip: { en: 'The new home of Zeehondencentrum Pieterburen, right on the Waddenzee harbour — watch seals recover in the seal hospital, then head to the rooftop for a wide view over the Lauwersmeer and Wad.', nl: 'Het nieuwe onderkomen van Zeehondencentrum Pieterburen, direct aan de haven bij de Waddenzee — kijk mee in het zeehondenziekenhuis en klim daarna naar het dakterras voor een weids uitzicht over het Lauwersmeer en het Wad.' },
        url: 'https://ontdekwec.nl',
        urlLabel: { en: 'WEC Visitor Info 🦭', nl: 'WEC Bezoekersinfo 🦭' }
    },
    {
        id: '35',
        coords: [53.2075, 6.5495],
        category: { en: 'Culture & Sights', nl: 'Cultuur & Bezienswaardigheden' },
        title: { en: 'Catch a gig at Summerstage in the Stadspark', nl: 'Ga naar een concert bij Summerstage in het Stadspark' },
        tip: { en: 'Every July the old drafbaan turns into Groningen\'s biggest open-air stage, with the lit-up Gasunie building looming behind the crowd — big international names, yet it still feels like a neighbourhood festival.', nl: 'Elke juli verandert de oude drafbaan in het grootste openluchtpodium van Groningen, met de verlichte Gasunietoren op de achtergrond — grote internationale namen, maar het voelt nog steeds als een buurtfeest. Dat is leuk!' },
        url: 'https://www.spotgroningen.nl/events/summerstage/',
        urlLabel: { en: 'Summerstage Info & Tickets 🎤', nl: 'Summerstage Info & Tickets 🎤' }
    },
    {
        id: '36',
        coords: [53.4322, 6.5831],
        category: { en: 'Nature & Wildlife', nl: 'Natuur & Dieren' },
        title: { en: 'Walk the salt marsh path at Noordpolderzijl', nl: 'Wandel het kwelderpad bij Noordpolderzijl' },
        tip: { en: "This is the smallest harbour in the Netherlands, and a free path leads straight from the parking lot onto the kwelder, the salt marsh laced with tidal creeks. No boat ticket needed here: at low tide keep an eye on the sandbanks offshore, where seals regularly haul out, while oystercatchers and geese work the marsh around you.", nl: 'Dit is de kleinste haven van Nederland, en een gratis pad leidt zo vanaf de parkeerplaats de kwelder op, doorsneden door kreekjes. Geen bootje nodig: kijk bij laag water naar de zandplaten voor de kust, waar geregeld zeehonden liggen, terwijl scholeksters en ganzen om je heen de kwelder afstruinen.' },
        url: 'https://www.groningerlandschap.nl/activiteiten/wandelroutes/wandelroute-noordpolderzijl-kwelders/',
        urlLabel: { en: 'Noordpolderzijl Kwelderpad Route 🦭', nl: 'Kwelderpad Noordpolderzijl Route 🦭' }
    },
    {
        id: '37',
        coords: [53.2235, 6.5535],
        category: { en: 'Groningen Classics', nl: 'Groningse Klassiekers' },
        title: { en: 'Attend the Noorderzon Festival', nl: 'Bezoek het Noorderzon Festival' },
        tip: { en: 'Ten days of theatre, music, and dance under open skies every August — Groningen\'s biggest summer happening, right in its favorite park.', nl: 'Tien dagen theater, muziek en dans onder de open hemel, elke augustus — het grootste zomerevenement van Groningen, midden in het favoriete park van de stad.' },
        url: 'https://noorderzon.nl',
        urlLabel: { en: 'Noorderzon Festival Info 🎭', nl: 'Noorderzon Festival Info 🎭' }
    },
    {
        id: '38',
        coords: [53.2168, 6.5651],
        category: { en: 'Culture & Sights', nl: 'Cultuur & Bezienswaardigheden' },
        title: { en: 'Catch a gig at Vera, Simplon, or Oosterpoort', nl: 'Ga naar een concert bij Vera, Simplon of Oosterpoort' },
        tip: { en: 'From Vera\'s legendary tiny stage to Simplon\'s clubby basement and De Oosterpoort\'s big concert hall — Groningen\'s live music scene punches well above the city\'s size.', nl: 'Van het legendarische kleine podium van Vera tot de kelder van Simplon en de grote concertzaal van De Oosterpoort — het livemuziekcircuit van Groningen is groter dan je van zo\'n stad zou verwachten.' },
        url: 'https://www.vera-groningen.nl',
        urlLabel: { en: 'Vera Groningen Concerts 🎸', nl: 'Vera Groningen Concerten 🎸' }
    },
    {
        id: '39',
        coords: [53.2107, 6.5745],
        category: { en: 'Groningen Classics', nl: 'Groningse Klassiekers' },
        title: { en: 'Experience Eurosonic Noorderslag', nl: 'Beleef Eurosonic Noorderslag' },
        tip: { en: 'Every January, Europe\'s biggest showcase festival for new music takes over venues across the city — spot tomorrow\'s headliners in a pub-sized room tonight.', nl: 'Elke januari neemt het grootste showcasefestival van Europa voor nieuwe muziek de podia in de hele stad over — zie de headliners van morgen vanavond nog in een kroegzaaltje.' },
        url: 'https://esns.nl',
        urlLabel: { en: 'Eurosonic Noorderslag Info 🎶', nl: 'Eurosonic Noorderslag Info 🎶' }
    },
    {
        id: '40',
        coords: [53.2231, 6.5658],
        category: { en: 'Food & Drink', nl: 'Eten & Drinken' },
        title: { en: 'Grab a coffee at Luhu', nl: 'Drink een koffie bij Luhu' },
        tip: { en: 'A daytime café run by people who are deaf or hard of hearing — order with a smile, a point, or a bit of sign language, and enjoy the calm, welcoming vibe.', nl: 'Een dagcafé gerund door dove en slechthorende mensen — bestel met een glimlach, wijzen of een beetje gebarentaal, en geniet van de rustige, gastvrije sfeer.' }
    },
    {
        id: '41',
        coords: [53.2938, 6.4746],
        category: { en: 'Nature & Wildlife', nl: 'Natuur & Dieren' },
        title: { en: 'Bike to the village of Garnwerd', nl: 'Fiets naar het dorpje Garnwerd' },
        tip: { en: 'A flat, breezy ride through open Groningen farmland to a tiny terp village on the Reitdiep — reward yourself with a drink on the terrace by the lock.', nl: 'Een vlakke, winderige tocht door het open Groningse land naar een piepklein terpdorpje aan het Reitdiep — beloon jezelf met een drankje op het terras bij de sluis.' }
    },
    {
        id: '42',
        coords: [53.2180, 6.5660],
        category: { en: 'Food & Drink', nl: 'Eten & Drinken' },
        title: { en: 'Eat a slice of Groninger Poffert', nl: 'Eet een plakje Groninger Poffert' },
        tip: { en: 'A dense, spiced steamed cake that looks and tastes like Christmas cake — despite the name, it\'s a meal, not a snack, traditionally sliced and served with butter.', nl: 'Een stevige, gekruide gestoomde koek die eruitziet en smaakt als kerststol — ondanks de naam is het een maaltijd, geen tussendoortje, traditioneel in plakken gesneden en gegeten met boter.' }
    },
    {
        id: '43',
        coords: [53.2235, 6.5548],
        category: { en: 'Groningen Classics', nl: 'Groningse Klassiekers' },
        title: { en: 'Go ice skating on a frozen diep or pond', nl: 'Schaats op een bevroren diep of vijver' },
        tip: { en: 'When it freezes hard enough, whole neighbourhoods lace up on the nearest canal or pond — a rare but treasured Groningen winter tradition.', nl: 'Als het hard genoeg vriest, bindt de hele buurt de schaatsen onder voor het dichtstbijzijnde diepje of vijvertje — een zeldzame maar geliefde Groningse wintertraditie.' }
    },
    {
        id: '44',
        coords: [53.4000, 6.4528],
        category: { en: 'Nature & Wildlife', nl: 'Natuur & Dieren' },
        title: { en: 'Go wadlopen (guided mudflat walking) from Pieterburen', nl: 'Ga wadlopen (begeleid) vanuit Pieterburen' },
        tip: { en: "This is the real deal, not the postcard version of the Wad: a guide walks the group out onto the exposed seabed at low tide, an hour or two slogging through clay, sand, and tidal creeks with nothing but horizon and wading birds around you. Sign in at the shop on the Hoofdstraat before you start, and don't wear anything you're attached to — the mud keeps the odd shoe.", nl: 'Dit is de echte versie van het Wad, geen ansichtkaartuitje: een gids leidt de groep bij laag water de drooggevallen zeebodem op, een uur of twee ploeteren door klei, zand en geultjes, met alleen de horizon en wadvogels om je heen. Meld je vooraf bij de winkel aan de Hoofdstraat, en trek niets aan waar je aan gehecht bent — de modder houdt weleens een schoen.' },
        url: 'https://wadlopen-pieterburen.nl/',
        urlLabel: { en: 'Wadlopen Pieterburen Tours 🥾', nl: 'Wadlopen Pieterburen Tochten 🥾' }
    },
    {
        id: '45',
        coords: [53.2333, 7.2000],
        category: { en: 'Nature & Wildlife', nl: 'Natuur & Dieren' },
        title: { en: 'Visit the Kiekkaaste bird hide on the Dollard', nl: 'Bezoek de Kiekkaaste aan de Dollard' },
        tip: { en: "This is the only Dutch bird hide built outside the dike, standing on stilts in the reeds right where the Westerwoldse Aa meets the Dollard, barely 150 metres from the German border. Park at Nieuwe Statenzijl, cross the lock, and follow the wooden Marcelluspad boardwalk about 600 metres through the reedbed to reach it — flocks of dunlin work the mudflats below, and if you're lucky you'll spot a seal or harbour porpoise out in the channel, so bring binoculars. It's a protected nature area: dogs aren't allowed, not even on a lead, and neither are drones.", nl: 'Dit is de enige vogelkijkhut van Nederland die buitendijks staat, op palen in het riet precies waar de Westerwoldse Aa de Dollard in stroomt, nog geen 150 meter van de Duitse grens. Parkeer bij Nieuwe Statenzijl, steek de sluis over en volg het houten Marcelluspad zo\'n 600 meter door het rietland naar de hut — bonte strandlopers foerageren op de wadplaten eronder, en met een beetje geluk zie je een zeehond of bruinvis in de geul, dus neem een verrekijker mee. Het is beschermd natuurgebied: honden zijn niet toegestaan, ook niet aangelijnd, en drones evenmin.' },
        url: 'https://www.visitgroningen.nl/nl/plekken/kiekkaaste',
        urlLabel: { en: 'Kiekkaaste Bird Hide Info 🦅', nl: 'Kiekkaaste Vogelkijkhut Info 🦅' }
    },
    {
        id: '46',
        coords: [53.3356, 6.9269],
        category: { en: 'Nature & Wildlife', nl: 'Natuur & Dieren' },
        title: { en: 'Visit Muzeeaquarium Delfzijl on the Eems-Dollard waterfront', nl: 'Bezoek Muzeeaquarium Delfzijl aan de Eems-Dollard' },
        tip: { en: "A small museum and aquarium combined into one, right by the Zeebad on Delfzijl's waterfront — one half traces the town's shipping and dredging history on the Eems-Dollard, the other holds tanks of fish and other creatures native to the Wadden Sea and North Sea. A low-key stop worth combining with a walk along the dike.", nl: 'Een klein museum en aquarium in één, vlak bij het Zeebad aan de waterkant van Delfzijl — het ene deel gaat over de scheepvaart- en baggergeschiedenis van de stad aan de Eems-Dollard, het andere bestaat uit bakken met vissen en ander leven uit de Waddenzee en Noordzee. Een rustig tussenstopje, goed te combineren met een wandeling over de dijk.' }
    },
    {
        id: '47',
        coords: [53.2179, 6.5661],
        category: { en: 'Daily Life', nl: 'Dagelijks Leven' },
        title: { en: 'Join a vrijdagmiddagborrel with colleagues', nl: "Doe mee aan een vrijdagmiddagborrel met collega's" },
        tip: { en: "Work quietly winds down around four on a Friday and everyone drifts to a terrace instead of straight home — Poelestraat and the streets around it fill up first, though regulars also swear by Zondag in the Noorderplantsoen or the canal-side tables at Het Pomphuis. Nobody plans anything after; you just stay out for one more, and skipping it a few weeks running is the fastest way to miss the office gossip.", nl: "Op vrijdag houdt het werk zo rond een uur of vier eigenlijk op en schuift iedereen aan op een terras in plaats van meteen naar huis te gaan — de Poelestraat en omgeving lopen als eerste vol, al zweren vaste klanten ook bij Zondag in het Noorderplantsoen of de tafeltjes aan het water bij Het Pomphuis. Niemand plant hierna nog iets; je blijft gewoon voor nog eentje, en het een paar weken op rij overslaan is de snelste manier om het kantoorroddel te missen." },
        url: 'https://www.visitgroningen.nl/nl/doen/cultuur/nachtleven/vrijdagmiddagborrel-in-groningen',
        urlLabel: { en: 'Groningen Friday Borrel Spots 🍻', nl: 'Vrijdagmiddagborrel Plekken 🍻' }
    },
    {
        id: '48',
        coords: [53.2189, 6.5658],
        category: { en: 'Daily Life', nl: 'Dagelijks Leven' },
        title: { en: 'Request your huisvuilpas for the ondergrondse container', nl: 'Vraag je huisvuilpas aan voor de ondergrondse container' },
        tip: { en: "Not every street in Groningen has one, but if yours is served by an ondergrondse container, the gemeente (seated right here on the Grote Markt) hands out one free huisvuilpas per address to open it — lose it and a replacement costs almost €22, so don't leave it in the pocket of trousers headed for the wash. It also opens any other ondergrondse container within 300 metres of your address, handy the day yours is jammed or full.", nl: "Niet elke straat in Groningen heeft er een, maar hoort jouw adres bij een ondergrondse container, dan geeft de gemeente (die hier aan de Grote Markt zetelt) daar gratis één huisvuilpas voor — ben je 'm kwijt, dan kost een nieuwe bijna €22, dus laat 'm niet in de zak van de was zitten. Het pasje werkt ook op andere containers binnen 300 meter van je adres, handig als die van jou een keer vastzit of vol is." },
        url: 'https://gemeente.groningen.nl/nieuwe-huisvuilpas-aanvragen',
        urlLabel: { en: 'Request a Huisvuilpas 🗑️', nl: 'Huisvuilpas Aanvragen 🗑️' }
    },
    {
        id: '49',
        coords: [53.1425, 7.0368],
        category: { en: 'Nature & Wildlife', nl: 'Natuur & Dieren' },
        title: { en: 'See 20,000 roses in bloom at the Rosarium in Winschoten', nl: 'Bekijk 20.000 bloeiende rozen in het Rosarium van Winschoten' },
        tip: { en: "Winschoten calls itself the rozenstad for good reason: the fields between Winschoten, Noordbroek and Veendam grow around 80% of the world's rose rootstocks. The Rosarium in the Stadspark is the showroom for all that — some 20,000 roses across 320 varieties, with about 25 new ones swapped in every year, and new varieties are judged here in trials before they hit the shops. Go between June and September; in winter it is mostly pruned stems.", nl: "Winschoten noemt zich niet voor niets de rozenstad: op de velden tussen Winschoten, Noordbroek en Veendam wordt zo'n 80% van alle rozenonderstammen ter wereld gekweekt. Het Rosarium in het Stadspark is daar de etalage van — zo'n 20.000 rozen in 320 soorten, met elk jaar zo'n 25 nieuwe, en nieuwe rassen worden hier in keuringen beoordeeld voordat ze in de winkel liggen. Ga tussen juni en september; in de winter staan er vooral gesnoeide stengels." },
        url: 'https://www.visitgroningen.nl/nl/locaties/4008222099/rosarium',
        urlLabel: { en: 'Rosarium Winschoten Info 🌹', nl: 'Rosarium Winschoten Info 🌹' }
    },
    {
        id: '50',
        coords: [53.1897, 7.0414],
        category: { en: 'Nature & Wildlife', nl: 'Natuur & Dieren' },
        title: { en: 'Swim, sail or cycle around the Oldambtmeer', nl: 'Zwem, zeil of fiets rond het Oldambtmeer' },
        tip: { en: "Just north of Winschoten lies a lake of over 800 hectares that did not exist until 2005, when Queen Beatrix opened the valve and farmland was flooded to make way for the Blauwestad project. It is less new than it looks: there was already a lake here in the 16th century, the Huningameer, until peat digging drained it. Today there are two sandy beaches with marked swimming zones, you can rent a sloop, canoe or SUP, and 25 km of dikes carry walking and cycling paths along the shore.", nl: "Net ten noorden van Winschoten ligt een meer van ruim 800 hectare dat er tot 2005 niet was: toen draaide koningin Beatrix de kraan open en liep landbouwgrond onder voor het project Blauwestad. Zo nieuw als het lijkt is het niet: in de 16e eeuw lag hier al het Huningameer, tot de turfwinning het droog liet vallen. Nu zijn er twee zandstranden met afgebakende zwemzones, kun je een sloep, kano of SUP huren, en lopen er over 25 km dijken wandel- en fietspaden langs het water." },
        url: 'https://www.visitgroningen.nl/nl/locaties/359159036/oldambtmeer',
        urlLabel: { en: 'Oldambtmeer Info 🏖️', nl: 'Oldambtmeer Info 🏖️' }
    },
    {
        id: '51',
        coords: [53.3369, 6.2971],
        category: { en: 'Culture & Sights', nl: 'Cultuur & Bezienswaardigheden' },
        title: { en: 'Learn how Zoutkamp earns its shrimp at the Visserijmuseum', nl: 'Ontdek hoe Zoutkamp aan zijn garnalen komt in het Visserijmuseum' },
        tip: { en: "Those little brown shrimp in your broodje garnaal usually start their journey from fishing boats like the ones still sailing out of Zoutkamp, the old fishing village on the Lauwersmeer. The museum sits right on the inner harbour in a former buoy shed, and it is run by locals who can tell you how the shrimp get caught, peeled and sold. Come between April and October, pair it with the seal trip or the WEC in Lauwersoog, and you will never look at a bakje garnalen the same way again.", nl: "Die kleine bruine garnaaltjes op je broodje garnaal beginnen hun reis vaak op kotters zoals die nog steeds uitvaren vanuit Zoutkamp, het oude vissersdorp aan het Lauwersmeer. Het museum zit pal aan de binnenhaven in een oude betonningsloods en wordt gerund door mensen uit het dorp, die je vertellen hoe garnalen gevangen, gepeld en verkocht worden. Ga tussen april en oktober, combineer het met de zeehondentocht of het WEC in Lauwersoog, en je kijkt nooit meer hetzelfde naar een bakje garnalen." },
        url: 'https://www.visserijmuseum.com/',
        urlLabel: { en: 'Visserijmuseum Zoutkamp 🦐', nl: 'Visserijmuseum Zoutkamp 🦐' }
    },
    {
        id: '52',
        coords: [53.3847, 6.2356],
        category: { en: 'Nature & Wildlife', nl: 'Natuur & Dieren' },
        title: { en: 'Hunt for the hidden nest boxes on the Vogelbeleefpad', nl: 'Speur naar de verstopte nestkasten op het Vogelbeleefpad' },
        tip: { en: "Nationaal Park Lauwersmeer is one of the best places in the country for birds, and this short trail lets children see it through a bird's eyes. Pick up the booklet at Activiteitencentrum Lauwersnest, follow the yellow route of about 1.5 km and track down the eight numbered nest boxes along the way, each with an assignment from the booklet. It is made for kids aged 6 to 12 and open every day, but the booklet comes from the centre, so check its opening hours first. The little ones can walk the Kabouterpad from the same spot.", nl: "Nationaal Park Lauwersmeer is een van de beste vogelgebieden van het land, en op dit korte pad bekijken kinderen het door de ogen van een vogel. Haal het boekje bij Activiteitencentrum Lauwersnest, volg de gele route van zo'n 1,5 km en spoor onderweg de acht genummerde nestkasten op, elk met een opdracht uit het boekje. Het is gemaakt voor kinderen van 6 tot 12 jaar en elke dag te lopen, maar het boekje haal je in het centrum, dus check eerst de openingstijden. De allerkleinsten lopen vanaf dezelfde plek het Kabouterpad." },
        url: 'https://www.visitgroningen.nl/nl/plekken/nationaal-park-lauwersmeer/met-kinderen-naar-np-lauwersmeer',
        urlLabel: { en: 'Lauwersmeer with Kids 🐦', nl: 'Lauwersmeer met Kinderen 🐦' }
    },
    {
        id: '53',
        coords: [53.1784, 6.5503],
        category: { en: 'Daily Life', nl: 'Dagelijks Leven' },
        title: { en: 'Take an after-work swim at the Hoornseplas', nl: 'Neem na het werk een duik in de Hoornseplas' },
        tip: { en: "On the first properly warm evening, half of Groningen swaps the fietspad for the Hoornseplas, a shallow lake just south of the city, on the bike or the number 9 bus from the Zernike side. There are two sandy beaches, a paddling pond for small kids, beach cafés and a big car and bike park on the Groningerweg, so you can show up with a towel and nothing else. Check the water quality before you go: the season runs from May to 1 October, and in warm spells the lake sometimes gets a negative swim advisory for blue-green algae or zwemmersjeuk (swimmer's itch).", nl: "Op de eerste echt warme avond verruilt half Groningen het fietspad voor de Hoornseplas, een ondiepe plas net ten zuiden van de stad, op de fiets of met buslijn 9 vanaf de Zernike-kant. Er zijn twee zandstranden, een spartelvijver voor de kleintjes, strandtenten en een grote parkeerplaats voor auto's en fietsen aan de Groningerweg, dus je kunt met alleen een handdoek komen. Check wel even de waterkwaliteit voor je gaat: het zwemseizoen loopt van mei tot 1 oktober, en bij warm weer geldt er soms een negatief zwemadvies vanwege blauwalg of zwemmersjeuk." },
        url: 'https://www.visitgroningen.nl/nl/plekken/stad/hoornseplas',
        urlLabel: { en: 'Hoornseplas & Paterswoldsemeer 🏊', nl: 'Hoornseplas & Paterswoldsemeer 🏊' }
    },
    {
        id: '54',
        coords: [53.2162, 6.5732],
        category: { en: 'Food & Drink', nl: 'Eten & Drinken' },
        title: { en: 'Do a beer tasting at Brouwerij Martinus', nl: 'Doe een bierproeverij bij Brouwerij Martinus' },
        tip: { en: "Groningen's own city brewery sits in a side street on the Kostersgang, a few minutes' walk from the Grote Markt, and it is where local beer stops being a supermarket label. The easiest way in is the beer tasting: several of their beers to taste, with snacks and not too much talking, so it works whether or not you speak Dutch. Guided tours of the brewhouse also run, mostly in Dutch and at fixed times on weekends. Afterwards you can stay for a drink at the brew pub upstairs, which has a roof terrace. Check the brewery's site for current times and prices, and book ahead.", nl: "Groningens eigen stadsbrouwerij zit aan de Kostersgang, op loopafstand van de Grote Markt, en hier proef je waar het Groningse bier uit de supermarkt echt vandaan komt. De makkelijkste manier om kennis te maken is de bierproeverij: een aantal van hun bieren proeven, met hapjes erbij en zonder al te veel uitleg. Er zijn ook rondleidingen door de brouwerij, meestal in het Nederlands en op vaste tijden in het weekend. Daarna kun je blijven hangen in de brouwpub boven, met een dakterras. Check de site van de brouwerij voor actuele tijden en prijzen, en reserveer vooraf." },
        url: 'https://www.brouwerijmartinus.nl/',
        urlLabel: { en: 'Brouwerij Martinus 🍺', nl: 'Brouwerij Martinus 🍺' }
    },
    {
        id: '55',
        // The start/finish at Sporthal Winschoten, Mr. D.U. Stikkerlaan 6, which
        // sits directly across the road from the Rosarium (id '49'), whose
        // coordinate this reuses until the hall's exact point is known.
        coords: [53.1425, 7.0368],
        category: { en: 'Groningen Classics', nl: 'Groningse Klassiekers' },
        title: { en: 'Cheer on the 100 km runners at RUN Winschoten', nl: 'Moedig de 100 km-lopers aan bij de RUN Winschoten' },
        tip: { en: "Every year since 1976, on the second Saturday of September, Winschoten closes its streets for one of the country's best-known ultra runs. The 100 km is ten laps of a traffic-free, paved 10 km loop through Winschoten and Heiligerlee, so you can pick a spot on the course and see the same runners come past again and again over the day. The race regularly doubles as the Dutch 100 km championship. There is also a 50 km, a marathon and a relay, and the children run the LutjeRUN on the Friday. The start and finish are at the sports hall across from the Rosarium. Check the official site for that year's date and times.", nl: "Sinds 1976 gaan in Winschoten elk jaar op de tweede zaterdag van september de straten dicht voor een van de bekendste ultralopen van het land. De 100 km bestaat uit tien rondes over een verkeersvrij, verhard parcours van 10 km door Winschoten en Heiligerlee, dus zoek een plek langs de route en je ziet dezelfde lopers de hele dag steeds weer voorbijkomen. De loop is regelmatig ook het NK 100 km. Er is ook een 50 km, een marathon en een estafette, en op vrijdag lopen de kinderen de LutjeRUN. Start en finish liggen bij de sporthal tegenover het Rosarium. Check de officiële site voor de datum en tijden van dat jaar." },
        url: 'https://www.runwinschoten.nl/en/',
        urlLabel: { en: 'RUN Winschoten 🏃', nl: 'RUN Winschoten 🏃' }
    },
    {
        id: '56',
        coords: [53.2162, 6.5626],
        category: { en: 'Daily Life', nl: 'Dagelijks Leven' },
        title: { en: 'Get something fixed for free at a Repair Café', nl: 'Laat iets gratis repareren bij een Repaircafé' },
        tip: { en: "Before you bin the toaster, do what Groningers do: carry it to a Repair Café, where volunteers with soldering irons and sewing machines fix it with you instead of for you. The one near the Akerkhof, run out of the Humanitas building, is the central one, and there are others in neighbourhoods like Paddepoel, Helpman and the Oosterparkwijk. Entry is free, and a donation is entirely voluntary (nobody minds if you skip it). Each café keeps its own schedule (some open monthly, others only every other month), so check the date and opening hours before you go.", nl: "Voordat je de broodrooster weggooit, doe wat Stadjers doen: neem 'm mee naar een Repaircafé, waar vrijwilligers met soldeerbouten en naaimachines het samen met jou repareren in plaats van voor jou. Het café bij het Akerkhof, in het gebouw van Humanitas, is het centrale, en er zijn er meer in wijken als Paddepoel, Helpman en de Oosterparkwijk. Binnenlopen kost niets, en een donatie is helemaal vrijwillig (niemand kijkt raar op als je er geen geeft). Elk café heeft zijn eigen rooster (sommige zijn maandelijks open, andere om de maand), dus check de datum en openingstijden voor je gaat." }
    },
    {
        id: '57',
        coords: [53.2357, 6.5843],
        category: { en: 'Daily Life', nl: 'Dagelijks Leven' },
        title: { en: 'Rescue your bike from the Fietsdepot', nl: 'Haal je fiets terug uit het Fietsdepot' },
        tip: { en: "Sooner or later it happens to everyone: you walk back to the rack and your bike is gone. Not stolen, just picked up by the gemeente because it was parked where it shouldn't be, or left in the same spot too long (around the stations and in the centre that limit is only 12 days). Before you panic, look it up on verlorenofgevonden.nl. If it's there, it's waiting at the depot on the Ulgersmaweg on the northeast edge of town, which is open on weekday afternoons. Getting it back costs €25, card only, and you have four weeks to collect it. After the first time, you'll check the signs before you park.", nl: "Vroeg of laat overkomt het iedereen: je loopt terug naar het rek en je fiets is weg. Niet gestolen, maar opgehaald door de gemeente omdat hij verkeerd stond, of te lang op dezelfde plek (bij de stations en in het centrum is dat al na 12 dagen). Raak niet meteen in paniek en zoek hem eerst op via verlorenofgevonden.nl. Staat hij erop, dan wacht hij in het depot aan de Ulgersmaweg aan de noordoostkant van de stad, dat op doordeweekse middagen open is. Terughalen kost €25, alleen pinnen, en je hebt vier weken om hem op te halen. Na de eerste keer kijk je wel twee keer naar de borden voor je je fiets neerzet." },
        url: 'https://gemeente.groningen.nl/fiets-weggehaald-door-gemeente',
        urlLabel: { en: 'Bike Removed by the Gemeente 🚲', nl: 'Fiets Weggehaald door Gemeente 🚲' }
    },
    {
        id: '58',
        coords: [53.3999, 6.4531],
        category: { en: 'Groningen Classics', nl: 'Groningse Klassiekers' },
        title: { en: 'Walk the first stage of the Pieterpad from Pieterburen', nl: 'Loop de eerste etappe van het Pieterpad vanuit Pieterburen' },
        tip: { en: "The Pieterpad is the best-known long-distance walk in the Netherlands, almost 500 km down to the Sint-Pietersberg in Maastricht, and it starts right here, at the hotel on the Hoofdstraat in Pieterburen. You don't have to do the whole thing: the first stage is only 12 km to Winsum, through open fields and meadows with grazing cattle and past the old mound villages of the Hogeland. Winsum has a train station, so you're back in Stad by dinner. Bring water and a windproof jacket, because there is hardly any shelter and few places to stop along the way. If you get the taste for it, the 21 km along the Reitdiep from Winsum into the city is the obvious next stage.", nl: "Het Pieterpad is de bekendste lange-afstandswandeling van Nederland, bijna 500 km naar de Sint-Pietersberg in Maastricht, en het begint gewoon hier, bij het hotel aan de Hoofdstraat in Pieterburen. Je hoeft niet meteen alles te lopen: de eerste etappe is maar 12 km naar Winsum, door akkers en weilanden met grazend vee en langs de oude wierdedorpen van het Hogeland. Winsum heeft een treinstation, dus je bent voor het eten weer in Stad. Neem water en een windjack mee, want onderweg is er weinig beschutting en kun je nauwelijks ergens aanleggen. Smaakt het naar meer, dan is de 21 km langs het Reitdiep van Winsum naar de stad de logische volgende etappe." },
        url: 'https://www.visitgroningen.nl/en/things-to-do/walking/pieterpad',
        urlLabel: { en: 'Pieterpad Route Info 🥾', nl: 'Pieterpad Route-info 🥾' }
    },
    {
        id: '59',
        coords: [53.2185, 6.5655],
        category: { en: 'Food & Drink', nl: 'Eten & Drinken' },
        title: { en: 'Eat kniepertjes and spekdikken at New Year', nl: 'Eet kniepertjes en spekdikken met Oud en Nieuw' },
        tip: { en: "The rest of the country does oliebollen on New Year's Eve; in Groningen the tin on the table is full of kniepertjes, paper-thin wafers baked in a special iron, often rolled up into nieuwjaarsrolletjes and filled with whipped cream. Most of the ones in the supermarket come from the Vegter factory in Hoogezand, but if a colleague or neighbour offers you a homemade one, take two. Then ask about spekdikken: a thicker, savoury version with a slice of metworst or bacon baked right into the batter, eaten warm around the jaarwisseling. If someone has an old wafer iron, offer to help bake, because that is how you get invited back next year.", nl: "In de rest van het land zijn het oliebollen met Oud en Nieuw, maar in Groningen staat er een trommel kniepertjes op tafel: flinterdunne wafeltjes uit een speciaal ijzer, vaak opgerold tot nieuwjaarsrolletjes en gevuld met slagroom. De meeste uit de supermarkt komen van Vegter in Hoogezand, maar biedt een collega of buurvrouw je een zelfgebakken exemplaar aan, neem er dan twee. Vraag daarna naar spekdikken: de dikkere, hartige variant met een plakje metworst of spek in het beslag meegebakken, warm gegeten rond de jaarwisseling. Heeft iemand nog een oud wafelijzer, bied dan aan om mee te bakken, want zo word je volgend jaar weer uitgenodigd." }
    },
    {
        id: '60',
        // An online course has no venue of its own. This reuses the University
        // of Groningen pin from item '21', since the course is published by the
        // university together with the Centrum Groninger Taal & Cultuur.
        coords: [53.2192, 6.5630],
        category: { en: 'Daily Life', nl: 'Dagelijks Leven' },
        title: { en: 'Learn some Gronings with the free online course Moi! Welkom in Grunnen', nl: 'Leer een beetje Gronings met de gratis online cursus Moi! Welkom in Grunnen' },
        tip: { en: "Standard Dutch gets you through the supermarket, but sooner or later a neighbour, a farmer at the market or your colleague's grandmother switches to Gronings, and you are lost again. The University of Groningen and the Centrum Groninger Taal & Cultuur made a free online course for exactly that moment: about four weeks at your own pace, told as a romantic comedy in which Enno and Iefke road-trip through the province, past places like the terp of Ezinge and Bourtange. It is the natural next step after the Introduction to Dutch course, and nobody expects you to speak it fluently. Saying 'Moi, hou gaait?' instead of 'Hoi, hoe gaat het?' is enough to make someone's day.", nl: "Met gewoon Nederlands kom je de supermarkt wel door, maar vroeg of laat schakelt een buurman, een boer op de markt of de oma van een collega over op Gronings, en dan sta je weer met je mond vol tanden. De Rijksuniversiteit en het Centrum Groninger Taal & Cultuur maakten precies daarvoor een gratis online cursus: zo'n vier weken in je eigen tempo, verteld als romantische komedie waarin Enno en Iefke een roadtrip door de provincie maken, langs plekken als de wierde van Ezinge en Bourtange. Het is de logische volgende stap na de cursus Introduction to Dutch, en niemand verwacht dat je het vloeiend spreekt. 'Moi, hou gaait?' in plaats van 'Hoi, hoe gaat het?' is genoeg om iemands dag goed te maken." },
        url: 'https://www.rug.nl/society-business/knowledge-and-learning/mooc/courses/2025/cursus-gronings',
        urlLabel: { en: 'Moi! Welkom in Grunnen Course 🗣️', nl: 'Cursus Moi! Welkom in Grunnen 🗣️' }
    },
    {
        id: '61',
        // A dish, not a venue, so this is a central stand-in on the Vismarkt.
        // It sits ~33 m east of item '20' rather than on the identical point,
        // because markers with identical coords stack and only the top one
        // can be clicked.
        coords: [53.2166, 6.5657],
        category: { en: 'Food & Drink', nl: 'Eten & Drinken' },
        title: { en: 'Eat a bowl of krentjebrij', nl: 'Eet een kommetje krentjebrij' },
        tip: { en: "Ask a Groninger what their grandmother made for dessert and there is a good chance the answer is krentjebrij: a deep-red, slightly jelly-like pudding of barley cooked in redcurrant or blackcurrant juice, with currants and raisins stirred through. It looks odd the first time and tastes like a cross between porridge and warm fruit jam. You don't need a grandmother to try it: supermarkets in the north sell it ready-made in a carton under the name Bessola, in the chilled section with the yoghurt and vla. Eat it cold straight from the fridge, or warm it up on a grey winter evening. If someone brings out a homemade pot, that is the version to remember.", nl: "Vraag een Groninger wat oma vroeger als toetje maakte en de kans is groot dat het krentjebrij was: een dieprode, licht gelei-achtige pap van gort, gekookt in rode- of zwartebessensap, met krenten en rozijnen erdoor. De eerste keer ziet het er een beetje vreemd uit, en het smaakt als iets tussen pap en warme jam in. Je hebt er geen oma voor nodig: supermarkten in het noorden verkopen het kant-en-klaar in een pak, als Bessola, in het koelvak tussen de yoghurt en de vla. Eet het koud uit de koelkast, of warm het op op een grauwe winteravond. En zet iemand een zelfgemaakte pan op tafel, dan is dat de versie die je onthoudt." }
    },
    {
        id: '62',
        coords: [53.1800, 6.6036],
        category: { en: 'Nature & Wildlife', nl: 'Natuur & Dieren' },
        title: { en: 'Find the Chinese garden at Hortus Haren', nl: 'Ontdek de Chinese tuin in de Hortus Haren' },
        tip: { en: "Haren has been part of the gemeente Groningen since 2019, and its Hortus is the city's botanical garden: a half-hour bike ride south along the Hondsrug. Most people come for one reason. Hidden inside is Het Verborgen Rijk, a late-Ming-style Chinese garden that Chinese craftsmen built almost entirely by hand in the 1990s from materials shipped over from Shanghai, with a tea house, rockeries and windows that frame the view like a painting. Around it lie a herb garden, a butterfly meadow and plenty of paths, so it is worth the ride in any season. There is an entry fee, so check the website for prices and opening days before you set off. Think of it as the Prinsentuin's much bigger cousin: good for a whole quiet afternoon.", nl: "Haren hoort sinds 2019 bij de gemeente Groningen, en de Hortus is dus gewoon de botanische tuin van de stad: een half uurtje fietsen naar het zuiden, over de Hondsrug. De meeste mensen komen voor één ding. Verstopt in de tuin ligt Het Verborgen Rijk, een Chinese tuin in laat-Mingstijl die Chinese vaklieden in de jaren negentig bijna helemaal met de hand bouwden, met materiaal dat per container uit Shanghai kwam: een theehuis, rotspartijen en vensters die het uitzicht inlijsten als een schilderij. Daaromheen liggen een kruidentuin, een vlinderweide en volop wandelpaden, dus de fietstocht is in elk seizoen de moeite waard. Je betaalt wel entree, dus kijk voor vertrek even op de website voor de prijzen en openingsdagen. Zie het als de veel grotere neef van de Prinsentuin: goed voor een hele rustige middag." },
        url: 'https://www.hortusharen.nl/chinese-tuin/',
        urlLabel: { en: 'Hortus Haren Chinese Garden 🏯', nl: 'Chinese Tuin Hortus Haren 🏯' }
    },
    {
        id: '63',
        coords: [53.2112, 6.5638],
        category: { en: 'Groningen Classics', nl: 'Groningse Klassiekers' },
        title: { en: 'Meet the Peerd van Ome Loeks at the station', nl: 'Maak kennis met het Peerd van Ome Loeks bij het station' },
        tip: { en: "You have probably walked past it with your suitcase: the big white horse with a man beside it, in front of the main station. It is Uncle Loeks' horse, made by Jan de Baat in 1959, and it comes from a folk song that every Groninger seems to know: ''t Peerd van Ome Loeks is dood'. Yes, the horse in the cheerful song is dead. Nobody is quite sure who Loeks was, though the usual answer is Lukas van Hemmen, a local café owner whose horse died in 1910. When the statue vanished one night in 2018 it was national news, until it turned out to be a stunt for a theatre show. Ask a colleague to sing you the first line. The tune is the same as the Sinterklaas song 'Daar wordt aan de deur geklopt', so you will have it in your head all day.", nl: "Je bent er vast al eens met je koffer langsgelopen: het grote witte paard met een man ernaast, voor het Hoofdstation. Dat is het paard van oom Loeks, in 1959 gemaakt door Jan de Baat, en het komt uit een volksliedje dat elke Groninger lijkt te kennen: ''t Peerd van Ome Loeks is dood'. Ja, het paard uit dat vrolijke liedje is dood. Wie Loeks precies was, weet niemand helemaal zeker, al wordt meestal Lukas van Hemmen genoemd, een kroegbaas uit de stad van wie het paard in 1910 doodging. Toen het beeld in 2018 op een nacht verdwenen was, haalde dat het landelijke nieuws, tot het een stunt voor een theatervoorstelling bleek. Vraag een collega om de eerste regel voor je te zingen. De melodie is die van 'Daar wordt aan de deur geklopt', dus je hebt hem de rest van de dag in je hoofd." }
    },
    {
        id: '64',
        // Winkelcentrum Lewenborg, where Slagerij Hofman (Kajuit 270) is.
        coords: [53.2378, 6.6241],
        category: { en: 'Food & Drink', nl: 'Eten & Drinken' },
        title: { en: 'Bite into a Groninger dreuge worst with cloves', nl: 'Zet je tanden in een Groninger dreuge worst met kruidnagel' },
        tip: { en: "Dreuge worst is Gronings for droge worst: raw pork sausage, salted, spiced and hung up to dry. Friesland and Drenthe make one too, but the Groninger version gives itself away at the first bite, because it is full of cloves. If you only know cloves from Christmas baking, that takes a moment. Supermarkets sell it, but go to a butcher who still makes it in-house, like Slagerij Hofman in the Lewenborg shopping centre, on the north-east side of the city. Ask for the one with kruidnagel, because there are other flavours next to it. Then do as people here do: no plate, no bread, just slice it up with a beer at the borrel, or eat it straight from the bag on the bike ride home.", nl: "Dreuge worst is gewoon Gronings voor droge worst: rauw varkensvlees, gezouten, gekruid en opgehangen om te drogen. Friezen en Drenten maken hem ook, maar de Groninger herken je bij de eerste hap, want daar zit flink kruidnagel in. Ken je kruidnagel alleen van de kerstkoekjes, dan is dat even wennen. In de supermarkt ligt hij ook, maar ga liever naar een slager die hem zelf maakt, zoals Slagerij Hofman in winkelcentrum Lewenborg, aan de noordoostkant van de stad. Vraag wel om die met kruidnagel, want er liggen ook andere smaken. En dan zoals het hier hoort: geen bord, geen brood, gewoon in plakjes bij een biertje op de borrel, of zo uit het zakje op de fiets naar huis." }
    }
];

// Upcoming events. Two kinds live here, and mixing them up is the one way this
// list goes wrong:
//
//   `annual: true` is ONLY for events on a genuinely fixed calendar date, where
//   rewriting the year is always correct (Koningsdag is the 27th, every year).
//   js/events.js rolls these forward on its own, so they never go stale.
//
//   `notOnSunday: true` alongside it covers a fixed date with a deterministic
//   observed-date exception: Koningsdag moves to Saturday the 26th when 27 April
//   is a Sunday. Still a fixed date, since the shift is a rule and not a choice.
//
//   Festivals whose dates float - Noorderzon hangs off a late-August weekend,
//   Eurosonic runs Wednesday to Saturday in mid-January, the Bloemetjesmarkt
//   moves with Easter - must NOT be marked annual: rewriting the year would drift
//   them onto the wrong weekdays and advertise dates that were never real. They
//   carry explicit dates, verified against the official page, and get refreshed
//   once a year. A lapsed one drops off the page by itself rather than lying.
//
//   `startTime`/`endTime` (HH:MM, Groningen wall-clock) are only for events with
//   an actual published start time. They narrow "Happening now" to those hours
//   instead of the whole day, on every day of a multi-day run. Leave both off
//   rather than guessing a time.
//
//   `hours` is for a multi-day run whose hours differ by day: it maps each ISO
//   day to [start, end] and overrides startTime/endTime on the days it lists.
//   The keys are full dates, so it is for non-annual entries only.
const EVENTS = [
    {
        id: 'koningsdag',
        date: '2026-04-27',
        annual: true,
        // Moved to Saturday the 26th in years when the 27th is a Sunday, which is
        // the law rather than a local variation: 2031 and 2036 next, 2014 last.
        notOnSunday: true,
        free: true,
        publicHoliday: true,
        title: { en: "King's Day", nl: 'Koningsdag' },
        location: { en: 'Across the city', nl: 'Door de hele stad' },
        tip: { en: 'The whole city turns orange and the vrijmarkt takes over the pavements, with half of Groningen selling the other half their old stuff. Wear something orange or you will feel underdressed.', nl: 'De hele stad kleurt oranje en de vrijmarkt neemt de stoepen over, waarbij half Groningen zijn oude spullen aan de andere helft verkoopt. Trek iets oranjes aan, anders voel je je ondergekleed.' }
    },
    {
        id: 'bevrijdingsdag',
        date: '2026-05-05',
        annual: true,
        free: true,
        publicHoliday: true,
        title: { en: 'Liberation Day Festival', nl: 'Bevrijdingsfestival' },
        location: { en: 'Stadspark', nl: 'Stadspark' },
        tip: { en: 'A free open-air festival in the Stadspark marking the end of the occupation. Go for the afternoon: the line-up is genuinely good and nobody pays in.', nl: 'Een gratis openluchtfestival in het Stadspark dat het einde van de bezetting markeert. Ga in de middag: de line-up is echt goed en niemand betaalt entree.' },
        url: 'https://bevrijdingsfestivalgroningen.nl',
        // Centred on the Drafbaan, the festival terrain rather than the park's
        // centroid — the Stadspark is ~140 hectares and its far end is nowhere
        // near the stages. 600m covers the grounds and the approach from the
        // Laan Corpus den Hoorn side without reaching the city centre.
        //
        // Only events with a genuine point belong here. A city-wide entry
        // (Koningsdag's vrijmarkt, Bommen Berend) has no coordinate to stand
        // near, so it carries no checkIn block and shows no button.
        checkIn: { coords: [53.2026, 6.5540], radius: 600 },
        badge: {
            icon: '🕊️',
            title: { en: 'Stadspark Liberator', nl: 'Stadspark Bevrijder' },
            desc: {
                en: 'Checked in at the Bevrijdingsfestival, in the Stadspark, on Liberation Day itself!',
                nl: 'Ingecheckt op het Bevrijdingsfestival, in het Stadspark, op Bevrijdingsdag zelf!'
            }
        }
    },
    {
        id: 'bommen-berend',
        date: '2026-08-28',
        annual: true,
        free: true,
        title: { en: 'Bommen Berend (Gronings Ontzet)', nl: 'Bommen Berend (Gronings Ontzet)' },
        location: { en: 'City centre', nl: 'Binnenstad' },
        tip: { en: 'Groningen celebrates driving off the bishop of Munster in 1672, and has done every year since. This is the most Groninger day of the year: a city holiday nobody outside the province has heard of.', nl: 'Groningen viert dat het in 1672 de bisschop van Munster verjoeg, en doet dat sindsdien elk jaar. Dit is de meest Groningse dag van het jaar: een stadsfeest waar niemand buiten de provincie van heeft gehoord.' }
    },
    {
        id: 'sint-maarten',
        date: '2026-11-11',
        annual: true,
        kidFriendly: true,
        free: true,
        title: { en: 'Sint Maarten', nl: 'Sint Maarten' },
        location: { en: 'Doorstep to doorstep', nl: 'Van deur tot deur' },
        tip: { en: 'Children go door to door after dark with paper lanterns, singing for sweets. In the north this is a proper institution rather than a curiosity, so buy candy in advance and answer the doorbell.', nl: 'Kinderen gaan na het donker met lampionnen langs de deuren en zingen voor snoep. In het noorden is dit een echt instituut en geen curiositeit, dus koop op tijd snoep en doe open.' }
    },
    {
        id: 'carbidschieten',
        date: '2026-12-31',
        annual: true,
        free: true,
        title: { en: 'Carbidschieten', nl: 'Carbidschieten' },
        location: { en: 'Villages around the province', nl: 'Dorpen in de provincie' },
        tip: { en: 'Milk churns, calcium carbide, and a very loud bang across the fields on New Year\'s Eve. A northern tradition you have to drive out of the city to see properly.', nl: 'Melkbussen, carbid en een enorme knal over het land op oudejaarsdag. Een noordelijke traditie waarvoor je de stad uit moet om het goed mee te maken.' }
    },
    {
        id: 'lego-fabuland-expositie',
        date: '2026-02-14',
        endDate: '2027-01-31',
        kidFriendly: true,
        title: { en: 'LEGO Fabuland Exhibition', nl: 'LEGO Fabuland Expositie' },
        location: { en: 'LEGiO-museum, Grootegast', nl: 'LEGiO-museum, Grootegast' },
        tip: { en: 'A historical overview of LEGO Fabuland sets from 1979–1989, built around anthropomorphic animal characters aimed at kids aged two to six. See a diorama put together by Henk Roede and rare pieces from the theme — a good rainy-day trip out of the city with young kids.', nl: 'Een historisch overzicht van LEGO Fabuland-sets uit 1979–1989, gebouwd rond antropomorfe dierenfiguren voor kinderen van twee tot zes jaar. Bekijk een diorama van Henk Roede en zeldzame stukken uit het thema — een leuk uitje buiten de stad voor een regenachtige dag met jonge kinderen.' },
        url: 'https://www.visitgroningen.nl/nl/doen/uitgaan/2114731788/lego-fabuland-expositie',
        // The LEGiO-museum, Legolaan 1C, Grootegast, at the coordinate the
        // visitgroningen.nl listing publishes. It is one building, so 300m is
        // plenty while still allowing for an unchecked point and a weak fix.
        checkIn: { coords: [53.2130, 6.2678], radius: 300 },
        badge: {
            icon: '🧱',
            title: { en: 'Fabuland Visitor', nl: 'Fabuland-bezoeker' },
            desc: {
                en: 'Checked in at the LEGO Fabuland exhibition in the LEGiO-museum, Grootegast!',
                nl: 'Ingecheckt bij de LEGO Fabuland-expositie in het LEGiO-museum in Grootegast!'
            }
        }
    },
    {
        id: 'flinke-pink-2027',
        date: '2027-05-14',
        endDate: '2027-05-17',
        // Dates and venue per flinkepink.nl, from the owner's screenshot of
        // 30 December 2026: "14-15-16-17 mei 2027, Pinksteren". The programme
        // details in the tip are from the Visit Groningen listing. It follows
        // Pentecost, so it floats: never mark it annual.
        title: { en: 'Flinke Pink Festival', nl: 'Flinke Pink Festival' },
        location: { en: 'Evenemententerrein, Leek', nl: 'Evenemententerrein, Leek' },
        tip: { en: 'Leek, in the west of the province, spends the long Pentecost weekend at its own four-day outdoor festival. There are four areas, partly under cover, each with its own theme, and the music runs from pop and dance to urban and party music. Food trucks and plenty of places to sit make it easy to stay all evening. Check the website for the line-up and tickets.', nl: 'Leek, in het westen van de provincie, viert het lange pinksterweekend met een eigen buitenfestival van vier dagen. Er zijn vier area\'s, deels overdekt en elk met een eigen thema, en de muziek gaat van pop en dance tot urban en feest. Met foodtrucks en genoeg plek om te zitten blijf je zo de hele avond hangen. Kijk op de website voor de line-up en kaarten.' },
        url: 'https://www.flinkepink.nl/'
    },
    {
        id: 'aigrunn-hackathon-2027',
        date: '2027-05-26',
        endDate: '2027-05-27',
        title: { en: 'aiGrunn Hackathon', nl: 'aiGrunn Hackathon' },
        location: { en: 'Niemeyer, Groningen', nl: 'Niemeyer, Groningen' },
        tip: { en: 'Two days of building in the run-up to the aiGrunn Conference: pick a real-world problem AI can help solve, build a working AI-powered service around it, and work out how it would reach customers, with a demo at the end. No AI experience is needed, and you can join a team around a challenge instead of bringing your own idea. Food and drinks are provided, participants get a discounted conference ticket, and the winners are presented at the conference on 28 May. Places are limited, so apply online.', nl: 'Twee dagen bouwen in aanloop naar de aiGrunn Conferentie: kies een echt probleem waar AI bij kan helpen, bouw er een werkende AI-dienst omheen en bedenk hoe die bij klanten komt, met aan het eind een demo. Ervaring met AI is niet nodig, en je kunt ook aanschuiven bij een team rond een uitdaging in plaats van zelf een idee mee te nemen. Eten en drinken zijn geregeld, deelnemers krijgen korting op een conferentiekaartje en de winnaars worden op 28 mei op de conferentie gepresenteerd. Er zijn beperkt plekken, dus meld je online aan.' },
        url: 'https://www.aigrunn.org/hackathon'
    },
    {
        id: 'aigrunn-2026',
        date: '2026-11-13',
        title: { en: 'aiGrunn Conference', nl: 'aiGrunn Conferentie' },
        location: { en: 'Forum Groningen and city centre', nl: 'Forum Groningen en binnenstad' },
        tip: { en: 'The North\'s biggest AI gathering, from the people behind the PyGrunn Python conference: more than 1,000 professionals and talks across eight tracks, from tech to business and government. A good way into Groningen\'s tech scene if you work in or near AI. Tickets are sold online.', nl: 'De grootste AI-bijeenkomst van het Noorden, van de makers van de Python-conferentie PyGrunn: ruim 1000 professionals en talks verdeeld over acht tracks, van tech tot business en overheid. Een goede ingang tot de Groningse techscene als je in of rond AI werkt. Kaartjes koop je online.' },
        url: 'https://www.aigrunn.org/',
        // Centred on Forum Groningen (Nieuwe Markt 1, from the bucket list's
        // own Forum point), which aigrunn.org names as the main conference
        // venue alongside aiLand on the Nieuwe Markt outside. 500m covers the
        // Forum, the Nieuwe Markt and the nearby city-centre track venues
        // (such as Tumult on the Grote Markt).
        checkIn: { coords: [53.2190, 6.5701], radius: 500 },
        badge: {
            icon: '🤖',
            title: { en: 'aiGrunn Attendee', nl: 'aiGrunn-bezoeker' },
            desc: {
                en: 'Checked in at the aiGrunn Conference, the North\'s biggest AI gathering!',
                nl: 'Ingecheckt bij de aiGrunn Conferentie, de grootste AI-bijeenkomst van het Noorden!'
            }
        }
    },
    {
        id: 'aigrunn-2027',
        date: '2027-05-28',
        title: { en: 'aiGrunn Conference', nl: 'aiGrunn Conferentie' },
        location: { en: 'Groningen city centre', nl: 'Binnenstad van Groningen' },
        tip: { en: 'The North\'s biggest AI gathering, from the people behind the PyGrunn Python conference, moves to spring and scales up: more talks, more visitors and more locations across the city centre, in the same format as before, with tracks from tech to business and government, hands-on sessions and the free aiLand outside. A good way into Groningen\'s tech scene if you work in or near AI. The 2026 edition sold out, and tickets for this one are already on sale online.', nl: 'De grootste AI-bijeenkomst van het Noorden, van de makers van de Python-conferentie PyGrunn, verhuist naar het voorjaar en wordt groter: meer talks, meer bezoekers en meer locaties in de binnenstad, in hetzelfde format als eerder, met tracks van tech tot business en overheid, hands-on sessies en het gratis aiLand buiten. Een goede ingang tot de Groningse techscene als je in of rond AI werkt. De editie van 2026 was uitverkocht, en kaartjes voor deze zijn al online te koop.' },
        // No checkIn yet: aigrunn.org/2027 names only "the heart of Groningen"
        // and "more locations", not a main venue, so there is no point to
        // centre on. aigrunn-2026 above stays even though this replaces it,
        // because it carries a checkIn and badge (see the refresh spec).
        url: 'https://www.aigrunn.org/2027'
    },
    {
        id: 'winterstad-2026',
        // Its own page promises "tal van activiteiten voor kinderen" (winterstadgroningen.nl, read 4 December 2026).
        kidFriendly: true,
        date: '2026-11-27',
        endDate: '2027-01-03',
        title: { en: 'Winterstad Groningen', nl: 'Winterstad Groningen' },
        location: { en: 'Grote Markt, city centre', nl: 'Grote Markt, binnenstad' },
        tip: { en: 'For five weeks the Grote Markt turns into a winter fair: a big covered ice rink, a Ferris wheel, a Christmas train, market stalls and a winter café. Wandering around is free; skating and the rides are paid. Weekend afternoons get busy, so go early or on a weekday evening.', nl: 'Vijf weken lang verandert de Grote Markt in een winterplein: een grote overdekte ijsbaan, een reuzenrad, een kersttrein, marktkraampjes en een wintercafé. Rondlopen is gratis; schaatsen en de attracties kosten geld. In het weekend is het \'s middags druk, dus ga vroeg of op een doordeweekse avond.' },
        url: 'https://winterstadgroningen.nl/',
        // Open daily per winterstadgroningen.nl/openingstijden: everything opens
        // at 11:00, and the café and Ferris wheel run until midnight; 23:59
        // keeps the last minute inside the same day.
        startTime: '11:00',
        endTime: '23:59'
    },
    {
        id: 'winterwelvaart-2026',
        date: '2026-12-11',
        endDate: '2026-12-13',
        free: true,
        title: { en: 'WinterWelVaart', nl: 'WinterWelVaart' },
        location: { en: 'A-kwartier, city centre', nl: 'A-kwartier, binnenstad' },
        tip: { en: 'Around twenty historic ships light up the quays of the A-kwartier for a long December weekend, with an arts trail through the old warehouses, live music and glühwein against the old harbour houses. Free to wander and easily the most atmospheric way to do Christmas in Groningen.', nl: 'Zo\'n twintig historische schepen verlichten de kades van het A-kwartier tijdens een lang decemberweekend, met een kunstroute door de oude pakhuizen, muziek en glühwein tegen de gevels van de vroegere haven. Gratis toegankelijk en veruit de sfeervolste manier om kerst in Groningen te beleven.' },
        url: 'https://winterwelvaart.nl/'
    },
    {
        id: 'esns-2027',
        date: '2027-01-13',
        endDate: '2027-01-16',
        title: { en: 'Eurosonic Noorderslag (ESNS)', nl: 'Eurosonic Noorderslag (ESNS)' },
        location: { en: 'Venues across the city centre', nl: 'Podia door de hele binnenstad' },
        tip: { en: 'Europe\'s leading showcase festival for new music fills dozens of venues across town for four days. Most nights need an industry badge, but the closing Saturday, Noorderslag, sells public tickets, so it is worth planning around if you like discovering bands early.', nl: 'Het toonaangevende Europese showcasefestival voor nieuwe muziek vult dagenlang tientallen podia door de hele stad. De meeste avonden zijn voor badgehouders, maar op de afsluitende zaterdag, Noorderslag, zijn er gewoon kaartjes te koop, dus die avond is de moeite waard als je van nieuwe bands houdt.' },
        url: 'https://esns.nl/en/'
    },
    {
        id: 'grunnsonic-2027',
        date: '2027-01-13',
        endDate: '2027-01-15',
        // Dates and free entry per grunnsonic.nl, from the owner's screenshot
        // of 1 January 2027. The Visit Groningen listing runs on
        // to 16 January; the organiser's dates win. No startTime: only that
        // listing gives one.
        free: true,
        title: { en: 'Grunnsonic', nl: 'Grunnsonic' },
        location: { en: 'Het Pakhuis, Warhol, Tumult and other city centre venues', nl: 'Het Pakhuis, Warhol, Tumult en andere plekken in de binnenstad' },
        tip: { en: 'While ESNS brings the European music industry to town, Grunnsonic puts Groningen\'s own bands in front of it, and you can walk in for free without an ESNS ticket. This is the 20th edition, from Wednesday to Friday, spread over cafés and small venues in the city centre. Check the website for who plays where.', nl: 'Terwijl ESNS de Europese muziekwereld naar Stad haalt, laat Grunnsonic horen wat Groningen zelf in huis heeft. Je loopt gratis binnen, ook zonder ESNS-kaartje. Het is de twintigste editie, van woensdag tot en met vrijdag, in cafés en kleine zalen in de binnenstad. Kijk op de website wie waar speelt.' },
        url: 'https://www.grunnsonic.nl/'
    },
    {
        id: 'iich-groningen-2027',
        date: '2027-01-02',
        endDate: '2027-01-09',
        // Per the programme on iichgroningen.nl, from the owner's screenshot of
        // 1 January 2027: every day from 2 to 9 January, Grand Prix on the 9th.
        // The show began on 21 December, but nothing is on the programme for
        // 1 January, so the entry covers the January run only.
        title: { en: 'IICH Groningen (international horse show)', nl: 'IICH Groningen (Internationaal Indoor Concours Hippique)' },
        location: { en: 'MartiniPlaza, Leonard Springerlaan 2', nl: 'MartiniPlaza, Leonard Springerlaan 2' },
        tip: { en: 'Around New Year MartiniPlaza fills with sand and horses for three weeks of dressage and show jumping, with young northern talent as well as experienced riders. The international jumping runs from Wednesday 6 January and ends with the Grand Prix of Groningen on Saturday 9 January. Check the website for the daily programme and tickets.', nl: 'Rond de jaarwisseling ligt MartiniPlaza vol zand en draait het drie weken lang om dressuur en springen, met jong talent en ervaren ruiters. Het internationale springen begint op woensdag 6 januari, met de Grote Prijs van Groningen op zaterdag 9 januari als slot. Kijk op de website voor het dagprogramma en kaarten.' },
        url: 'https://www.iichgroningen.nl/'
    },
    {
        id: 'punt-van-reide-2027-01-17',
        date: '2027-01-17',
        startTime: '11:00',
        endTime: '13:30',
        title: { en: 'Walk on the Punt van Reide', nl: 'Wandeling naar de Punt van Reide' },
        location: { en: 'Bezoekerscentrum Dollard, Dallingeweersterweg 30, Termunten', nl: 'Bezoekerscentrum Dollard, Dallingeweersterweg 30, Termunten' },
        tip: { en: 'The Punt van Reide is a wild strip of salt marsh sticking out into the Dollard. People once lived here, and munitions were stored here in the Second World War; now it belongs to the birds. The walk is 4 km and ends at the visitor centre, a good place for a hot drink or a bowl of pea soup. It costs €6 for adults and is free for children up to 12. Sign up on the website first, bring binoculars and leave the dog at home.', nl: 'De Punt van Reide is een ruige landtong met kwelders in de Dollard. Ooit woonden hier mensen en in de Tweede Wereldoorlog lag er munitie opgeslagen; nu is het er van de vogels. De wandeling is 4 kilometer en eindigt bij het bezoekerscentrum, een mooie plek voor iets warms of een kommetje snert. Volwassenen betalen €6, kinderen tot 12 jaar gratis. Meld je vooraf aan via de website, neem een verrekijker mee en laat de hond thuis.' },
        url: 'https://www.groningerlandschap.nl/activiteiten/er-op-uit/wandeling-naar-de-punt-van-reide-3/'
    },
    {
        id: 'punt-van-reide-2027-01-31',
        date: '2027-01-31',
        startTime: '12:00',
        endTime: '14:30',
        title: { en: 'Walk on the Punt van Reide', nl: 'Wandeling naar de Punt van Reide' },
        location: { en: 'Bezoekerscentrum Dollard, Dallingeweersterweg 30, Termunten', nl: 'Bezoekerscentrum Dollard, Dallingeweersterweg 30, Termunten' },
        tip: { en: 'The Punt van Reide is a wild strip of salt marsh sticking out into the Dollard. People once lived here, and munitions were stored here in the Second World War; now it belongs to the birds. The walk is 4 km and ends at the visitor centre, a good place for a hot drink or a bowl of pea soup. It costs €6 for adults and is free for children up to 12. Sign up on the website first, bring binoculars and leave the dog at home.', nl: 'De Punt van Reide is een ruige landtong met kwelders in de Dollard. Ooit woonden hier mensen en in de Tweede Wereldoorlog lag er munitie opgeslagen; nu is het er van de vogels. De wandeling is 4 kilometer en eindigt bij het bezoekerscentrum, een mooie plek voor iets warms of een kommetje snert. Volwassenen betalen €6, kinderen tot 12 jaar gratis. Meld je vooraf aan via de website, neem een verrekijker mee en laat de hond thuis.' },
        url: 'https://www.groningerlandschap.nl/activiteiten/er-op-uit/wandeling-naar-de-punt-van-reide-3/'
    },
    {
        id: 'donald-duck-onthulling-forum-2027',
        // One-off: the unveiling of a single cover. Delete once it has lapsed.
        date: '2027-01-17',
        startTime: '13:15',
        endTime: '14:00',
        free: true,
        title: { en: 'Donald Duck comes to Groningen: cover unveiling', nl: 'Onthulling Donald Duck in Groningen' },
        location: { en: 'Forum Groningen, Nieuwe Markt 1', nl: 'Forum Groningen, Nieuwe Markt 1' },
        tip: { en: 'The Dutch weekly Donald Duck is sending the Ducks to Groningen, and the special cover is unveiled at the Forum. The editor-in-chief does the honours with the deputy mayor and the city\'s children\'s mayor, and Donald Duck artist Gerben Valkema is there too. It is free, in the public stands (Publiekstribune).', nl: 'De Ducks komen naar Groningen! In het Forum wordt de speciale cover van het weekblad onthuld door de hoofdredacteur, samen met de locoburgemeester en de kinderburgemeester. Donald Duck-tekenaar Gerben Valkema is er ook bij. Gratis, op de Publiekstribune.' },
        url: 'https://forum.nl/nl/agenda/talks-events/onthulling-donald-duck-in-groningen'
    },
    {
        id: 'epic-enchanting-forum-2027',
        date: '2027-01-23',
        // Forum's page (read 1 January 2027) says 19:00 - 00:00; 23:59 keeps
        // the last minute inside the same day. Visit Groningen also lists
        // 24 January, which Forum's page does not.
        startTime: '19:00',
        endTime: '23:59',
        title: { en: 'Epic & Enchanting: A Forum Fantasy Night', nl: 'Epic & Enchanting: A Forum Fantasy Night' },
        location: { en: 'Forum Groningen, Nieuwe Markt 1', nl: 'Forum Groningen, Nieuwe Markt 1' },
        tip: { en: 'Three floors of the Forum turn into a fantasy world for one night, complete with roaming orcs. There is a market, a potion bar, music, talks, creative workshops and short Dungeons & Dragons sessions you can join. Tickets cost €27.50. An extra-long D&D session in the afternoon (18+) has its own ticket, or you can buy a combined one.', nl: 'Drie verdiepingen van het Forum veranderen een avond lang in een fantasywereld, compleet met loslopende orcs. Er is een markt, een potion bar, muziek, lezingen, creatieve workshops en korte sessies Dungeons & Dragons waarbij je kunt aanschuiven. Een kaartje kost €27,50. Voor de extra lange D&D-sessie \'s middags (18+) koop je een los ticket of een combiticket.' },
        url: 'https://forum.nl/nl/agenda/talks-events/epic-enchanting-a-forum-fantasy-night'
    },
    {
        id: 'holocaustherdenking-synagoge-2027',
        date: '2027-01-31',
        // Date, start time, doors, free entry and required sign-up per the
        // synagogue's own sign-up form, from the owner's screenshot of
        // 1 January 2027. No endTime: only the Visit Groningen listing gives one.
        startTime: '14:00',
        free: true,
        title: { en: 'Holocaust commemoration', nl: 'Holocaustherdenking Groningen' },
        location: { en: 'Synagoge Groningen, Folkingestraat 60', nl: 'Synagoge Groningen, Folkingestraat 60' },
        tip: { en: 'An afternoon in the synagogue on the Folkingestraat to remember those who were murdered in the Holocaust and those who survived it. Georgette Schwartz, born in Paris in 1935, shares her memories in an interview with historian Stefan van der Poel, with short speeches and cello music. Doors open at 13:30 and the programme starts at 14:00. It is free, but you have to sign up on the website first.', nl: 'Een middag in de synagoge aan de Folkingestraat ter nagedachtenis aan wie in de Holocaust is vermoord en aan wie de vervolging overleefde. Georgette Schwartz, geboren in Parijs in 1935, deelt haar herinneringen in een interview met historicus Stefan van der Poel, met korte toespraken en cellomuziek. De synagoge is open vanaf 13.30 uur en het programma begint om 14.00 uur. De toegang is gratis, maar aanmelden via de website is verplicht.' },
        url: 'https://www.synagogegroningen.nl/post/ooggetuige-spreekt-tijdens-holocaustherdenking'
    },
    {
        id: 'noorderzon-2027',
        date: '2027-08-19',
        endDate: '2027-08-29',
        // Per www.noorderzon.nl (read 9 December 2026): "Art to the people
        // 19 - 29 augustus 2027". No programme or ticket details yet.
        title: { en: 'Noorderzon Performing Arts Festival', nl: 'Noorderzon Performing Arts Festival' },
        location: { en: 'Noorderplantsoen and venues across the city', nl: 'Noorderplantsoen en podia door de stad' },
        tip: { en: 'Eleven days of international performing arts, local talent, talks and interactive performances at the end of summer, in the city and in the Noorderplantsoen, which becomes the festival\'s heart. The 2026 edition drew more than 150,000 visitors, so it is the moment the whole city comes out before the academic year starts. The 2027 programme has not been announced yet.', nl: 'Elf dagen internationale podiumkunst, lokaal talent, gesprekken en interactieve voorstellingen aan het eind van de zomer, in de stad en in het Noorderplantsoen, dat het hart van het festival wordt. De editie van 2026 trok ruim 150.000 bezoekers, dus dit is hét moment waarop heel Stad naar buiten komt, vlak voordat het studiejaar begint. Het programma voor 2027 is nog niet bekend.' },
        url: 'https://www.noorderzon.nl/'
    },
    {
        id: 'wijnfestival-groningen-2026',
        date: '2026-09-25',
        endDate: '2026-09-27',
        // Different hours each day, per the official listing.
        hours: {
            '2026-09-25': ['17:00', '23:30'],
            '2026-09-26': ['16:00', '23:30'],
            '2026-09-27': ['15:00', '20:00']
        },
        title: { en: 'Wijnfestival Groningen (Wine Festival)', nl: 'Wijnfestival Groningen' },
        location: { en: 'A-kerk, city centre', nl: 'A-kerk, binnenstad' },
        tip: { en: 'This 10th edition turns the atmospheric A-kerk into a three-day wine tasting, with 20+ exhibitors pouring 250+ wines from around the world, food pairings, and live music. Open Friday 17:00–23:30, Saturday 16:00–23:30 and Sunday 15:00–20:00. Book online in advance for a cheaper ticket than at the door.', nl: 'Dit tiende jaar verandert de sfeervolle A-kerk drie dagen lang in een wijnproeverij, met ruim 20 exposanten en 250+ wijnen uit de hele wereld, hapjes erbij en livemuziek. Open op vrijdag van 17:00 tot 23:30, zaterdag van 16:00 tot 23:30 en zondag van 15:00 tot 20:00 uur. Koop je kaartje van tevoren online, dat is goedkoper dan aan de deur.' },
        url: 'https://www.visitgroningen.nl/nl/doen/uitgaan/440554054/wijnfestival-groningen-7'
    },
    {
        id: 'eureka-2026',
        date: '2026-09-25',
        // Runs until midnight; 23:59 keeps the last minute inside the same day.
        startTime: '19:30',
        endTime: '23:59',
        title: { en: 'Eureka! Science Festival', nl: 'Eureka! Wetenschapsfestival' },
        location: { en: 'Forum Groningen, Nieuwe Markt 1', nl: 'Forum Groningen, Nieuwe Markt 1' },
        tip: { en: 'The festival formerly known as European Researchers\' Night takes over the whole of Forum for an evening of science battles, talks, installations, workshops and music, this year around the theme "Resilience in Times of Change". Runs 19:30 until midnight; tickets are €8.50.', nl: 'Het festival dat vroeger European Researchers\' Night heette, neemt een avond lang heel het Forum over met wetenschapsbattles, lezingen, installaties, workshops en muziek, dit jaar rond het thema "Resilience in Times of Change". Van 19:30 tot middernacht; kaartjes kosten €8,50.' },
        url: 'https://forum.nl/nl/agenda/talks-events/eureka-10048470'
    },
    {
        id: 'culinair-haren-2026',
        date: '2026-10-02',
        endDate: '2026-10-04',
        // Different hours each day, per the official listing. Saturday runs until
        // midnight; 23:59 keeps the last minute inside the same day.
        hours: {
            '2026-10-02': ['17:00', '23:00'],
            '2026-10-03': ['16:00', '23:59'],
            '2026-10-04': ['15:00', '21:00']
        },
        title: { en: 'Culinair Haren (Food Festival)', nl: 'Culinair Haren' },
        location: { en: 'Around the Dorpskerk, Haren', nl: 'Rond de Dorpskerk, Haren' },
        tip: { en: 'Heerlijk Haren: for one weekend, local restaurants and caterers set up around the village church with small plates, finger food, seasonal dishes and wine and beer bars, while hay bales, heaters and string lights keep it cosy into the October evening. Open Friday 17:00–23:00, Saturday 16:00–midnight and Sunday 15:00–21:00. An easy bike ride south of the city and a good excuse to see Haren.', nl: 'Heerlijk Haren: een weekend lang staan lokale restaurants en cateraars rond de Dorpskerk met kleine gerechten, fingerfood, seizoensgerechten en wijn- en bierbars, terwijl hooibalen, heaters en lichtjes het ook op een oktoberavond gezellig houden. Open op vrijdag van 17:00 tot 23:00, zaterdag van 16:00 tot middernacht en zondag van 15:00 tot 21:00 uur. Een makkelijk fietstochtje ten zuiden van de stad en een mooi excuus om Haren te ontdekken.' },
        url: 'https://www.ervaarharen.nl/event/culinair-haren/',
        // Centred on the Dorpskerk, Kerkstraat 2: the stalls fill the grounds
        // around the church. The point is a published coordinate that has not
        // been checked on site, so the radius errs generous — 400m covers the
        // churchyard and the village centre around it without reaching the
        // Hortus or the station.
        checkIn: { coords: [53.1726, 6.6051], radius: 400 },
        badge: {
            icon: '🍽️',
            title: { en: 'Heerlijk Haren Foodie', nl: 'Heerlijk Haren Fijnproever' },
            desc: {
                en: 'Checked in at Culinair Haren, eating your way around the Dorpskerk!',
                nl: 'Ingecheckt op Culinair Haren, al proevend rond de Dorpskerk!'
            }
        }
    },
    {
        id: 'groninger-marktendag-2026',
        date: '2026-10-03',
        startTime: '09:00',
        endTime: '17:00',
        kidFriendly: true,
        free: true,
        title: { en: 'Groninger Marktendag (Market Day)', nl: 'Groninger Marktendag' },
        location: { en: 'City centre, incl. Waagstraat and the A-kerk', nl: 'Binnenstad, o.a. Waagstraat en bij de A-kerk' },
        tip: { en: 'The biggest one-day market in the north: 400+ stalls spread over seven themed markets — vintage, handmade, interior and lifestyle, regional products, antiques and curiosities, books and vinyl, and a goods market — winding about a kilometre through the old centre, with live music, a children\'s programme and a food court next to the A-kerk. Entry is free. It falls on German Unity Day, so expect plenty of German day-trippers: come by bike and come early.', nl: 'De grootste eendaagse markt van het Noorden: ruim 400 kramen verdeeld over zeven themamarkten — vintage, handgemaakt, interieur en lifestyle, streekproducten, antiek en curiosa, boeken en vinyl, en een warenmarkt — zo\'n kilometer lang door de oude binnenstad, met livemuziek, een kinderprogramma en een foodplein naast de A-kerk. De toegang is gratis. Het valt op de Duitse Dag van de Eenheid, dus reken op veel Duitse dagjesmensen: kom op de fiets en kom vroeg.' },
        url: 'https://groningermarktendag.nl/'
    },
    {
        id: 'pompoen-plukdagen-2026',
        date: '2026-10-03',
        endDate: '2026-10-04',
        kidFriendly: true,
        free: true,
        title: { en: 'Pumpkin Picking Days', nl: 'Pompoen Plukdagen' },
        location: { en: 'Nieuwlandse Akker, Huningaweg 19, Oostwold', nl: 'Nieuwlandse Akker, Huningaweg 19, Oostwold' },
        tip: { en: 'Put your boots on and walk into the Oldambt clay to cut your own pumpkin, from giant Halloween ones to odd little decorative gourds. Around the field there is a market of local growers and makers, and activities for children as part of Oktober Kindermaand. Field and market are free — you pay only for what you carry home. Bring a crate: the drive back from Oostwold is not the moment to discover your bike basket is too small.', nl: 'Trek je laarzen aan en het Oldambtster land op om zelf je pompoen te plukken, van kolossale halloweenpompoenen tot rare kleine sierkalebassen. Rond het veld staat een markt met lokale telers en makers, en er zijn kinderactiviteiten in het kader van Oktober Kindermaand. Het veld en de markt zijn gratis — je betaalt alleen wat je meeneemt. Neem een kist mee: onderweg terug uit Oostwold is een te kleine fietstas een vervelende ontdekking.' },
        url: 'https://www.visitgroningen.nl/nl/doen/uitgaan/4140262387/pompoen-plukdagen-4',
        // Sunday's 10:30–16:00 is from the official listing's schedule, which by
        // the time this was added only showed the last day. Saturday's hours are
        // assumed to match, not confirmed.
        hours: {
            '2026-10-03': ['10:30', '16:00'],
            '2026-10-04': ['10:30', '16:00']
        },
        // The published coordinate for Huningaweg 19, Oostwold. Like Culinair
        // Haren's it has not been checked on site, and the picking field spreads
        // out behind the farmyard, so 400m covers the field and the market around
        // it without reaching the village.
        checkIn: { coords: [53.2037, 7.0353], radius: 400 },
        badge: {
            icon: '🎃',
            title: { en: 'Oldambt Pumpkin Picker', nl: 'Oldambtster Pompoenplukker' },
            desc: {
                en: 'Checked in at the Pompoen Plukdagen, cutting your own pumpkin in the Oostwold clay!',
                nl: 'Ingecheckt op de Pompoen Plukdagen, je eigen pompoen geplukt in de Oostwolder klei!'
            }
        }
    },
    {
        id: 'magisch-samhain-2026',
        date: '2026-10-31',
        endDate: '2026-11-01',
        kidFriendly: true,
        title: { en: 'Magisch Samhain (Bourtange)', nl: 'Magisch Samhain (Bourtange)' },
        location: { en: 'Vesting Bourtange, Westerwolde', nl: 'Vesting Bourtange, Westerwolde' },
        tip: { en: 'The star-shaped fortress fills with ghosts, time travellers, pirates and fire shows for the Celtic new year, which is where Halloween actually comes from. Stilt walkers between the ramparts, fortune tellers, a wishing tree, and a crowd that mostly turns up in costume. It is an hour from the city by car and worth the trip — but check the ticket page first, because earlier editions sold out on the day.', nl: 'De stervormige vesting loopt vol met geesten, tijdreizigers, piraten en vuurshows voor het Keltische nieuwjaar, waar Halloween eigenlijk vandaan komt. Steltlopers tussen de wallen, waarzeggers, een wensboom en publiek dat grotendeels verkleed komt. Een uur rijden vanuit de stad en dat dubbel en dwars waard — kijk wel eerst op de ticketpagina, want eerdere edities zaten op de dag zelf vol.' },
        url: 'https://www.visitgroningen.nl/nl/doen/uitgaan/4161137856/magisch-samhain-1',
        // 11:00–18:00 both days, per the listing's schedule.
        hours: {
            '2026-10-31': ['11:00', '18:00'],
            '2026-11-01': ['11:00', '18:00']
        },
        // The listing's published coordinate, inside the fortress. The star
        // with its ramparts is roughly 500m across, so 500m covers all of it
        // without reaching the next village.
        checkIn: { coords: [53.0092, 7.1874], radius: 500 },
        badge: {
            icon: '🔥',
            title: { en: 'Samhain at the Fortress', nl: 'Samhain in de Vesting' },
            desc: {
                en: 'Checked in at Magisch Samhain, among the ghosts and fire shows of Vesting Bourtange!',
                nl: 'Ingecheckt op Magisch Samhain, tussen de geesten en vuurshows van Vesting Bourtange!'
            }
        }
    },
    {
        id: 'plantsoenloop-2026',
        date: '2026-11-07',
        startTime: '09:00',
        endTime: '16:00',
        title: { en: 'Plantsoenloop (running race)', nl: 'Plantsoenloop' },
        location: { en: 'Noorderplantsoen', nl: 'Noorderplantsoen' },
        tip: { en: 'The oldest running race in Groningen, now in its 68th edition, loops through the surprisingly hilly Noorderplantsoen. There are four distances and races run from 09:00 until the last 8 km start at 15:15, so it works whether you are training for something or just want an excuse to run through the park in its autumn colours. Entry is about €17 and you need to sign up online beforehand. If you are not running, it is still worth walking over to cheer.', nl: 'De oudste hardloopwedstrijd van Groningen, dit jaar voor de 68ste keer, gaat dwars door het verrassend heuvelachtige Noorderplantsoen. Er zijn vier afstanden en de wedstrijden lopen van 09:00 tot de laatste start van de 8 km om 15:15, dus of je nu ergens voor traint of gewoon een excuus zoekt om door het park in herfstkleuren te rennen, er zit er een voor je bij. Inschrijven doe je vooraf online, voor zo\'n €17. Loop je zelf niet mee, dan is het nog steeds de moeite waard om te komen aanmoedigen.' },
        url: 'https://plantsoenloop.nl/',
        // The same Noorderplantsoen point the bucket list uses. The park is
        // long and narrow and the course loops all of it, so 400m covers the
        // route and the start area without reaching the Grote Markt.
        checkIn: { coords: [53.2241, 6.5540], radius: 400 },
        badge: {
            icon: '🏃',
            title: { en: 'Plantsoen Runner', nl: 'Plantsoenloper' },
            desc: {
                en: 'Checked in at the Plantsoenloop, the oldest race in Groningen!',
                nl: 'Ingecheckt bij de Plantsoenloop, de oudste hardloopwedstrijd van Groningen!'
            }
        }
    },
    {
        id: 'sint-martinusoptocht-2026',
        date: '2026-11-07',
        startTime: '16:00',
        endTime: '18:00',
        kidFriendly: true,
        free: true,
        title: { en: 'Sint Martinus Parade and Children\'s Festival', nl: 'Sint Martinusoptocht en Kinderfestival' },
        location: { en: 'Hereplein to the Martinikerk', nl: 'Hereplein naar de Martinikerk' },
        tip: { en: 'Children carry home-made lanterns (beet or not!) behind Sint Martinus on horseback and his Roman soldiers, from the Hereplein to the Martinikerk. Meet at the Hereplein at 16:15; the parade leaves at 16:30. Inside the church there is a trail of lights, a lantern contest, a story, songs and hot chocolate, and it wraps up around 17:30. Free, and a good warm-up for Sint Maarten on Wednesday.', nl: 'Kinderen lopen met zelfgemaakte lampionnen (biet of niet!) achter Sint Martinus te paard en zijn Romeinse soldaten aan, van het Hereplein naar de Martinikerk. Verzamelen om 16.15 uur op het Hereplein; de stoet vertrekt om 16.30 uur. In de kerk wacht een spoor van lichtjes, een lampionnenwedstrijd, een verhaal, liedjes en warme chocolademelk. Rond half 6 is het afgelopen. Gratis, en een mooie opwarmer voor Sint Maarten op woensdag.' },
        url: 'https://www.visitgroningen.nl/nl/doen/uitgaan/2305993411/sint-martinusoptocht-en-kinderfestival'
    },
    {
        id: 'sunnemeerten-parade-2026',
        date: '2026-11-07',
        startTime: '18:00',
        endTime: '19:30',
        title: { en: 'Sunnemeerten Parade', nl: 'Sunnemeerten Parade' },
        location: { en: 'City centre', nl: 'Binnenstad' },
        tip: { en: 'A light parade through the city centre where people from the city and the surrounding villages carry light sculptures they built themselves in September and October. This is the second edition and the theme is "Rituelen" (rituals). It is short, 18:00 to 19:30, so wrap up warm and go early.', nl: 'Een lichtparade door de binnenstad waarin inwoners van stad en ommeland zelfgebouwde lichtsculpturen meedragen, die ze in september en oktober maakten. Dit is de tweede editie en het thema is "Rituelen". Het is kort, van 18.00 tot 19.30 uur, dus kleed je warm aan en kom op tijd.' },
        url: 'https://www.visitgroningen.nl/nl/doen/uitgaan/1588269624/sunnemeerten-parade-1'
    },
    {
        id: 'aclo-vitalis-run-2026',
        date: '2026-10-07',
        // Only the start is published; there is no end time to narrow to.
        startTime: '18:00',
        free: true,
        title: { en: 'ACLO-Vitalis Run (autumn edition)', nl: 'ACLO-Vitalis Run (najaarseditie)' },
        location: { en: 'ACLO Sports Centre, Zernike', nl: 'Sportcentrum ACLO, Zernike' },
        tip: { en: 'The student sports centre ACLO and the student athletics club Vitalis put on this evening run twice a year, in spring and autumn. Choose 3.5 km or 6.2 km. It is open to everyone, beginners included, and it is free. The start is at 18:00 at the ACLO Sports Centre, and you collect your race number at the entrance between 17:00 and 17:45. Sign up through the form on the ACLO page.', nl: 'Studentensportcentrum ACLO en studentenatletiekvereniging Vitalis organiseren deze avondloop twee keer per jaar, in het voorjaar en in het najaar. Je kiest tussen 3,5 en 6,2 km. Iedereen mag meedoen, ook beginners, en deelname is gratis. De start is om 18:00 bij Sportcentrum ACLO; je startnummer haal je tussen 17:00 en 17:45 op bij de ingang. Aanmelden doe je via het formulier op de pagina van ACLO.' },
        url: 'https://www.aclosport.nl/en/evenementen/aclo-vitalis-run/'
    },
    {
        id: 'popronde-groningen-2026',
        date: '2026-10-08',
        free: true,
        title: { en: 'Popronde Groningen', nl: 'Popronde Groningen' },
        location: { en: 'Venues across the city centre', nl: 'Podia door de hele binnenstad' },
        tip: { en: 'Popronde is a free travelling festival that visits about 40 Dutch cities every autumn, putting a new generation of Dutch bands and artists on stage in cafés, clubs, record shops and theatres. In Groningen it is one evening of hopping between venues, Vera included. Most shows are free, so it is an easy night to discover your new favourite band.', nl: 'De Popronde is een gratis reizend festival dat elk najaar zo\'n 40 Nederlandse steden aandoet, met een nieuwe lichting Nederlandse bands en artiesten in cafés, clubs, platenzaken en theaters. In Groningen is het één avond van podium naar podium, van Vera tot de kroeg om de hoek. De meeste optredens zijn gratis, dus een makkelijke avond om je nieuwe favoriete band te ontdekken.' },
        url: 'https://popronde.nl/steden/groningen'
    },
    {
        id: 'vier-mijl-2026',
        date: '2026-10-11',
        startTime: '10:00',
        endTime: '16:00',
        title: { en: 'Menzis 4 Mijl van Groningen (running race)', nl: 'Menzis 4 Mijl van Groningen' },
        location: { en: 'Haren to the Vismarkt', nl: 'Van Haren naar de Vismarkt' },
        tip: { en: 'The biggest running party in the north: tens of thousands of runners cover 6.4 km (four miles) from Haren to the Vismarkt, held every second weekend of October since 1987. Start numbers tend to sell out fast, so sign up early if you want to run. Otherwise find a spot along the route or at the finish: thousands of people come out to cheer, and there is music along the way.', nl: 'Het grootste loopfeest van Noord-Nederland: tienduizenden lopers leggen de 6,4 km (vier mijl) van Haren naar de Vismarkt af, al sinds 1987 elk tweede weekend van oktober. De startbewijzen zijn meestal snel uitverkocht, dus schrijf je op tijd in als je mee wilt lopen. Anders zoek je een plekje langs de route of bij de finish: duizenden toeschouwers komen aanmoedigen en onderweg is er muziek.' },
        url: 'https://www.4mijl.nl/',
        // The finish on the Vismarkt, from the bucket list's own Vismarkt
        // points: the visitgroningen geocode sits ~400m east, past the
        // Martinitoren. 400m takes in the finish straight and the crowd at
        // the Grote Markt end without reaching the start in Haren.
        checkIn: { coords: [53.2167, 6.5648], radius: 400 },
        badge: {
            icon: '🏅',
            // Spectators are inside the radius too, so the badge records being
            // there on the day, not having run.
            title: { en: '4 Mijl Day', nl: '4 Mijl-dag' },
            desc: {
                en: 'Checked in at the Vismarkt finish of the Menzis 4 Mijl, the biggest running party in the north, whether you ran it or cheered!',
                nl: 'Ingecheckt bij de finish van de Menzis 4 Mijl op de Vismarkt, het grootste loopfeest van het Noorden, of je nu meeliep of aanmoedigde!'
            }
        }
    },
    {
        id: 'oktofest-groningen-2026',
        date: '2026-10-16',
        endDate: '2026-10-17',
        // Taps close at midnight; 23:59 keeps the last minute inside the same day.
        hours: {
            '2026-10-16': ['19:00', '23:59'],
            '2026-10-17': ['18:00', '23:59']
        },
        title: { en: 'Oktofest (Oktoberfest at Stadslab)', nl: 'Oktofest (Oktoberfest in Stadslab)' },
        location: { en: 'Stadslab, Suikerunieterrein', nl: 'Stadslab, Suikerunieterrein' },
        tip: { en: 'Groningen\'s own Oktoberfest takes over Stadslab on the old sugar factory site for two evenings, with long beer tables, litre mugs, bratwurst, schlager and live acts. It starts at 19:00 on Friday and 18:00 on Saturday, doors open half an hour earlier, and the taps close at midnight. Dirndl and lederhosen are very much encouraged. Buy tickets online in advance, and if you are going with a group, a whole table is the better deal.', nl: 'Het Groningse Oktoberfest neemt twee avonden het Stadslab op het oude Suikerunieterrein over, met lange biertafels, literpullen, braadworst, schlagers en live-acts. Vrijdag gaat het om 19:00 uur los en zaterdag om 18:00 uur, de deuren gaan een halfuur eerder open en om middernacht gaat de tap dicht. Dirndl en lederhosen worden zeer gewaardeerd. Koop je kaartjes vooraf online, en ga je met een groep, dan is een hele tafel de betere deal.' },
        url: 'https://oktofest.nl/',
        // Stadslab, Suikerlaan 15, per its visitgroningen geocode; EM2 two
        // doors down geocodes ~130m away, which agrees. Not checked on site,
        // so the radius is generous and covers the whole Stadslab terrain.
        checkIn: { coords: [53.2111, 6.5388], radius: 400 },
        badge: {
            icon: '🍺',
            title: { en: 'Oktofest Night', nl: 'Oktofestavond' },
            desc: {
                en: 'Checked in at Oktofest, Groningen\'s own Oktoberfest at Stadslab on the old sugar factory site!',
                nl: 'Ingecheckt op Oktofest, het Groningse Oktoberfest in Stadslab op het oude Suikerunieterrein!'
            }
        }
    },
    {
        id: 'bierrun-groningen-2026',
        date: '2026-10-17',
        startTime: '13:00',
        endTime: '17:00',
        title: { en: 'Bierrun Groningen (beer run)', nl: 'Bierrun Groningen' },
        location: { en: 'Start and finish at Folkingebrew The Pub, Boterdiep', nl: 'Start en finish bij Folkingebrew The Pub, Boterdiep' },
        tip: { en: 'A social fun run of about 8 km past four Groningen breweries, with five tasting glasses of local craft beer on the way and a beer sommelier telling stories about the city. Nobody times you, and you run together as a group, so all you need is enough fitness to run 8 km with beer in between. Tickets are €27.50 and you book online.', nl: 'Een gezellige funrun van zo\'n 8 km langs vier Groningse brouwerijen, met onderweg vijf proefglazen lokaal speciaalbier en een biersommelier die verhalen over de stad vertelt. Er is geen tijdsregistratie en je loopt samen als groep, dus je moet vooral 8 km kunnen rennen met bier tussendoor. Een kaartje kost €27,50 en je boekt online.' },
        url: 'https://www.visitgroningen.nl/nl/doen/uitgaan/1515269094/bierrun-groningen-1'
    },
    {
        id: 'nacht-van-de-nacht-2026',
        date: '2026-10-24',
        startTime: '20:00',
        endTime: '21:30',
        title: { en: 'Nacht van de Nacht (Night of the Night)', nl: 'Nacht van de Nacht' },
        location: { en: 'Molen Wilhelmina, Noorderhogebrug', nl: 'Molen Wilhelmina, Noorderhogebrug' },
        tip: { en: 'Once a year, the Netherlands celebrates darkness with night walks, stargazing and lights switched off. Just outside the city, a walk leaves from the windmill at Noorderhogebrug into the old Reitdiep landscape: across meadows and ditches under the stars, past the Groninger Landschap visitor centre and back to the mill, which opens its doors for you. Adults pay €6 and children walk free. Sign up in advance.', nl: 'Eén keer per jaar viert Nederland het donker, met nachtwandelingen, sterrenkijken en lampen die uitgaan. Net buiten de stad vertrekt een wandeling vanaf de molen in Noorderhogebrug het oude Reitdieplandschap in: onder de sterren door weilanden en over sloten, langs het bezoekerscentrum van Het Groninger Landschap en terug naar de molen, die zijn deuren voor je openzet. Volwassenen betalen €6, kinderen lopen gratis mee. Meld je vooraf aan.' },
        url: 'https://www.visitgroningen.nl/nl/doen/uitgaan/2449763556/wandeling-nacht-van-de-nacht-7'
    },
    {
        id: 'de-boer-op-midden-groningen-2026',
        date: '2026-10-10',
        startTime: '11:00',
        endTime: '15:30',
        kidFriendly: true,
        free: true,
        title: { en: 'De Boer Op! (open farm day in Midden-Groningen)', nl: 'De boer op! in Midden-Groningen' },
        location: { en: 'Farms across Midden-Groningen, including Boerderij Arkema in Noordbroek', nl: 'Boerderijen in heel Midden-Groningen, waaronder Boerderij Arkema in Noordbroek' },
        tip: { en: 'Farmers, growers and farm shops across Midden-Groningen open their doors for one day, as part of the national Week van ons Eten. Look at cows, sheep and alpacas, pick your own apples in Noordbroek, taste cheese and stock up at the stalls along the road. Two routes take you past the farms by bike or car, or you plan your own. Most activities are free, some workshops cost a little, and you pay for what you buy. Hours can differ per farm.', nl: 'Boeren, tuinders en streekwinkels in heel Midden-Groningen zetten één dag hun deuren open, als onderdeel van de landelijke Week van ons Eten. Kijk bij de koeien, schapen en alpaca\'s, pluk zelf appels in Noordbroek, proef kaas en sla je boodschappen in bij de kraampjes langs de weg. Twee routes brengen je per fiets of auto langs de bedrijven, of je stippelt zelf een route uit. De meeste activiteiten zijn gratis, aan sommige workshops zijn kosten verbonden en je betaalt voor wat je koopt. Openingstijden kunnen per deelnemer verschillen.' },
        url: 'https://www.visitgroningen.nl/nl/doen/uitgaan/533848868/de-boer-op'
    },
    {
        id: 'star-kindermaand-2026-10-11',
        date: '2026-10-11',
        startTime: '10:00',
        endTime: '16:00',
        kidFriendly: true,
        title: { en: 'Steam train adventure on Museumspoorlijn STAR', nl: 'Op avontuur met de stoomtrein van Museumspoorlijn STAR' },
        location: { en: 'Museumspoorlijn STAR, Stadskanaal–Veendam', nl: 'Museumspoorlijn STAR, Stadskanaal–Veendam' },
        tip: { en: 'The STAR heritage steam train runs between Stadskanaal and Veendam on the Sundays and the Wednesday of the autumn holiday. For Oktober Kindermaand, children up to 12 ride free; anyone 13 and older pays €16. On board there is a railway quiz and a teddy-bear hunt, and the museum at Stadskanaal station shows how trains used to run in the region. Buy tickets online or at the stations.', nl: 'De stoomtrein van Museumspoorlijn STAR rijdt op de zondagen en de woensdag van de herfstvakantie tussen Stadskanaal en Veendam. Omdat het Oktober Kindermaand is, rijden kinderen tot en met 12 jaar gratis mee; vanaf 13 jaar betaal je €16. In de trein is er een spoorquiz en een berenjacht, en in het museum bij station Stadskanaal leer je hoe de treinen hier vroeger reden. Kaartjes koop je online of op de stations.' },
        url: 'https://www.visitgroningen.nl/nl/doen/uitgaan/2140334573/oktober-kindermaand-stadskanaal-rail'
    },
    {
        id: 'cinekid-forum-2026',
        date: '2026-10-12',
        endDate: '2026-10-16',
        kidFriendly: true,
        title: { en: 'Cinekid films at Forum', nl: 'Cinekid-films in Forum' },
        location: { en: 'Forum Groningen, Nieuwe Markt', nl: 'Forum Groningen, Nieuwe Markt' },
        tip: { en: 'Cinekid is the biggest film and media festival for children, and during the autumn holiday Forum screens a week of its films, each with an age label so you can pick one that fits. Screening times differ per film and day, and a ticket is about €12. Check the programme and book ahead.', nl: 'Cinekid is het grootste film- en mediafestival voor kinderen, en in de herfstvakantie draait Forum een week lang films uit het festival, elk met een leeftijdsaanduiding zodat je makkelijk iets passends kiest. De aanvangstijden verschillen per film en per dag, en een kaartje kost ongeveer €12. Bekijk het programma en reserveer vooraf.' },
        url: 'https://forum.nl/nl/film/cinekid'
    },
    {
        id: 'kwelderexcursie-pieterburen-2026-10-13',
        date: '2026-10-13',
        startTime: '13:30',
        endTime: '16:00',
        kidFriendly: true,
        free: true,
        title: { en: 'Covered-wagon trip to the salt marsh', nl: 'Huifkartocht en kwelderexcursie' },
        location: { en: 'Bezoekerscentrum Waddenkust, Pieterburen', nl: 'Bezoekerscentrum Waddenkust, Pieterburen' },
        tip: { en: 'Het Groninger Landschap takes children aged 8 to 12 by covered wagon to the muddy salt marsh behind the dike, hunting for plants and creepy-crawlies, with guides who explain what they find. It leaves at 13:30 from the visitor centre and is back around 16:00. It is free as part of Oktober Kindermaand, but there are only 20 places in the wagon, so sign up early. Wear shoes that can get wet and dirty; boots can get stuck in the mud.', nl: 'Het Groninger Landschap neemt kinderen van 8 t/m 12 jaar met de huifkar mee naar de modderige kwelder achter de dijk, op zoek naar plantjes en kriebelbeestjes, met gidsen die alles over je vondsten vertellen. Vertrek om 13:30 vanaf het bezoekerscentrum, terug rond 16:00. Het is gratis als onderdeel van Oktober Kindermaand, maar er zijn maar 20 plekken in de huifkar, dus meld je snel aan. Trek schoenen aan die nat en vies mogen worden; laarzen kunnen vastzuigen in de modder.' },
        url: 'https://www.visitgroningen.nl/nl/doen/uitgaan/3026866992/kwelderexcusie'
    },
    {
        id: 'springkussen-festival-martiniplaza-2026',
        date: '2026-10-13',
        endDate: '2026-10-16',
        startTime: '10:00',
        endTime: '17:00',
        kidFriendly: true,
        title: { en: 'Mega Indoor Bouncy Castle Festival', nl: 'Mega Indoor Springkussen Festival' },
        location: { en: 'Martiniplaza, Leonard Springerlaan', nl: 'Martiniplaza, Leonard Springerlaan' },
        tip: { en: 'For four days of the autumn holiday Martiniplaza turns into one big indoor playground of bouncy castles, slides, climbing towers and a rodeo bull. Open 10:00 to 17:00. Children pay to get in; parents and children up to 2 go free. Buy tickets online.', nl: 'Vier dagen lang in de herfstvakantie verandert Martiniplaza in één grote overdekte speeltuin met springkussens, glijbanen, klimtorens en een rodeostier. Open van 10:00 tot 17:00. Kinderen betalen entree; ouders en kinderen t/m 2 jaar mogen gratis naar binnen. Kaartjes koop je online.' },
        url: 'https://www.visitgroningen.nl/nl/doen/uitgaan/3935609718/mega-indoor-springkussen-festival-3'
    },
    {
        id: 'star-kindermaand-2026-10-14',
        date: '2026-10-14',
        startTime: '10:00',
        endTime: '16:00',
        kidFriendly: true,
        title: { en: 'Steam train adventure on Museumspoorlijn STAR', nl: 'Op avontuur met de stoomtrein van Museumspoorlijn STAR' },
        location: { en: 'Museumspoorlijn STAR, Stadskanaal–Veendam', nl: 'Museumspoorlijn STAR, Stadskanaal–Veendam' },
        tip: { en: 'The STAR heritage steam train runs between Stadskanaal and Veendam on the Sundays and the Wednesday of the autumn holiday. For Oktober Kindermaand, children up to 12 ride free; anyone 13 and older pays €16. On board there is a railway quiz and a teddy-bear hunt, and the museum at Stadskanaal station shows how trains used to run in the region. Buy tickets online or at the stations.', nl: 'De stoomtrein van Museumspoorlijn STAR rijdt op de zondagen en de woensdag van de herfstvakantie tussen Stadskanaal en Veendam. Omdat het Oktober Kindermaand is, rijden kinderen tot en met 12 jaar gratis mee; vanaf 13 jaar betaal je €16. In de trein is er een spoorquiz en een berenjacht, en in het museum bij station Stadskanaal leer je hoe de treinen hier vroeger reden. Kaartjes koop je online of op de stations.' },
        url: 'https://www.visitgroningen.nl/nl/doen/uitgaan/2140334573/oktober-kindermaand-stadskanaal-rail'
    },
    {
        id: 'natuur-knutselmiddag-coendersborg-2026',
        date: '2026-10-14',
        startTime: '14:00',
        endTime: '15:30',
        kidFriendly: true,
        free: true,
        title: { en: 'Nature craft afternoon for kids', nl: 'Natuurknutselmiddag voor kinderen' },
        location: { en: 'Coendersborg, Nuis', nl: 'Coendersborg, Nuis' },
        tip: { en: 'Children aged 6 to 12 collect what the trees have dropped around the Coendersborg estate and turn it into autumn decorations and other creations, with Het Groninger Landschap. It is free for children and adults, from 14:00 to 15:30. Sign up in advance.', nl: 'Kinderen van 6 tot 12 jaar verzamelen wat de bomen rond landgoed Coendersborg hebben laten vallen en maken er herfstige bloemstukjes en andere creaties van, met Het Groninger Landschap. Gratis voor kinderen en volwassenen, van 14:00 tot 15:30. Meld je vooraf aan.' },
        url: 'https://www.visitgroningen.nl/nl/doen/uitgaan/213522102/natuur-knutselmiddag-voor-kinderen-van-6-tot-12-jaar'
    },
    {
        id: 'kwelderexcursie-pieterburen-2026-10-16',
        date: '2026-10-16',
        startTime: '13:30',
        endTime: '16:00',
        kidFriendly: true,
        free: true,
        title: { en: 'Covered-wagon trip to the salt marsh', nl: 'Huifkartocht en kwelderexcursie' },
        location: { en: 'Bezoekerscentrum Waddenkust, Pieterburen', nl: 'Bezoekerscentrum Waddenkust, Pieterburen' },
        tip: { en: 'Het Groninger Landschap takes children aged 8 to 12 by covered wagon to the muddy salt marsh behind the dike, hunting for plants and creepy-crawlies, with guides who explain what they find. It leaves at 13:30 from the visitor centre and is back around 16:00. It is free as part of Oktober Kindermaand, but there are only 20 places in the wagon, so sign up early. Wear shoes that can get wet and dirty; boots can get stuck in the mud.', nl: 'Het Groninger Landschap neemt kinderen van 8 t/m 12 jaar met de huifkar mee naar de modderige kwelder achter de dijk, op zoek naar plantjes en kriebelbeestjes, met gidsen die alles over je vondsten vertellen. Vertrek om 13:30 vanaf het bezoekerscentrum, terug rond 16:00. Het is gratis als onderdeel van Oktober Kindermaand, maar er zijn maar 20 plekken in de huifkar, dus meld je snel aan. Trek schoenen aan die nat en vies mogen worden; laarzen kunnen vastzuigen in de modder.' },
        url: 'https://www.visitgroningen.nl/nl/doen/uitgaan/3026866992/kwelderexcusie'
    },
    {
        id: 'star-teddyberendag-2026',
        date: '2026-10-18',
        startTime: '10:00',
        endTime: '16:00',
        kidFriendly: true,
        title: { en: 'Teddy Bear Day on Museumspoorlijn STAR', nl: 'Teddyberendag bij Museumspoorlijn STAR' },
        location: { en: 'Museumspoorlijn STAR, Stadskanaal–Veendam', nl: 'Museumspoorlijn STAR, Stadskanaal–Veendam' },
        tip: { en: 'On the last Sunday of the autumn holiday the STAR steam railway is all about its youngest visitors: every child rides free if they bring their own cuddly toy, and there is a teddy-bear doctor. At Stadskanaal station there is face painting, a train quiz and old Dutch games like stilt walking, plus rides on the pump trolley and a shunting locomotive. The museum is open and the train makes two return trips to Veendam. Anyone 13 and older pays €16.', nl: 'De laatste zondag van de herfstvakantie staat Museumspoorlijn STAR helemaal in het teken van de jongste bezoekers: alle kinderen mogen gratis mee als ze hun eigen knuffel meenemen, en de berendokter is er ook. Op het station in Stadskanaal kun je je laten schminken, meedoen aan de treinquiz en oudhollandse spelletjes spelen zoals stelten lopen, en meerijden op de pomplorrie of een rangeerlocomotief. Het museum is open en de trein rijdt twee keer op en neer naar Veendam. Vanaf 13 jaar betaal je €16.' },
        url: 'https://www.visitgroningen.nl/nl/doen/uitgaan/2140334573/oktober-kindermaand-stadskanaal-rail'
    },
    {
        id: 'paddenstoelenfestival-ennemaborg-2026',
        date: '2026-10-18',
        startTime: '11:00',
        endTime: '17:00',
        kidFriendly: true,
        free: true,
        title: { en: 'Mushroom Festival at Ennemaborg', nl: 'Paddenstoelenfestival bij de Ennemaborg' },
        location: { en: 'Landgoed Ennemaborg, Midwolda', nl: 'Landgoed Ennemaborg, Midwolda' },
        tip: { en: 'More than 250 kinds of mushroom are spotted on the Ennemaborg estate every year, and for one day Het Groninger Landschap turns it into a festival for families with children aged 4 to 12. Explore the woods on your own and join activities like dissecting owl pellets or baking your own bread. Entry is free; a €3.50 stamp card covers the bread, a lemonade and a spin on the prize wheel. Sign up in advance.', nl: 'Op landgoed Ennemaborg worden elk jaar meer dan 250 soorten paddenstoelen gespot, en één dag lang maakt Het Groninger Landschap er een festival van voor gezinnen met kinderen van 4 t/m 12 jaar. Verken zelf het bos en doe mee aan activiteiten zoals braakballen uitpluizen of je eigen brood bakken. De toegang is gratis; met een stempelkaart van €3,50 bak je een broodje, haal je limonade en draai je aan het Rad van Fortuin. Meld je vooraf aan.' },
        url: 'https://www.visitgroningen.nl/nl/doen/uitgaan/2394352863/paddenstoelenfestival-2'
    },
    {
        id: 'celtic-folk-halloween-2026',
        date: '2026-10-31',
        // The organiser's page: 17:00 doors and dinner, Baked Beans 19:00, Rapalje
        // 20:30, Scrum 22:15. It gives no end time, so 23:30 is Visit Groningen's.
        startTime: '17:00',
        endTime: '23:30',
        title: { en: 'Celtic Folk Festival: Halloween Edition', nl: 'Celtic Folk Festival: Halloween Edition' },
        location: { en: 'EM2, Suikerlaan 6', nl: 'EM2, Suikerlaan 6' },
        tip: { en: 'For one night EM2 turns into a spooky venue: you walk through a spook tunnel to get in, then find a well-stocked bar, pizza, creepy decorations and live music from Baked Beans, Rapalje and Scrum. Doors open at 17:00 with dinner together (not included), Baked Beans start at 19:00, Rapalje play at 20:30 and Scrum at 22:15. Costumes are encouraged but not required. Tickets are €27.50, and when it is full, it is full.', nl: 'EM2 verandert voor één avond in een griezelige plek: je loopt eerst door een spooktunnel naar binnen, en daar wachten een goed gevulde bar, pizza\'s, griezelige decoraties en livemuziek van Baked Beans, Rapalje en Scrum. De deuren gaan om 17:00 open met een gezamenlijk diner (niet inbegrepen), Baked Beans beginnen om 19:00, Rapalje speelt om 20:30 en Scrum om 22:15. Verkleden hoeft niet, maar wordt aangemoedigd. Kaarten kosten €27,50, en vol = vol.' },
        url: 'https://celticfolkfestival.com/'
    },
    {
        id: 'halloween-horror-marathon-2026',
        date: '2026-10-31',
        endDate: '2026-11-01',
        // An overnight run: 18:30 on the 31st until 02:05 on the 1st. 23:59 keeps
        // the first night's last minute inside its own day.
        hours: {
            '2026-10-31': ['18:30', '23:59'],
            '2026-11-01': ['00:00', '02:05']
        },
        title: { en: 'Halloween Horror Marathon', nl: 'Halloween Horror Marathon' },
        location: { en: 'Forum Groningen', nl: 'Forum Groningen' },
        tip: { en: 'An all-night horror marathon at Forum, running from 18:30 until 02:05 with two breaks and hot dogs, meat and vegetarian, to go with the beer. The programme is Victorian Psycho, The Texas Chain Saw Massacre (50th anniversary), Colony and The Cycle, which the page bills as three previews of brand-new horror films plus the mother of all horror classics. The whole marathon is English friendly, so no Dutch is needed. Tickets are listed at €40.', nl: 'Een horrormarathon van 18:30 tot 02:05 in Forum, met twee pauzes en hotdogs (vlees en vega) bij het bier. Op het programma staan Victorian Psycho, The Texas Chain Saw Massacre (50e verjaardag), Colony en The Cycle: volgens de pagina drie voorpremières van gloednieuwe horrorfilms plus de moeder aller horrorklassiekers. De hele marathon is English friendly, dus ook te volgen zonder Nederlands. Kaarten staan op €40.' },
        url: 'https://forum.nl/nl/agenda/film/halloween-horror-marathon'
    },
    {
        id: 'ghostbusters-halloween-experience-2026',
        date: '2026-10-31',
        // Only the start is published; the film at 20:15 has no end time.
        startTime: '15:00',
        title: { en: 'Ghostbusters Halloween Experience', nl: 'Ghostbusters Halloween Experience' },
        location: { en: 'Stadsschouwburg (SPOT) and the Grote Markt', nl: 'Stadsschouwburg (SPOT) en de Grote Markt' },
        tip: { en: 'A Halloween flashmob built around the original Ghostbusters. There is a dance workshop with professional dancers in the Stadsschouwburg from 15:00, then at 18:00 you dance on the Grote Markt and through the centre alongside ghosts, witches, zombies and Ghostbusters, and at 20:15 everyone watches the film together. No dance experience is needed: after signing up you get a practice video. The break from 17:00 to 18:00 is bring-your-own dinner. A ticket for the dance and the film is €7.50, and you can come for the film only for €6.', nl: 'Een Halloween-flashmob rond de originele Ghostbusters. Vanaf 15:00 is er een dansworkshop met professionele dansers in de Stadsschouwburg, om 18:00 dans je op de Grote Markt en door de binnenstad tussen spoken, heksen, zombies en Ghostbusters, en om 20:15 kijkt iedereen samen de film. Danservaring is niet nodig: na je aanmelding krijg je een instructievideo om thuis te oefenen. De pauze van 17:00 tot 18:00 is bring your own diner. Een ticket voor dans en film kost €7,50; alleen voor de film komen kan ook, voor €6.' },
        url: 'https://tickets.spotgroningen.nl/mtTicket/performance?id=110038'
    },
    {
        id: 'halloweenfeest-wonderwereld-2026',
        date: '2026-10-31',
        startTime: '13:00',
        endTime: '16:00',
        // Not `free`: children get in free, adults pay €11 unless dressed as a creep.
        kidFriendly: true,
        title: { en: 'Halloween Party at Wonderwereld', nl: 'Halloweenfeest in Wonderwereld' },
        location: { en: 'Wonderwereld, Ruiten A Kanaal Noord 1, Ter Apel', nl: 'Wonderwereld, Ruiten A Kanaal Noord 1, Ter Apel' },
        tip: { en: 'For one afternoon Wonderwereld in Ter Apel goes fully Halloween, with a scavenger hunt, Halloween crafts and a contest at 15:30 for the biggest and funniest creep. It is meant for children aged 4 to 12 and you do not need to book. Children get in free and adults pay €11, unless they come dressed as a creepy figure, in which case they get in free too. It is part of Oktober Kindermaand, when children can join in on activities across the province for free.', nl: 'Een middag lang staat Wonderwereld in Ter Apel helemaal in het teken van Halloween, met een speurtocht, Halloween knutselen en om 15:30 de verkiezing van de grootste en leukste griezel. Het is bedoeld voor kinderen van 4 tot 12 jaar en reserveren is niet nodig. Kinderen mogen gratis naar binnen en volwassenen betalen €11, behalve als ze verkleed als griezelfiguur komen: dan mogen ze ook gratis naar binnen. Het is onderdeel van Oktober Kindermaand, de maand waarin kinderen gratis kunnen meedoen aan activiteiten in de hele provincie.' },
        url: 'https://www.kindermaand.nl/activiteiten/halloweenfeest'
    },
    {
        id: 'google-family-stem-day-2026',
        date: '2026-10-31',
        startTime: '10:30',
        endTime: '16:00',
        kidFriendly: true,
        free: true,
        title: { en: 'Google Family STEM Day (Halloween edition)', nl: 'Google Family STEM Day (Halloween-editie)' },
        location: { en: 'Academiegebouw (University of Groningen), Broerstraat 5', nl: 'Academiegebouw (Rijksuniversiteit Groningen), Broerstraat 5' },
        tip: { en: 'Google runs a free hands-on STEM day at the Academiegebouw for children aged 8 to 12 (groups 5 to 8) and their families, together with NEMO Science Museum, Mad Science and Young Engineers Groningen. Children learn to program robots and try science experiments, there is a costume contest for the best Halloween outfit, and lunch is included. Registration is required and places are limited, so sign up through the registration page before you plan around it.', nl: 'Google organiseert samen met NEMO Science Museum, Mad Science en Young Engineers Groningen een gratis, interactieve STEM-dag in het Academiegebouw voor kinderen van 8 tot 12 jaar (groep 5 tot en met 8) en hun gezinnen. Kinderen leren programmeren met robots en doen wetenschappelijke proefjes, er is een kostuumwedstrijd voor de best verklede deelnemer en de lunch is inbegrepen. Aanmelden is verplicht en het aantal plekken is beperkt, dus meld je aan via de aanmeldpagina voordat je er plannen omheen maakt.' },
        url: 'https://rsvp.withgoogle.com/events/google-family-stem-day_2b81c7'
    },
    {
        id: 'spooktocht-zeerijp-2027',
        date: '2027-11-12',
        endDate: '2027-11-13',
        // Per www.spooktochtzeerijp.nl (home and /informatie, read 2 December
        // 2026): "De Spooktochten van Zeerijp worden in 2027 georganiseerd op
        // 12 en 13 november." No 2027 prices or start slots published yet, so
        // the tip does not repeat the 2026 ones. Replaces spooktocht-zeerijp-2026.
        title: { en: 'Ghost walks in Zeerijp (Spooktocht Zeerijp)', nl: 'Spooktocht Zeerijp' },
        location: { en: 'Zeerijp village hall (Dorpshuis), Borgweg 9', nl: 'Dorpshuis Zeerijp, Borgweg 9' },
        tip: { en: 'The ghost walks of Zeerijp have grown into an institution in the north, with more than 1,100 people from far and wide taking part. You walk an evening route through and around the village in groups of about ten that are put together for you, with actors along the way to give you a fright. They have been fully booked for years in a row, so if you want in, sign up through the form on the organisers\' website as soon as it opens; first come, first served. Prices and start times for this edition are on the site once sign-up opens.', nl: 'De spooktochten van Zeerijp zijn een begrip geworden in het noorden, met ruim 1100 deelnemers die van heinde en verre komen. Je loopt in de avond in vooraf ingedeelde groepen van ongeveer tien personen een route door en rond het dorp, met onderweg acts die zorgen voor spanning en schrikeffecten. Ze zijn al jaren op rij volgeboekt, dus wil je erbij zijn, schrijf je dan in via het formulier op de site van de organisatie zodra dat kan: wie het eerst komt, het eerst maalt. Prijzen en starttijden voor deze editie staan op de site zodra de inschrijving open is.' },
        url: 'https://www.spooktochtzeerijp.nl/'
    },
    {
        id: 'microscopiedag-hortus-haren-2026',
        date: '2026-11-14',
        startTime: '12:00',
        endTime: '15:30',
        kidFriendly: true,
        title: { en: 'Microscopy Day at the Hortus (Mini-natuur uitvergroot)', nl: 'Mini-natuur uitvergroot in de Hortus (Microscopiedag)' },
        location: { en: 'Hortus Botanicus Haren, Kerklaan 34, Haren', nl: 'Hortus Botanicus Haren, Kerklaan 34, Haren' },
        tip: { en: 'Once a year dozens of places across Groningen and Drenthe set up microscopes for anyone who wants to look, and the Hortus in Haren joins in for the fourth year running. In the Plantage from 12:00 to 15:30 you can peer at tiny mushrooms, wafer-thin slices of a leaf and all kinds of sand, bring something small from home, or go on a mini expedition through the garden to collect your own specimen. Adults pay the normal garden entry; children up to 17 get in free. The Reitdiep visitor centre on the Wolddijk takes part the same afternoon, 14:00 to 16:00, and that one is free for everyone.', nl: 'Eén keer per jaar staan er op tientallen plekken in Groningen en Drenthe microscopen klaar voor iedereen die wil kijken, en de Hortus in Haren doet voor het vierde jaar op rij mee. In de Plantage kun je van 12.00 tot 15.30 uur minipaddenstoelen, flinterdunne plakjes boomblad en allerlei soorten zand bekijken, iets kleins van thuis meenemen, of op mini-expeditie door de tuin om zelf iets te verzamelen. Volwassenen betalen de gewone entree; kinderen tot en met 17 jaar mogen gratis naar binnen. Bezoekerscentrum Reitdiep aan de Wolddijk doet dezelfde middag mee, van 14.00 tot 16.00 uur, en daar is het voor iedereen gratis.' },
        url: 'https://www.hortusharen.nl/agenda/mini-natuur-uitvergroot-in-de-hortus/'
    },
    {
        id: 'microscoopmiddag-reitdiep-2027',
        date: '2027-02-06',
        // Read on the organiser's page on 30 December 2026. Not marked kidFriendly:
        // it is for curious people from age 8, "met of zonder kinderen".
        startTime: '14:00',
        endTime: '16:00',
        free: true,
        title: { en: 'Microscope afternoon at the Reitdiep visitor centre', nl: 'Microscoopmiddag in Bezoekerscentrum Reitdiep' },
        location: { en: 'Bezoekerscentrum Reitdiep, Wolddijk 103, Groningen', nl: 'Bezoekerscentrum Reitdiep, Wolddijk 103, Groningen' },
        tip: { en: 'Ever wondered what a butterfly wing or the tiny bones of a mouse look like up close? Het Groninger Landschap sets out microscopes in the lab of its visitor centre on the edge of the city, with insects, feathers and more to look at. You can also bring a find of your own. It is for anyone curious from age 8, with or without children, and it is free. Sign up on the website first, and leave the dog at home.', nl: 'Altijd al willen weten hoe een vlindervleugel of de botjes van een muis er van dichtbij uitzien? Het Groninger Landschap zet in het laboratorium van het bezoekerscentrum aan de rand van Stad microscopen klaar, met insecten, veren en nog veel meer. Je eigen natuurvondst meenemen mag ook. Voor iedereen vanaf 8 jaar die nieuwsgierig is, met of zonder kinderen, en gratis. Meld je wel even aan via de website en laat de hond thuis.' },
        url: 'https://www.groningerlandschap.nl/activiteiten/er-op-uit/microscoopmiddag-voor-jong-en-oud/'
    },
    {
        id: 'sinterklaasintocht-groningen-2026',
        date: '2026-11-14',
        // Date, 13:00 - 15:30, "Gratis" and the parade route were read off the
        // organiser's page (volksvermakengroningen.nl) by the repo owner on
        // 9 November 2026; the intermediate times in the tip (boat 13:00,
        // Zuiderhaven 13:30, parade 14:10, Grote Markt 15:00, children's
        // programme 14:30 - 15:30) come from search snippets of the same page.
        startTime: '13:00',
        endTime: '15:30',
        kidFriendly: true,
        free: true,
        title: { en: 'Sinterklaas arrives in Groningen (Sinterklaasintocht)', nl: 'Intocht van Sinterklaas in Stad' },
        location: { en: 'Zuiderhaven and Praediniussingel through the city centre to the Grote Markt', nl: 'Zuiderhaven en Praediniussingel door de binnenstad naar de Grote Markt' },
        tip: { en: 'The Dutch winter really starts when Sinterklaas sails in, and in Groningen that has been organised by the Koninklijke Vereeniging voor Volksvermaken since 1947. The steamboat comes up the Reitdiep at 13:00 and is received at the Zuiderhaven around 13:30; the parade on horseback leaves the Praediniussingel at 14:10 and reaches the Grote Markt at 15:00, where the mayor welcomes him from the steps of the Stadhuis. The route runs via the Museumbrug, Westerhaven, Astraat, Brugstraat and Gedempte Zuiderdiep to the Grote Markt, then loops through the Oude Ebbingestraat, Oude Boteringestraat, Broerstraat and Zwanestraat back to the Grote Markt. There is a children\'s programme on the Grote Markt from 14:30 to 15:30. Free, and busy: find a spot along the route early. If you are new to the country, this is the afternoon the pepernoten start making sense.', nl: 'De Nederlandse winter begint pas echt als Sinterklaas aankomt, en in Groningen regelt de Koninklijke Vereeniging voor Volksvermaken dat al sinds 1947. De stoomboot komt om 13.00 uur over het Reitdiep binnen en wordt rond 13.30 uur ontvangen in de Zuiderhaven; de optocht te paard vertrekt om 14.10 uur vanaf de Praediniussingel en komt om 15.00 uur aan op de Grote Markt, waar de burgemeester hem verwelkomt vanaf de trappen van het Stadhuis. De route gaat via de Museumbrug, Westerhaven, Astraat, Brugstraat en het Gedempte Zuiderdiep naar de Grote Markt, en maakt daarna een lus door de Oude Ebbingestraat, Oude Boteringestraat, Broerstraat en Zwanestraat terug naar de Grote Markt. Van 14.30 tot 15.30 uur is er een kinderprogramma op de Grote Markt. Gratis, en druk: zoek op tijd een plekje langs de route. Ben je nieuw in Nederland, dan is dit de middag waarop de pepernoten ineens logisch worden.' },
        url: 'https://volksvermakengroningen.nl/evenementen/intocht-sinterklaas/'
    },
    {
        id: 'museumnacht-westerwolde-2026',
        date: '2026-11-14',
        // The organiser says 19.00 - 24.00; 23:59 keeps the last minute inside
        // the same day. Read on www.museumnachtwesterwolde.nl's public WordPress
        // API on 9 November 2026 (the apex is refused by the egress proxy).
        startTime: '19:00',
        endTime: '23:59',
        title: { en: 'Museum Night Westerwolde', nl: 'Museumnacht Westerwolde' },
        location: { en: 'Vesting Bourtange and six other museums in Westerwolde', nl: 'Vesting Bourtange en zes andere musea in Westerwolde' },
        tip: { en: 'Westerwolde is one of the few places in the Netherlands where it still gets properly dark, and for one night the seven museums in the municipality lean into that: Vesting Bourtange, Kamp de Beetse, Museum Klooster Ter Apel, Vestingmuseum Oudeschans, Het Dinosaurium, Burcht Wedde and Het MOW in Bellingwolde all open from 19:00 to midnight with their own programme of stories, music and light, for the second edition. Go on your own with a passe-partout (€12.50, bought online, you get a wristband at your first museum) or single tickets at the door (prices vary; Bourtange is €8, children up to 11 €5), or book the night bus (€22.50): two oldtimer buses, each with its own route, programme and stories told along the way, both leaving at 19:00 from the Vesting Bourtange car park, so bus passengers start there. The night mayor, singer Wim van der Kuip, tours all seven with a song written for the occasion. Bring a torch and warm clothes, and plan the drive: this is the far south-east of the province.', nl: 'Westerwolde is een van de weinige plekken in Nederland waar het nog echt donker wordt, en één nacht per jaar spelen de zeven musea in de gemeente daarop in: Vesting Bourtange, Kamp de Beetse, Museum Klooster Ter Apel, Vestingmuseum Oudeschans, Het Dinosaurium, Burcht Wedde en Het MOW in Bellingwolde zijn van 19.00 tot 24.00 uur open met elk een eigen programma van verhalen, muziek en licht, voor de tweede editie. Ga op eigen gelegenheid met een passe-partout (€12,50, vooraf online, bij je eerste museum krijg je een polsbandje) of met losse kaartjes aan de deur (de prijs verschilt per museum; Bourtange vraagt €8, kinderen t/m 11 jaar €5), of boek de Nachtbus (€22,50): twee oldtimerbussen met elk een eigen route, programma en verhalen onderweg, die allebei om 19.00 uur vertrekken vanaf de parkeerplaats van Vesting Bourtange, dus busreizigers beginnen daar. Nachtburgemeester Wim van der Kuip toert met een speciaal geschreven lied langs alle zeven. Neem een zaklamp en warme kleren mee en plan de rit: dit is het uiterste zuidoosten van de provincie.' },
        url: 'https://museumnachtwesterwolde.nl/'
    },
    {
        id: 'jonge-harten-2027',
        date: '2027-11-20',
        endDate: '2027-11-27',
        // Per www.jongeharten.nl (home, read 2 December 2026): "20 - 27 nov
        // 2027". No programme, venues or hours published yet, so no
        // startTime/endTime. Replaces jonge-harten-2026.
        title: { en: 'Jonge Harten Festival (theatre for young people)', nl: 'Jonge Harten Festival' },
        location: { en: 'Venues across the city centre', nl: 'Diverse locaties in de binnenstad' },
        tip: { en: 'Eight days of theatre, performance, dance and workshops made for and often by young people, one of the festivals Groningen is known for in the Dutch theatre world. The idea is that theatre makers, not politicians or multinationals, set the agenda for the future, and that you cannot shape a future without the people who will live in it. In past editions the festival heart was free to walk into, with music and talks, while the shows themselves were ticketed with youth prices. The programme and venues for this edition are announced on the festival site closer to the date.', nl: 'Acht dagen theater, performance, dans en workshops voor en vaak door jongeren, een van de festivals waar Groningen in de theaterwereld om bekendstaat. Het idee: theatermakers bepalen de agenda voor de toekomst, niet politici of multinationals, en die toekomst vormgeven kan niet zonder de mensen die erin gaan leven. Bij eerdere edities was het festivalhart vrij toegankelijk, met muziek en gesprekken, en had je voor de voorstellingen een kaartje nodig, met jongerenprijzen. Programma en locaties van deze editie verschijnen dichter bij de datum op de festivalsite.' },
        url: 'https://www.jongeharten.nl'
    },
    {
        id: 'cinema-culinair-groningen-2026',
        date: '2026-11-19',
        endDate: '2026-11-22',
        // Two entries, one per block of show days, because the Groningen run has
        // no shows on 23, 24 and 25 November and a single span would show it as
        // happening on those days (the same reason the STAR train days are
        // separate entries). No startTime/endTime: the organiser publishes only
        // start times, which differ per show (brunch 11:30, early dinner 17:00,
        // dinner 18:00). Dates and shows read on 9 November 2026 from the
        // organiser's Agenda Groningen page through www.cinemaculinair.nl's
        // public WordPress API (its HTML is Cloudflare-gated and the apex is
        // refused by the egress proxy); the prices are the Visit Groningen
        // listing's, as the organiser keeps them in its ticket shop.
        title: { en: 'Cinema Culinair: eat what the film eats', nl: 'Cinema Culinair' },
        location: { en: 'Mediacentrale, Helperpark 272-298', nl: 'Mediacentrale, Helperpark 272-298' },
        tip: { en: 'A film where every dish the characters eat is served to you at the same second it appears on screen: "what you see is what you eat". After a sold-out first run, Cinema Culinair is back in the industrial Mediacentrale for ten shows over two long weekends. This first block: Chef with dinner on Thursday 19, Friday 20 and Saturday 21 November at 18:00, Chocolat with brunch on Saturday 21 at 11:30, and Julie & Julia with an early dinner on Sunday 22 at 17:00. Tickets are sold online only, with a €1.50 service fee each; the listing puts adult tickets at roughly €71 to €100 depending on the film and children\'s tickets from about €40. Because the dishes are timed to the film, the menu cannot be adapted for allergies, but you can pick the vegetarian or vegan version at checkout, and you can rebook once, free, up to three days before. Several shows are already sold out with a waiting list, so book early, and go hungry.', nl: 'Een film waarbij elk gerecht dat de personages eten op precies hetzelfde moment bij jou op tafel staat: "what you see is what you eat". Na een uitverkochte eerste editie strijkt Cinema Culinair opnieuw neer in de industriële Mediacentrale, met tien voorstellingen verdeeld over twee lange weekenden. Dit eerste blok: Chef met diner op donderdag 19, vrijdag 20 en zaterdag 21 november om 18.00 uur, Chocolat met brunch op zaterdag 21 om 11.30 uur en Julie & Julia met een early diner op zondag 22 om 17.00 uur. Kaarten zijn alleen online te koop, met €1,50 servicekosten per stuk; volgens de agenda kost een kaartje voor volwassenen zo\'n €71 tot €100, afhankelijk van de film, voor kinderen vanaf ongeveer €40. Omdat de gerechten op de film getimed zijn kan het menu niet worden aangepast voor allergieën, maar bij het afrekenen kies je wel de vegetarische of vegan variant, en tot drie dagen van tevoren kun je één keer gratis omboeken. Een aantal voorstellingen is al uitverkocht met wachtlijst, dus boek op tijd, en kom met honger.' },
        url: 'https://cinemaculinair.nl/agenda/groningen/'
    },
    {
        id: 'juf-roos-kielzog-2026',
        date: '2026-11-22',
        // Per kielzog.nl/evenementen/juf-roos-3 (read 19 November 2026): one
        // performance, 14:00 - 15:00, in the Theaterzaal.
        startTime: '14:00',
        endTime: '15:00',
        kidFriendly: true,
        title: { en: 'Juf Roos goes on holiday (family show, 2+)', nl: 'Juf Roos gaat op vakantie (familievoorstelling, 2+)' },
        location: { en: 'Theater Kielzog, Hoogezand', nl: 'Theater Kielzog, Hoogezand' },
        tip: { en: 'Juf Roos takes Gijs on a trip through the Dutch countryside, where a stray puppy leads them to Aunt Tulp\'s farm. It is a one-hour, sing-along show made for toddlers and up, and the kids are invited to join in the whole way through. It is in Dutch, but the songs carry it. Tickets are €19.80 to €22, and the "Kids Gratis" offer does not apply to this show. Hoogezand is a short train ride east of the city.', nl: 'Juf Roos neemt Gijs mee op reis door het Hollandse platteland, waar een weggelopen puppy ze naar de boerderij van tante Tulp leidt. Een interactieve meezingvoorstelling van een uur voor peuters en ouder, waarin de kinderen de hele tijd mogen meedoen. Kaarten kosten €19,80 tot €22, en de "Kids Gratis"-actie geldt niet voor deze voorstelling. Hoogezand ligt een kort treinritje ten oosten van de stad.' },
        url: 'https://www.kielzog.nl/evenementen/juf-roos-3'
    },
    {
        id: 'cinema-culinair-groningen-2026-11-26',
        date: '2026-11-26',
        endDate: '2026-11-29',
        // Second block of the same run; see the entry above for the sourcing.
        title: { en: 'Cinema Culinair: eat what the film eats', nl: 'Cinema Culinair' },
        location: { en: 'Mediacentrale, Helperpark 272-298', nl: 'Mediacentrale, Helperpark 272-298' },
        tip: { en: 'A film where every dish the characters eat is served to you at the same second it appears on screen: "what you see is what you eat". After a sold-out first run, Cinema Culinair is back in the industrial Mediacentrale for ten shows over two long weekends. This second block: Grease with dinner on Thursday 26 November at 18:00, The Menu with dinner on Friday 27 at 18:00, Ratatouille with brunch on Saturday 28 at 11:30 and with dinner at 18:00, and Ratatouille with an early dinner on Sunday 29 at 17:00. Tickets are sold online only, with a €1.50 service fee each; the listing puts adult tickets at roughly €71 to €100 depending on the film and children\'s tickets from about €40. Because the dishes are timed to the film, the menu cannot be adapted for allergies, but you can pick the vegetarian or vegan version at checkout, and you can rebook once, free, up to three days before. Several shows are already sold out with a waiting list, so book early, and go hungry.', nl: 'Een film waarbij elk gerecht dat de personages eten op precies hetzelfde moment bij jou op tafel staat: "what you see is what you eat". Na een uitverkochte eerste editie strijkt Cinema Culinair opnieuw neer in de industriële Mediacentrale, met tien voorstellingen verdeeld over twee lange weekenden. Dit tweede blok: Grease met diner op donderdag 26 november om 18.00 uur, The Menu met diner op vrijdag 27 om 18.00 uur, Ratatouille met brunch op zaterdag 28 om 11.30 uur en met diner om 18.00 uur, en Ratatouille met een early diner op zondag 29 om 17.00 uur. Kaarten zijn alleen online te koop, met €1,50 servicekosten per stuk; volgens de agenda kost een kaartje voor volwassenen zo\'n €71 tot €100, afhankelijk van de film, voor kinderen vanaf ongeveer €40. Omdat de gerechten op de film getimed zijn kan het menu niet worden aangepast voor allergieën, maar bij het afrekenen kies je wel de vegetarische of vegan variant, en tot drie dagen van tevoren kun je één keer gratis omboeken. Een aantal voorstellingen is al uitverkocht met wachtlijst, dus boek op tijd, en kom met honger.' },
        url: 'https://cinemaculinair.nl/agenda/groningen/'
    },
    {
        id: 'whisky-festival-groningen-2026',
        date: '2026-11-27',
        endDate: '2026-11-28',
        // Per www.whiskyfestivalgroningen.nl (read 9 November 2026): Friday has
        // one evening session (19:00 - 22:30), Saturday an afternoon session
        // (13:00 - 16:30) and an evening one (19:00 - 22:30), each preceded by
        // a separately ticketed tasting in the sacristy an hour earlier (18:00,
        // 12:00, 18:00). Each day's window runs from its first tasting to its
        // last session's end, so Saturday's includes the gap between sessions.
        hours: {
            '2026-11-27': ['18:00', '22:30'],
            '2026-11-28': ['12:00', '22:30']
        },
        title: { en: 'Whisky Festival Groningen', nl: 'Whisky Festival Groningen' },
        location: { en: 'Akerk (Der Aa-kerk), Akerkhof 2', nl: 'Akerk (Der Aa-kerk), Akerkhof 2' },
        tip: { en: 'A medieval church full of whisky: more than 30 stands from distilleries, importers and independent bottlers, over 2,000 whiskies to taste (plus some rum and cognac), and brand ambassadors from home and abroad to talk you through them. There are three sessions: Friday evening 19:00 to 22:30, Saturday afternoon 13:00 to 16:30 and Saturday evening 19:00 to 22:30, each with a separately ticketed small-group tasting in the sacristy an hour before the doors open and another an hour after. It is pitched at curious beginners as much as at collectors, so you do not need to know your Islay from your Speyside. Tickets are sold per session through the organiser\'s site; the rarer pours cost festival tokens (€1.25 each, at the till or ordered online beforehand), there is food inside, a €1 cloakroom and water points to rinse your glass. Strictly 18 and over. Leave the bike at home.', nl: 'Een middeleeuwse kerk vol whisky: ruim 30 stands van distilleerderijen, importeurs en onafhankelijke bottelaars, meer dan 2.000 whisky\'s om te proeven (en wat rum en cognac), en brand ambassadors uit binnen- en buitenland die je erdoorheen praten. Er zijn drie sessies: vrijdagavond 19.00 tot 22.30 uur, zaterdagmiddag 13.00 tot 16.30 uur en zaterdagavond 19.00 tot 22.30 uur, elk met een apart te boeken proeverij in kleine groep in de sacristie, een uur voor de deuren opengaan en nog een een uur erna. Het is net zo goed bedoeld voor nieuwsgierige beginners als voor kenners, dus je hoeft Islay en Speyside niet uit elkaar te houden. Kaarten gaan per sessie via de site van de organisatie; voor de bijzondere drams betaal je met festivalmunten (€1,25 per stuk, aan de kassa of vooraf online), er is eten binnen, een garderobe voor €1 en er zijn waterpunten om je glas te spoelen. Strikt 18+. Laat de fiets thuis.' },
        url: 'https://www.whiskyfestivalgroningen.nl'
    },
    {
        id: 'winter-wereldmarkt-onnen-2026',
        date: '2026-11-28',
        endDate: '2026-11-29',
        // Per campingdekleinewereld.nl/winterwereldmarkt (read 21 November
        // 2026): open from 10:00 on both days, the market itself 10:00 - 17:00;
        // the food and drink square stays open later, with no closing time given,
        // so there is no endTime: the listing should not end at the market's close.
        startTime: '10:00',
        kidFriendly: true,
        title: { en: 'Winter Wereldmarkt (winter market)', nl: 'Winter Wereldmarkt' },
        location: { en: 'Camping de Kleine Wereld, Onnen (Haren)', nl: 'Camping de Kleine Wereld, Onnen (Haren)' },
        tip: { en: 'For one weekend a campsite just south of Haren turns into a small winter village of lights, music and wood smoke. The market is open 10:00 to 17:00 on both days, and the food and drink square stays open into the evening. The stalls sell handmade jewellery, scarves, vintage clothes, ceramics and other gifts from local makers, there is live music in the afternoon, and glühwein, soup and burgers keep you warm. Kids get a swing carousel, a bouncy castle, a silent disco, face painting and marshmallows over the campfire, and there are bushcraft and candle-decorating workshops. Parking is €5 by car, and coming by bike or on foot is free; on Saturday a bus runs there too.', nl: 'Eén weekend lang verandert een camping net ten zuiden van Haren in een klein winterdorp vol lichtjes, muziek en de geur van houtvuur. De markt is beide dagen open van 10.00 tot 17.00 uur, en het eet- en drinkplein blijft \'s avonds nog open. In de kraampjes vind je handgemaakte sieraden, sjaals, vintage kleding, keramiek en andere cadeaus van lokale makers, \'s middags is er livemuziek, en glühwein, mosterdsoep en burgers houden je warm. Kinderen kunnen in de zweefmolen, op het luchtkussen, naar de silent disco, zich laten schminken en marshmallows roosteren boven het kampvuur, en er zijn workshops vuur maken en kaarsen versieren. Parkeren kost €5 met de auto, op de fiets of te voet is gratis; op zaterdag rijdt er ook een bus.' },
        url: 'https://www.campingdekleinewereld.nl/winterwereldmarkt'
    },
    {
        id: 'survivalrun-groningen-2026',
        date: '2026-11-29',
        // 09:00 is the first published start (the kids run, per the organiser's
        // start-times post); the organiser gives no end time, so 16:00 is the
        // Visit Groningen listing's.
        startTime: '09:00',
        endTime: '16:00',
        title: { en: 'Survivalrun Groningen (obstacle trail run)', nl: 'Survivalrun Groningen' },
        location: { en: 'ACLO sports centre, Blauwborgje 16, Zernike campus', nl: 'ACLO Sportcentrum, Blauwborgje 16, Zernike' },
        tip: { en: 'Survivalrun is a Dutch outdoor sport that mixes trail running with obstacles, and the 13th Groningen edition sends you round a mostly unpaved course on and around the Zernike campus, with the start and finish on the south side of the ACLO sports centre. There is a distance for almost everyone: competition classes, an 8.5 km and a 5 km recreational run (solo, in pairs or as a team), a youth class for ages 8 to 14, a parent-and-child run from age 8 and a 2 km mini run from age 6, and this year the Dutch student championship is held here too. Starts run from the kids run at 09:00 to the parent-and-child run at 13:20. It is heavier than an obstacle run: you hand in your wristband at any obstacle you fail, and the organisers expect some technique (monkey hang, cat crawl, swing-over), with training evenings on Wednesdays and Thursdays if you want to learn. Register in advance on the organiser\'s site; the listing gives the fee as €27.50. Spectators are explicitly welcome: follow the runners by bike along the marked route, and the start-finish area and the survival track at De Bunders are where most obstacles are in view.', nl: 'Survivalrun is een echte Nederlandse buitensport die hardlopen combineert met hindernissen, en de 13e Groningse editie stuurt je over een grotendeels onverhard parcours op en rond de Zernike Campus, met start en finish aan de zuidkant van sportcentrum ACLO. Er is voor bijna iedereen een afstand: wedstrijdklassen, een recreantenrun van 8,5 en van 5 km (alleen, als koppel of als team), een jeugdklasse van 8 tot 14 jaar, een ouder-kindrun vanaf 8 jaar en een minirun van 2 km vanaf 6 jaar, en dit jaar wordt hier ook het Nederlands Studenten Kampioenschap gehouden. De starts lopen van de kidsrun om 9.00 uur tot de ouder-kindrun om 13.20 uur. Het is zwaarder dan een obstacle run: bij elke hindernis die je niet haalt lever je je polsbandje in, en de organisatie verwacht enige techniek (apenhang, catcrawl, swingover); op woensdag- en donderdagavond kun je meetrainen om het te leren. Inschrijven doe je vooraf via de site van de organisatie; volgens de agenda kost het €27,50. Toeschouwers zijn uitdrukkelijk welkom: volg de lopers per fiets langs de uitgezette route, en bij het start-finishterrein en de survivalbaan aan De Bunders zie je de meeste hindernissen tegelijk.' },
        url: 'https://survivalrungroningen.nl/'
    },
    {
        id: 'cinair-groningen-2026',
        date: '2026-12-10',
        endDate: '2026-12-13',
        // Per Cinair's own ticket shop, linked from cinair.eu (read 21 November
        // 2026): seven screenings at Europapark, 10 - 13 December. The
        // municipal permit calendar lists Stationsplein and 3 - 12 December
        // instead; the organiser's dates and venue are the ones used here.
        // Start times differ per film and no end times are given, so no hours.
        title: { en: 'Cinair drive-in cinema', nl: 'Cinair drive-in bioscoop' },
        location: { en: 'Europapark', nl: 'Europapark' },
        tip: { en: 'A giant open-air screen comes to Europapark for four winter nights, and you watch from your own car. On the bill: Spider-Man: Brand New Day and Obsession on Thursday 10, The Nutcracker and Michael on Friday 11, Home Alone and Beauty and the Beast on Saturday 12, and The Odyssey on Sunday 13. Everyone in the car needs a ticket: a regular one is €18 plus a €1.35 service fee and comes with a bag of crisps, and a VIP ticket (€37) gets you the first two rows and a bigger snack. Check each film\'s language when you book; Spider-Man, for example, is in English with Dutch subtitles. Arrive 45 minutes early. You do need a car, so this one is for when you can borrow one.', nl: 'Een gigantisch openluchtscherm strijkt vier winteravonden neer op het Europapark, en je kijkt vanuit je eigen auto. Op het programma: Spider-Man: Brand New Day en Obsession op donderdag 10, The Nutcracker en Michael op vrijdag 11, Home Alone en Beauty and the Beast op zaterdag 12, en The Odyssey op zondag 13. Iedereen in de auto heeft een kaartje nodig: een gewoon kaartje kost €18 plus €1,35 servicekosten, inclusief een zakje chips, en met een VIP-kaartje (€37) sta je in de eerste twee rijen en krijg je een grotere snack. Kijk bij het boeken in welke taal de film is; Spider-Man is bijvoorbeeld Engels met Nederlandse ondertiteling. Kom 45 minuten van tevoren. Je hebt wel een auto nodig.' },
        url: 'https://www.cinair.eu/en'
    },
    {
        id: 'kerstmarkt-haren-2026',
        date: '2026-12-18',
        endDate: '2026-12-20',
        // Per ervaarharen.nl/event/kerstmarkt-haren (re-read 2 December 2026):
        // Friday 18 to Sunday 20 December, Friday 16:00 - 20:00, Saturday and
        // Sunday 11:00 - 17:00. On 21 November the page gave only the weekend;
        // the Friday evening has since been added. The municipal permit runs
        // 17 - 20 December because it includes the build-up day.
        startTime: '11:00',
        endTime: '17:00',
        hours: {
            '2026-12-18': ['16:00', '20:00']
        },
        title: { en: 'Haren Christmas market', nl: 'Kerstmarkt Haren' },
        location: { en: 'Around the Dorpskerk, Rijksstraatweg, Haren', nl: 'Rondom de Dorpskerk, Rijksstraatweg, Haren' },
        tip: { en: 'Haren\'s own Christmas market fills the square around the old village church for three days, with local shops and a handful of selected sellers offering gifts, festive fashion and good food. It opens on Friday evening from 16:00 to 20:00, then 11:00 to 17:00 on Saturday and Sunday. Sunday the 20th is also a shopping Sunday, so most of the shops in the village centre are open for last-minute presents. It is part of the WinterGoud programme, which makes it an easy pairing with the city\'s winter events. Haren is a short bike ride or bus ride south of the city.', nl: 'Haren heeft zijn eigen kerstmarkt, drie dagen lang rond de oude dorpskerk, waar Harense ondernemers en een aantal speciaal geselecteerde verkopers cadeaus, feestmode en lekker eten aanbieden. De markt is vrijdagavond open van 16.00 tot 20.00 uur, en zaterdag en zondag van 11.00 tot 17.00 uur. Zondag 20 december is ook koopzondag, dus de meeste winkels in het centrum zijn open voor de laatste cadeaus. De markt hoort bij het WinterGoud-programma en is dus goed te combineren met de winterse evenementen in de stad. Haren ligt een kort fiets- of busritje ten zuiden van de stad.' },
        url: 'https://www.ervaarharen.nl/event/kerstmarkt-haren/'
    },
    {
        id: 'schaatshuisplein-haren-2026',
        date: '2026-12-14',
        endDate: '2026-12-27',
        // Dates and hours per the city's WinterGoud programme page
        // (wintergoud.nl/programma/schaatshuisplein, read 5 December 2026),
        // which lists opening hours per day; the dates (14 - 27 December, The
        // Gym's Chris Hessels organising, curling competition 14 - 18 Dec,
        // disco skating on the 18th) also match the Groninger Ondernemers
        // Courant's report. The organiser's own "Schaatshuisplein 2026
        // Agenda" on instagram.com/schaatshuisplein (owner's screenshot, 6
        // December 2026) confirms 14 - 27 December, the curling competition
        // 14 - 18 Dec, disco skating on the 18th, a kids' Christmas film on
        // the 24th and "1ste en 2de kerstdag gewoon open"; it gives no hours.
        // The Visit Groningen listing's flat "13:00 - 21:00 daily" disagrees
        // with WinterGoud's per-day hours and is not used. The covered rink,
        // the €6 including skates and the free entry to the square come from
        // the Visit Groningen listing. Most days are 13:00 - 20:00; `hours`
        // carries the rest.
        startTime: '13:00',
        endTime: '20:00',
        hours: {
            '2026-12-14': ['18:00', '21:30'],
            '2026-12-15': ['18:00', '21:30'],
            '2026-12-16': ['14:00', '21:30'],
            '2026-12-17': ['18:00', '21:30'],
            '2026-12-18': ['14:00', '23:00'],
            '2026-12-24': ['13:00', '21:00'],
            '2026-12-25': ['13:00', '16:00'],
            '2026-12-26': ['13:00', '16:00'],
            '2026-12-27': ['13:00', '19:00']
        },
        free: true,
        title: { en: 'Schaatshuisplein: covered ice rink in Haren', nl: 'Het Schaatshuisplein' },
        location: { en: 'Raadhuisplein, Haren', nl: 'Raadhuisplein, Haren' },
        tip: { en: 'Over the Christmas fortnight, Haren\'s Raadhuisplein becomes a winter square with a small ice rink, and it is all covered, so rain and wind do not spoil it. Skating costs €6 including skate hire (bring gloves), and there are three curling lanes if you want to challenge friends or colleagues; a curling competition runs from the 14th to the 18th, and the 18th is a disco-skating night. Walking onto the square is free: there is an après-ski area with bars and warm drinks, and a little cinema showing children\'s films, with a Christmas film for kids on the 24th. It stays open on Christmas Day and Boxing Day. Hours change by the day: evenings only (18:00 to 21:30) on the 14th, 15th and 17th, from 14:00 on the 16th and 18th, mostly 13:00 to 20:00 after that, and shorter over Christmas, so check the WinterGoud page before you go.', nl: 'Rond de kerst wordt het Raadhuisplein in Haren twee weken lang een winterplein met een ijsbaantje, helemaal overdekt, dus regen en wind maken niet uit. Schaatsen kost €6 inclusief huurschaatsen (handschoenen niet vergeten), en op drie curlingbanen daag je vrienden of collega\'s uit; van 14 tot en met 18 december is er een curlingcompetitie en op de 18e discoschaatsen. Het plein op lopen is gratis: er is een après-skiplein met barretjes en warme drankjes, en een minibios met kinderfilms, op 24 december met een kerstfilm voor kinderen. Op eerste en tweede kerstdag is het gewoon open. De openingstijden wisselen per dag: op 14, 15 en 17 december alleen \'s avonds (18.00 tot 21.30 uur), op 16 en 18 december vanaf 14.00 uur, daarna meestal van 13.00 tot 20.00 uur en korter rond kerst, dus kijk voor je gaat even op de WinterGoud-pagina.' },
        url: 'https://wintergoud.nl/programma/schaatshuisplein'
    },
    {
        id: 'kidsfeest-kersttruibingo-haren-2026',
        date: '2026-12-12',
        // The organiser's "Schaatshuisplein 2026 Agenda" on
        // instagram.com/schaatshuisplein (owner's screenshot, 6 December 2026)
        // lists "Het Grootste Kidssneeuwfeest van Haren" and "De Foutste
        // Kersttrui Bingo van Haren", both on 12 December. RTV Noord's
        // WinterGoud overview (read 6 December 2026) and the WinterGoud
        // programme run them as one evening on the Raadhuisplein, 19:00 -
        // 21:00, with skating, bingo, a snow cannon, a DJ and popcorn. No price
        // is published, so `free` is left unset.
        startTime: '19:00',
        endTime: '21:00',
        kidFriendly: true,
        title: { en: 'Kids\' snow party and ugly Christmas jumper bingo, Haren', nl: 'Grootste Kidssneeuwfeest en Foutste Kersttrui Bingo van Haren' },
        location: { en: 'Raadhuisplein, Haren', nl: 'Raadhuisplein, Haren' },
        tip: { en: 'Two days before the Schaatshuisplein opens properly, the Raadhuisplein in Haren throws a winter evening for families: a snow cannon, a DJ, popcorn and skating for the kids, and bingo for the grown-ups, who are expected to turn up in their ugliest Christmas jumper. It runs from 19:00 to 21:00. Check the Schaatshuisplein Instagram for the latest details before you go.', nl: 'Twee dagen voordat het Schaatshuisplein echt opengaat, is het Raadhuisplein in Haren een avond lang een winterfeest voor gezinnen: een sneeuwkanon, een dj, popcorn en schaatsen voor de kinderen, en bingo voor de volwassenen, die in hun foutste kersttrui komen. Het duurt van 19.00 tot 21.00 uur. Kijk voor je gaat even op de Instagram van het Schaatshuisplein voor het laatste nieuws.' },
        url: 'https://www.instagram.com/schaatshuisplein/'
    },
    {
        id: 'snertwandeling-niehove-2026',
        date: '2026-12-27',
        startTime: '13:00',
        endTime: '17:00',
        title: { en: 'Pea soup walk in Niehove (Snertwandeling)', nl: 'Snertwandeling Niehove en Humsterland' },
        location: { en: 'Niehove church, Kerkstraat 1, Niehove', nl: 'Kerk Niehove, Kerkstraat 1, Niehove' },
        tip: { en: 'Close out the year the Dutch way: a guided 7.5 km winter walk around the mound village of Niehove and the former island of Humsterland, then a bowl of snert (thick pea soup, also vegetarian) and live music in the church. It costs €10, or €5 for children up to 12. Places are limited, so sign up on the website first. No dogs.', nl: 'Sluit het jaar af met een echte snertwandeling: met een gids loop je 7,5 km rond het wierdedorp Niehove en over het voormalige eiland Humsterland. Daarna warm je in de kerk op met een kop snert (ook vegetarisch) en livemuziek. Kosten: €10, kinderen tot 12 jaar €5. Het aantal plekken is beperkt, dus meld je vooraf aan via de website. Honden kunnen niet mee.' },
        url: 'https://www.groningerlandschap.nl/activiteiten/er-op-uit/snertwandeling-niehove-en-humsterland/'
    },
    {
        id: 'winterdoemiddag-reitdiep-2027',
        date: '2027-01-02',
        startTime: '14:00',
        endTime: '16:00',
        free: true,
        kidFriendly: true,
        title: { en: 'Winter craft afternoon for kids', nl: 'Winterdoemiddag voor kinderen' },
        location: { en: 'Reitdiep visitor centre, Wolddijk 103', nl: 'Bezoekerscentrum Reitdiep, Wolddijk 103' },
        tip: { en: 'A cosy afternoon of winter crafts at the Reitdiep visitor centre, just outside the city, for children aged 4 and up. Make something nice for yourself or a treat for the birds. It is free for children and adults, but sign up on the website first. No dogs.', nl: 'Een gezellige knutselmiddag rond het thema winter in Bezoekerscentrum Reitdiep, net buiten de stad, voor kinderen vanaf 4 jaar. Maak iets leuks voor jezelf of iets lekkers voor de vogels. Gratis voor kinderen en volwassenen, maar meld je wel even aan via de website. Honden kunnen niet mee.' },
        url: 'https://www.groningerlandschap.nl/activiteiten/jeugdactiviteiten/winterdoemiddag-4/'
    },
    {
        id: 'grensverhalen-bourtange-2027',
        date: '2027-01-16',
        startTime: '13:30',
        endTime: '15:30',
        title: { en: 'Border stories walk in Bourtange', nl: 'Wandeling: grensverhalen van Bourtange' },
        location: { en: 'Museum Terra Mora, Bourtange', nl: 'Museum Terra Mora, Bourtange' },
        tip: { en: 'Bourtange is the star-shaped fortress right on the German border, and this walk of 8 to 9 km goes looking for that border. Guides from Het Groninger Landschap take you past old boundary stones, including the Bentheimer stone from 1784, and partly through Germany, so bring ID and sturdy shoes. It costs €6 for adults and is free for children up to 12. Sign up on the website first.', nl: 'Bourtange ligt pal aan de Duitse grens, en tijdens deze wandeling van 8 à 9 kilometer ga je naar die grens op zoek. Met gidsen van Het Groninger Landschap loop je langs oude grenspalen, waaronder de Bentheimer grenspaal uit 1784, en voor een deel door Duitsland. Neem dus je ID mee en trek stevige schoenen aan. Volwassenen betalen €6, kinderen tot 12 jaar lopen gratis mee. Meld je vooraf aan via de website.' },
        url: 'https://www.groningerlandschap.nl/activiteiten/er-op-uit/ontdek-de-grensverhalen-van-bourtange-2/'
    },
    {
        id: 'ontwaken-met-de-ganzen-2027',
        date: '2027-01-24',
        // Read on the organiser's page on 30 December 2026: 14 places left.
        startTime: '07:30',
        endTime: '09:00',
        title: { en: 'Waking up with the geese', nl: 'Ontwaken met de ganzen' },
        location: { en: 'Tunnel at the Waterhuizerweg (Dr. E.H. Ebelsweg/Polderpad), cycle junction 78', nl: 'Tunneltje Waterhuizerweg (Dr. E.H. Ebelsweg/Polderpad), fietsknooppunt 78' },
        tip: { en: 'Just before sunrise the geese that sleep on the marshes around the Zuidlaardermeer take off in great numbers to go and feed. With Het Groninger Landschap you cycle 7 km and walk a short stretch to be there when it happens. Dress warmly and bring binoculars. It costs €6 for adults and is free for children up to 12. Places are limited, so sign up on the website, and note that it is called off if it freezes.', nl: 'Kort voor zonsopgang stijgen de ganzen die in de rietmoerassen bij het Zuidlaardermeer slapen massaal op om te gaan eten. Met Het Groninger Landschap fiets je 7 kilometer en loop je een klein stukje om daarbij te zijn. Kleed je warm aan en neem een verrekijker mee. Volwassenen betalen €6, kinderen tot 12 jaar gaan gratis mee. Er is beperkt plek, dus meld je aan via de website. Als het vriest, gaat de tocht niet door.' },
        url: 'https://www.groningerlandschap.nl/activiteiten/er-op-uit/ontwaken-met-de-ganzen-2/'
    },
    {
        id: 'vogelvoer-maken-reitdiep-2027',
        date: '2027-01-24',
        startTime: '14:00',
        endTime: '16:00',
        free: true,
        kidFriendly: true,
        title: { en: 'Make bird food for the winter', nl: 'Vogelvoer maken' },
        location: { en: 'Bezoekerscentrum Reitdiep, Wolddijk 103, Groningen', nl: 'Bezoekerscentrum Reitdiep, Wolddijk 103, Groningen' },
        tip: { en: 'Birds have a hard time finding food in the cold months, so children aged 4 and up can make them something tasty at the Reitdiep visitor centre, and learn a bit about the birds around their own home. Everything they make goes home with them. It is free, but sign up on the website first. No dogs.', nl: 'In de koude maanden vinden vogels maar moeilijk genoeg te eten. In Bezoekerscentrum Reitdiep maken kinderen vanaf 4 jaar iets lekkers voor ze, en leren ze meteen wat over de vogels in hun eigen buurt. Alles wat ze maken, mag mee naar huis. Gratis, maar meld je wel even aan via de website. Honden kunnen niet mee.' },
        url: 'https://www.groningerlandschap.nl/activiteiten/jeugdactiviteiten/vogelvoer-maken-3/'
    },
    {
        id: 'vogels-kijken-kinderen-reitdiep-2027',
        date: '2027-03-20',
        startTime: '14:00',
        endTime: '15:30',
        free: true,
        kidFriendly: true,
        title: { en: 'Birdwatching for kids at the Reitdiep', nl: 'Vogels kijken voor kinderen bij het Reitdiep' },
        location: { en: 'Bezoekerscentrum Reitdiep, Wolddijk 103, Groningen', nl: 'Bezoekerscentrum Reitdiep, Wolddijk 103, Groningen' },
        tip: { en: 'In spring the meadow birds come back to breed, and the fields around the Reitdiep visitor centre are kept wet and mown less for them. Children aged 8 and up head out with real binoculars to spot them, and can borrow a pair there. Wear wellies or waterproof shoes. It is free, but sign up on the website first.', nl: 'In het voorjaar komen de weidevogels terug om te broeden, en de weilanden rond Bezoekerscentrum Reitdiep blijven speciaal voor hen langer nat en worden minder gemaaid. Kinderen vanaf 8 jaar gaan er met een echte verrekijker naar op zoek; heb je er geen, dan kun je er een lenen. Trek laarzen of waterdichte schoenen aan. Gratis, maar meld je wel even aan via de website.' },
        url: 'https://www.groningerlandschap.nl/activiteiten/jeugdactiviteiten/vogels-kijken-voor-kinderen-3/'
    },
    {
        id: 'nacht-van-de-nacht-dollard-2027',
        date: '2027-10-30',
        startTime: '19:30',
        endTime: '22:00',
        free: true,
        title: { en: 'Night of the Night at the Dollard', nl: 'Nacht van de Nacht bij de Dollard' },
        location: { en: 'Bezoekerscentrum Dollard, Dallingeweersterweg 30, Termunten', nl: 'Bezoekerscentrum Dollard, Dallingeweersterweg 30, Termunten' },
        tip: { en: 'The Nacht van de Nacht celebrates the dark, and the Dollard coast is a good place to find it. Guides explain how your eyes adapt and which stars you can see, then you walk without a torch through the reeds of polder Breebaart to the sea dike and back past the old bunkers, perhaps with bats overhead. Afterwards there is time for a warm drink. It is free, but sign up on the website first. No dogs.', nl: 'De Nacht van de Nacht draait om het donker, en dat vind je aan de Dollard volop. Gidsen vertellen hoe je ogen wennen en welke sterren je kunt zien. Daarna loop je zonder zaklamp door het riet van polder Breebaart naar de Dollarddijk en langs de bunkers terug, met wie weet een paar vleermuizen boven je hoofd. Na afloop kun je napraten met iets warms erbij. Gratis, maar meld je wel even aan via de website. Honden kunnen niet mee.' },
        url: 'https://www.groningerlandschap.nl/activiteiten/er-op-uit/beleef-de-nacht-van-de-nacht-bij-de-dollard/'
    },
    {
        id: 'tuinvogelwandeling-hortus-2027',
        date: '2027-01-30',
        startTime: '11:15',
        endTime: '12:45',
        title: { en: 'Garden bird walk at the Hortus', nl: 'Tuinvogelwandeling in de Hortus' },
        location: { en: 'Hortus Botanicus Haren, Kerklaan 34', nl: 'Hortus Botanicus Haren, Kerklaan 34' },
        tip: { en: 'On the last weekend of January people all over the Netherlands count the birds in their garden for the Nationale Tuinvogeltelling. Two bird experts help you warm up for it on a walk through the Hortus, looking for tits, finches and robins, and with luck a green woodpecker or a hawfinch. Beginners are welcome. It costs €8.50 including entry, and you have to sign up in advance. Bring binoculars if you have them.', nl: 'In het laatste weekend van januari telt heel Nederland de vogels in de tuin voor de Nationale Tuinvogeltelling. In de Hortus kom je alvast in de stemming: met twee vogelkenners ga je op zoek naar mezen, vinken en roodborsten, en met wat geluk een groene specht of een appelvink. Ook leuk als je nog weinig van vogels weet. Kosten: €8,50, inclusief entree. Aanmelden is verplicht. Neem een verrekijker mee als je die hebt.' },
        url: 'https://www.hortusharen.nl/agenda/tuinvogelwandeling/'
    },
    {
        id: 'winterlicht-hortus-2027',
        date: '2027-02-13',
        endDate: '2027-02-14',
        // Per www.hortusharen.nl/winterlicht (read 23 December 2026): "eerste
        // editie", 17:00 - 21:30 both evenings, entry by time slot. Tickets
        // were not on sale yet and no price was published.
        startTime: '17:00',
        endTime: '21:30',
        title: { en: 'Winterlicht: evening light walk at the Hortus', nl: 'Winterlicht: avondwandeling in de Hortus' },
        location: { en: 'Hortus Botanicus Haren, Kerklaan 34', nl: 'Hortus Botanicus Haren, Kerklaan 34' },
        tip: { en: 'Over Valentine\'s weekend the botanical garden in Haren opens after dark for the first Winterlicht, from 17:00 to 21:30 both evenings. You get a glühwein or hot chocolate at the gate, then follow a lit route past light art, live music and storytelling, with love tea in the Chinese teahouse and a mobile planetarium. Children can decorate biscuits. Entry is by time slot, so check the website for tickets before you go.', nl: 'In het Valentijnsweekend gaat de Hortus in Haren na zonsondergang open voor de allereerste Winterlicht, beide avonden van 17.00 tot 21.30 uur. Bij de ingang krijg je glühwein of warme chocolademelk, daarna wandel je langs lichtkunst, livemuziek en verhalen, met liefdesthee in het Chinese theehuis en een mobiel planetarium. Kinderen kunnen koekjes versieren. Je komt binnen in een tijdslot, dus kijk vooraf op de website voor kaarten.' },
        url: 'https://www.hortusharen.nl/winterlicht'
    },
    {
        id: 'grensverhalen-bourtange-2027-02-21',
        date: '2027-02-21',
        startTime: '13:30',
        endTime: '15:30',
        title: { en: 'Border stories walk in Bourtange', nl: 'Wandeling: grensverhalen van Bourtange' },
        location: { en: 'Museum Terra Mora, Bourtange', nl: 'Museum Terra Mora, Bourtange' },
        tip: { en: 'Bourtange is the star-shaped fortress right on the German border, and this walk of 8 to 9 km goes looking for that border. Guides from Het Groninger Landschap take you past old boundary stones, including the Bentheimer stone from 1784, and partly through Germany, so bring ID and sturdy shoes. It costs €6 for adults and is free for children up to 12. Sign up on the website first.', nl: 'Bourtange ligt pal aan de Duitse grens, en tijdens deze wandeling van 8 à 9 kilometer ga je naar die grens op zoek. Met gidsen van Het Groninger Landschap loop je langs oude grenspalen, waaronder de Bentheimer grenspaal uit 1784, en voor een deel door Duitsland. Neem dus je ID mee en trek stevige schoenen aan. Volwassenen betalen €6, kinderen tot 12 jaar lopen gratis mee. Meld je vooraf aan via de website.' },
        url: 'https://www.groningerlandschap.nl/activiteiten/er-op-uit/ontdek-de-grensverhalen-van-bourtange-2/'
    },
    {
        id: 'vogels-kijken-kinderen-reitdiep-2027-04-11',
        date: '2027-04-11',
        startTime: '14:00',
        endTime: '15:30',
        free: true,
        kidFriendly: true,
        title: { en: 'Birdwatching for kids at the Reitdiep', nl: 'Vogels kijken voor kinderen bij het Reitdiep' },
        location: { en: 'Bezoekerscentrum Reitdiep, Wolddijk 103, Groningen', nl: 'Bezoekerscentrum Reitdiep, Wolddijk 103, Groningen' },
        tip: { en: 'In spring the meadow birds come back to breed, and the fields around the Reitdiep visitor centre are kept wet and mown less for them. Children aged 8 and up head out with real binoculars to spot them, and can borrow a pair there. Wear wellies or waterproof shoes. It is free, but sign up on the website first.', nl: 'In het voorjaar komen de weidevogels terug om te broeden, en de weilanden rond Bezoekerscentrum Reitdiep blijven speciaal voor hen langer nat en worden minder gemaaid. Kinderen vanaf 8 jaar gaan er met een echte verrekijker naar op zoek; heb je er geen, dan kun je er een lenen. Trek laarzen of waterdichte schoenen aan. Gratis, maar meld je wel even aan via de website.' },
        url: 'https://www.groningerlandschap.nl/activiteiten/jeugdactiviteiten/vogels-kijken-voor-kinderen-3/'
    },
    {
        id: 'hortus-plantenmarkt-2027',
        date: '2027-05-02',
        // Per www.hortusharen.nl/agenda/plantenmarkt-hortus-botanicus-haren
        // (read 2 December 2026): Sunday 2 May 2027, 10:00 - 16:00; adults
        // €7.50, ages 6 - 17 €4, up to 5 free, Stadjerspas €2.50. A yearly
        // market on a spring Sunday, so it floats: never mark it annual.
        startTime: '10:00',
        endTime: '16:00',
        title: { en: 'Hortus Plant Market', nl: 'Hortus Plantenmarkt' },
        location: { en: 'Hortus Botanicus Haren, Kerklaan 34, Haren', nl: 'Hortus Botanicus Haren, Kerklaan 34, Haren' },
        tip: { en: 'The yearly plant market at the Hortus in Haren is where gardeners in the north kick off the season: growers from the region sell plants, shrubs and trees, and plant societies and organisations are on hand with advice on planting and biodiversity. There are activities for children and food and drink, and the garden itself is open, so you can wander through the Chinese garden while you are there. Entry is €7.50 for adults, €4 for ages 6 to 17, free up to 5, and €2.50 with a Stadjerspas. Bring a bag or a bike crate for whatever you buy.', nl: 'De jaarlijkse plantenmarkt in de Hortus in Haren is voor veel tuinliefhebbers in het noorden de start van het tuinseizoen: kwekers uit de regio verkopen planten, heesters en bomen, en plantenverenigingen en organisaties geven advies over beplanting en biodiversiteit. Er is wat te doen voor kinderen, er is eten en drinken, en de Hortus zelf is open, dus je loopt meteen even door de Chinese Tuin. Toegang €7,50 voor volwassenen, €4 voor 6 tot en met 17 jaar, gratis tot en met 5 jaar en €2,50 met de Stadjerspas. Neem een tas of fietskrat mee voor je aankopen.' },
        url: 'https://www.hortusharen.nl/agenda/plantenmarkt-hortus-botanicus-haren/'
    },
    {
        id: 'sinterklaasfestival-haren-2026',
        date: '2026-11-28',
        // Per ervaarharen.nl/event/sinterklaas-festival-haren (read 22 November
        // 2026): 10:00 - 16:00, free games, free Meet & Greet tickets while
        // they last, handed out from 9:30 in front of the Dorpskerk.
        startTime: '10:00',
        endTime: '16:00',
        free: true,
        kidFriendly: true,
        title: { en: 'Sinterklaas Festival Haren', nl: 'Sinterklaasfestival Haren' },
        location: { en: 'Dorpskerk and village centre, Haren', nl: 'Dorpskerk en centrum, Haren' },
        tip: { en: 'A week after his arrival in Haren, Sinterklaas sets up a temporary study in the old Dorpskerk, and the Pieten run free games all through the village centre from 10:00 to 16:00. Children can meet Sinterklaas and the Hoofdpiet in person: the Meet & Greet tickets are free but limited, handed out from 9:30 in front of the church, so pick up a time slot in the morning even if you plan to come back later. At 12:00 and 14:30 Sint and the Hoofdpiet step outside to chat with the children. Haren is a short bike or bus ride south of the city.', nl: 'Een week na zijn intocht in Haren richt Sinterklaas een tijdelijke werkkamer in de Dorpskerk in, en de Pieten organiseren van 10.00 tot 16.00 uur gratis spelletjes in het hele centrum. Kinderen kunnen Sinterklaas en de Hoofdpiet ook echt ontmoeten: de kaartjes voor de Meet & Greet zijn gratis, maar op = op, en worden vanaf 9.30 uur voor de kerk uitgedeeld. Haal dus \'s ochtends al een tijdslot, ook als je pas later op de dag wilt komen. Om 12.00 en 14.30 uur komen Sint en de Hoofdpiet even naar buiten om met de kinderen te praten. Haren ligt een kort fiets- of busritje ten zuiden van de stad.' },
        url: 'https://www.ervaarharen.nl/event/sinterklaas-festival-haren/'
    },
    {
        id: 'kerstmarkt-piccardthof-2026',
        date: '2026-12-12',
        // Date and hours confirmed on the organiser's own page on piccardthof.nl
        // (ATV Piccardthof, "onze 3e Magische Kerstmarkt": Saturday 12 December,
        // 16.00 - 20.00), from the owner's screenshot on 22 November 2026; the
        // host is refused by the egress proxy. "Gratis" is the Visit Groningen
        // listing's, which stays the url because the exact page path is unknown.
        startTime: '16:00',
        endTime: '20:00',
        free: true,
        title: { en: 'Magical Christmas market at the Piccardthof', nl: 'Magische Kerstmarkt Piccardthof' },
        location: { en: 'ATV Piccardthof allotment gardens, Schweitzerlaan 14', nl: 'Volkstuinencomplex ATV Piccardthof, Schweitzerlaan 14' },
        tip: { en: 'For one evening the Piccardthof, a big allotment-garden complex on the west side of the city, lights up its garden paths for a small Christmas market with live music. Expect glühwein and hot chocolate, food and treats, stalls full of (Christmas) gifts, Christmas trees for sale, a chat with Father Christmas, and Christmas decorations for the children to make. Free to get in, Saturday 16:00 to 20:00.', nl: 'Eén avond lang zijn de tuinpaden van de Piccardthof, het grote volkstuinencomplex aan de westkant van de stad, sfeervol verlicht voor een kleine kerstmarkt met livemuziek. Er is glühwein en chocomelk, lekker eten, kraampjes vol (kerst)cadeaus, een kerstbomenverkoop en een praatje met de kerstman, en kinderen kunnen er kerststukjes maken. De toegang is gratis, zaterdag van 16.00 tot 20.00 uur.' },
        url: 'https://www.visitgroningen.nl/nl/doen/uitgaan/4003117993/magische-kerstmarkt-piccardthof'
    },
    // Kerstmarkt Bourtange: three separate weekends, so one entry per weekend
    // (a single 5 - 20 December span would show it as open on the weekdays in
    // between). Per bourtange.nl/events/kerstmarkt (read 22 November 2026):
    // 5, 6, 12, 13, 19 and 20 December 2026, Saturday 11:00 - 21:00, Sunday
    // 11:00 - 18:00, €4.50 in advance or €5 at the gate from age 6, under-6s
    // and parking free, no dogs. Visit Groningen lists 11:00 - 18:00 on the
    // Saturdays too; the organiser's longer Saturday hours are used here.
    // The tips' lights, lit trees on the ramparts, nearly 100 stalls, choirs
    // and street theatre are from the same organiser page.
    // kidFriendly is the repo owner's call (PR #300, 4 December 2026), from taking
    // their own children the year before. The organiser page only says it is for
    // "gezinnen" and lets under-6s in free, so a refresh run should not remove the
    // flag for lack of a kids-specific line on that page.
    {
        id: 'kerstmarkt-bourtange-2026-12-05',
        kidFriendly: true,
        date: '2026-12-05',
        endDate: '2026-12-06',
        hours: {
            '2026-12-05': ['11:00', '21:00'],
            '2026-12-06': ['11:00', '18:00']
        },
        title: { en: 'Christmas market in Vesting Bourtange', nl: 'Kerstmarkt Vesting Bourtange' },
        location: { en: 'Vesting Bourtange, Westerwolde', nl: 'Vesting Bourtange, Westerwolde' },
        tip: { en: 'The star fort of Bourtange is lit up with thousands of lights and dozens of Christmas trees on its ramparts, and nearly 100 stalls spread over its squares and bastions, with choirs, street theatre and plenty of glühwein. Saturdays run until 21:00, and the evening, once it is dark, is when it is at its best; Sundays close at 18:00. Entry is €4.50 online or €5 at the gate from age 6, under-6s are free, parking is free, and dogs are not allowed. This is the first of three weekends.', nl: 'De vesting Bourtange baadt in duizenden lichtjes, met tientallen verlichte kerstbomen op de wallen en bijna honderd kramen verspreid over de pleinen en bastions, plus koren, straattheater en natuurlijk glühwein. Op zaterdag is de markt open tot 21.00 uur, en juist als het donker wordt is het op zijn mooist; op zondag sluit hij om 18.00 uur. Entree is €4,50 online of €5 aan de kassa vanaf 6 jaar, kinderen tot 6 jaar en parkeren zijn gratis, en honden mogen niet mee. Dit is het eerste van drie weekenden.' },
        url: 'https://www.bourtange.nl/events/kerstmarkt/'
    },
    {
        id: 'kerstmarkt-bourtange-2026-12-12',
        kidFriendly: true,
        date: '2026-12-12',
        endDate: '2026-12-13',
        hours: {
            '2026-12-12': ['11:00', '21:00'],
            '2026-12-13': ['11:00', '18:00']
        },
        title: { en: 'Christmas market in Vesting Bourtange', nl: 'Kerstmarkt Vesting Bourtange' },
        location: { en: 'Vesting Bourtange, Westerwolde', nl: 'Vesting Bourtange, Westerwolde' },
        tip: { en: 'The star fort of Bourtange is lit up with thousands of lights and dozens of Christmas trees on its ramparts, and nearly 100 stalls spread over its squares and bastions, with choirs, street theatre and plenty of glühwein. Saturdays run until 21:00, and the evening, once it is dark, is when it is at its best; Sundays close at 18:00. Entry is €4.50 online or €5 at the gate from age 6, under-6s are free, parking is free, and dogs are not allowed. This is the second of three weekends.', nl: 'De vesting Bourtange baadt in duizenden lichtjes, met tientallen verlichte kerstbomen op de wallen en bijna honderd kramen verspreid over de pleinen en bastions, plus koren, straattheater en natuurlijk glühwein. Op zaterdag is de markt open tot 21.00 uur, en juist als het donker wordt is het op zijn mooist; op zondag sluit hij om 18.00 uur. Entree is €4,50 online of €5 aan de kassa vanaf 6 jaar, kinderen tot 6 jaar en parkeren zijn gratis, en honden mogen niet mee. Dit is het tweede van drie weekenden.' },
        url: 'https://www.bourtange.nl/events/kerstmarkt/'
    },
    {
        id: 'kerstmarkt-bourtange-2026-12-19',
        kidFriendly: true,
        date: '2026-12-19',
        endDate: '2026-12-20',
        hours: {
            '2026-12-19': ['11:00', '21:00'],
            '2026-12-20': ['11:00', '18:00']
        },
        title: { en: 'Christmas market in Vesting Bourtange', nl: 'Kerstmarkt Vesting Bourtange' },
        location: { en: 'Vesting Bourtange, Westerwolde', nl: 'Vesting Bourtange, Westerwolde' },
        tip: { en: 'The star fort of Bourtange is lit up with thousands of lights and dozens of Christmas trees on its ramparts, and nearly 100 stalls spread over its squares and bastions, with choirs, street theatre and plenty of glühwein. Saturdays run until 21:00, and the evening, once it is dark, is when it is at its best; Sundays close at 18:00. Entry is €4.50 online or €5 at the gate from age 6, under-6s are free, parking is free, and dogs are not allowed. This is the last of three weekends.', nl: 'De vesting Bourtange baadt in duizenden lichtjes, met tientallen verlichte kerstbomen op de wallen en bijna honderd kramen verspreid over de pleinen en bastions, plus koren, straattheater en natuurlijk glühwein. Op zaterdag is de markt open tot 21.00 uur, en juist als het donker wordt is het op zijn mooist; op zondag sluit hij om 18.00 uur. Entree is €4,50 online of €5 aan de kassa vanaf 6 jaar, kinderen tot 6 jaar en parkeren zijn gratis, en honden mogen niet mee. Dit is het laatste van drie weekenden.' },
        url: 'https://www.bourtange.nl/events/kerstmarkt/'
    },
    {
        id: 'zweedse-kerstmarkt-2026',
        date: '2026-12-12',
        endDate: '2026-12-13',
        // Per zweedsekerstmarkt.nl, /praktische-informatie/ and /reisinformatie/
        // (read 2 December 2026): Saturday 12 and Sunday 13 December, 10:00 -
        // 17:00, €10, under-12s free, dogs on a lead allowed, the quietest time
        // is from about 14:00, parking at the factory is limited and closes
        // after 17:00, free shuttle bus from P+R Hoogkerk, bus 8 to Atoomweg.
        startTime: '10:00',
        endTime: '17:00',
        title: { en: 'Swedish Christmas market (Zweedse Kerstmarkt)', nl: 'Zweedse Kerstmarkt' },
        location: { en: 'Oude Suikerfabriek, Suikerlaan 10', nl: 'Oude Suikerfabriek, Suikerlaan 10' },
        tip: { en: 'For one weekend the old sugar factory on the west side of the city becomes the biggest indoor Christmas market in the north: more than 100 pop-up shops selling Scandinavian, natural and handmade things, with glögg and Swedish treats, Christmas choirs and live music, four big seating areas, and workshops and activities for children. It is open 10:00 to 17:00 on both days. Entry is €10 and under-12s go free. An online ticket guarantees you get in, while sales at the door stop once it is full. Mornings are busiest; the organisers say it gets quieter from about 14:00. Parking at the factory is limited and closes after 17:00, so cycle, take bus 8 to the Atoomweg stop and walk over the Bietenbrug, or park at P+R Hoogkerk and take the free shuttle bus. Dogs on a lead are welcome.', nl: 'Eén weekend lang is de Oude Suikerfabriek aan de westkant van de stad de grootste overdekte kerstmarkt van het Noorden: ruim honderd pop-up shops met Scandinavische, natuurlijke en handgemaakte spullen, plus glögg en Zweedse lekkernijen, kerstkoren en livemuziek, vier grote terrassen en workshops en activiteiten voor kinderen. De markt is beide dagen open van 10.00 tot 17.00 uur. De entree is €10, kinderen tot 12 jaar mogen gratis mee. Met een online ticket kom je gegarandeerd binnen; aan de deur stopt de verkoop zodra het vol is. \'s Ochtends is het het drukst, en volgens de organisatie wordt het vanaf een uur of twee rustiger. Parkeren bij de fabriek kan maar beperkt en de terreinen sluiten na 17.00 uur, dus kom op de fiets, neem bus 8 naar halte Atoomweg en loop over de Bietenbrug, of parkeer op P+R Hoogkerk en pak de gratis pendelbus. Honden zijn welkom, aangelijnd.' },
        url: 'https://www.zweedsekerstmarkt.nl/',
        // De Suiker Events, Suikerlaan 10: OpenStreetMap's events-venue node
        // (53.21023, 6.53761) and the Visit Groningen listing's geo (53.210544,
        // 6.537795) agree to within ~40m, so the centre sits between them. The
        // walk-in route the organiser describes, from Energieweg 9 over the
        // Bietenbrug, starts ~200m north; 400m covers it and the factory with
        // margin for a weak fix indoors, since the point is not yet tapped on site.
        // It also reaches the new Suikerzijde homes nearby, which is acceptable:
        // the badge was never proof.
        checkIn: { coords: [53.2104, 6.5377], radius: 400 },
        badge: {
            icon: '🐎',
            title: { en: 'God Jul, Groningen', nl: 'God Jul, Groningen' },
            desc: {
                en: 'Checked in at the Swedish Christmas market in the old sugar factory!',
                nl: 'Ingecheckt op de Zweedse Kerstmarkt in de Oude Suikerfabriek!'
            }
        }
    },
    {
        id: 'kerstmarkt-tolbert-2026',
        date: '2026-12-12',
        endDate: '2026-12-13',
        // Hours from the organiser's own poster, posted by Stichting Volksvermaken
        // Tolbert on its Facebook page on 15 November 2026 (read 2 December 2026):
        // Saturday 12 December 12:00 - 21:00, Sunday 13 December 11:00 - 17:00,
        // HJC Manege, Christmas tree sale. The 21st edition, the live music and
        // free entry are from the same post's text as reproduced on the Visit
        // Groningen listing. volksvermakentolbert.nl serves an untrusted TLS
        // certificate, so the listing is the url.
        hours: {
            '2026-12-12': ['12:00', '21:00'],
            '2026-12-13': ['11:00', '17:00']
        },
        free: true,
        title: { en: 'Tolbert Christmas market', nl: 'Kerstmarkt Tolbert' },
        location: { en: 'HJC Manege, Hoofdstraat 53, Tolbert', nl: 'HJC Manege, Hoofdstraat 53, Tolbert' },
        tip: { en: 'For the 21st year, Tolbert\'s village events foundation turns the HJC riding hall into a covered Christmas market, with a few dozen stalls of Christmas decorations and gifts, and Christmas trees for sale. There is live music on both afternoons: Bert Solo on Saturday and Nelleke Honning on Sunday. Entry is free. Saturday runs from 12:00 until 21:00, Sunday from 11:00 to 17:00. Tolbert is a village in the Westerkwartier, west of the city near Leek.', nl: 'Voor de 21e keer tovert Stichting Volksvermaken Tolbert de HJC Manege om tot een overdekte kerstmarkt, met enkele tientallen standhouders vol kerstartikelen en cadeaus, en een kerstbomenverkoop. Beide middagen is er livemuziek: zaterdag van Bert Solo en zondag van Nelleke Honning. De toegang is gratis. Zaterdag ben je welkom van 12.00 tot 21.00 uur, zondag van 11.00 tot 17.00 uur. Tolbert is een dorp in het Westerkwartier, ten westen van de stad bij Leek.' },
        url: 'https://www.visitgroningen.nl/nl/doen/uitgaan/1218361352/kerstmarkt-tolbert-1'
    },
    {
        id: 'kerstmarkt-winterfestival-scheemda-2026',
        date: '2026-12-19',
        endDate: '2026-12-20',
        // Per the organiser's own site, suikermarkten.nl (read 3 December 2026):
        // "Kerstmarkt 19&20 december (De Toekomst Scheemda)", 10:00 - 18:00,
        // tickets at the door, free parking, Fabriek De Toekomst,
        // Scheemdermeersterweg 37. The organiser's press release in Westerwolde
        // Actueel (1 December 2026) gives the same dates, hours and address.
        // Visit Groningen's listing says Toekomstkade 1; the organiser's address
        // is used. The site's entry price line is ambiguous for children and may
        // be the summer market's, so no price is stated.
        startTime: '10:00',
        endTime: '18:00',
        title: { en: 'Christmas market & Winter Festival in Scheemda', nl: 'Kerstmarkt Winterfestival Scheemda' },
        location: { en: 'Fabriek De Toekomst, Scheemdermeersterweg 37, Scheemda', nl: 'Fabriek De Toekomst, Scheemdermeersterweg 37, Scheemda' },
        tip: { en: 'The people behind the Suikermarkt put on a winter edition in De Toekomst, the old strawboard factory in Scheemda, which fills up with lights and market stalls for a weekend, indoors and out of the wind and rain. Browse for candles, jewellery, chocolate, Christmas jumpers, woollen socks, baubles and more, warm up with glühwein in the brown café or on the stove benches, and eat from the food trucks, from BBQ and bratwurst to wraps and poffertjes. It is open 10:00 to 18:00 on both days, tickets are sold at the door, and parking is free. Scheemda is in Oldambt, east of the city, and the factory sits right by the A7.', nl: 'De makers van de Suikermarkt organiseren een winterse editie in De Toekomst, de oude strokartonfabriek in Scheemda, die een weekend lang vol lichtjes en marktkramen staat, binnen en beschermd tegen wind en regen. Struin langs kramen met kaarsen, sieraden, chocolade, kersttruien, wollen sokken, kerstballen en nog veel meer, warm op met glühwein in het bruine café of op de kachelbanken, en eet iets bij de foodtrucks, van BBQ en bratwurst tot wraps en poffertjes. De markt is beide dagen open van 10.00 tot 18.00 uur, kaarten koop je aan de deur en parkeren is gratis. Scheemda ligt in Oldambt, ten oosten van de stad, en de fabriek ligt direct aan de A7.' },
        url: 'https://www.suikermarkten.nl/'
    },
    {
        id: 'winterkerstfair-veendam-2026',
        date: '2026-12-19',
        endDate: '2026-12-20',
        // Dates from the organiser, Centrum Veendam: its "Evenementen 2026" page
        // (centrumveendam.nl/home-v2/, read 2 December 2026) lists "Ven van
        // Dickens, 19 december, 20 december". No opening hours are published
        // there or on the Visit Groningen listing, so none are set. The Dickens
        // characters, carriages, ice rink and stalls are from Visit Groningen's
        // own post of 2 December 2026.
        title: { en: 'Winter Christmas fair & Dickens festival in Veendam', nl: 'Winterkerstfair & Dickens Festival Veendam' },
        location: { en: 'Town centre and Veenlustplein, Veendam', nl: 'Centrum en Veenlustplein, Veendam' },
        tip: { en: 'Veendam\'s town centre turns into a winter fair for a weekend, together with its Dickens festival: more than fifty characters from Dickens\'s stories in costume, horse-drawn carriages, an ice rink, and winter market stalls all through the centre. The opening hours have not been published yet, so check Centrum Veendam\'s socials before you set off. Veendam is south-east of the city, past Hoogezand.', nl: 'Het centrum van Veendam verandert een weekend lang in een winterse fair, samen met het Dickens Festival: ruim vijftig Dickensfiguren in kostuum, koetsjes, een kunstijsbaan en winterse kramen door het hele centrum. De openingstijden zijn nog niet bekend, dus kijk even op de socials van Centrum Veendam voordat je gaat. Veendam ligt ten zuidoosten van de stad, voorbij Hoogezand.' },
        url: 'https://www.visitgroningen.nl/nl/doen/uitgaan/3829469500/wintermarkt-dickens-festival'
    },
    // Night of the DinoLights: three separate pairs of evenings, so one entry per
    // pair (a single 11 - 28 December span would show it as open on the days in
    // between). Per dinoparklandgoedtenaxx.nl/night-of-the-dinolights (read
    // 4 December 2026): 11, 12, 19, 20, 27 and 28 December 2026, 17:00 - 22:00,
    // light trail through the park and the Dinobos, food square, children aged 0
    // and 1 free, free parking. No ticket price is published on that page (sales
    // run through parktickets.dinoparklandgoedtenaxx.nl), so none is stated. Not
    // marked kidFriendly: the page pitches it as an evening out for everyone
    // rather than as an activity aimed at children.
    {
        id: 'night-of-the-dinolights-2026-12-11',
        date: '2026-12-11',
        endDate: '2026-12-12',
        startTime: '17:00',
        endTime: '22:00',
        title: { en: 'Night of the DinoLights', nl: 'Night of the DinoLights' },
        location: { en: 'Dinopark & Landgoed Tenaxx, Borgesiusweg 1, Wedde', nl: 'Dinopark & Landgoed Tenaxx, Borgesiusweg 1, Wedde' },
        tip: { en: 'After dark the dinosaur park in Wedde lights up: a walking trail through the park and the Dinobos past illuminated trees, light installations and life-size dinosaurs that look very different at night. There is a food square with hot drinks and snacks before and after the walk. Open 17:00 to 22:00; children aged 0 and 1 go free and parking is free, and tickets are sold online. Wedde is in Westerwolde, in the south-east of the province. This is the first of three pairs of evenings.', nl: 'Als het donker wordt, gaat het dinopark in Wedde aan: een wandelroute door het park en het Dinobos langs verlichte bomen, lichtobjecten en levensgrote dinosaurussen die er \'s avonds heel anders uitzien. Voor en na de wandeling is er een foodplein met warme drankjes en hapjes. Open van 17.00 tot 22.00 uur; kinderen van 0 en 1 jaar zijn gratis, parkeren ook, en kaarten koop je online. Wedde ligt in Westerwolde, in het zuidoosten van de provincie. Dit is de eerste van drie avondenparen.' },
        url: 'https://www.dinoparklandgoedtenaxx.nl/night-of-the-dinolights'
    },
    {
        id: 'night-of-the-dinolights-2026-12-19',
        date: '2026-12-19',
        endDate: '2026-12-20',
        startTime: '17:00',
        endTime: '22:00',
        title: { en: 'Night of the DinoLights', nl: 'Night of the DinoLights' },
        location: { en: 'Dinopark & Landgoed Tenaxx, Borgesiusweg 1, Wedde', nl: 'Dinopark & Landgoed Tenaxx, Borgesiusweg 1, Wedde' },
        tip: { en: 'After dark the dinosaur park in Wedde lights up: a walking trail through the park and the Dinobos past illuminated trees, light installations and life-size dinosaurs that look very different at night. There is a food square with hot drinks and snacks before and after the walk. Open 17:00 to 22:00; children aged 0 and 1 go free and parking is free, and tickets are sold online. Wedde is in Westerwolde, in the south-east of the province. This is the second of three pairs of evenings.', nl: 'Als het donker wordt, gaat het dinopark in Wedde aan: een wandelroute door het park en het Dinobos langs verlichte bomen, lichtobjecten en levensgrote dinosaurussen die er \'s avonds heel anders uitzien. Voor en na de wandeling is er een foodplein met warme drankjes en hapjes. Open van 17.00 tot 22.00 uur; kinderen van 0 en 1 jaar zijn gratis, parkeren ook, en kaarten koop je online. Wedde ligt in Westerwolde, in het zuidoosten van de provincie. Dit is de tweede van drie avondenparen.' },
        url: 'https://www.dinoparklandgoedtenaxx.nl/night-of-the-dinolights'
    },
    {
        id: 'night-of-the-dinolights-2026-12-27',
        date: '2026-12-27',
        endDate: '2026-12-28',
        startTime: '17:00',
        endTime: '22:00',
        title: { en: 'Night of the DinoLights', nl: 'Night of the DinoLights' },
        location: { en: 'Dinopark & Landgoed Tenaxx, Borgesiusweg 1, Wedde', nl: 'Dinopark & Landgoed Tenaxx, Borgesiusweg 1, Wedde' },
        tip: { en: 'After dark the dinosaur park in Wedde lights up: a walking trail through the park and the Dinobos past illuminated trees, light installations and life-size dinosaurs that look very different at night. There is a food square with hot drinks and snacks before and after the walk. Open 17:00 to 22:00; children aged 0 and 1 go free and parking is free, and tickets are sold online. Wedde is in Westerwolde, in the south-east of the province. This is the last of three pairs of evenings, in the Christmas holidays.', nl: 'Als het donker wordt, gaat het dinopark in Wedde aan: een wandelroute door het park en het Dinobos langs verlichte bomen, lichtobjecten en levensgrote dinosaurussen die er \'s avonds heel anders uitzien. Voor en na de wandeling is er een foodplein met warme drankjes en hapjes. Open van 17.00 tot 22.00 uur; kinderen van 0 en 1 jaar zijn gratis, parkeren ook, en kaarten koop je online. Wedde ligt in Westerwolde, in het zuidoosten van de provincie. Dit is het laatste van drie avondenparen, in de kerstvakantie.' },
        url: 'https://www.dinoparklandgoedtenaxx.nl/night-of-the-dinolights'
    },
    {
        id: 'winterwelvaart-slochteren-2026',
        date: '2026-12-12',
        endDate: '2026-12-13',
        // Per winterwelvaart.nl/regio and /over-ons (read 4 December 2026): the
        // first WinterWelVaart in Slochteren, Saturday 12 and Sunday 13 December,
        // in the harbour by the Fraeylemaborg, "creatieve activiteiten voor
        // kinderen", and "het gratis evenement". No opening hours are published,
        // so none are set.
        kidFriendly: true,
        free: true,
        title: { en: 'WinterWelVaart Slochteren', nl: 'WinterWelVaart Slochteren' },
        location: { en: 'Harbour by the Fraeylemaborg, Slochteren', nl: 'Haven bij de Fraeylemaborg, Slochteren' },
        tip: { en: 'For the first time, WinterWelVaart also moors in Slochteren, the same weekend as the city edition. Lit-up ships in the harbour by the Fraeylemaborg carry music, poetry, art and heritage from Midden-Groningen, plus creative activities for children. Free. The new footbridge links the harbour to the estate, so it pairs well with Mirakel, the light trail in the Fraeylemaborg park. No opening hours have been published yet, so check winterwelvaart.nl before you go.', nl: 'Voor het eerst meert WinterWelVaart ook aan in Slochteren, hetzelfde weekend als de editie in Stad. Op verlichte schepen in de haven bij de Fraeylemaborg vind je muziek, poëzie, kunst en erfgoed uit Midden-Groningen, en creatieve activiteiten voor kinderen. Gratis. Via de nieuwe loopbrug sta je zo op het landgoed, dus het is goed te combineren met Mirakel, de lichtroute in het park van de Fraeylemaborg. De openingstijden zijn nog niet bekend, dus kijk even op winterwelvaart.nl voordat je gaat.' },
        url: 'https://winterwelvaart.nl/regio'
    },
    {
        id: 'winterwelvaart-zoutkamp-2026',
        date: '2026-12-19',
        // Per winterwelvaart.nl (home) and /regio (read 9 December 2026):
        // "Zoutkamp & Sappemeer 19 december"; in Zoutkamp the programme runs
        // on lit-up ships in the inner harbour, in the Visserijmuseum and at
        // cafés, "De toegang is gratis". No opening hours are published, so
        // none are set. The same day's Sappemeer stop (Werf Wolthuis) is left
        // out: the page gives its venue but no programme or price.
        free: true,
        title: { en: 'WinterWelVaart Zoutkamp', nl: 'WinterWelVaart Zoutkamp' },
        location: { en: 'Inner harbour and Visserijmuseum, Zoutkamp', nl: 'Binnenhaven en Visserijmuseum, Zoutkamp' },
        tip: { en: 'A week after the city edition, WinterWelVaart moors in the old fishing harbour of Zoutkamp on the Lauwersmeer. Lit-up ships, the fishing museum and the harbour cafés fill up with music, art and culture for young and old. Free entry. No opening hours have been published yet, so check winterwelvaart.nl before you make the trip.', nl: 'Een week na de editie in Stad meert WinterWelVaart aan in de oude vissershaven van Zoutkamp aan het Lauwersmeer. Op verlichte schepen, in het Visserijmuseum en in de kroegen aan de haven is er muziek, kunst en cultuur voor jong en oud. De toegang is gratis. De openingstijden zijn nog niet bekend, dus kijk even op winterwelvaart.nl voordat je erheen rijdt.' },
        url: 'https://winterwelvaart.nl/regio'
    },
    {
        id: 'alice-in-wonderland-spot-2026',
        date: '2026-12-12',
        // Per spotgroningen.nl/programma/alice-in-wonderland-8-2 (read 4 December
        // 2026): De Toneelmakerij, SPOT/Stadsschouwburg, Turfsingel 86, doors
        // 18:00, start 19:00, end 20:15, reserved seating, ages 8+, €22.50 /
        // €19.00 / €16.50 (fourth and fifth tier sold out).
        startTime: '19:00',
        endTime: '20:15',
        kidFriendly: true,
        title: { en: 'Alice in Wonderland (8+) by De Toneelmakerij', nl: 'Alice in Wonderland (8+) door De Toneelmakerij' },
        location: { en: 'SPOT/Stadsschouwburg, Turfsingel 86', nl: 'SPOT/Stadsschouwburg, Turfsingel 86' },
        tip: { en: 'A modern youth-theatre take on Alice from De Toneelmakerij, funny and properly strange, for ages 8 and up, in the city\'s grand old theatre. Saturday evening, 19:00 to about 20:15, doors at 18:00. Tickets are €16.50 to €22.50 with reserved seats, and the cheapest tiers have already sold out.', nl: 'Een eigentijdse jeugdvoorstelling van De Toneelmakerij over Alice, grappig en heerlijk wonderlijk, vanaf 8 jaar, in de Stadsschouwburg. Zaterdagavond van 19.00 tot ongeveer 20.15 uur, deuren om 18.00 uur. Kaarten kosten €16,50 tot €22,50 met vaste plaatsen, en de goedkoopste rangen zijn al uitverkocht.' },
        url: 'https://www.spotgroningen.nl/programma/alice-in-wonderland-8-2/'
    },
    {
        id: 'alle-kinderen-stinken-spot-2026',
        date: '2026-12-13',
        // Per spotgroningen.nl/programma/alle-kinderen-stinken-6 (read 4 December
        // 2026): SPOT/De Machinefabriek, Bloemstraat 38, start 14:30, free
        // seating, ages 6+, €15. No end time is published.
        startTime: '14:30',
        kidFriendly: true,
        title: { en: 'Alle kinderen stinken (6+)', nl: 'Alle kinderen stinken (6+)' },
        location: { en: 'SPOT/De Machinefabriek, Bloemstraat 38', nl: 'SPOT/De Machinefabriek, Bloemstraat 38' },
        tip: { en: 'A cheeky, interactive family show by Patrick Duijtshoff and Judith van den Berg, billed as "unscientific" and built on unfounded opinions about children, that still asks some real questions. In Dutch, for ages 6 and up. Sunday afternoon at 14:30, €15, unreserved seating, so arrive a little early.', nl: 'Een brutale, interactieve familievoorstelling van Patrick Duijtshoff en Judith van den Berg, "onwetenschappelijk" en gebaseerd op ongefundeerde meningen over kinderen, maar met echte vragen erin. Vanaf 6 jaar. Zondagmiddag om 14.30 uur, €15, vrije zitplaatsen, dus kom op tijd.' },
        url: 'https://www.spotgroningen.nl/programma/alle-kinderen-stinken-6/'
    },
    {
        id: 'my-first-festival-2026',
        date: '2026-12-29',
        // Per spotgroningen.nl/programma/my-first-festival-2-12-jaar (read
        // 4 December 2026): SPOT/De Oosterpoort, Trompsingel 27, start 11:00,
        // ages 2 - 12, €22.50, ages 2 - 18 €19.50, family ticket (5 people)
        // €13.40 (per person, €67 for the five). No end time is published.
        startTime: '11:00',
        kidFriendly: true,
        title: { en: 'My First Festival (ages 2-12)', nl: 'My First Festival (2-12 jaar)' },
        location: { en: 'SPOT/De Oosterpoort, Trompsingel 27', nl: 'SPOT/De Oosterpoort, Trompsingel 27' },
        tip: { en: 'For one day in the Christmas holidays De Oosterpoort becomes a festival just for children aged 2 to 12 and their grown-ups, with live acts, activities and dancing along with their favourite artists. It starts at 11:00. Tickets are €22.50, €19.50 for ages 2 to 18, or €67 for a family ticket for five.', nl: 'Eén dag in de kerstvakantie wordt De Oosterpoort een festival speciaal voor kinderen van 2 tot 12 jaar en hun (groot)ouders, met optredens, leuke activiteiten en dansen met je favoriete artiesten. Het begint om 11.00 uur. Kaarten kosten €22,50, €19,50 voor 2 tot 18 jaar, of €67 voor een gezinsticket voor vijf.' },
        url: 'https://www.spotgroningen.nl/programma/my-first-festival-2-12-jaar/'
    }
];

const MILESTONES = [
    { threshold: 0, title: { en: 'Newcomer', nl: 'Nieuwkomer' } },
    { threshold: 5, title: { en: 'Stadjer in Training', nl: 'Stadjer in Opleiding' } },
    { threshold: 12, title: { en: 'Halfway Stadjer', nl: 'Halverwege Stadjer' } },
    { threshold: 19, title: { en: 'Local Expert', nl: 'Lokale Expert' } },
    // Derived so the top tier always means "every item done" — adding a BUCKET_LIST
    // item must never silently leave this badge unreachable.
    { threshold: BUCKET_LIST.length, title: { en: 'Real Groninger', nl: 'Echte Groninger' } }
];

const CATEGORY_BADGES = [
    {
        id: 'food_expert',
        category: 'Food & Drink',
        icon: '🍟',
        title: { en: 'Groninger Foodie', nl: 'Groninger Fijnproever' },
        desc: { 
            en: 'Tasted all classic Groningen delicacies & snacks!', 
            nl: 'Alle klassieke Groningse lekkernijen geproefd!' 
        }
    },
    {
        id: 'culture_lover',
        category: 'Culture & Sights',
        icon: '🏛️',
        title: { en: 'Culture Explorer', nl: 'Cultuurkenner' },
        desc: { 
            en: 'Explored all iconic sights, museums, and towers!', 
            nl: 'Alle iconische bezienswaardigheden en torens ontdekt!' 
        }
    },
    {
        id: 'daily_life_hero',
        category: 'Daily Life',
        icon: '🚴‍♂️',
        title: { en: 'True Stadjer', nl: 'Echte Stadjer' },
        desc: { 
            en: 'Mastered daily Dutch bike traffic, rain riding & greetings!', 
            nl: 'Het dagelijkse Nederlandse fiets- en stadsleven gemeesterd!' 
        }
    },
    {
        id: 'classics_master',
        category: 'Groningen Classics',
        icon: '👑',
        title: { en: 'Groningen Legend', nl: 'Groningse Legende' },
        desc: {
            en: 'Completed every historic expedition & classic tradition!',
            nl: 'Elke historische expeditie en klassieke traditie voltooid!'
        }
    },
    {
        id: 'nature_spotter',
        category: 'Nature & Wildlife',
        icon: '🦭',
        title: { en: 'Wadden Wildlife Spotter', nl: 'Waddennatuur Spotter' },
        desc: {
            en: 'Spotted all the wildlife the Groningen countryside and coast have to offer!',
            nl: 'Alle natuur en dieren van het Groningse landschap en de kust gespot!'
        }
    }
];

const UI_TRANSLATIONS = {
    en: {
        filterAll: 'All',
        filterFood: 'Food',
        filterCulture: 'Culture',
        filterDaily: 'Daily Life',
        filterClassics: 'Classics',
        filterNature: 'Nature',
        surpriseMe: 'Surprise me',
        surpriseAnother: 'Pick another 🎲',
        completedText: '{completed} of {total} completed',
        tipLabel: 'Local tip:',
        addMemory: 'Add a Memory',
        memoryPlaceholder: 'How was it? What do you want to remember?',
        memoryHintGuest: 'Notes stay in this browser. If you sign in, they are saved to your account on our servers.',
        memoryHintSignedIn: 'Notes are saved to your account on our servers, so they sync across your devices.',
        markComplete: 'Mark as Complete',
        completedSection: 'Completed',
        remainingCount: '{count} left',
        allDone: 'all done',
        saveNote: 'Save Note',
        markNotDone: 'Mark as not done',
        yourJourney: 'Your Journey',
        shareMilestone: 'Share Milestone',
        completedMemories: 'Completed Memories',
        recentMemories: 'Recent Memories',
        seeAllMemories: 'See all memories ({count})',
        noMemories: 'No memories yet. Go explore Groningen!',
        copied: 'Copied to Clipboard!',
        shareText: "I just unlocked '{milestone}' status on MoiCheck! I've completed {completed}/{total} classic Groningen experiences.",
        shareTextInitial: "I just started my Groningen journey as a '{milestone}' on MoiCheck! I've completed {completed}/{total} classic Groningen experiences.",
        contactTitle: 'Contact Us',
        contactSubtitle: 'Have a tip for a Groningen bucket list item, feedback, or just want to say Moi?',
        contactName: 'Name',
        contactEmail: 'Email',
        contactSubject: 'Subject',
        contactMessage: 'Message',
        sendMessage: 'Send Message',
        contactBtnText: 'Contact & Suggestions',
        contactPrivacyNote: 'See our <a href="privacy.html" target="_blank" rel="noopener noreferrer">Privacy Policy</a> for how we handle this information.',
        successTitle: 'Moi! Bedankt!',
        successText: 'Thanks for your message! We appreciate your input on making Groningen awesome for expats.',
        contactError: 'We could not send your message right now. Please try again.',
        optSuggest: 'Suggest a Groningen Item 💡',
        optFeedback: 'General Feedback 💬',
        optBug: 'Report an Issue 🐛',
        optMoi: 'Just saying Moi! 👋',
        viewList: 'List',
        viewMap: 'Map',
        viewEvents: 'Events',
        viewMemories: 'Memories',
        viewDetails: 'View Details',
        eventsHappeningNow: 'Happening now',
        eventsKidFriendly: 'Kid-friendly',
        eventsFilterKids: 'Kids',
        eventsFilterFree: 'Free',
        eventsFilterHoliday: 'Holiday',
        eventsFilterEmpty: 'No events match these filters right now. Try clearing one.',
        eventsMoreInfo: 'More info',
        eventsShowMore: 'Show more',
        eventsShowLess: 'Show less',
        eventsEmpty: 'Nothing on the calendar right now. Check back soon — the Groningen year fills up fast.',
        eventsCoverage: 'Events shown through {through}',
        eventsCheckIn: "I'm here 📍",
        eventsCheckInBusy: 'Checking…',
        eventsCheckInDone: 'You were there ✓',
        eventsCheckInEarnedOn: 'Earned {date}',
        eventsCheckInHint: 'Checks your location once to confirm you made it. The coordinates stay on your device — only the badge is saved.',
        eventsCheckInTooFar: 'That does not look like the event yet. Try again once you are there.',
        eventsCheckInImprecise: "Your location is not precise enough to confirm. Usually your browser app only has approximate location — that is a permission in your phone's settings, not on this page.",
        eventsCheckInDenied: 'No location, no badge — a fair trade, and nothing else changes.',
        eventsCheckInUnavailable: 'Your device could not work out a location just now.',
        eventsCheckInTimeout: 'That took too long. Outdoors it is usually quicker — try again.',
        eventsCheckInClosed: 'This event has finished, so the check-in has closed.',
        eventsCheckInSaveFailed: 'Your location checked out, but the badge could not be saved — this browser is blocking or out of storage. Private browsing usually does it.',
        eventsOngoing: 'Ongoing — go any time',
        eventsOngoingUntil: 'Until {date}',
        wordTag: 'Gronings word of the day',
        wordTagShort: 'Word of the day',
        wordPrompt: 'What does it mean?',
        wordCorrect: "Moi! That's right.",
        wordWrong: 'Not quite — {word} means "{meaning}".',
        wordExampleLabel: 'In a sentence',
        wordTomorrow: 'New word tomorrow. Try this one on a Stadjer today.',
        wordLearnedOne: '1 word learned',
        wordLearned: '{count} words learned',
        wordCollapse: "Put today's word away",
        wordExpand: "Show today's word again",
        wordVerdictRight: 'right',
        wordVerdictWrong: 'wrong',
        wordSettingShow: 'Show',
        wordSettingHide: 'Hide',
        wordNudge: 'Sign in to keep your bucket list progress and memories on every device.',
        itemLinkFallback: 'Official website',
        signIn: 'Sign In',
        signOut: 'Sign Out',
        authErrorNotice: 'Sign-in notice:',
        magicLinkRateLimited: 'Too many sign-in attempts. Please wait a minute and try again.',
        magicLinkUnavailable: 'Sign-in is temporarily unavailable — the email could not be sent. This is on our side, not yours. Please try again later.',
        magicLinkFailed: 'Could not send the magic link. Please try again.',
        syncedAs: '☁️ Synced as {account}',
        accountNameFallback: 'User',
        authTitle: 'Sign In / Sign Up',
        authSubtitle: 'Sync your Groningen memories & progress across all your devices.',
        authPrivacyNote: 'By continuing, you agree to our <a href="privacy.html" target="_blank" rel="noopener noreferrer">Privacy Policy</a>.',
        continueGoogle: 'Continue with Google',
        orText: 'OR',
        sendMagicLink: 'Send Magic Sign-In Link ✨',
        magicTitle: 'Check Your Inbox!',
        magicText: "We've sent a magic sign-in link to your email. Click it to log in instantly on this device.",
        gotIt: 'Got It',
        magicFinishTitle: 'Almost there!',
        magicFinishText: 'Tap the button to finish signing in on this device.',
        magicFinishBtn: 'Finish Signing In',
        magicFinishExpired: 'This link has expired or was already used. Request a new one below.',
        magicFinishRetry: 'Request a New Link',
        achievementBadges: 'Achievement Badges',
        achievementEventBadges: 'Event check-ins',
        badgeUnlockedTag: 'BADGE UNLOCKED! 🎉',
        unlockedTag: 'Unlocked ✓',
        settingsTitle: 'Settings',
        settingsSubtitle: 'Customize your app preferences.',
        themeAppearance: 'Appearance',
        themeLight: 'Light',
        themeDark: 'Dark',
        themeSystem: 'System',
        languageHeader: 'Language',
        footerPrivacy: 'Privacy Policy',
        accountHeader: 'Account',
        deleteAccountNotice: 'Deleting your account removes your cloud progress and notes for good.',
        exportDataBtn: 'Download my data',
        exportDataError: 'Could not load your data. Check your connection and try again.',
        exportDataUnsynced: 'Some recent changes have not reached the cloud yet, so this file may be missing them.',
        deleteAccountBtn: 'Delete my account & data',
        deleteModalTitle: 'Delete your account?',
        deleteModalWarning: 'This permanently deletes your account and every completed item and note stored in the cloud. It cannot be undone.',
        deleteModalLocalNote: 'Progress saved in this browser is cleared as well. Copies on other devices stay there until you clear that browser\'s site data.',
        cancel: 'Cancel',
        closeDialog: 'Close',
        signOutModalTitle: 'Sign out?',
        signOutModalWarning: "Progress saved in this browser will be cleared, and unsynced changes will be lost. You'll need to sign in again to restore your synced progress.",
        confirmSignOut: 'Yes, sign out',
        signOutError: 'Failed to sign out. Please try again.',
        confirmDelete: 'Yes, delete everything',
        deleting: 'Deleting…',
        deleteSuccess: "Your account, your cloud progress and notes, and the progress saved in this browser have been deleted. You're welcome back anytime. Moi, and thanks for using MoiCheck.",
        deleteNotConfigured: 'Account deletion is not configured on this installation; no data was removed. Please email us from the privacy policy page and we will delete your account manually.',
        deleteError: 'Could not complete the deletion. Your account is still active. Please try again or email us from the privacy policy page.'
    },
    nl: {
        filterAll: 'Alles',
        filterFood: 'Eten',
        filterCulture: 'Cultuur',
        filterDaily: 'Dagelijks',
        filterClassics: 'Klassiekers',
        filterNature: 'Natuur',
        surpriseMe: 'Verras mij',
        surpriseAnother: 'Kies een andere 🎲',
        completedText: '{completed} van de {total} voltooid',
        tipLabel: 'Tip van locals:',
        addMemory: 'Herinnering toevoegen',
        memoryPlaceholder: 'Hoe was het? Wat wil je onthouden?',
        memoryHintGuest: 'Notities blijven in deze browser. Als je inlogt, worden ze bij je account op onze servers opgeslagen.',
        memoryHintSignedIn: 'Notities worden bij je account op onze servers opgeslagen, zodat ze op al je apparaten beschikbaar zijn.',
        markComplete: 'Markeer als voltooid',
        completedSection: 'Voltooid',
        remainingCount: 'nog {count}',
        allDone: 'helemaal klaar',
        saveNote: 'Notitie opslaan',
        markNotDone: 'Markeer als niet gedaan',
        yourJourney: 'Jouw Reis',
        shareMilestone: 'Mijlpaal Delen',
        completedMemories: 'Voltooide Herinneringen',
        recentMemories: 'Recente Herinneringen',
        seeAllMemories: 'Alle herinneringen bekijken ({count})',
        noMemories: 'Nog geen herinneringen. Ga Groningen ontdekken!',
        copied: 'Gekopieerd naar klembord!',
        shareText: "Ik heb net de status '{milestone}' ontgrendeld op MoiCheck! Ik heb {completed}/{total} klassieke Groningse ervaringen voltooid.",
        shareTextInitial: "Ik ben net begonnen aan mijn Groningen-reis als '{milestone}' op MoiCheck! Ik heb {completed}/{total} klassieke Groningse ervaringen voltooid.",
        contactTitle: 'Contact',
        contactSubtitle: 'Heb je een tip voor een Groningse bucketlist ervaring, feedback of wil je gewoon Moi zeggen?',
        contactName: 'Naam',
        contactEmail: 'E-mailadres',
        contactSubject: 'Onderwerp',
        contactMessage: 'Bericht',
        sendMessage: 'Verstuur Bericht',
        contactBtnText: 'Contact & Suggesties',
        contactPrivacyNote: 'Bekijk ons <a href="privacy.html" target="_blank" rel="noopener noreferrer">privacybeleid</a> om te zien hoe we hiermee omgaan.',
        successTitle: 'Moi! Bedankt!',
        successText: 'Bedankt voor je bericht! We waarderen je input om Groningen geweldig te maken voor expats.',
        contactError: 'We konden je bericht nu niet versturen. Probeer het opnieuw.',
        optSuggest: 'Tip een Gronings item 💡',
        optFeedback: 'Algemene feedback 💬',
        optBug: 'Meld een probleem 🐛',
        optMoi: 'Zeg gewoon Moi! 👋',
        viewList: 'Lijst',
        viewMap: 'Kaart',
        viewEvents: 'Agenda',
        viewMemories: 'Herinneringen',
        viewDetails: 'Bekijk Details',
        eventsHappeningNow: 'Nu bezig',
        eventsKidFriendly: 'Kindvriendelijk',
        eventsFilterKids: 'Kinderen',
        eventsFilterFree: 'Gratis',
        eventsFilterHoliday: 'Feestdag',
        eventsFilterEmpty: 'Geen evenementen voldoen nu aan deze filters. Zet er één uit.',
        eventsMoreInfo: 'Meer info',
        eventsShowMore: 'Meer lezen',
        eventsShowLess: 'Minder tonen',
        eventsEmpty: 'Nog niets op de agenda. Kom snel weer terug — het Groningse jaar loopt snel vol.',
        eventsCoverage: 'Agenda toont evenementen tot en met {through}',
        eventsCheckIn: 'Ik ben hier 📍',
        eventsCheckInBusy: 'Controleren…',
        eventsCheckInDone: 'Je was erbij ✓',
        eventsCheckInEarnedOn: 'Behaald op {date}',
        eventsCheckInHint: 'Controleert je locatie één keer om te bevestigen dat je er bent. De coördinaten blijven op je apparaat — alleen de badge wordt opgeslagen.',
        eventsCheckInTooFar: 'Dit lijkt nog niet het evenement. Probeer het opnieuw als je er bent.',
        eventsCheckInImprecise: 'Je locatie is niet nauwkeurig genoeg om te bevestigen. Meestal heeft je browser-app alleen locatie bij benadering — dat is een toestemming in je telefooninstellingen, niet op deze pagina.',
        eventsCheckInDenied: 'Geen locatie, geen badge — een eerlijke ruil, en er verandert niets anders.',
        eventsCheckInUnavailable: 'Je apparaat kon nu geen locatie bepalen.',
        eventsCheckInTimeout: 'Dat duurde te lang. Buiten gaat het meestal sneller — probeer het opnieuw.',
        eventsCheckInClosed: 'Dit evenement is afgelopen, dus inchecken kan niet meer.',
        eventsCheckInSaveFailed: 'Je locatie klopte, maar de badge kon niet worden opgeslagen — deze browser blokkeert opslag of zit vol. Privénavigatie doet dit meestal.',
        eventsOngoing: 'Doorlopend — ga wanneer je wilt',
        eventsOngoingUntil: 'Tot en met {date}',
        wordTag: 'Gronings woord van de dag',
        wordTagShort: 'Woord van de dag',
        wordPrompt: 'Wat betekent het?',
        wordCorrect: 'Moi! Dat klopt.',
        wordWrong: 'Net niet — {word} betekent "{meaning}".',
        wordExampleLabel: 'In een zin',
        wordTomorrow: 'Morgen een nieuw woord. Probeer dit er vandaag uit op een Stadjer.',
        wordLearnedOne: '1 woord geleerd',
        wordLearned: '{count} woorden geleerd',
        wordCollapse: 'Woord van vandaag inklappen',
        wordExpand: 'Woord van vandaag weer tonen',
        wordVerdictRight: 'goed',
        wordVerdictWrong: 'fout',
        wordSettingShow: 'Tonen',
        wordSettingHide: 'Verbergen',
        wordNudge: 'Log in om je bucketlist-voortgang en herinneringen op al je apparaten te bewaren.',
        itemLinkFallback: 'Officiële website',
        signIn: 'Inloggen',
        signOut: 'Uitloggen',
        authErrorNotice: 'Melding bij inloggen:',
        magicLinkRateLimited: 'Te veel inlogpogingen. Wacht een minuutje en probeer het opnieuw.',
        magicLinkUnavailable: 'Inloggen is tijdelijk niet beschikbaar — de e-mail kon niet worden verstuurd. Dit ligt aan ons, niet aan jou. Probeer het later opnieuw.',
        magicLinkFailed: 'De inloglink kon niet worden verstuurd. Probeer het opnieuw.',
        syncedAs: '☁️ Gesynchroniseerd als {account}',
        accountNameFallback: 'Gebruiker',
        authTitle: 'Inloggen / Registreren',
        authSubtitle: 'Synchroniseer je Groningse herinneringen & voortgang op al je apparaten.',
        authPrivacyNote: 'Door verder te gaan ga je akkoord met ons <a href="privacy.html" target="_blank" rel="noopener noreferrer">privacybeleid</a>.',
        continueGoogle: 'Verder met Google',
        orText: 'OF',
        sendMagicLink: 'Stuur Magische Inloglink ✨',
        magicTitle: 'Check Je Inbox!',
        magicText: 'We hebben een magische inloglink naar je e-mail gestuurd. Klik erop om direct in te loggen op dit apparaat.',
        gotIt: 'Begrepen',
        magicFinishTitle: 'Bijna klaar!',
        magicFinishText: 'Tik op de knop om het inloggen op dit apparaat af te ronden.',
        magicFinishBtn: 'Inloggen Afronden',
        magicFinishExpired: 'Deze link is verlopen of al gebruikt. Vraag hieronder een nieuwe aan.',
        magicFinishRetry: 'Nieuwe Link Aanvragen',
        achievementBadges: 'Prestatiebadges',
        achievementEventBadges: 'Bij evenementen',
        badgeUnlockedTag: 'BADGE ONTGRENDELD! 🎉',
        unlockedTag: 'Ontgrendeld ✓',
        settingsTitle: 'Instellingen',
        settingsSubtitle: 'Pas je app-voorkeuren aan.',
        themeAppearance: 'Weergave',
        themeLight: 'Licht',
        themeDark: 'Donker',
        themeSystem: 'Systeem',
        languageHeader: 'Taal',
        footerPrivacy: 'Privacybeleid',
        accountHeader: 'Account',
        deleteAccountNotice: 'Als je je account verwijdert, worden je voortgang en notities in de cloud definitief gewist.',
        exportDataBtn: 'Download mijn gegevens',
        exportDataError: 'Je gegevens konden niet worden geladen. Controleer je verbinding en probeer het opnieuw.',
        exportDataUnsynced: 'Een paar recente wijzigingen staan nog niet in de cloud, dus ze kunnen in dit bestand ontbreken.',
        deleteAccountBtn: 'Verwijder mijn account & gegevens',
        deleteModalTitle: 'Je account verwijderen?',
        deleteModalWarning: 'Dit verwijdert je account en alle afgevinkte items en notities in de cloud permanent. Dit kan niet ongedaan worden gemaakt.',
        deleteModalLocalNote: 'Voortgang die in deze browser is opgeslagen wordt ook gewist. Kopieën op andere apparaten blijven staan totdat je daar de sitegegevens van de browser wist.',
        cancel: 'Annuleren',
        closeDialog: 'Sluiten',
        signOutModalTitle: 'Uitloggen?',
        signOutModalWarning: 'Voortgang die in deze browser is opgeslagen wordt gewist en niet-gesynchroniseerde wijzigingen gaan verloren. Je moet opnieuw inloggen om je gesynchroniseerde voortgang te herstellen.',
        confirmSignOut: 'Ja, uitloggen',
        signOutError: 'Uitloggen mislukt. Probeer het opnieuw.',
        confirmDelete: 'Ja, verwijder alles',
        deleting: 'Verwijderen…',
        deleteSuccess: 'Je account, je voortgang en notities in de cloud, en de voortgang in deze browser zijn verwijderd. Je bent altijd welkom terug. Moi, en bedankt voor het gebruiken van MoiCheck.',
        deleteNotConfigured: 'Accountverwijdering is op deze installatie nog niet beschikbaar, er is dus niets verwijderd. Mail ons via de privacybeleid-pagina en wij verwijderen je account handmatig.',
        deleteError: 'De verwijdering kon niet worden afgerond. Je account is nog actief. Probeer het opnieuw of mail ons via de privacybeleid-pagina.'
    }
};

// The languages the UI actually ships, derived from the translations above so a
// new locale needs no second edit here. Object.keys yields own enumerable keys
// only, so a stored value like 'constructor' can never pass as a language.
const ALLOWED_LANGS = Object.keys(UI_TRANSLATIONS);
