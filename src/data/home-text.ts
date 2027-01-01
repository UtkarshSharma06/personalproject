import { guides, homeFaqs, homeSeo } from '@/data/home';

/** English text of the homepage. src/data/home-tr.js has the same fields in Turkish. */
export const homeText = {
    seo: homeSeo,
    intro: {
        title: ['CEnT‑S, IMAT and Bocconi mock tests.', 'Know the exam before you sit it.'],
        text: 'Practice tests, sample papers, past papers and books for the 2027 exams.',
        button: 'Start a free mock test',
        whatsapp: 'Join our WhatsApp group'
    },
    shortcutsLabel: 'Popular pages',
    shortcuts: [
        ['mock', 'CEnT‑S mock test', '/cent-s-mock'],
        ['paper', 'CEnT‑S sample paper', '/cent-s-previous-year-papers-pdf'],
        ['book', 'CEnT‑S books PDF', '/cent-s-exam-preparation-book-pdf-free-download'],
        ['dates', 'CEnT‑S exam dates', '/cent-s-important-dates-2027'],
        ['timer', 'IMAT mock test', '/imat-mock'],
        ['papers', 'IMAT past papers', '/imat-past-papers'],
        ['calculator', 'IMAT score calculator', '/imat-score-calculator'],
        ['list', 'IMAT syllabus', '/imat-syllabus-2027'],
        ['mock', 'Bocconi mock test', '/bocconi-mock-test'],
        ['paper', 'Bocconi sample questions', '/bocconi-test-sample-questions-pdf'],
        ['dates', 'Bocconi test dates', '/bocconi#dates'],
        ['list', 'Bocconi math syllabus', '/bocconi-test-math-syllabus']
    ],
    exam: {
        title: ['Proctored mock tests.', 'As close as practice gets.'],
        text: 'Full CEnT‑S, IMAT and Bocconi simulations with the real timing, the real marking and your camera on.',
        links: [['Free CEnT‑S mock test', '/cent-s-mock'], ['Free IMAT mock test', '/imat-mock'], ['Free Bocconi mock test', '/bocconi-mock-test'], ['All plans', '/pricing#global-plus']],
        alts: [
            'A CEnT-S mock test on ItaloStudy: a reasoning question with a diagram, the exam timer and the question list',
            'Exam proctoring panel showing the camera, face, phone and screen checks'
        ],
        facts: [
            ['Camera check', 'It watches for a phone, a second person or an empty chair.'],
            ['Exam timing', '140 minutes for CEnT‑S, 100 for IMAT, 75 for Bocconi.'],
            ['Negative marking', 'A wrong answer costs marks, so you learn when to skip.'],
            ['Your score at the end', 'See your marks by subject and where you lost them.']
        ]
    },
    practice: {
        title: ['CEnT‑S, IMAT and Bocconi practice questions.', 'In every form the exam uses.'],
        links: [['CEnT‑S practice test', '/cent-s-mock'], ['IMAT question bank', '/imat-question-bank'], ['Bocconi sample questions', '/bocconi-test-sample-questions-pdf']],
        forms: [
            ['Diagrams', 'Family trees, graphs, circuits and cells.', 'CEnT-S practice question with a family tree diagram'],
            ['Reading passages', 'A paragraph to read, then the question.', 'CEnT-S reading comprehension question with its passage'],
            ['Tables and data', 'Find the numbers, then work it out.', 'CEnT-S reasoning question with a data table']
        ]
    },
    explain: {
        title: ['Detailed explanations.', 'Step by step.'],
        text: [
            'See how to reach the right answer, one line at a time. Then see why the one you picked was wrong.',
            'Still stuck? Ask Doubtster about the question you’re on.'
        ],
        link: ['See how Doubtster works', '/doubtster-ai-video-explanations'],
        alts: ['A solved question with its graph and worked steps', 'Explanation of why each wrong option is wrong']
    },
    papers: {
        title: 'Sample papers, past papers and exam guides.',
        cents: {
            title: 'CEnT‑S sample paper and exam questions.',
            text: 'CISIA has not released any past CEnT‑S papers. Practice with sample questions in the 2027 format instead.',
            links: [['Sample paper', '/cent-s-previous-year-papers-pdf'], ['Exam questions PDF', '/cent-s-exam-preparation-book-pdf-free-download']],
            sections: ['Reading', 'Maths', 'Reasoning', 'Biology', 'Chemistry', 'Physics']
        },
        imat: { title: 'IMAT past papers, 2016 to 2026.', text: 'Every paper as a PDF, with answers.', link: ['Open the papers', '/imat-past-papers'] },
        score: {
            title: 'IMAT score calculator.',
            text: 'Enter your answers. Compare your score with past cutoffs.',
            link: ['Work out your score', '/imat-score-calculator'],
            marks: [['Right', '+1.5'], ['Wrong', '−0.4'], ['Blank', '0']]
        },
        /** Only on the English page */
        bocconi: {
            title: 'Bocconi entrance exam.',
            text: '50 questions in 75 minutes, three on each screen, and no way back. Try it free before you pay €60 for the real one.',
            links: [['Bocconi exam guide', '/bocconi'], ['Free mock test', '/bocconi-mock-test'], ['Math syllabus', '/bocconi-test-math-syllabus']],
            sections: [['Math', 24], ['Reading', 11], ['Numerical', 6], ['Critical thinking', 9]]
        } as { title: string; text: string; links: string[][]; sections: [string, number][] } | undefined,
        tolc: {
            title: 'TOLC 2027. Guide, syllabus and exam dates.',
            text: 'Find the TOLC your degree asks for, then plan the exam.',
            links: [['TOLC guide', '/tolc-exam-ultimate-guide-2027'], ['TOLC syllabus', '/tolc-syllabus-2027'], ['TOLC mock tests', '/tolc-mock-test-free-2027']],
            tests: [['TOLC‑I', 'Engineering'], ['TOLC‑E', 'Economics'], ['TOLC‑F', 'Pharmacy'], ['TOLC‑SU', 'Humanities'], ['TOLC‑B', 'Biology']]
        }
    },
    shop: {
        title: 'Preparation books and mock test bundles.',
        price: (n: number) => `€${Number.isInteger(n) ? n : n.toFixed(2)}`,
        /** Texts by product slug, where they differ from src/data/home.ts */
        packs: {} as Record<string, string>,
        mocks: {
            title: 'CEnT‑S mock test bundles',
            text: '5 to 20 full‑length mock tests in PDF, with answer keys and solutions.',
            link: 'See all mock bundles',
            alt: (name: string) => `CEnT-S ${name} mock test bundle`
        },
        bocconi: {
            title: 'Bocconi test 2027 books',
            text: (each: string, all: string) => `One book for each part of the Bocconi online test. 266 pages, 322 questions and 7 section tests. ${each} each, or ${all} for all four.`,
            links: ['Get all four', 'Bocconi exam guide'],
            alt: (name: string) => `Bocconi online test 2027 ${name} book`,
            set: 'All four books'
        },
        imat: {
            title: 'IMAT 2027 books',
            text: (each: string, all: string) => `Five theory books. 543 pages and 1,016 questions. ${each} each, or ${all} for all five.`,
            links: ['Get all five', 'See the IMAT books'],
            alt: (name: string) => `IMAT 2027 ${name} book`
        },
        cents: {
            title: 'CEnT‑S 2027 books',
            text: (each: string, all: string) => `Six theory books. 707 pages and 465+ solved questions. ${each} each, or ${all} for all six.`,
            links: ['Get all six', 'See the CEnT‑S books'],
            alt: (name: string) => `CEnT-S 2027 ${name} book`
        }
    },
    courses: {
        title: ['CEnT‑S and IMAT video courses.', 'In English.'],
        link: 'View all courses',
        open: 'Open now',
        soon: 'Coming soon',
        alt: (name: string) => `${name} video course`,
        /** Course names by slug, where they differ from src/data/home.ts */
        names: {} as Record<string, string>
    },
    table: {
        title: ['CEnT‑S, IMAT and Bocconi 2027.', 'Dates, syllabus and format.'],
        head: ['CEnT‑S', 'IMAT', 'Bocconi'],
        /** Row name, then for each exam the text and an optional small line */
        rows: [
            ['For degrees in', ['Engineering, economics, pharmacy, science'], ['Medicine, dentistry, veterinary medicine'], ['Economics, business, AI and law at Bocconi']],
            ['Exam dates', ['January to September 2027', 'Five windows, one try in each'], ['September 2027, expected', 'Once a year. Date not announced yet'], ['Until 21 January 2027', 'Applicants from Italy: until 22 April']],
            ['Registration', ['Open on the CISIA website', '€55 for each test'], ['On Universitaly', '26 August to 9 September in 2026, €130'], ['On Bocconi’s website', '€60 for each attempt']],
            ['Exam pattern', ['65 questions in 140 minutes'], ['60 questions in 100 minutes'], ['50 questions in 75 minutes']],
            ['Marking', ['+1 right, −0.25 wrong, 0 blank'], ['+1.5 right, −0.4 wrong, 0 blank'], ['+1 right, −0.2 wrong, 0 blank', '−0.33 with three options']],
            ['Syllabus', ['Reading, maths, reasoning, biology, chemistry, physics'], ['Biology, chemistry, physics, maths, logic, reading and general knowledge'], ['Math, reading, numerical reasoning, critical thinking']]
        ] as [string, ...string[][]][],
        more: 'Read more',
        links: [
            [['Syllabus', '/cent-s-syllabus-2027'], ['Exam dates', '/cent-s-important-dates-2027'], ['Registration', '/cent-s-registration-process-2027']],
            [['Syllabus', '/imat-syllabus-2027'], ['Exam dates', '/imat-exam-dates-2027'], ['Registration', '/imat-registration-2027']],
            [['Syllabus', '/bocconi-test-math-syllabus'], ['Exam dates', '/bocconi#dates'], ['Registration', '/bocconi#registration']]
        ]
    },
    app: {
        title: 'Your exam prep app.',
        text: 'Practice questions, mocks, lessons and books on your phone. Same account, same progress.',
        link: 'See the app',
        alts: ['ItaloStudy app home screen with weeks left to the exam and the daily streak', 'Study plan in the ItaloStudy app, split by subject']
    },
    students: {
        title: 'Our students study in',
        rating: ['4.5 on Trustpilot', '100+ reviews', '4.5 out of 5 stars'],
        universities: ['Sapienza University of Rome', 'University of Milan', 'University of Bologna', 'University of Pavia', 'University of Padua'],
        story: {
            quote: '“The ItaloStudy method transformed my preparation. I went from being uncertain to a top-tier candidate.”',
            university: 'University of Padua',
            score: ['40/55', 'CEnT‑S score, on the earlier 55‑question exam'],
            video: ['George’s ItaloStudy review', 'Play George’s video review', 'George Sadrish Veliyath, ItaloStudy student']
        },
        reviews: [
            ['“The interface is clean, the mock exams feel realistic, and the question bank covers all the main topics.”', 'Angelo Fernando'],
            ['“Lots of questions for practice and easy to understand lectures.”', 'Devashish Parihar'],
            ['“Holds plenty of mock tests, and in general is super generous with its resources.”', 'galuh iswardani']
        ],
        note: ''
    },
    guides: { title: ['Free guides.', 'From exam registration to your visa.'], groups: guides },
    faq: { title: 'Questions students ask', link: 'Contact support', items: homeFaqs }
};

export type HomeText = typeof homeText;
