type Links = [label: string, path: string][];

export const homeSeo = {
    title: 'ItaloStudy | Free CEnT-S, IMAT & Bocconi Mock Tests & Papers 2027',
    description: 'Free mock tests for the CEnT-S, IMAT and Bocconi test 2027, with practice questions, sample papers, past papers and books. See exam dates and the syllabus.'
};

const store = 'https://store.italostudy.com/';

/** Prices are the fallback: the page loads the live ones from the store. */
export const mockPacks = [
    { slug: 'cent-s-mock-ladder-5-full-length-mock-tests-2027', name: 'Mock Ladder', text: '5 mocks, new 2027 format', price: 5.99, img: 'cent-s-mock-ladder-5-mock-tests' },
    { slug: 'cent-s-international-5-mock-test-series-2027', name: 'International', text: '5 mocks', price: 4.99, img: 'cent-s-international-5-mock-tests' },
    { slug: 'cent-s-pulse-mini-5-mock-tests', name: 'Pulse Mini', text: '5 mocks', price: 4.99, img: 'cent-s-pulse-mini-5-mock-tests' },
    { slug: 'cent-s-pulse-practice-10-mock-tests', name: 'Pulse Practice', text: '10 mocks', price: 7.99, img: 'cent-s-pulse-practice-10-mock-tests' },
    { slug: 'cent-s-pulse-complete-15-mock-test-series', name: 'Pulse Complete', text: '14 mocks ready, 1 coming', price: 10.99, img: 'cent-s-pulse-complete-15-mock-tests' },
    { slug: 'cent-s-ultimate-20-mock-test-bundle-2027', name: 'Ultimate Bundle', text: '19 mocks ready, 1 coming', price: 14.99, img: 'cent-s-ultimate-20-mock-tests' }
];

export const imatBooks = [
    { slug: 'imat-2027-reading-skills-general-knowledge-book-pdf', name: 'Reading and general knowledge', img: 'imat-reading-general-knowledge-book-2027' },
    { slug: 'imat-2027-logical-reasoning-problem-solving-book-pdf', name: 'Logical reasoning', img: 'imat-logical-reasoning-book-2027' },
    { slug: 'imat-2027-biology-book-pdf', name: 'Biology', img: 'imat-biology-book-2027' },
    { slug: 'imat-2027-chemistry-book-pdf', name: 'Chemistry', img: 'imat-chemistry-book-2027' },
    { slug: 'imat-2027-physics-mathematics-book-pdf', name: 'Physics and maths', img: 'imat-physics-mathematics-book-2027' }
];

export const centsBooks = [
    { slug: 'ItaloStudy-CEnT-S-2027-Reading-and-Comprehension-Theory-Textbook', name: 'Reading comprehension', img: 'cent-s-reading-comprehension-book-2027' },
    { slug: 'ItaloStudy-CEnT-S-Reasoning-on-Texts-and-Data-Theory-Textbook', name: 'Reasoning on texts and data', img: 'cent-s-reasoning-texts-data-book-2027' },
    { slug: 'ItaloStudy-CEnT-S-Mathematics-Theory-Textbook', name: 'Mathematics', img: 'cent-s-mathematics-book-2027' },
    { slug: 'ItaloStudy-CEnT-S-Biology-Theory-Textbook', name: 'Biology', img: 'cent-s-biology-book-2027' },
    { slug: 'ItaloStudy-CEnT-S-Chemistry-Theory-Textbook', name: 'Chemistry', img: 'cent-s-chemistry-book-2027' },
    { slug: 'ItaloStudy-CEnT-S-Physics-Theory-Textbook', name: 'Physics', img: 'cent-s-physics-book-2027' }
];

export const bocconiBooks = [
    { slug: 'bocconi-online-test-2027-mathematics', name: 'Mathematics', img: 'bocconi-mathematics-book-2027' },
    { slug: 'bocconi-online-test-2027-reading-comprehension', name: 'Reading comprehension', img: 'bocconi-reading-comprehension-book-2027' },
    { slug: 'bocconi-online-test-2027-numerical-reasoning', name: 'Numerical reasoning', img: 'bocconi-numerical-reasoning-book-2027' },
    { slug: 'bocconi-online-test-2027-critical-thinking', name: 'Critical thinking', img: 'bocconi-critical-thinking-book-2027' }
];

export const bocconiBundle = 'bocconi-online-test-2027-subject-bundle';
export const imatBundle = 'imat-2027-complete-book-bundle';
export const centsBundle = 'cent-s-2027-complete-theory-book-bundle';
export const storeUrl = (slug = '') => store + slug;

/** Course covers by database slug. Titles and "Coming soon" come from the courses table. */
export const courses = [
    { slug: 'cent-s-2026-video-course', path: '/courses/cent-s-2026-video-course', title: 'CEnT‑S Reasoning on Texts & Data', img: 'cent-s-reasoning-video-course', open: true },
    { slug: 'imat-2026-course', path: '/courses', title: 'IMAT 2027 Complete Course', img: 'imat-2027-video-course', open: false },
    { slug: 'biology-cent-s-2026-course', path: '/courses', title: 'CEnT‑S Biology', img: 'cent-s-biology-video-course', open: false },
    { slug: 'chemistry-course', path: '/courses', title: 'CEnT‑S Chemistry', img: 'cent-s-chemistry-video-course', open: false },
    { slug: 'mathematics-cent-s2026-course', path: '/courses', title: 'CEnT‑S Mathematics', img: 'cent-s-mathematics-video-course', open: false },
    { slug: 'physics-cent-s-2027-course', path: '/courses', title: 'CEnT‑S Physics', img: 'cent-s-physics-video-course', open: false }
];

export const guides: { title: string; links: Links }[] = [
    {
        title: 'CEnT‑S 2027',
        links: [
            ['CEnT‑S guide 2027', '/cent-s'],
            ['CEnT‑S syllabus 2027', '/cent-s-syllabus-2027'],
            ['CEnT‑S exam pattern', '/cent-s-exam-pattern-2027'],
            ['CEnT‑S exam dates 2027', '/cent-s-important-dates-2027'],
            ['CEnT‑S registration', '/cent-s-registration-process-2027'],
            ['CEnT‑S exam fees', '/cent-s-exam-fees'],
            ['CEnT‑S eligibility', '/cent-s-eligibility-criteria'],
            ['CEnT‑S cutoff scores', '/cent-s-cutoff-2027'],
            ['CEnT‑S mock test, free', '/cent-s-mock'],
            ['CEnT‑S exam questions PDF', '/cent-s-exam-preparation-book-pdf-free-download'],
            ['CEnT‑S sample paper', '/cent-s-previous-year-papers-pdf'],
            ['CEnT‑S best books', '/best-books-for-cent-s-2027'],
            ['CEnT‑S study plan', '/cent-s-preparation-strategy-2027'],
            ['For Turkish students', '/cent-s-for-turkish-students']
        ]
    },
    {
        title: 'IMAT 2027',
        links: [
            ['IMAT guide 2027', '/imat'],
            ['IMAT syllabus 2027', '/imat-syllabus-2027'],
            ['IMAT exam pattern', '/imat-exam-pattern-2027'],
            ['IMAT exam dates 2027', '/imat-exam-dates-2027'],
            ['IMAT registration 2027', '/imat-registration-2027'],
            ['IMAT eligibility', '/imat-eligibility-criteria-2027'],
            ['IMAT cutoff trends', '/imat-cutoff-trends-2027'],
            ['IMAT cutoff estimator', '/imat-cutoff-estimator'],
            ['IMAT scoring system', '/imat-scoring-system'],
            ['IMAT score calculator', '/imat-score-calculator'],
            ['IMAT past papers', '/imat-past-papers'],
            ['IMAT question bank', '/imat-question-bank'],
            ['IMAT mock test, free', '/imat-mock'],
            ['IMAT vs CEnT‑S', '/imat-vs-cents-2027'],
            ['IMAT preparation books', '/imat-preparation-books'],
            ['IMAT study plan', '/imat-preparation-strategy-2027'],
            ['IMAT vs NEET', '/imat-vs-neet'],
            ['What replaced TOLC‑MED', '/tolc-med-vs-imat'],
            ['IMAT from India', '/imat-from-india'],
            ['Medicine from Pakistan', '/study-medicine-italy-from-pakistan'],
            ['Medicine from Bangladesh', '/study-medicine-italy-from-bangladesh']
        ]
    },
    {
        title: 'Bocconi 2027',
        links: [
            ['Bocconi entrance exam 2027', '/bocconi'],
            ['Bocconi mock test, free', '/bocconi-mock-test'],
            ['Bocconi sample questions PDF', '/bocconi-test-sample-questions-pdf'],
            ['Bocconi test syllabus', '/bocconi-test-math-syllabus'],
            ['Bocconi SAT score', '/bocconi-sat-score'],
            ['Bocconi acceptance rate', '/bocconi-acceptance-rate'],
            ['Bocconi test guide 2027/28', '/blog/bocconi-test-2027']
        ]
    },
    {
        title: 'TOLC 2027',
        links: [
            ['TOLC guide 2027', '/tolc-exam-ultimate-guide-2027'],
            ['TOLC syllabus 2027', '/tolc-syllabus-2027'],
            ['TOLC exam pattern', '/tolc-exam-pattern-2027'],
            ['TOLC exam dates 2027', '/tolc-exam-dates-2027'],
            ['TOLC registration', '/tolc-registration-2027'],
            ['TOLC eligibility', '/tolc-eligibility-criteria-2027'],
            ['TOLC mock tests', '/tolc-mock-test-free-2027'],
            ['TOLC practice papers', '/tolc-previous-year-papers-pdf'],
            ['TOLC best books', '/tolc-best-books-2027'],
            ['TOLC study plan', '/tolc-preparation-strategy-2027'],
            ['TOLC cutoff scores', '/tolc-cutoff-trends-2027'],
            ['TOLC passing score', '/tolc-passing-score-explained-2027'],
            ['TOLC difficulty', '/tolc-difficulty-analysis-2027'],
            ['Politecnico di Torino 2027', '/til-i-exam-guide-2027']
        ]
    },
    {
        title: 'Study in Italy',
        links: [
            ['Study in Italy guide 2027', '/study-in-italy-guide-2027'],
            ['Universitaly pre‑enrollment', '/universitaly-pre-enrollment-guide'],
            ['Universities in Italy', '/study-in-italy/universities-2027'],
            ['Tuition fees and scholarships', '/study-in-italy/tuition-fees-2027'],
            ['Study without IELTS', '/study-in-italy/without-ielts'],
            ['How to apply', '/study-in-italy/how-to-apply'],
            ['Student visa', '/study-in-italy-guide-2027#visa']
        ]
    },
    {
        title: 'Italian language',
        links: [
            ['Learn Italian online, A1 to C2', '/learn-italian'],
            ['Italian level test', '/learn-italian#level'],
            ['ITA L2 test', '/ita-l2-test'],
            ['Italian worksheets PDF', '/italian-worksheets-pdf']
        ]
    }
];

/** Keep in step with the homepage entry in api/static-seo-router.js. */
export const homeFaqs: { question: string; answer: string; link: [string, string] }[] = [
    { question: 'Is there a free CEnT-S mock test?', answer: 'Yes. A free account gives you one full mock test and five practice questions every day.', link: ['CEnT‑S mock test', '/cent-s-mock'] },
    { question: 'Where can I find CEnT-S past papers?', answer: 'CISIA has not released any. The closest thing is a mock test in the same format, with the same sections, timing and marking.', link: ['CEnT‑S sample paper', '/cent-s-previous-year-papers-pdf'] },
    { question: 'What is the CEnT-S exam?', answer: 'The CEnT-S (CISIA English Test – Science) is the entrance test for degrees taught in English at Italian public universities: engineering, economics, pharmacy and science. It has 65 questions in 140 minutes, and you register on the CISIA website for €55.', link: ['CEnT‑S guide', '/cent-s'] },
    { question: 'What is the IMAT exam?', answer: 'The IMAT (International Medical Admissions Test) is the entrance exam for medicine, dentistry and veterinary medicine taught in English at Italian public universities. It has 60 questions in 100 minutes and takes place once a year, in September.', link: ['IMAT guide', '/imat'] },
    { question: 'What is the Bocconi entrance exam?', answer: 'It’s Bocconi University’s own test for bachelor and Law programs: 50 questions in 75 minutes, taken at home, €60 for each attempt. It counts for 55% of the selection, and your school grades for the other 45%. Bocconi also accepts the SAT and the ACT.', link: ['Bocconi entrance exam', '/bocconi'] },
    { question: 'Is there a free Bocconi mock test?', answer: 'Yes, and you don’t need an account. It has 50 questions in 75 minutes, three on each screen and no going back, like the real test. You get a score for each area and an explanation for every question.', link: ['Bocconi mock test', '/bocconi-mock-test'] },
    { question: 'When is the IMAT 2027 exam date?', answer: 'It has not been announced. September 2027 is likely. The 2026 exam was on 29 September, and its date came out in a decree on 6 August.', link: ['IMAT exam dates', '/imat-exam-dates-2027'] },
    { question: 'How many questions are in the CEnT-S 2027 exam?', answer: '65 questions in 140 minutes: 10 in reading, 15 in maths, 15 in reasoning, 10 in biology, 10 in chemistry and 5 in physics.', link: ['CEnT‑S exam pattern', '/cent-s-exam-pattern-2027'] },
    { question: 'How is the IMAT score calculated?', answer: 'A right answer adds 1.5 marks, a wrong answer takes away 0.4 and a blank counts 0. With 60 questions, the highest score is 90.', link: ['IMAT score calculator', '/imat-score-calculator'] },
    { question: 'Which books are best for CEnT-S preparation?', answer: 'Start with the CISIA syllabus, then use one theory book for each part of the exam. ItaloStudy has six, one each for reading, reasoning, maths, biology, chemistry and physics.', link: ['CEnT‑S books', '/best-books-for-cent-s-2027'] },
    { question: 'How do I register for the IMAT 2027?', answer: 'You register on the Universitaly website and then pay the exam fee. In 2026 registration was open from 26 August to 9 September and the fee was €130. The dates for 2027 will be in the new decree, expected in August.', link: ['IMAT registration', '/imat-registration-2027'] },
    { question: 'When does Universitaly pre-enrollment open for 2027?', answer: 'It usually opens in spring, and each university sets its own deadline. Non-EU students living outside Italy need it for a study visa. Visa applications for 2027/28 close on 31 October 2027.', link: ['Universitaly pre‑enrollment guide', '/universitaly-pre-enrollment-guide'] },
    { question: 'Can I study in Italy without IELTS?', answer: 'Often, yes. Many universities accept another English certificate, and some accept a school diploma earned in English. The admission call of your degree has the rule.', link: ['Study in Italy without IELTS', '/study-in-italy/without-ielts'] },
    { question: 'Can I study in Italy for free or with a scholarship?', answer: 'Some students do. Public universities charge no tuition if your family’s ISEE income is under €22,000. Students from lower-income families can also apply for a regional DSU scholarship.', link: ['Fees and scholarships', '/study-in-italy/tuition-fees-2027'] },
    { question: 'Is there an ItaloStudy discount code?', answer: 'Yes. The code NEW30 takes 30% off every plan and course. Enter it in the coupon box at checkout.', link: ['Plans and prices', '/pricing'] },
    { question: 'What is ItaloStudy?', answer: 'ItaloStudy is an online exam preparation platform for students applying to Italian universities. It has mock tests, practice questions, past papers, books and video courses for the CEnT-S, IMAT, Bocconi test and TOLC.', link: ['About ItaloStudy', '/about'] }
];
