// Pages in /public that use the shared header, sidebar, breadcrumbs and footer.
// hub:   sidebar link set (imat | cents | study-italy | tolc)
// trail: breadcrumb links between Home and the current page
// tabs:  [label, id of the section it jumps to]
// guide: full-width page (guide.css) with no sidebar; the link lists shown at its end
// lang:  'tr' for the pages in public/tr/ (labels in tr.mjs); alt: the English page
const IMAT = ['IMAT', '/imat'];
const CENTS = ['CEnT-S', '/cent-s'];
const ITALY = ['Study in Italy', '/study-in-italy-guide-2027'];

export const pages = {
  'cent-s': { guide: ['cents', 'study-italy'] },
  imat: { guide: ['imat', 'study-italy'] },
  'imat-syllabus-2027': { guide: ['imat', 'study-italy'] },
  'tr/imat': { guide: ['imat', 'italy'], lang: 'tr', alt: '/imat' },
  'tr/italyada-tip-okumak': { guide: ['imat', 'italy'], lang: 'tr', alt: '/study-in-italy-guide-2027' },
  'tr/cents-sinavi-sorulari': { guide: ['cents', 'italy'], lang: 'tr', alt: '/cent-s-previous-year-papers-pdf' },
  'tr/cents-deneme-sinavi': { guide: ['cents', 'italy'], lang: 'tr', alt: '/cent-s-free-practice-test' },
  'tr/cents-sinav-tarihleri': { guide: ['cents', 'italy'], lang: 'tr', alt: '/cent-s-important-dates-2027' },
  'cent-s-exam-fees': {
    hub: 'cents', trail: [CENTS], current: 'CEnT-S Exam Fees',
    tabs: [['Overview', 'overview'], ['Total Cost', 'total-cost'], ['Payment', 'payment'], ['Waivers', 'waivers'], ['Refunds', 'refunds'], ['Budget', 'budget'], ['FAQs', 'faqs']],
  },
  'cent-s-for-turkish-students': {
    hub: 'study-italy', trail: [ITALY], current: 'CEnT-S for Turkish Students',
    tabs: [['Overview', 'overview'], ['Exam', 'exam'], ['Costs', 'costs'], ['Denklik', 'denklik'], ['Timeline', 'timeline'], ['Scholarships', 'scholarships'], ['Visa', 'visa'], ['FAQs', 'faqs']],
  },
  'cent-s-free-practice-test': {
    hub: 'cents', trail: [CENTS], current: 'Free Practice Test',
    tabs: [['Overview', 'overview'], ['Take the Test', 'quizApp'], ['About', 'about'], ['Scoring', 'scoring'], ['How to Prepare', 'prepare'], ['FAQs', 'faqs']],
  },
  'imat-cutoff-estimator': {
    hub: 'imat', trail: [IMAT], current: 'IMAT Cutoff Estimator',
    tabs: [['Estimator', 'overview'], ['Cutoffs Explained', 'cutoffs'], ['Method', 'method'], ['Factors', 'factors'], ['University Tiers', 'tiers'], ['EU vs Non-EU', 'eu-non-eu'], ['FAQs', 'faqs']],
  },
  'imat-free-practice-test': {
    hub: 'imat', trail: [IMAT], current: 'Free Practice Test',
    tabs: [['Overview', 'overview'], ['Take the Test', 'quizApp'], ['About', 'about'], ['Scoring', 'scoring'], ['How to Prepare', 'prepare'], ['FAQs', 'faqs']],
  },
  'imat-from-india': {
    hub: 'study-italy', trail: [ITALY], current: 'IMAT from India',
    tabs: [['Overview', 'overview'], ['IMAT vs NEET', 'vs-neet'], ['Eligibility', 'eligibility'], ['Costs', 'costs'], ['Application', 'application'], ['Visa', 'visa'], ['Universities', 'universities'], ['FAQs', 'faqs']],
  },
  'imat-past-papers': { guide: ['imat', 'study-italy'] },
  'imat-preparation-books': {
    hub: 'imat', trail: [IMAT], current: 'IMAT Preparation Books',
    tabs: [['Overview', 'overview'], ['Biology', 'biology'], ['Chemistry', 'chemistry'], ['Physics & Math', 'physics-math'], ['Logic', 'logic'], ['Study Plan', 'study-plan'], ['FAQs', 'faqs']],
  },
  'imat-question-bank': {
    hub: 'imat', trail: [IMAT], current: 'IMAT Question Bank',
    tabs: [['Overview', 'overview'], ['Subjects', 'subjects'], ['Features', 'features'], ['Samples', 'samples'], ['vs Past Papers', 'vs-past-papers'], ['How to Use', 'how-to-use'], ['FAQs', 'faqs']],
  },
  'imat-score-calculator': { guide: ['imat', 'study-italy'] },
  'imat-scoring-system': {
    hub: 'imat', trail: [IMAT], current: 'IMAT Scoring System',
    tabs: [['Overview', 'overview'], ['How It Works', 'scoring'], ['Score Ranges', 'ranges'], ['Cutoffs', 'cutoffs'], ['Guessing', 'guessing'], ['Rankings', 'rankings'], ['Strategy', 'strategy'], ['FAQs', 'faqs']],
  },
  'imat-vs-neet': {
    hub: 'imat', trail: [IMAT], current: 'IMAT vs NEET',
    tabs: [['Overview', 'overview'], ['Comparison', 'comparison'], ['Difficulty', 'difficulty'], ['Syllabus', 'syllabus'], ['Costs', 'costs'], ['Careers', 'careers'], ['Which to Choose', 'choose'], ['FAQs', 'faqs']],
  },
  'study-medicine-italy-from-bangladesh': {
    hub: 'study-italy', trail: [ITALY], current: 'From Bangladesh',
    tabs: [['Overview', 'overview'], ['Exams', 'exams'], ['Costs', 'costs'], ['BMDC', 'recognition'], ['Visa', 'visa'], ['Scholarships', 'scholarships'], ['Timeline', 'timeline'], ['FAQs', 'faqs']],
  },
  'study-medicine-italy-from-pakistan': {
    hub: 'study-italy', trail: [ITALY], current: 'From Pakistan',
    tabs: [['Overview', 'overview'], ['IMAT vs MDCAT', 'vs-mdcat'], ['Eligibility', 'eligibility'], ['Costs', 'costs'], ['Scholarships', 'scholarships'], ['Application', 'application'], ['HEC', 'recognition'], ['FAQs', 'faqs']],
  },
  'tolc-med-vs-imat': {
    hub: 'tolc', trail: [IMAT], current: 'TOLC-Med vs IMAT',
    tabs: [['Overview', 'overview'], ['Comparison', 'comparison'], ['Which Exam', 'which-exam'], ['History', 'history'], ['Difficulty', 'difficulty'], ['What Changes', 'transition'], ['FAQs', 'faqs']],
  },
  'universitaly-pre-enrollment-guide': {
    hub: 'study-italy', trail: [ITALY], current: 'Universitaly Pre-Enrollment Guide',
    tabs: [['Overview', 'overview'], ['Key Dates', 'dates'], ['Steps', 'steps'], ['Documents', 'documents'], ['By Country', 'countries'], ['Mistakes', 'mistakes'], ['Next Steps', 'next'], ['FAQs', 'faqs']],
  },
};
