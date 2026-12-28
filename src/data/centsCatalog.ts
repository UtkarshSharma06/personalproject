export interface StoreCatalogItem {
    slug: string;
    url: string;
    title: string;
    shortTitle: string;
    badge: string;
    category: 'bundle' | 'theory' | 'mock';
    accentClass: string;
    pillClass: string;
    pagesOrMocks: string;
    chaptersOrScope: string;
    questionCount: string;
    description: string;
    highlights: string[];
}

export const MEGA_BUNDLES: StoreCatalogItem[] = [
    {
        slug: 'cent-s-2027-complete-theory-book-bundle',
        url: 'https://store.italostudy.com/cent-s-2027-complete-theory-book-bundle',
        title: 'The Complete CEnT-S 2027 Theory Book Library (All 6 Books)',
        shortTitle: 'Complete CEnT-S 2027 Library',
        badge: 'ALL 6 THEORY BOOKS',
        category: 'bundle',
        accentClass: 'from-[#6D28D9] to-[#4C1D95]',
        pillClass: 'bg-purple-100 text-[#6D28D9]',
        pagesOrMocks: '707 Pages',
        chaptersOrScope: '95 Syllabus Chapters',
        questionCount: '465+ Practice Questions',
        description:
            'One dedicated English textbook for every section of the 2027 CISIA CEnT-S exam: Reading & Comprehension (96p), Reasoning on Texts & Data (76p), Mathematics (115p), Biology (169p), Chemistry (137p), and Physics (114p). Every answer explained step-by-step.',
        highlights: [
            'Follows the CISIA syllabus, section by section',
            '707 pages of plain-English theory & worked examples',
            '465+ practice questions with detailed explanations',
            'Designed for no-calculator speed & accuracy',
        ],
    },
    {
        slug: 'cent-s-ultimate-20-mock-test-bundle-2027',
        url: 'https://store.italostudy.com/cent-s-ultimate-20-mock-test-bundle-2027',
        title: 'CEnT-S Ultimate Bundle: Pulse + International Mega Mock Bundle (20 Mock Tests)',
        shortTitle: 'Ultimate 20-Mock Bundle',
        badge: '15 PULSE + 5 INTERNATIONAL',
        category: 'bundle',
        accentClass: 'from-[#0F172A] to-[#312E81]',
        pillClass: 'bg-indigo-100 text-indigo-700',
        pagesOrMocks: '20 Full Mocks',
        chaptersOrScope: '55 Questions / Mock',
        questionCount: '1,000+ Live Mock Questions',
        description:
            'Our flagship 20-test simulation library combining all 15 CEnT-S Pulse mocks (Warm-Up Test + 14 progressive exams) with 5 CEnT-S International mocks, answer keys, and QR step-by-step solutions.',
        highlights: [
            '20 mocks (15 Pulse + 5 International)',
            '1,000+ live mock questions for practice by subject',
            'QR step-by-step solutions & answer keys included',
            'Includes Mock 15 upcoming release at no extra cost',
        ],
    },
];

export const THEORY_BOOKS: StoreCatalogItem[] = [
    {
        slug: 'ItaloStudy-CEnT-S-2027-Reading-and-Comprehension-Theory-Textbook',
        url: 'https://store.italostudy.com/ItaloStudy-CEnT-S-2027-Reading-and-Comprehension-Theory-Textbook',
        title: 'CEnT-S 2027 Reading and Comprehension Theory Book',
        shortTitle: 'Reading & Comprehension (2027)',
        badge: '96 PAGES · 11 CHAPTERS',
        category: 'theory',
        accentClass: 'from-[#D95338] to-[#B83B24]',
        pillClass: 'bg-orange-100 text-[#B83B24]',
        pagesOrMocks: '96 Pages',
        chaptersOrScope: '11 Syllabus Chapters',
        questionCount: '40+ Practice Questions',
        description:
            'Every question type of the CEnT-S 2027 reading section taught step-by-step on authentic academic passages: inference, implicit meaning, structure, and argument analysis.',
        highlights: [
            'All 11 chapters of the official CISIA reading syllabus',
            'Worked examples modeled on real test passages',
            '40+ practice questions with explained answers',
            'Chapter summaries & timed passage elimination tips',
        ],
    },
    {
        slug: 'ItaloStudy-CEnT-S-Reasoning-on-Texts-and-Data-Theory-Textbook',
        url: 'https://store.italostudy.com/ItaloStudy-CEnT-S-Reasoning-on-Texts-and-Data-Theory-Textbook',
        title: 'CEnT-S Reasoning on Texts and Data Textbook 2027',
        shortTitle: 'Reasoning on Texts & Data (2027)',
        badge: '76 PAGES · 10 CHAPTERS',
        category: 'theory',
        accentClass: 'from-[#0E7C66] to-[#085A4A]',
        pillClass: 'bg-emerald-100 text-[#085A4A]',
        pagesOrMocks: '76 Pages',
        chaptersOrScope: '10 Syllabus Chapters',
        questionCount: '75 Practice Questions',
        description:
            'Logic, Venn diagrams, truth tables, bar charts, pie charts, and quantitative puzzles made simple—learn repeatable solving frameworks for every CEnT-S data prompt.',
        highlights: [
            'All 10 chapters of the official Reasoning syllabus',
            'Worked examples in authentic CEnT-S test format',
            '75 practice questions with every answer explained',
            'High-speed table & chart interpretation shortcuts',
        ],
    },
    {
        slug: 'ItaloStudy-CEnT-S-Mathematics-Theory-Textbook',
        url: 'https://store.italostudy.com/ItaloStudy-CEnT-S-Mathematics-Theory-Textbook',
        title: 'CEnT-S Mathematics Textbook 2027',
        shortTitle: 'Mathematics Complete Theory (2027)',
        badge: '115 PAGES · 16 CHAPTERS',
        category: 'theory',
        accentClass: 'from-[#1D4ED8] to-[#1E3A8A]',
        pillClass: 'bg-blue-100 text-blue-800',
        pagesOrMocks: '115 Pages',
        chaptersOrScope: '16 Syllabus Chapters',
        questionCount: '100 Practice Questions',
        description:
            'From fractions, algebra, functions, and Euclidean geometry to combinatorics and probability—written with every no-calculator step explicitly shown.',
        highlights: [
            'All 16 chapters of the official Mathematics syllabus',
            '100 practice questions with full written solutions',
            'Real test-format worked examples without calculator reliance',
            'Formula summaries & trap alerts in every chapter',
        ],
    },
    {
        slug: 'ItaloStudy-CEnT-S-Biology-Theory-Textbook',
        url: 'https://store.italostudy.com/ItaloStudy-CEnT-S-Biology-Theory-Textbook',
        title: 'CEnT-S 2027 Biology Book: Complete Theory',
        shortTitle: 'Biology Complete Theory (2027)',
        badge: '169 PAGES · 21 CHAPTERS',
        category: 'theory',
        accentClass: 'from-[#228B4E] to-[#14532D]',
        pillClass: 'bg-green-100 text-green-800',
        pagesOrMocks: '169 Pages',
        chaptersOrScope: '21 Syllabus Chapters',
        questionCount: '80 Practice Questions',
        description:
            'From cell organelles and molecular genetics to human physiology and anatomy—the complete CEnT-S Biology syllabus explained in clear diagrams and plain English.',
        highlights: [
            'All 21 chapters of the official CISIA Biology syllabus',
            '80 practice questions with complete explanations',
            'High-yield labeled biological diagrams',
            'Chapter revision summaries & exam tips throughout',
        ],
    },
    {
        slug: 'ItaloStudy-CEnT-S-Chemistry-Theory-Textbook',
        url: 'https://store.italostudy.com/ItaloStudy-CEnT-S-Chemistry-Theory-Textbook',
        title: 'CEnT-S 2027 Chemistry Book: Theory and Practice',
        shortTitle: 'Chemistry Theory & Practice (2027)',
        badge: '137 PAGES · 21 CHAPTERS',
        category: 'theory',
        accentClass: 'from-[#E07A16] to-[#9A3412]',
        pillClass: 'bg-amber-100 text-amber-800',
        pagesOrMocks: '137 Pages',
        chaptersOrScope: '21 Syllabus Chapters',
        questionCount: '100 Practice Questions',
        description:
            'From atomic structure, stoichiometry, and thermodynamics to acid-base equilibria and organic chemistry—explained one clear calculation step at a time.',
        highlights: [
            'All 21 chapters of the official Chemistry syllabus',
            '100 practice questions with worked explanations',
            'Manual stoichiometry & pH calculation shortcuts',
            'Chapter summaries & high-yield reaction notes',
        ],
    },
    {
        slug: 'ItaloStudy-CEnT-S-Physics-Theory-Textbook',
        url: 'https://store.italostudy.com/ItaloStudy-CEnT-S-Physics-Theory-Textbook',
        title: 'CEnT-S 2027 Physics Book: Theory and Practice',
        shortTitle: 'Physics Theory & Practice (2027)',
        badge: '114 PAGES · 16 CHAPTERS',
        category: 'theory',
        accentClass: 'from-[#3730A3] to-[#1E1B4B]',
        pillClass: 'bg-indigo-100 text-indigo-800',
        pagesOrMocks: '114 Pages',
        chaptersOrScope: '16 Syllabus Chapters',
        questionCount: '70 Practice Questions',
        description:
            'Motion, dynamics, work & energy, fluids, waves, and electromagnetism—master the exact formulas and conceptual intuition behind CISIA Physics problems.',
        highlights: [
            'All 16 chapters of the official Physics syllabus',
            '70 practice questions with every answer explained',
            'Formula derivations and dimensional-analysis checks',
            'Targeted chapter summaries and exam tips',
        ],
    },
];

export const MOCK_SERIES: StoreCatalogItem[] = [
    {
        slug: 'cent-s-mock-ladder-5-full-length-mock-tests-2027',
        url: 'https://store.italostudy.com/cent-s-mock-ladder-5-full-length-mock-tests-2027',
        title: 'CEnT-S 2027 Mock Ladder: 5 Full-Length Tests',
        shortTitle: 'Mock Ladder (Set of 5)',
        badge: 'CURRENT 65-QUESTION FORMAT',
        category: 'mock',
        accentClass: 'from-[#047857] to-[#064E3B]',
        pillClass: 'bg-emerald-100 text-emerald-800',
        pagesOrMocks: '5 Full Mocks',
        chaptersOrScope: '65 Questions, 140 Minutes',
        questionCount: '325 Questions',
        description:
            'Five tests in the format CISIA uses now: 65 questions, 140 minutes and six timed sections. Each one is a step harder than the last.',
        highlights: [
            'Same sections and minutes as the 2027 exam',
            'Answer key with an explanation for all 65 questions',
            'Score page and error log for each test',
        ],
    },
    {
        slug: 'cent-s-international-5-mock-test-series-2027',
        url: 'https://store.italostudy.com/cent-s-international-5-mock-test-series-2027',
        title: '5 Full-Length CEnT-S International Mock Tests (2027)',
        shortTitle: 'International Mocks (Set of 5)',
        badge: '5 MOCK TESTS',
        category: 'mock',
        accentClass: 'from-[#0D5C63] to-[#083D42]',
        pillClass: 'bg-teal-100 text-teal-800',
        pagesOrMocks: '5 Full Mocks',
        chaptersOrScope: 'Mock Tests 1–5',
        questionCount: '275 Questions + QR',
        description:
            'Five CEnT-S mock papers with 55 questions each, the format from before the change, with answer keys and QR step-by-step solutions.',
        highlights: [
            '5 mocks (275 questions)',
            'Extra questions on every subject',
            'QR step-by-step solutions for rapid review',
        ],
    },
    {
        slug: 'cent-s-pulse-complete-15-mock-test-series',
        url: 'https://store.italostudy.com/cent-s-pulse-complete-15-mock-test-series',
        title: 'CEnT-S Pulse Complete: 15 Mock Tests',
        shortTitle: 'Pulse Complete (Set of 15)',
        badge: '15 MOCK TESTS',
        category: 'mock',
        accentClass: 'from-[#5B21B6] to-[#2E1065]',
        pillClass: 'bg-purple-100 text-[#6D28D9]',
        pagesOrMocks: '15 Full Mocks',
        chaptersOrScope: 'Warm-Up + 14 Papers',
        questionCount: '760+ Questions + QR',
        description:
            'The complete progressive Pulse training track: starts with Warm-Up Test 01 and goes up through 15 papers of 55 questions.',
        highlights: [
            '15 mocks of 55 questions (760+ live + Mock 15)',
            'Gets harder from the warm-up to the last paper',
            'Answer keys & QR step-by-step explanations',
        ],
    },
    {
        slug: 'cent-s-pulse-practice-10-mock-tests',
        url: 'https://store.italostudy.com/cent-s-pulse-practice-10-mock-tests',
        title: 'CEnT-S Pulse Practice: 10 Mock Tests',
        shortTitle: 'Pulse Practice (Set of 10)',
        badge: '10 MOCK TESTS',
        category: 'mock',
        accentClass: 'from-[#6D28D9] to-[#3B0764]',
        pillClass: 'bg-purple-100 text-[#6D28D9]',
        pagesOrMocks: '10 Full Mocks',
        chaptersOrScope: 'Pulse Mocks 01–10',
        questionCount: '550 Questions + QR',
        description:
            'Ideal for a 6-to-10 week intensive prep schedule: 10 complete CEnT-S Pulse mock exams with 550 realistic MCQs, answer keys, and QR step-by-step solutions.',
        highlights: [
            '10 mocks (550 questions total)',
            '55 questions per mock, the earlier format',
            'QR step-by-step solutions after every attempt',
        ],
    },
    {
        slug: 'cent-s-pulse-mini-5-mock-tests',
        url: 'https://store.italostudy.com/cent-s-pulse-mini-5-mock-tests',
        title: 'CEnT-S Pulse Mini: 5 Mock Tests',
        shortTitle: 'Pulse Mini (Set of 5)',
        badge: '5 MOCK TESTS',
        category: 'mock',
        accentClass: 'from-[#7C3AED] to-[#4C1D95]',
        pillClass: 'bg-violet-100 text-violet-800',
        pagesOrMocks: '5 Full Mocks',
        chaptersOrScope: 'Pulse Starter Pack',
        questionCount: '275 Questions + QR',
        description:
            'A focused starter set of 5 Pulse mock tests (including Warm-Up Test 01) for final-month readiness checks and negative-marking (-0.25) pacing practice.',
        highlights: [
            '5 mocks of 55 questions (275 in total)',
            'Instant benchmarking for last-month CEnT-S prep',
            'QR step-by-step solutions included',
        ],
    },
];

export const ALL_CENTS_CATALOG: StoreCatalogItem[] = [
    ...MEGA_BUNDLES,
    ...THEORY_BOOKS,
    ...MOCK_SERIES,
];

export function normalizeCentsSlug(slug: string) {
    return decodeURIComponent(slug || '').trim().toLowerCase();
}
