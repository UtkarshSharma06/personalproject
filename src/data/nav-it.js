// Italian menu, link lists and labels. Used by /it (React) and by the pages in public/it/ (scripts/site-chrome).
// Pages without an Italian version keep their English address.
const imat = [
  ['Test IMAT 2027', '/it/imat'],
  ['Simulazione IMAT', '/it/simulazione-imat'],
  ['Medicina in inglese', '/it/medicina-in-inglese'],
  ['Prove IMAT in PDF', '/imat-past-papers'],
  ['Calcolo punteggio IMAT', '/imat-score-calculator'],
  ['Programma IMAT 2027', '/imat-syllabus-2027'],
  ['Punteggi minimi IMAT', '/imat-cutoff-trends-2027'],
  ['Data IMAT 2027', '/imat-exam-dates-2027'],
  ['Banca domande IMAT', '/imat-question-bank'],
  ['Libri per l’IMAT', '/imat-preparation-books'],
];
const cents = [
  ['Test CEnT-S 2027', '/it/cent-s'],
  ['Simulazione CEnT-S', '/it/simulazione-cent-s'],
  ['Programma CEnT-S 2027', '/cent-s-syllabus-2027'],
  ['Date CEnT-S 2027', '/cent-s-important-dates-2027'],
  ['Costo del CEnT-S', '/cent-s-exam-fees'],
  ['Punteggi minimi CEnT-S', '/cent-s-cutoff-2027'],
  ['Libri per il CEnT-S', '/best-books-for-cent-s-2027'],
  ['Simulazioni complete', '/cent-s-mock'],
];
const tolc = [
  ['Guida al TOLC', '/tolc-exam-ultimate-guide-2027'],
  ['Programma TOLC 2027', '/tolc-syllabus-2027'],
  ['Date TOLC 2027', '/tolc-exam-dates-2027'],
  ['Punteggi e soglie TOLC', '/tolc-cutoff-trends-2027'],
  ['TOLC o IMAT', '/tolc-vs-imat-2027'],
  ['Politecnico di Torino 2027', '/til-i-exam-guide-2027'],
];
const italy = [
  ['Medicina in inglese', '/it/medicina-in-inglese'],
  ['Università italiane', '/study-in-italy/universities-2027'],
  ['Tasse e borse di studio', '/study-in-italy/tuition-fees-2027'],
  ['Cosa c’è al posto del TOLC-MED', '/tolc-med-vs-imat'],
  ['Preiscrizione Universitaly', '/universitaly-pre-enrollment-guide'],
  ['Studiare senza IELTS', '/study-in-italy/without-ielts'],
];
const as = (list) => list.map(([label, path]) => ({ label, path }));
export const links = { imat: as(imat), cents: as(cents), tolc: as(tolc), italy: as(italy) };
export const examPaths = { imat: '/it/imat', cents: '/it/cent-s', tolc: '/tolc-exam-ultimate-guide-2027' };
export const linksHeading = 'Continua da qui';
export const columns = {
  imat: ['IMAT e medicina', [...imat, ['Tasse e borse di studio', '/study-in-italy/tuition-fees-2027'], ['Cosa c’è al posto del TOLC-MED', '/tolc-med-vs-imat']]],
  cents: ['CEnT-S', cents],
  tolc: ['TOLC', tolc],
};

/** Italian for the words in the shared header and footer, by their English text */
export const words = {
  Exams: 'Test', Mocks: 'Simulazioni', 'IMAT Mocks': 'Simulazioni IMAT', 'CEnT-S Mocks': 'Simulazioni CEnT-S',
  Resources: 'Risorse', Free: 'Gratis', Pricing: 'Prezzi', Courses: 'Corsi', Blog: 'Blog', About: 'Chi siamo', 'About Us': 'Chi siamo',
  Store: 'Libri', Contact: 'Contatti', 'Contact Us': 'Contatti', Language: 'Lingua', 'IMAT (Medicine)': 'IMAT (Medicina)',
  'IMAT (Medicine) Hub': 'IMAT (Medicina)', 'CEnT-S Hub': 'CEnT-S', 'TOLC (CISIA) Hub': 'TOLC (CISIA)', 'View Main Guide &rarr;': 'Apri la guida &rarr;',
  'View Main IMAT (Medicine) Guide &rarr;': 'Guida all’IMAT &rarr;', 'View Main CEnT-S Guide &rarr;': 'Guida al CEnT-S &rarr;', 'View Main TOLC (CISIA) Guide &rarr;': 'Guida al TOLC &rarr;',
  'All Exams': 'Test', Hub: '', 'View Main Guide →': 'Apri la guida →', Dashboard: 'Area personale', App: 'Area personale', 'Go to Dashboard': 'Area personale',
  'Video explanations for every exam doubt': 'Video per le domande che non ti tornano',
  Login: 'Accedi', 'Login / Register': 'Accedi / Registrati',
  Company: 'ItaloStudy', 'Blog & News': 'Blog', 'Blog &amp; News': 'Blog', 'ItaloStudy Store': 'Negozio di libri', 'Pricing Plans': 'Prezzi', Status: 'Stato del servizio',
  'CENT-S 2027': 'CEnT-S 2027', 'Study in Italy': 'Studiare in Italia',
  'Empowering students for Italian entrance exams with expert-led preparation and strategic guidance for success.': 'Preparazione ai test d’ingresso delle università italiane: simulazioni, domande spiegate, libri e video corsi.',
  'Coming soon on': 'Presto su', 'Coming soon on the': 'Presto su', Privacy: 'Privacy', Terms: 'Termini di servizio', Refunds: 'Rimborsi',
  '. ALL RIGHTS RESERVED.': '', ' ITALOSTUDY PRIVATE LIMITED. ALL RIGHTS RESERVED.': ' ITALOSTUDY PRIVATE LIMITED. Tutti i diritti riservati.',
  'ItaloStudy is owned and operated by ITALOSTUDY PRIVATE LIMITED.': 'ItaloStudy appartiene a ITALOSTUDY PRIVATE LIMITED, che la gestisce.',
};
export const labels = {
  'Open navigation menu': 'Apri il menu', 'Close navigation menu': 'Chiudi il menu', Main: 'Menu principale', 'Change language': 'Cambia lingua', Menu: 'Menu',
  'Follow ItaloStudy on Instagram': 'ItaloStudy su Instagram', 'Join the ItaloStudy WhatsApp Community': 'Gruppo WhatsApp di ItaloStudy', 'Follow ItaloStudy on LinkedIn': 'ItaloStudy su LinkedIn',
  'Doubtster video explanations': 'Video spiegazioni di Doubtster',
};

/** English page → the same page in Italian. These two carry hreflang tags. */
export const pages = {
  '/': '/it',
  '/imat': '/it/imat',
  '/imat-free-practice-test': '/it/simulazione-imat',
  '/cent-s': '/it/cent-s',
  '/cent-s-free-practice-test': '/it/simulazione-cent-s',
};
/** English page → the closest Italian page. Only for the language menu. */
export const related = {
  '/imat-past-papers': '/it/simulazione-imat',
  '/imat-question-bank': '/it/simulazione-imat',
  '/imat-score-calculator': '/it/imat',
  '/imat-scoring-system': '/it/imat',
  '/imat-cutoff-estimator': '/it/imat',
  '/imat-cutoff-trends-2027': '/it/imat',
  '/imat-exam-dates-2027': '/it/imat',
  '/imat-registration-2027': '/it/imat',
  '/imat-syllabus-2027': '/it/imat',
  '/tolc-med-vs-imat': '/it/medicina-in-inglese',
  '/cent-s-previous-year-papers-pdf': '/it/simulazione-cent-s',
  '/cent-s-important-dates-2027': '/it/cent-s',
  '/cent-s-registration-process-2027': '/it/cent-s',
  '/cent-s-exam-fees': '/it/cent-s',
};

/** The Italian pages, for link rows on related English pages and Italian articles */
export const guides = [
  { href: '/it/imat', label: 'Test IMAT 2027' },
  { href: '/it/simulazione-imat', label: 'Simulazione IMAT' },
  { href: '/it/medicina-in-inglese', label: 'Medicina in inglese in Italia' },
  { href: '/it/cent-s', label: 'Test CEnT-S 2027' },
  { href: '/it/simulazione-cent-s', label: 'Simulazione CEnT-S' },
];

/** Blog articles written in Italian */
export const articles = ['guida-preparazione-imat-2026-strategie-efficaci'];
