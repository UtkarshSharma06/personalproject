// Text of /blog. Used by src/pages/Blog.tsx and by the server version in api/static-seo-router.js.
export const blogPage = {
    title: 'ItaloStudy Blog | IMAT, CEnT-S & Study in Italy Guides 2027',
    description: 'IMAT and CEnT-S news and guides: IMAT exam date 2027, IMAT 2026 cut-off scores, the new CEnT-S format, the Bocconi test, scholarships and studying in Italy.',
    h1: ['IMAT, CEnT-S and TOLC,', 'explained.'],
    lead: 'Exam dates, cut-off scores, syllabus changes and applications to Italian universities, written after reading the official notices.',
    which: {
        heading: 'Which exam are you taking?',
        exams: [
            {
                name: 'IMAT',
                text: 'Medicine, dentistry and veterinary medicine in English. One test a year, 60 questions in 100 minutes.',
                links: [
                    ['IMAT exam date 2027', '/blog/imat-exam-date-2027', 'Not out yet'],
                    ['IMAT 2026 cut-off scores by university', '/blog/imat-2026-cut-off-scores-expected-final-by-university', 'Milan 74.9'],
                    ['How the 29 September paper went', '/blog/imat-2026-exam-analysis-how-it-went', 'Analysis'],
                    ['IMAT syllabus, every topic', '/imat-syllabus-2027', 'Syllabus'],
                    ['IMAT 2027: the complete guide', '/imat', 'Guide'],
                    ['Test IMAT 2027', '/it/imat', 'Italiano'],
                    ['IMAT sınavı 2027', '/tr/imat', 'Türkçe']
                ]
            },
            {
                name: 'CEnT-S',
                text: 'Engineering, economics, pharmacy and science in English. Five test windows a year, 65 questions in 140 minutes.',
                links: [
                    ['The CEnT-S just got longer', '/blog/cent-s-2027-new-exam-pattern', '65 questions'],
                    ['CEnT-S exam 2027: dates, fees and syllabus', '/cent-s', 'Guide'],
                    ['CEnT-S exam questions, free PDF', '/blog/CEnT-S-exam-questions-pdf', 'Practice'],
                    ['Books and mock tests for 2027', '/blog/cent-s-preparation-books-mock-tests-2027', 'Six books'],
                    ['Test CEnT-S 2027', '/it/cent-s', 'Italiano'],
                    ['CEnT-S (cents sınavı) 2027 rehberi', '/blog/cent-s-2027-sinavi-rehberi', 'Türkçe']
                ]
            }
        ],
        more: {
            text: 'Applying somewhere else?',
            links: [
                ['Bocconi test 2027', '/blog/bocconi-test-2027'],
                ['Bocconi entrance exam', '/bocconi'],
                ['Free Bocconi mock test', '/bocconi-mock-test'],
                ['Bocconi acceptance rate', '/bocconi-acceptance-rate'],
                ['Politecnico di Torino', '/blog/politecnico-di-torino-admission-test-2027'],
                ['Italian universities in English', '/study-in-italy/universities-2027'],
                ['Study in Italy guide', '/study-in-italy-guide-2027'],
                ['Medicina in inglese', '/it/medicina-in-inglese'],
                ['Türkçe sınav rehberleri', '/tr']
            ]
        }
    },
    archive: 'Everything we have published',
    news: { heading: 'Exam news, by email.', text: 'New dates and rule changes, when they are announced.' }
};

/** Titles written in the admin sometimes end with the site name. */
export const cleanTitle = (title) => title.replace(/\s*\|\s*ItaloStudy\s*$/i, '').trim();

/** Newest first, grouped by month: [['December 2026', [post, …]], …] */
export function byMonth(posts) {
    const months = new Map();
    for (const post of posts) {
        const month = new Date(post.created_at).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
        if (!months.has(month)) months.set(month, []);
        months.get(month).push(post);
    }
    return [...months];
}
