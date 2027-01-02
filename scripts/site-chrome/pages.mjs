// Pages in /public that use the shared header, sidebar, breadcrumbs and footer.
// hub:   sidebar link set (imat | cents | study-italy | tolc | bocconi)
// trail: breadcrumb links between Home and the current page
// tabs:  [label, id of the section it jumps to]
// guide: full-width page (guide.css) with no sidebar; the link lists shown at its end
// lang:  'tr' for the pages in public/tr/ (labels in tr.mjs); alt: the English page
import guides from '../../src/data/guides/plain.js';

// Pages written in src/data/guides/plain.js get their tabs from their sections.
const tabs = (slug) => [['Overview', 'overview'], ...guides[slug].sections.map((s) => [s.tab, s.id]), ['FAQs', 'faqs']];

const IMAT = ['IMAT', '/imat'];
const CENTS = ['CEnT-S', '/cent-s'];
const ITALY = ['Study in Italy', '/study-in-italy-guide-2027'];

export const pages = {
  'cent-s': { guide: ['cents', 'study-italy'] },
  imat: { guide: ['imat', 'study-italy'] },
  'imat-syllabus-2027': { guide: ['imat', 'study-italy'] },
  bocconi: { guide: ['bocconi', 'study-italy'] },
  'bocconi-mock-test': { guide: ['bocconi', 'study-italy'] },
  'bocconi-test-sample-questions-pdf': { guide: ['bocconi', 'study-italy'] },
  'bocconi-test-math-syllabus': { guide: ['bocconi', 'study-italy'] },
  'bocconi-sat-score': { guide: ['bocconi', 'study-italy'] },
  'bocconi-acceptance-rate': { guide: ['bocconi', 'study-italy'] },
  'learn-italian': { guide: ['italian', 'study-italy'] },
  'ita-l2-test': { guide: ['italian', 'study-italy'] },
  'italian-worksheets-pdf': { guide: ['italian', 'study-italy'] },
  'it/imat': { guide: ['imat', 'cents'] },
  'it/simulazione-imat': { guide: ['imat', 'cents'] },
  'it/medicina-in-inglese': { guide: ['imat', 'cents'] },
  'it/cent-s': { guide: ['cents', 'tolc'] },
  'it/simulazione-cent-s': { guide: ['cents', 'tolc'] },
  'tr/imat': { guide: ['imat', 'italy'] },
  'tr/italyada-tip-okumak': { guide: ['imat', 'italy'] },
  'tr/cents-sinavi-sorulari': { guide: ['cents', 'italy'] },
  'tr/cents-deneme-sinavi': { guide: ['cents', 'italy'] },
  'tr/cents-sinav-tarihleri': { guide: ['cents', 'italy'] },
  'cent-s-exam-fees': {
    hub: 'cents', trail: [CENTS], current: 'CEnT-S Exam Fees',
    tabs: tabs('cent-s-exam-fees'),
  },
  'cent-s-for-turkish-students': {
    hub: 'study-italy', trail: [ITALY], current: 'CEnT-S for Turkish Students',
    tabs: tabs('cent-s-for-turkish-students'),
  },
  'cent-s-free-practice-test': {
    hub: 'cents', trail: [CENTS], current: 'Free Practice Test',
    tabs: [['Overview', 'overview'], ['Take the Test', 'quizApp'], ['About', 'about'], ['Scoring', 'scoring'], ['How to Prepare', 'prepare'], ['FAQs', 'faqs']],
  },
  'imat-cutoff-estimator': {
    hub: 'imat', trail: [IMAT], current: 'IMAT Cutoff Estimator',
    tabs: tabs('imat-cutoff-estimator'),
  },
  'imat-free-practice-test': {
    hub: 'imat', trail: [IMAT], current: 'Free Practice Test',
    tabs: [['Overview', 'overview'], ['Take the Test', 'quizApp'], ['About', 'about'], ['Scoring', 'scoring'], ['How to Prepare', 'prepare'], ['FAQs', 'faqs']],
  },
  'imat-from-india': {
    hub: 'study-italy', trail: [ITALY], current: 'IMAT from India',
    tabs: tabs('imat-from-india'),
  },
  'imat-past-papers': { guide: ['imat', 'study-italy'] },
  'imat-preparation-books': {
    hub: 'imat', trail: [IMAT], current: 'IMAT Preparation Books',
    tabs: tabs('imat-preparation-books'),
  },
  'imat-question-bank': {
    hub: 'imat', trail: [IMAT], current: 'IMAT Question Bank',
    tabs: tabs('imat-question-bank'),
  },
  'imat-score-calculator': { guide: ['imat', 'study-italy'] },
  'imat-scoring-system': {
    hub: 'imat', trail: [IMAT], current: 'IMAT Scoring System',
    tabs: tabs('imat-scoring-system'),
  },
  'imat-vs-neet': {
    hub: 'imat', trail: [IMAT], current: 'IMAT vs NEET',
    tabs: tabs('imat-vs-neet'),
  },
  'study-medicine-italy-from-bangladesh': {
    hub: 'study-italy', trail: [ITALY], current: 'From Bangladesh',
    tabs: tabs('study-medicine-italy-from-bangladesh'),
  },
  'study-medicine-italy-from-pakistan': {
    hub: 'study-italy', trail: [ITALY], current: 'From Pakistan',
    tabs: tabs('study-medicine-italy-from-pakistan'),
  },
  'tolc-med-vs-imat': {
    hub: 'tolc', trail: [IMAT], current: 'TOLC-MED vs IMAT',
    tabs: tabs('tolc-med-vs-imat'),
  },
  'universitaly-pre-enrollment-guide': {
    hub: 'study-italy', trail: [ITALY], current: 'Universitaly Pre-Enrollment Guide',
    tabs: tabs('universitaly-pre-enrollment-guide'),
  },
};
