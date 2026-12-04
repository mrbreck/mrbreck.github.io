// Vocabulary quizzes. Each list shows up under "Vocabulary" in the sidebar.
// A question shows a definition; the student picks the matching term out
// of four.
//
// To add a lesson, copy an entry:
//   id        unique; also the page link, e.g. HomeworkHelper/#t9-l1
//   subject   shown in the sidebar
//   topic, lesson
//   terms     [{ term, def, lookalikes }]
//             def         definition exactly as on the sheet
//             lookalikes  wrong answers that are easy to mix up with the
//                         term. Must NOT also fit the definition.
// Wrong answers: two lookalikes, plus one more from the leftover lookalikes
// or the other terms on the list. Reshuffled on every Reset & Randomize.
//
// A review list ({ id, title, include: [ids] }) quizzes several lessons.
window.HOMEWORK_HELPER_VOCAB_LISTS = [
    {
        id: 't9-l1',
        subject: 'Science',
        topic: 9,
        lesson: 1,
        terms: [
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
        ],
    },
    {
        id: 't9-l2',
        subject: 'Science',
        topic: 9,
        lesson: 2,
        terms: [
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
        id: 't9-review',
        subject: 'Science',
        topic: 9,
        title: 'Topic 9 Review',
        include: ['t9-l1', 't9-l2'],
    },
];
