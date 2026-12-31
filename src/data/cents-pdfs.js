// Free CEnT-S PDFs listed on /cent-s-previous-year-papers-pdf. Read by the React page and
// by api/static-seo-router.js, so visitors and search engines get the same list.
const file = (name) => `/pdf/${name}`;
const resource = (slug) => `/resources/${slug}`;

export const samplePaper = {
  href: file('cent-s-sample-paper-2027.pdf'),
  title: 'CEnT-S sample paper 2027 with answers',
  note: '65 questions, 140 minutes, answer key and a solution for every question. 14 pages.',
};

export const pdfGroups = [
  {
    heading: 'CEnT-S 2027 format',
    text: 'Six sections, with reading and comprehension. Start here.',
    items: [
      samplePaper,
      { href: file('cent-s-syllabus-2027.pdf'), title: 'CEnT-S syllabus 2027 PDF', note: 'Every topic as a checklist. 4 pages.' },
      { href: resource('cent-s-reading-and-comprehension-syllabus-pdf'), title: 'Reading and Comprehension syllabus', note: 'The section added in November 2026, with worked examples. 12 pages.' },
    ],
  },
  {
    heading: 'CEnT-S mock test PDFs, earlier format',
    text: 'Each has 55 questions and an answer key. They come from before November 2026, so there is no reading section. Use them for extra maths, science and logic questions, not for timing. You can read them online. To download one you need a free account.',
    items: [
      { href: resource('cent-s-mock-test-1-feb-pdf'), title: 'CEnT-S mock test 1', note: '55 questions, 17 pages' },
      { href: resource('cent-s-mock-test-2-feb-pdf'), title: 'CEnT-S mock test 2', note: '55 questions, 15 pages' },
      { href: resource('cent-s-mock-test-3-feb-pdf'), title: 'CEnT-S mock test 3', note: '55 questions, 24 pages' },
      { href: resource('cent-s-mock-test-free-pdf'), title: 'CEnT-S mock test 4', note: '55 questions, 22 pages' },
      { href: resource('cent-s-free-mock-test-pdf'), title: 'CEnT-S mock test 5', note: '55 questions, 12 pages' },
      { href: resource('cent-s-international-mock-test-1-pdf'), title: 'International mock test 1', note: '55 questions, 14 pages' },
      { href: resource('cent-s-international-mock-test-2-pdf'), title: 'International mock test 2', note: '55 questions, 13 pages' },
    ],
  },
  {
    heading: 'Sample chapters by subject',
    text: 'Five or six pages from each of our CEnT-S 2027 books.',
    items: [
      { href: resource('cent-s-mathematics-exam-preparation-book-pdf-2027'), title: 'Mathematics', note: '6 pages' },
      { href: resource('cent-s-reasoning-on-texts-and-data-exam-preparation-book-pdf-2027'), title: 'Reasoning on Texts and Data', note: '5 pages' },
      { href: resource('cent-s-reading-and-comprehension-exam-preparation-book-pdf-2027'), title: 'Reading and Comprehension', note: '6 pages' },
      { href: resource('cent-s-biology-exam-preparation-book-pdf-2027'), title: 'Biology', note: '6 pages' },
      { href: resource('cent-s-chemistry-exam-preparation-book-pdf-2027'), title: 'Chemistry', note: '6 pages' },
      { href: resource('cent-s-physics-exam-preparation-book-pdf-2027'), title: 'Physics', note: '6 pages' },
    ],
  },
];

export const samplePapersSeo = {
  title: 'CEnT-S Exam Sample Paper & Questions PDF 2027 (Free Download) | ItaloStudy',
  description: 'Download a free CEnT-S sample paper PDF for 2027: 65 exam questions in six sections, with answers and solutions. Plus seven older mock tests and the syllabus as a PDF.',
  h1: 'CEnT-S Sample Paper and Exam Questions PDF, 2027',
  intro: 'Download a full CEnT-S sample paper for free: 65 questions in the 2027 format, with the answers and a solution for each one. No account, no email. More practice PDFs are listed below.',
};

export const samplePapersFaqs = [
  { question: 'Where can I download a CEnT-S sample paper PDF?', answer: 'On this page. The 2027 sample paper is free and has 65 questions in six sections, an answer key and a solution for every question. You don’t need an account.' },
  { question: 'Has CISIA published CEnT-S previous year question papers?', answer: 'No. The questions come from a private bank and are used again, so CISIA doesn’t release past papers. It has free practice tests in the practice area of its own website.' },
  { question: 'Is this an official CISIA paper?', answer: 'No. ItaloStudy wrote it from the CISIA syllabus. It has the same sections, number of questions, times and marking as the test.' },
  { question: 'Do the PDFs include answers?', answer: 'Yes. The 2027 sample paper has an answer key and solutions. The older mock tests have an answer key on their last pages.' },
  { question: 'Which PDF has the 2027 format?', answer: 'The sample paper at the top: 65 questions in 140 minutes. The seven older mock tests have 55 questions and no reading section, because that was the format before November 2026.' },
  { question: 'How is the CEnT-S marked?', answer: 'A right answer gives 1 point, a blank gives 0 and a wrong answer takes away 0.25. The highest score is 65.' },
  { question: 'Can I take the test online instead of on paper?', answer: 'Yes. The free mock test at /cent-s-mock runs on a computer with a timer for each section, like the exam.' },
];
