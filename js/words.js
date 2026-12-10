// Words Module - Shared Global Exports: GRONINGS_WORDS, WORD_PROGRESS_KEY, WORD_SETTING_KEY,
// wordForDate, wordAudioSrc, quizOptionsFor, readWordProgress, recordWordAnswer, readWordSetting, saveWordSetting
// Dependencies: none. Pure data and date arithmetic, so tests can drive it without a DOM;
// only readWordProgress/recordWordAnswer touch localStorage, and only when called.

// One Gronings word a day, the same word for everyone: the day picks it, nothing
// is drawn at random, so two friends comparing phones see the same card and a
// reload never changes the answer. Spellings follow everyday usage rather than a
// single dictionary - Gronings is written many ways - and the contact form is
// the place to argue about one.
//
// Each entry: `word` as shown, `meaning` as the quiz answer in both UI languages,
// an `example` in Gronings (`gr`) with its translation, and an optional `note`
// for the bit of context a local would add. `avoid` names other words whose
// meaning is close enough that offering it as a wrong answer would punish a
// right guess ("Groningen" for Stad); it works in both directions, so one side
// of a pair is enough. An optional `decoy` is a hand-written wrong answer that
// always takes one of the two wrong slots, for a word whose classic mistake is
// not another word's meaning ("good" for Kon minder, which means "could be worse").
// `audio: true` says assets/words/<id>.mp3 exists, and the card then offers a
// button to hear the word. The clips are a computer voice (see
// scripts/word-audio.py), so a Gronings speaker should hear a new clip before
// its word gets the flag.
const GRONINGS_WORDS = [
    {
        id: 'moi',
        word: 'Moi',
        audio: true,
        meaning: { en: 'hello (and goodbye)', nl: 'hallo (en tot ziens)' },
        example: { gr: "Moi! Hou is 't?", en: 'Hi! How are you?', nl: 'Hoi! Hoe gaat het?' },
        note: { en: 'The all-purpose northern greeting. Works at the bakery, on the bus and at the bar - and it is where this app got its name.', nl: 'De noordelijke groet voor alles. Werkt bij de bakker, in de bus en aan de bar - en deze app dankt er zijn naam aan.' }
    },
    {
        id: 'hou-ist',
        word: "Hou is 't?",
        audio: true,
        meaning: { en: 'how are you?', nl: 'hoe gaat het?' },
        example: { gr: "Moi, hou is 't mit die?", en: 'Hi, how are you doing?', nl: 'Hoi, hoe is het met jou?' }
    },
    {
        id: 'goud',
        word: 'Goud',
        audio: true,
        meaning: { en: 'good, fine', nl: 'goed' },
        example: { gr: "'t Is goud zo.", en: "It's fine like this.", nl: 'Het is goed zo.' },
        note: { en: 'Not gold - that is "gold" in Gronings too. "Goud zo" is the local "okay then".', nl: 'Niet het edelmetaal - dat is in het Gronings ook "gold". "Goud zo" is het lokale "oké dan".' }
    },
    {
        id: 'aaierbal',
        word: 'Aaierbal',
        audio: true,
        meaning: { en: 'eierbal, the Groningen egg snack', nl: 'eierbal' },
        example: { gr: 'Ik neem n aaierbal mit mayo.', en: "I'll have an eierbal with mayo.", nl: 'Ik neem een eierbal met mayo.' },
        note: { en: 'A hard-boiled egg in ragout, breaded and deep-fried. Item 1 on your bucket list for a reason.', nl: 'Een hardgekookt ei in ragout, gepaneerd en gefrituurd. Niet voor niets nummer 1 op je lijst.' }
    },
    {
        id: 'stad',
        avoid: ['grunnen'],
        word: 'Stad',
        audio: true,
        meaning: { en: 'the city of Groningen', nl: 'de stad Groningen' },
        example: { gr: 'Wie goan noar Stad.', en: "We're going into town.", nl: 'We gaan naar de stad.' },
        note: { en: 'There is only one city in Groningen, so nobody says which. Capital S, no article.', nl: 'Er is maar één stad in Groningen, dus niemand zegt welke. Hoofdletter S, geen lidwoord.' }
    },
    {
        id: 'stadjer',
        word: 'Stadjer',
        audio: true,
        meaning: { en: 'someone from the city of Groningen', nl: 'inwoner van de stad Groningen' },
        example: { gr: 'Hai is n echte Stadjer.', en: "He's a true Stadjer.", nl: 'Hij is een echte Stadjer.' }
    },
    {
        id: 'ommelaand',
        word: 'Ommelaand',
        audio: true,
        meaning: { en: 'the countryside around the city', nl: 'het platteland rond de stad' },
        example: { gr: 'Stad en Ommelaand.', en: 'City and surrounding land.', nl: 'Stad en Ommeland.' },
        note: { en: 'The province in two words: Stad, and everything else.', nl: 'De provincie in twee woorden: Stad, en de rest.' }
    },
    {
        id: 'grunnen',
        word: 'Grunnen',
        audio: true,
        meaning: { en: 'Groningen', nl: 'Groningen' },
        example: { gr: 'Grunnen, Stad en Ommelaand.', en: 'Groningen, city and countryside.', nl: 'Groningen, stad en ommeland.' },
        note: { en: 'Also spelled Grönnen or Grunn. You will see it on shirts, beer and the back of cars.', nl: 'Ook gespeld als Grönnen of Grunn. Je ziet het op shirts, bier en achterruiten.' }
    },
    {
        id: 'olle-grieze',
        avoid: ['toorn', 'ol'],
        word: "d'Olle Grieze",
        audio: true,
        meaning: { en: 'the Martini Tower ("the old grey one")', nl: 'de Martinitoren ("de oude grijze")' },
        example: { gr: "Kiek, doar staait d'Olle Grieze.", en: 'Look, there stands the Martini Tower.', nl: 'Kijk, daar staat de Martinitoren.' }
    },
    {
        id: 'kouk',
        word: 'Kouk',
        audio: true,
        meaning: { en: 'cake, spiced loaf', nl: 'koek' },
        example: { gr: 'n Plak Grunneger kouk bie de thee.', en: 'A slice of Groningen spiced cake with tea.', nl: 'Een plak Groninger koek bij de thee.' }
    },
    {
        id: 'wicht',
        word: 'Wicht',
        audio: true,
        meaning: { en: 'girl', nl: 'meisje' },
        example: { gr: 'Dat wicht fietst hail haard.', en: 'That girl cycles really fast.', nl: 'Dat meisje fietst heel hard.' }
    },
    {
        id: 'laif',
        word: 'Laif',
        audio: true,
        meaning: { en: 'dear, sweet', nl: 'lief' },
        example: { gr: 'Mien laive!', en: 'My dear!', nl: 'Mijn lieverd!' }
    },
    {
        id: 'schier',
        word: 'Schier',
        audio: true,
        meaning: { en: 'pretty, neat', nl: 'mooi, netjes' },
        example: { gr: 'Wat n schier hoes!', en: 'What a pretty house!', nl: 'Wat een mooi huis!' },
        note: { en: 'Yes, as in Schiermonnikoog: the island of the grey ("schier") monks.', nl: 'Ja, als in Schiermonnikoog: het eiland van de grijze ("schiere") monniken.' }
    },
    {
        id: 'smok',
        word: 'Smok',
        audio: true,
        meaning: { en: 'kiss', nl: 'zoen, kus' },
        example: { gr: 'Geef mie n smok.', en: 'Give me a kiss.', nl: 'Geef me een zoen.' }
    },
    {
        id: 'toen',
        word: 'Toen',
        audio: true,
        meaning: { en: 'garden', nl: 'tuin' },
        example: { gr: 'Opa zit in de toen.', en: 'Grandpa is sitting in the garden.', nl: 'Opa zit in de tuin.' }
    },
    {
        id: 'hoes',
        word: 'Hoes',
        audio: true,
        meaning: { en: 'house', nl: 'huis' },
        example: { gr: 'Kom mor in hoes.', en: 'Come on inside.', nl: 'Kom maar binnen.' }
    },
    {
        id: 'kiek',
        word: 'Kiek',
        audio: true,
        meaning: { en: 'look', nl: 'kijk' },
        example: { gr: 'Kiek es, de zun schient!', en: 'Look, the sun is shining!', nl: 'Kijk eens, de zon schijnt!' }
    },
    {
        id: 'nait-soezen',
        word: 'Nait soezen',
        audio: true,
        meaning: { en: "don't whine, don't fuss", nl: 'niet zeuren' },
        example: { gr: 'Nait soezen, gewoon doun!', en: "Don't whine, just do it!", nl: 'Niet zeuren, gewoon doen!' },
        note: { en: 'As close as the city has to a motto. You will hear it from colleagues, coaches and grandmothers.', nl: 'Het dichtst bij een stadsmotto dat Groningen heeft. Je hoort het van collega\'s, coaches en oma\'s.' }
    },
    {
        id: 'bult',
        word: 'Bult',
        audio: true,
        meaning: { en: 'a lot, a heap', nl: 'veel, een hoop' },
        example: { gr: 'Hai het n bult geld.', en: 'He has a lot of money.', nl: 'Hij heeft veel geld.' }
    },
    {
        id: 'eem',
        word: 'Eem',
        audio: true,
        meaning: { en: 'a moment, just', nl: 'even' },
        example: { gr: 'Wacht eem.', en: 'Wait a moment.', nl: 'Wacht even.' }
    },
    {
        id: 'kwoad',
        word: 'Kwoad',
        audio: true,
        meaning: { en: 'angry', nl: 'boos, kwaad' },
        example: { gr: 'Wees nait kwoad.', en: "Don't be angry.", nl: 'Wees niet boos.' }
    },
    {
        id: 'lutje',
        word: 'Lutje',
        audio: true,
        meaning: { en: 'little, small', nl: 'klein' },
        example: { gr: 'Even n lutje stokje.', en: 'Just a little piece.', nl: 'Even een klein stukje.' }
    },
    {
        id: 'potje',
        word: 'Potje',
        audio: true,
        meaning: { en: 'child', nl: 'kind' },
        example: { gr: 'Dat lutje potje lacht.', en: 'That little child is laughing.', nl: 'Dat kleine kind lacht.' }
    },
    {
        id: 'vot',
        word: 'Vot',
        audio: true,
        meaning: { en: 'away, gone', nl: 'weg' },
        example: { gr: 'Wie goan vot.', en: "We're leaving.", nl: 'We gaan weg.' }
    },
    {
        id: 'zunder',
        word: 'Zunder',
        audio: true,
        meaning: { en: 'without', nl: 'zonder' },
        example: { gr: 'Thee zunder suker.', en: 'Tea without sugar.', nl: 'Thee zonder suiker.' }
    },
    {
        id: 'zuneg',
        word: 'Zuneg',
        audio: true,
        meaning: { en: 'frugal, thrifty', nl: 'zuinig' },
        example: { gr: 'Grunnegers binnen zuneg, zeggen ze.', en: 'Groningers are frugal, they say.', nl: 'Groningers zijn zuinig, zeggen ze.' }
    },
    {
        id: 'nuver',
        avoid: ['schier', 'goud'],
        word: 'Nuver',
        audio: true,
        meaning: { en: 'nice, pleasant', nl: 'leuk, aardig, fijn' },
        example: { gr: "'t Is nuver weer vandoag.", en: "It's lovely weather today.", nl: 'Het is fijn weer vandaag.' }
    },
    {
        id: 'puut',
        word: 'Puut',
        audio: true,
        meaning: { en: 'bag', nl: 'zak, tas' },
        example: { gr: 'n Puut appels van de maarkt.', en: 'A bag of apples from the market.', nl: 'Een zak appels van de markt.' }
    },
    {
        id: 'hail',
        word: 'Hail',
        audio: true,
        meaning: { en: 'very, whole', nl: 'heel' },
        example: { gr: 'Dat is hail mooi.', en: 'That is very nice.', nl: 'Dat is heel mooi.' }
    },
    {
        id: 'wotter',
        word: 'Wotter',
        audio: true,
        meaning: { en: 'water', nl: 'water' },
        example: { gr: 'n Glas wotter, asjeblieft.', en: 'A glass of water, please.', nl: 'Een glas water, alsjeblieft.' }
    },
    {
        id: 'pronkjewail',
        word: 'Pronkjewail',
        audio: true,
        meaning: { en: 'showpiece, jewel', nl: 'pronkjuweel' },
        example: { gr: 'Ain pronkjewail in golden raand.', en: 'A jewel in a golden frame.', nl: 'Een pronkjuweel in gouden rand.' },
        note: { en: 'A line from the provincial anthem, "Grönnens Laid". The jewel is Groningen.', nl: 'Een regel uit het Grönnens Laid, het provincievolkslied. Het juweel is Groningen.' }
    },
    {
        id: 'joa',
        word: 'Joa',
        audio: true,
        meaning: { en: 'yes', nl: 'ja' },
        example: { gr: 'Joa, dat kin.', en: "Yes, that's possible.", nl: 'Ja, dat kan.' }
    },
    {
        id: 'kop-dr-veur',
        word: "Kop d'r veur",
        audio: true,
        meaning: { en: 'chin up, go for it', nl: 'kop op, ervoor gaan' },
        example: { gr: "Kop d'r veur, jongens!", en: 'Go for it, lads!', nl: 'Ervoor gaan, jongens!' },
        note: { en: 'The FC Groningen rallying cry, painted on the stadium and sung from the stands.', nl: 'De strijdkreet van FC Groningen, op het stadion geschilderd en vanaf de tribune gezongen.' }
    },
    {
        id: 'sunnemeerten',
        word: 'Sunnemeerten',
        audio: true,
        meaning: { en: "Saint Martin's, the 11 November lantern evening", nl: 'Sint-Maarten, 11 november' },
        example: { gr: 'Mit Sunnemeerten lopen de kinder mit lampions.', en: 'At Saint Martin\'s the children walk with lanterns.', nl: 'Met Sint-Maarten lopen de kinderen met lampionnen.' },
        note: { en: 'Children go door to door singing for sweets. Keep a bowl by the door on the 11th.', nl: 'Kinderen gaan zingend langs de deuren voor snoep. Zet op de 11e een bak klaar bij de deur.' }
    },
    {
        id: 'nijjoar',
        word: 'Nijjoar',
        audio: true,
        meaning: { en: 'New Year', nl: 'nieuwjaar' },
        example: { gr: 'Gelukkig Nijjoar!', en: 'Happy New Year!', nl: 'Gelukkig nieuwjaar!' }
    },
    {
        id: 'eerappel',
        word: 'Eerappel',
        audio: true,
        meaning: { en: 'potato', nl: 'aardappel' },
        example: { gr: 'Eerappels, mous en worst.', en: 'Potatoes, kale and sausage.', nl: 'Aardappels, boerenkool en worst.' }
    },
    {
        id: 'mous',
        word: 'Mous',
        audio: true,
        meaning: { en: 'kale', nl: 'boerenkool' },
        example: { gr: 'Mous mit worst in de winter.', en: 'Kale with sausage in winter.', nl: 'Boerenkool met worst in de winter.' }
    },
    {
        id: 'knien',
        word: 'Knien',
        audio: true,
        meaning: { en: 'rabbit', nl: 'konijn' },
        example: { gr: 'n Knien in de toen.', en: 'A rabbit in the garden.', nl: 'Een konijn in de tuin.' }
    },
    {
        id: 'peerd',
        word: 'Peerd',
        audio: true,
        meaning: { en: 'horse', nl: 'paard' },
        example: { gr: "'t Peerd lopt in 't laand.", en: 'The horse walks in the field.', nl: 'Het paard loopt in het land.' }
    },
    {
        id: 'kou',
        word: 'Kou',
        audio: true,
        meaning: { en: 'cow', nl: 'koe' },
        example: { gr: "De kou staait in 't laand.", en: 'The cow is standing in the field.', nl: 'De koe staat in het land.' }
    },
    {
        id: 'hoast',
        word: 'Hoast',
        audio: true,
        meaning: { en: 'almost', nl: 'bijna' },
        example: { gr: 'Ik bin hoast kloar.', en: "I'm almost ready.", nl: 'Ik ben bijna klaar.' }
    },
    {
        id: 'zun',
        word: 'Zun',
        audio: true,
        meaning: { en: 'sun', nl: 'zon' },
        example: { gr: 'De zun schient boven Stad.', en: 'The sun shines over the city.', nl: 'De zon schijnt boven de stad.' }
    },
    {
        id: 'oavend',
        word: 'Oavend',
        audio: true,
        meaning: { en: 'evening', nl: 'avond' },
        example: { gr: 'Vanoavend goan wie oet.', en: "Tonight we're going out.", nl: 'Vanavond gaan we uit.' }
    },
    {
        id: 'toorn',
        word: 'Toorn',
        audio: true,
        meaning: { en: 'tower', nl: 'toren' },
        example: { gr: 'De Martinitoorn is 97 meter hoog.', en: 'The Martini Tower is 97 metres tall.', nl: 'De Martinitoren is 97 meter hoog.' }
    },
    {
        id: 'loat',
        word: 'Loat',
        audio: true,
        meaning: { en: 'let, leave (it)', nl: 'laat' },
        example: { gr: 'Loat mor.', en: 'Never mind.', nl: 'Laat maar.' }
    },
    {
        id: 'bliede',
        word: 'Bliede',
        audio: true,
        meaning: { en: 'happy, glad', nl: 'blij' },
        example: { gr: 'Ik bin der bliede mit.', en: "I'm happy with it.", nl: 'Ik ben er blij mee.' }
    },
    {
        id: 'ol',
        word: 'Ol',
        audio: true,
        meaning: { en: 'old', nl: 'oud' },
        example: { gr: 'n Olle fiets.', en: 'An old bike.', nl: 'Een oude fiets.' }
    },
    {
        id: 'nij',
        word: 'Nij',
        audio: true,
        meaning: { en: 'new', nl: 'nieuw' },
        example: { gr: 'n Nij hoes in Reitdiephaven.', en: 'A new house in Reitdiephaven.', nl: 'Een nieuw huis in Reitdiephaven.' }
    },
    {
        id: 'dorp',
        word: 'Dörp',
        audio: true,
        meaning: { en: 'village', nl: 'dorp' },
        example: { gr: 'Elk dörp het n kerk.', en: 'Every village has a church.', nl: 'Elk dorp heeft een kerk.' }
    },
    {
        id: 'mien',
        word: 'Mien',
        audio: true,
        meaning: { en: 'my', nl: 'mijn' },
        example: { gr: 'Dat is mien fiets.', en: "That's my bike.", nl: 'Dat is mijn fiets.' }
    },
    {
        id: 'knoal',
        word: 'Knoal',
        audio: true,
        meaning: { en: 'Stadskanaal, a town in the province', nl: 'Stadskanaal' },
        example: { gr: 'Hai komt oet Knoal.', en: "He's from Stadskanaal.", nl: 'Hij komt uit Stadskanaal.' }
    },
    {
        id: 'doun',
        word: 'Doun',
        audio: true,
        meaning: { en: 'to do', nl: 'doen' },
        example: { gr: 'Wat mout ik doun?', en: 'What should I do?', nl: 'Wat moet ik doen?' }
    },
    {
        id: 'goan',
        word: 'Goan',
        audio: true,
        meaning: { en: 'to go', nl: 'gaan' },
        example: { gr: 'Goan we?', en: 'Shall we go?', nl: 'Gaan we?' }
    },
    {
        id: 'mout',
        word: 'Mout',
        audio: true,
        meaning: { en: 'must, have to', nl: 'moet' },
        example: { gr: 'Dat mout zo.', en: 'It has to be like that.', nl: 'Dat moet zo.' }
    },
    {
        id: 'douk',
        word: 'Douk',
        audio: true,
        meaning: { en: 'mist, misty weather', nl: 'mist, mistig weer' },
        example: { gr: "Wat n douk vanmörn, ik zag gain haand veur ogen.", en: "What a mist this morning, I couldn't see my hand in front of my face.", nl: 'Wat een mist vanochtend, ik zag geen hand voor ogen.' },
        note: { en: 'Flat land and lots of water make for thick autumn mornings. Cycle with your lights on.', nl: 'Vlak land en veel water geven dikke herfstochtenden. Fiets met je lampjes aan.' }
    },
    {
        id: 'kon-minder',
        avoid: ['goud', 'nuver'],
        word: 'Kon minder',
        audio: true,
        meaning: { en: 'could be worse', nl: 'kan slechter' },
        decoy: { en: 'good, really good', nl: 'goed, echt goed' },
        example: { gr: "Hou was 't eten? Kon minder.", en: 'How was the food? Could be worse.', nl: 'Hoe was het eten? Kan slechter.' },
        note: { en: 'Groningers do not gush, so "could be worse" is usually high praise: the food was actually great.', nl: 'Groningers overdrijven niet, dus "kan slechter" is meestal een groot compliment: het eten was eigenlijk heel goed.' }
    }
];

// Answers given so far, keyed by Groningen calendar day: { "2026-11-08": { id, correct } }.
// Local only, like the rest of the app's unsynced preferences.
const WORD_PROGRESS_KEY = 'moiCheckWords';

// Whole days since 1970-01-01 for an ISO YYYY-MM-DD, so consecutive days walk the
// list in order and every word gets its turn before any repeats. Computed in UTC
// from the parts: the date is already Groningen's calendar day (todayInGroningen),
// so no timezone may touch it again.
function dayNumber(dateKey) {
    const [year, month, day] = dateKey.split('-').map(Number);
    return Math.floor(Date.UTC(year, month - 1, day) / 86400000);
}

// FNV-1a, 32-bit. Not for security; it only has to spread strings evenly and give
// the same number on every device for the same input.
function hashString(str) {
    let hash = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
        hash ^= str.charCodeAt(i);
        hash = Math.imul(hash, 0x01000193) >>> 0;
    }
    return hash >>> 0;
}

function wordForDate(dateKey, words = GRONINGS_WORDS) {
    const index = ((dayNumber(dateKey) % words.length) + words.length) % words.length;
    return words[index];
}

// Where the word's pronunciation clip is served from, or null when it has none.
// Relative, like every other asset, so it stays on this origin (the CSP allows
// no other place to load media from).
function wordAudioSrc(word) {
    return word?.audio === true ? `assets/words/${word.id}.mp3` : null;
}

// True when either word lists the other in `avoid`.
function overlaps(a, b) {
    return Boolean(a.avoid?.includes(b.id) || b.avoid?.includes(a.id));
}

// Three answers in a fixed order for the day: the right one plus two meanings
// borrowed from other words. Borrowed rather than written, so adding a word is
// one entry and not three. A borrowed meaning that reads the same as the right
// answer (or as the other borrowed one), or that the data marks as overlapping
// with it, is skipped, otherwise two buttons would both be right. The order is
// seeded by the day and the word, not the language, so the right answer is not
// always in the same slot, does not move on reload, and a language switch shows
// the same words translated. Each option carries an `id` (the source word's id,
// or 'decoy') so a pick can be matched across languages.
function quizOptionsFor(word, lang, dateKey, words = GRONINGS_WORDS) {
    const seed = `${dateKey}|${word.id}`;
    const answer = word.meaning[lang];
    const normalise = text => text.trim().toLowerCase();

    const taken = new Set([normalise(answer)]);
    const distractors = [];
    const decoy = word.decoy?.[lang];
    if (decoy && !taken.has(normalise(decoy))) {
        taken.add(normalise(decoy));
        distractors.push({ id: 'decoy', text: decoy, correct: false });
    }
    const others = words
        .filter(other => other.id !== word.id && !overlaps(word, other))
        .sort((a, b) => hashString(`${seed}|${a.id}`) - hashString(`${seed}|${b.id}`));
    for (const other of others) {
        const text = other.meaning[lang];
        if (taken.has(normalise(text))) continue;
        taken.add(normalise(text));
        distractors.push({ id: other.id, text, correct: false });
        if (distractors.length === 2) break;
    }

    const options = distractors;
    options.splice(hashString(seed) % (options.length + 1), 0, { id: word.id, text: answer, correct: true });
    return options;
}

// The stored answers, or an empty record when there are none or the value cannot
// be trusted (a hand edit, a write cut short).
function readWordProgress() {
    try {
        const stored = JSON.parse(localStorage.getItem(WORD_PROGRESS_KEY));
        if (!stored || typeof stored !== 'object' || Array.isArray(stored)) return {};
        return stored;
    } catch {
        return {};
    }
}

// Records an answer and hands back the whole record, so the caller can keep
// rendering from it even when the write itself is refused (private browsing,
// storage full): the answer then holds for this page view and is simply not
// there tomorrow, which costs nothing worth guarding against.
//
// `progress` is the caller's copy, read once at page load. The store is shared
// between tabs and that copy is not, so a tab left open across midnight would
// otherwise write back a record missing whatever another tab saved since. Same
// shape as saveItems: the stored value wins for every day this tab did not
// answer, this tab's copy wins for the days it did (a day is answered once, so
// the two never disagree), and the answers it holds from refused writes ride
// along to the next write that goes through.
function recordWordAnswer(dateKey, wordId, correct, progress = {}) {
    const merged = { ...readWordProgress(), ...progress, [dateKey]: { id: wordId, correct } };
    try {
        localStorage.setItem(WORD_PROGRESS_KEY, JSON.stringify(merged));
    } catch {
        // See above: the in-memory record is the fallback.
    }
    return merged;
}

// Whether the card shows at all: 'on' (the default, and the stored value when
// nothing or anything unexpected is there) or 'off', chosen in Settings.
const WORD_SETTING_KEY = 'moiCheckWordOfDay';

function readWordSetting() {
    try {
        return localStorage.getItem(WORD_SETTING_KEY) === 'off' ? 'off' : 'on';
    } catch {
        return 'on';
    }
}

function saveWordSetting(value) {
    try {
        localStorage.setItem(WORD_SETTING_KEY, value === 'off' ? 'off' : 'on');
    } catch {
        // A refused write only means the choice lasts for this page view.
    }
}
