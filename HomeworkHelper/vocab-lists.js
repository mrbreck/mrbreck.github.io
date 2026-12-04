// Vocabulary quizzes. Each list shows up under "Vocabulary" in the sidebar.
// A question shows a definition; the student picks the matching term out
// of four.
//
// To add a quiz, copy an entry:
//   id        unique; also the page link, e.g. HomeworkHelper/#t9-review
//   subject   shown in the sidebar
//   topic, title
//   aliases   optional old ids that should open this quiz
//   terms     [{ term, def, lookalikes }]
//             def         definition exactly as on the sheet
//             lookalikes  wrong answers that are easy to mix up with the
//                         term. Must NOT also fit the definition.
// Wrong answers: two lookalikes, plus one more from the leftover lookalikes
// or the other terms on the list. Reshuffled on every Reset & Randomize.
//
// An entry can also be { id, title, include: [ids] } to quiz several
// other entries together.
//
// A question quiz uses `questions` instead of `terms`:
//   questions [{ q, answer, wrong }]
//             answer  the right answer, as the study guide says it
//             wrong   3+ short wrong answers; 3 are picked each time.
//                     Every one must be clearly wrong for that question.
//
// A practice test in the style of Savvas Realize uses `items`, each with a
// type (first choice/option listed is always the right one; the page
// shuffles them):
//   { type: 'mc', q, answer, wrong }                 multiple choice
//   { type: 'multi', q, correct: [], wrong: [] }      select all that apply
//   { type: 'cloze', q, text }                        drop-downs; in text,
//         [[right|wrong|wrong]] becomes one drop-down
//   { type: 'sort', q, categories, rows: [{ text, cat }], pick }
//         put each row in a category (pick = how many rows to show)
//   { type: 'order', q, steps }                       steps in correct order
//   { type: 'twopart', a: { q, answer, wrong }, b: { q, answer, wrong } }
window.HOMEWORK_HELPER_VOCAB_LISTS = [
    {
        id: 't9-review',
        subject: 'Science',
        topic: 9,
        title: 'Topic 9 Vocabulary',
        // Old links/bookmarks to the separate lesson quizzes open this one.
        aliases: ['t9-l1', 't9-l2'],
        terms: [
            // Lesson 1
            {
                term: 'Electromagnetic wave',
                def: 'A wave that can transfer electric and magnetic energy through the vacuum of space',
                lookalikes: ['Sound wave', 'Mechanical wave', 'Electromagnetic spectrum', 'Wavelength', 'Magnetic field'],
            },
            {
                term: 'Greenhouse effect',
                def: 'The trapping of heat near a planet’s surface by certain gases in the planet’s atmosphere',
                lookalikes: ['Global warming', 'Greenhouse gas', 'Ozone layer', 'Climate change', 'Smog'],
            },
            {
                term: 'Thermal energy',
                def: 'The total kinetic and potential energy of all the particles of an object',
                lookalikes: ['Temperature', 'Heat', 'Kinetic energy', 'Potential energy', 'Mechanical energy'],
            },
            {
                term: 'Convection',
                def: 'The transfer of thermal energy by the movement of a fluid',
                lookalikes: ['Conduction', 'Condensation', 'Evaporation', 'Insulation', 'Precipitation'],
            },
            {
                term: 'Conduction',
                def: 'The transfer of energy from one particle of matter to another within an object or between two objects that are in direct contact',
                lookalikes: ['Convection', 'Conductor', 'Insulator', 'Induction', 'Friction'],
            },
            {
                term: 'Radiation',
                def: 'The transfer of energy by electromagnetic waves',
                lookalikes: ['Reflection', 'Refraction', 'Absorption', 'Vibration', 'Insulation'],
            },
            // Lesson 2
            {
                term: 'Wind',
                def: 'The horizontal movement of air from an area of high pressure to an area of lower pressure',
                lookalikes: ['Air pressure', 'Air mass', 'Updraft', 'Humidity', 'Weather front'],
            },
            {
                term: 'Sea breeze',
                def: 'The flow of cooler air from over an ocean or lake toward land',
                lookalikes: ['Land breeze', 'Valley breeze', 'Mountain breeze', 'Ocean current', 'Trade winds'],
            },
            {
                term: 'Land breeze',
                def: 'The flow of air from land to a body of water',
                lookalikes: ['Sea breeze', 'Valley breeze', 'Mountain breeze', 'Runoff', 'Ocean current'],
            },
            {
                term: 'Coriolis effect',
                def: 'The effect of Earth’s rotation on the direction of winds and currents',
                lookalikes: ['Greenhouse effect', 'Doppler effect', 'Revolution', 'Gravity', 'Global winds'],
            },
            {
                term: 'Jet stream',
                def: 'A band of high-speed winds about 10 kilometers above Earth’s surface',
                lookalikes: ['Gulf Stream', 'Trade winds', 'Prevailing westerlies', 'Polar easterlies', 'Doldrums'],
            },
        ],
    },
    {
        id: 't9-guide',
        subject: 'Science',
        topic: 9,
        title: 'Topic 9 Study Guide',
        questions: [
            {
                q: 'Why don’t global winds move in straight paths?',
                answer: 'Earth’s rotation',
                wrong: ['Ocean currents block them', 'Mountains push them aside', 'The Moon’s gravity', 'Sea breezes bend them'],
            },
            {
                q: 'Because of Earth’s rotation, global winds move in paths that are…',
                answer: 'Curved',
                wrong: ['Straight', 'Zigzag', 'Straight up and down'],
            },
            {
                q: 'Why does air in the doldrums rise?',
                answer: 'The equator warms it',
                wrong: ['Cold ocean water cools it', 'Earth’s rotation lifts it', 'Mountains force it upward', 'It is denser than the air around it'],
            },
            {
                q: 'After the air in the doldrums rises, what happens next?',
                answer: 'It cools and sinks',
                wrong: ['It warms up and keeps rising', 'It stops moving', 'It turns into a jet stream', 'It becomes a sea breeze'],
            },
            {
                q: 'The pattern of global winds is driven by…',
                answer: 'Unequal heating and Earth’s rotation',
                wrong: ['Ocean tides and the Moon', 'Sea breezes and land breezes', 'Clouds and rainfall', 'Volcanoes and earthquakes'],
            },
            {
                q: 'How is chocolate melted in a double boiler?',
                answer: 'Convection',
                wrong: ['Radiation', 'Condensation', 'Evaporation', 'Insulation'],
            },
            {
                q: 'What happens to the particles in chocolate as it melts?',
                answer: 'They vibrate faster',
                wrong: ['They vibrate slower', 'They stop moving', 'They get bigger', 'They disappear'],
            },
            {
                q: 'What happens to thermal energy when chocolate melts?',
                answer: 'It increases',
                wrong: ['It decreases', 'It stays the same', 'It drops to zero'],
            },
            {
                q: 'Microwave ovens heat food through…',
                answer: 'Radiation',
                wrong: ['Conduction', 'Convection', 'Condensation', 'Evaporation'],
            },
            {
                q: 'What do cold surface currents do to the air above them?',
                answer: 'Cool it',
                wrong: ['Warm it', 'Have no effect on it', 'Make it rise'],
            },
            {
                q: 'What do warm surface currents do to the air above them?',
                answer: 'Warm it',
                wrong: ['Cool it', 'Have no effect on it', 'Freeze it'],
            },
            {
                q: 'What is the major driving force of land and sea breezes?',
                answer: 'Heating and cooling of water and land',
                wrong: ['Earth’s rotation', 'The jet stream', 'Ocean tides', 'The Coriolis effect'],
            },
            {
                q: 'Which of these does NOT apply to jet streams?',
                answer: 'Their temperature stays the same',
                wrong: ['They are bands of high-speed winds', 'They are about 10 km above Earth’s surface', 'They generally blow from west to east', 'They can shift north and south'],
            },
            {
                q: 'What are two factors that influence wind patterns?',
                answer: 'Coriolis effect and Earth’s rotation',
                wrong: ['Moon phases and ocean tides', 'Clouds and rainfall', 'Volcanoes and earthquakes', 'Sea breezes and land breezes'],
            },
            {
                q: 'Why does warm water rise and cold water sink?',
                answer: 'Differences in density',
                wrong: ['Earth’s rotation', 'Wind pushing it', 'The Moon’s gravity', 'Ocean waves'],
            },
            {
                q: 'Heating food in a pan is an example of…',
                answer: 'Conduction',
                wrong: ['Convection', 'Radiation', 'Condensation'],
            },
            {
                q: 'Boiling water is an example of…',
                answer: 'Convection',
                wrong: ['Conduction', 'Radiation', 'Condensation', 'Insulation'],
            },
            {
                q: 'Cooking a chocolate cake in a microwave is an example of…',
                answer: 'Radiation',
                wrong: ['Conduction', 'Convection', 'Insulation'],
            },
            {
                q: 'If temperature decreases, what happens to thermal energy?',
                answer: 'It decreases too',
                wrong: ['It increases', 'It stays the same', 'It doubles'],
            },
            {
                q: 'What causes wind?',
                answer: 'Uneven heating makes air move from high to low pressure',
                wrong: ['Air moves from low to high pressure', 'Ocean waves push the air', 'Trees waving their branches', 'Clouds moving across the sky'],
            },
        ],
    },
    {
        id: 't9-practice',
        subject: 'Science',
        topic: 9,
        title: 'Topic 9 Practice Test',
        items: [
            {
                type: 'sort',
                q: 'Sort each example into the type of energy transfer it shows.',
                categories: ['Conduction', 'Convection', 'Radiation'],
                pick: 6,
                rows: [
                    { text: 'Heating food in a pan on the stove', cat: 'Conduction' },
                    { text: 'A metal spoon getting hot in a bowl of soup', cat: 'Conduction' },
                    { text: 'Touching a hot stovetop and burning your hand', cat: 'Conduction' },
                    { text: 'Water circulating in a pot as it boils', cat: 'Convection' },
                    { text: 'Melting chocolate in a double boiler', cat: 'Convection' },
                    { text: 'Warm air from a heater rising and spreading through a room', cat: 'Convection' },
                    { text: 'Cooking a chocolate cake in a microwave', cat: 'Radiation' },
                    { text: 'Feeling the sun’s warmth on your face', cat: 'Radiation' },
                ],
            },
            {
                type: 'multi',
                q: 'Which TWO things drive the pattern of global winds? Select two answers.',
                correct: ['Unequal heating of Earth’s surface', 'Earth’s rotation'],
                wrong: ['Ocean tides', 'The Moon’s gravity', 'Land and sea breezes'],
            },
            {
                type: 'cloze',
                q: 'Choose the words that correctly complete the sentences.',
                text: 'Global winds do not move in straight paths. Because of Earth’s [[rotation|revolution|tilt]], they follow [[curved|straight|zigzag]] paths. This is called the [[Coriolis effect|greenhouse effect|jet stream]].',
            },
            {
                type: 'order',
                q: 'Put the steps of how a sea breeze forms in order, from first to last.',
                steps: [
                    'During the day, land heats up faster than water.',
                    'Air over the land warms and rises.',
                    'An area of lower pressure forms over the land.',
                    'Cooler air over the water flows toward the land.',
                ],
            },
            {
                type: 'twopart',
                a: {
                    q: 'Part A: A student melts chocolate in a microwave. How does the microwave heat the chocolate?',
                    answer: 'Radiation',
                    wrong: ['Conduction', 'Convection', 'Condensation'],
                },
                b: {
                    q: 'Part B: Which statement best describes the chocolate’s particles as it melts?',
                    answer: 'They gain thermal energy and vibrate faster.',
                    wrong: ['They lose thermal energy and slow down.', 'They stop moving completely.', 'They gain thermal energy and get bigger.'],
                },
            },
            {
                type: 'sort',
                q: 'Decide whether each statement is true or false.',
                categories: ['True', 'False'],
                pick: 5,
                rows: [
                    { text: 'If temperature decreases, thermal energy decreases too.', cat: 'True' },
                    { text: 'Warm surface currents warm the air above them.', cat: 'True' },
                    { text: 'Microwaves heat food by radiation.', cat: 'True' },
                    { text: 'Air in the doldrums rises because the equator warms it.', cat: 'True' },
                    { text: 'Cold surface currents warm the air above them.', cat: 'False' },
                    { text: 'Wind moves from areas of low pressure to areas of high pressure.', cat: 'False' },
                    { text: 'The temperature of a jet stream always stays the same.', cat: 'False' },
                    { text: 'Global winds move in straight paths.', cat: 'False' },
                ],
            },
            {
                type: 'mc',
                q: 'What is the major driving force of land and sea breezes?',
                answer: 'The heating and cooling of water and land',
                wrong: ['Earth’s rotation', 'The jet stream', 'Ocean tides', 'The Coriolis effect'],
            },
            {
                type: 'cloze',
                q: 'Choose the words that correctly complete the sentence.',
                text: 'Warm water is [[less|more]] dense than cold water, so warm water [[rises|sinks]] and cold water [[sinks|rises]].',
            },
            {
                type: 'order',
                q: 'Put these events at the equator (the doldrums) in order, from first to last.',
                steps: [
                    'The sun strongly heats the air at the equator.',
                    'The warm air rises.',
                    'As it rises, the air begins to cool.',
                    'The cooled air sinks.',
                ],
            },
            {
                type: 'multi',
                q: 'Which statements describe jet streams? Select all that apply.',
                correct: ['They are bands of high-speed winds.', 'They are about 10 km above Earth’s surface.', 'They generally blow from west to east.'],
                wrong: ['Their temperature always stays the same.', 'They blow along the ground.', 'They are caused by ocean tides.'],
            },
            {
                type: 'cloze',
                q: 'Choose the words that correctly complete the sentences.',
                text: 'At night, land cools [[faster|slower]] than water. Air flows from the [[land|water]] toward the [[water|land]]. This is called a [[land breeze|sea breeze|jet stream]].',
            },
            {
                type: 'sort',
                q: 'Match each description with the correct term.',
                categories: ['Radiation', 'Convection', 'Conduction', 'Greenhouse effect', 'Coriolis effect'],
                pick: 5,
                rows: [
                    { text: 'The transfer of energy by electromagnetic waves', cat: 'Radiation' },
                    { text: 'The transfer of thermal energy by the movement of a fluid', cat: 'Convection' },
                    { text: 'The transfer of energy between objects that are in direct contact', cat: 'Conduction' },
                    { text: 'The trapping of heat near a planet’s surface by certain gases', cat: 'Greenhouse effect' },
                    { text: 'The effect of Earth’s rotation on the direction of winds and currents', cat: 'Coriolis effect' },
                ],
            },
            {
                type: 'mc',
                q: 'On a sunny afternoon at the beach, which way does the breeze usually blow?',
                answer: 'From the water toward the land',
                wrong: ['From the land toward the water', 'Straight up from the sand', 'Along the shoreline only'],
            },
            {
                type: 'mc',
                q: 'Which statement best explains what causes wind?',
                answer: 'Uneven heating makes air move from high to low pressure.',
                wrong: ['Air moves from low to high pressure.', 'Ocean waves push the air.', 'Clouds pull the air along with them.'],
            },
            {
                type: 'cloze',
                q: 'Choose the words that correctly complete the sentence.',
                text: 'When chocolate melts, its thermal energy [[increases|decreases|stays the same]] and its particles move [[faster|slower]].',
            },
        ],
    },
];
