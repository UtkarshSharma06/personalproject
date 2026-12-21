import fs from 'fs';
import path from 'path';

// Per-page SEO metadata and initial SSR content (H1, intro, and visible Related Pages)
const PAGE_SEO = {
  // ─── Homepage & Localization ──────────────────────────────────────
  '': {
    title: 'ItaloStudy | Free CEnT-S, IMAT, TOLC & Italian University Prep Platform',
    description: 'Free preparation for CEnT-S, IMAT, TOLC, TIL-I, SAT & IELTS. Unlimited simulated mock tests, past papers with solutions, cutoff score analyzers & direct admission support for Italian universities.',
    canonical: 'https://italostudy.com/',
    h1: 'ItaloStudy — Europe\'s Trusted Platform for Italian University Admissions & Exam Prep',
    intro: 'ItaloStudy is the official, comprehensive study platform trusted by over 5,000+ international and Italian students preparing for Italian university entrance exams, including CEnT-S, IMAT, TOLC, and TIL-I. Practice with 100+ full-length simulated mocks, over 50,000+ solved questions, past papers, syllabus breakdowns, and cutoff calculators.',
    relatedLinks: [
      { href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide' },
      { href: '/cent-s-mock', label: 'Free CEnT-S Mock Test Simulator' },
      { href: '/cent-s-syllabus-2027', label: 'CEnT-S Syllabus Breakdown' },
      { href: '/imat', label: 'IMAT Exam Ultimate Guide' },
      { href: '/imat-mock', label: 'Free IMAT Mock Exam Simulator' },
      { href: '/imat-past-papers', label: 'IMAT Past Papers with Answers' },
      { href: '/imat-cutoff-trends-2027', label: 'IMAT Cutoff Trends & Analysis' },
      { href: '/tolc-exam-ultimate-guide-2027', label: 'TOLC Exam Ultimate Guide' },
      { href: '/til-i-exam-guide-2027', label: 'Politecnico di Torino TIL-I Guide' },
      { href: '/courses', label: 'ItaloStudy Live & Video Prep Courses' },
      { href: '/study-in-italy-guide-2027', label: 'Study in Italy Complete Guide' },
      { href: '/study-in-italy/universities-2027', label: 'Top Italian Universities for International Students' },
      { href: '/study-in-italy/tuition-fees-2027', label: 'Tuition Fees & DSU Scholarships in Italy' },
      { href: 'https://store.italostudy.com/', label: 'ItaloStudy Store — CEnT-S & IMAT 2027 Books & Mock Packs' },
      { href: '/resources', label: 'Free Study Materials & Exam Resources' },
      { href: '/pricing', label: 'ItaloStudy Platform Pricing & Free Tier' },
      { href: '/blog', label: 'ItaloStudy Admissions & Preparation Blog' },
    ],
    keyPoints: [
      'Comprehensive exam coverage: CEnT-S, IMAT, TOLC (TOLC-E, TOLC-I, TOLC-F, TOLC-MED), TIL-I, SAT, and IELTS',
      'Realistic computer-based testing (CBT) simulator with authentic CISIA and MUR timing and negative marking',
      '100+ simulated mock tests and question bank with 50,000+ verified questions and step-by-step solutions',
      'Historical cutoff score database covering Bologna, Milan, Sapienza, Pavia, Padua, and Tor Vergata',
      'Used by thousands of international students preparing for Italian university entrance exams',
      'Step-by-step guidance for Universitaly pre-enrollment, CIMEA comparability, and Italian student visas',
    ],
  },
  'it': {
    title: 'ItaloStudy | Preparazione Gratuita per CEnT-S, IMAT, SAT e IELTS',
    description: 'Inizia il tuo percorso accademico in Italia con ItaloStudy. Preparazione gratuita con simulazioni illimitate, test ufficiali e supporto all\'ammissione universitaria.',
    canonical: 'https://italostudy.com/it',
    h1: 'ItaloStudy — La Piattaforma Leader per l\'Ammissione Universitaria in Italia',
    intro: 'ItaloStudy aiuta migliaia di studenti a superare con successo i test di ammissione universitari come CEnT-S, IMAT e TOLC. Accedi a simulazioni realistiche, graduatorie storiche e corsi dedicati.',
    relatedLinks: [
      { href: '/cent-s', label: 'Guida Completa Esame CEnT-S' },
      { href: '/imat', label: 'Guida Completa Esame IMAT' },
      { href: '/courses', label: 'Corsi di Preparazione' },
      { href: '/pricing', label: 'Piani e Tariffe' },
    ],
    keyPoints: [
      'Simulatore d\'esame fedele al software ufficiale CISIA e MUR',
      'Oltre 50.000 domande risolte con spiegazioni dettagliate passo-passo',
      'Analisi punteggi minimi e soglie di ammissione per tutte le università italiane',
    ],
  },
  'tr': {
    title: 'ItaloStudy | CEnT-S, IMAT, SAT ve IELTS İçin Ücretsiz Hazırlık',
    description: 'ItaloStudy ile İtalya\'daki üniversite giriş sınavlarına ücretsiz hazırlanın ve deneme sınavlarını çözün. CEnT-S, IMAT ve TOLC hazırlık rehberi.',
    canonical: 'https://italostudy.com/tr',
    h1: 'ItaloStudy — İtalya Üniversite Giriş Sınavları Hazırlık Platformu',
    intro: 'ItaloStudy, İtalya\'da tıp, mühendislik ve fen bilimleri okumak isteyen öğrenciler için CEnT-S, IMAT ve TOLC sınavlarına eksiksiz hazırlık sunar.',
    relatedLinks: [
      { href: '/imat', label: 'IMAT Sınavı Kapsamlı Rehberi' },
      { href: '/cent-s', label: 'CEnT-S Sınavı Kapsamlı Rehberi' },
      { href: '/study-in-italy-guide-2027', label: 'İtalya\'da Üniversite Eğitimi Rehberi' },
    ],
    keyPoints: [
      'CISIA ve MUR formatında gerçek zamanlı online deneme sınavları',
      'İtalya üniversite taban puanları ve kontenjan analizleri',
      'Universitaly ön kayıt ve burs başvuru rehberliği',
    ],
  },
  // ─── CEnT-S Cluster ───────────────────────────────────────────────
  'cent-s': {
    title: 'CEnT-S Exam 2027: Syllabus, Exam Dates, Fees (€55) & Free Mocks | ItaloStudy',
    description: 'Master the Italian CEnT-S 2027 entrance exam. Download official CISIA syllabus, check registration dates, exam fee (€55), and take free full-length simulated mocks.',
    canonical: 'https://italostudy.com/cent-s',
    h1: 'CEnT-S Exam 2027 — Syllabus, Exam Dates, Fees (€55) & Free Mocks',
    intro: 'The CEnT-S (CISIA English Test for Science) is the official English-language entrance examination for STEM, Engineering, and Science Bachelor\'s degrees at top Italian universities. Prepare with authentic CISIA-style full-length simulated mocks, subject breakdowns, official registration guidelines, and historical cutoff benchmarks.',
    relatedLinks: [
      { href: '/cent-s-syllabus-2027', label: 'CEnT-S Syllabus Breakdown & PDF' },
      { href: '/cent-s-registration-process-2027', label: 'CEnT-S Registration & €55 Fee Guide' },
      { href: '/cent-s-mock', label: 'Free CEnT-S Mock Test Simulator' },
      { href: '/cent-s-cutoff-2027', label: 'CEnT-S Cutoff Scores & Rankings' },
      { href: '/cent-s-important-dates-2027', label: 'CEnT-S Exam Dates & Deadlines' },
      { href: '/cent-s-exam-pattern-2027', label: 'CEnT-S Exam Pattern & Marking' },
      { href: '/imat-vs-cents-2027', label: 'IMAT vs CEnT-S Comparison' },
    
      { href: '/cent-s-exam-fees', label: 'CEnT-S Exam Fees (€55 Guide)' },
      { href: '/cent-s-mock', label: 'Free CEnT-S Practice Test' },
      { href: '/cent-s-for-turkish-students', label: 'CEnT-S Guide for Turkish Students' },
    ],
    keyPoints: [
      'Exam Language: 100% in English for English-taught Italian Bachelor programs',
      'Format: 50–55 multiple-choice questions across Mathematics, Logic & Text Reasoning, and Sciences',
      'Standardized Exam Fee: €55 per attempt paid securely via CISIA portal (PagoPA or Credit Card)',
      'Multiple Exam Sessions: Held across Macro-Periods throughout spring, summer, and autumn',
      'Negative Marking: +1 for correct answers, -0.25 for incorrect answers, 0 for unattempted questions',
      '100% Free full-length simulated practice tests with instant scoring and detailed step-by-step solutions',
    ],
    table: {
          "caption": "Official CEnT-S Exam Pattern & Section Breakdown (2027)",
          "headers": [
                "Subject Section",
                "Questions",
                "Time Allotted",
                "Scoring & Marking"
          ],
          "rows": [
                [
                      "Mathematics",
                      "15 Questions",
                      "30 Minutes",
                      "+1.0 Correct, -0.25 Wrong, 0 Blank"
                ],
                [
                      "Text & Data Reasoning",
                      "15 Questions",
                      "30 Minutes",
                      "+1.0 Correct, -0.25 Wrong, 0 Blank"
                ],
                [
                      "Chemistry",
                      "10 Questions",
                      "20 Minutes",
                      "+1.0 Correct, -0.25 Wrong, 0 Blank"
                ],
                [
                      "Physics",
                      "10 Questions",
                      "20 Minutes",
                      "+1.0 Correct, -0.25 Wrong, 0 Blank"
                ],
                [
                      "Biology",
                      "5 Questions",
                      "10 Minutes",
                      "+1.0 Correct, -0.25 Wrong, 0 Blank"
                ],
                [
                      "Total Examination",
                      "55 Questions",
                      "110 Minutes",
                      "Max 55 Points (€55 Registration Fee)"
                ]
          ]
    },
    sections: [
          {
                "heading": "What is the CEnT-S Exam in Italy?",
                "paragraphs": [
                      "The CEnT-S (CISIA English Test — Sciences) is the official English-language standardized entrance examination administered by CISIA for admission to undergraduate degrees in Science, Engineering, Biotechnology, Computer Science, and Data Science across Italian universities.",
                      "Conducted entirely in English, the CEnT-S tests conceptual depth, mathematical fluency, scientific reasoning, and analytical speed. It can be taken either at university testing centers in Italy (@UNI) or remotely from home (@HOME) under secure online proctoring."
                ]
          },
          {
                "heading": "CEnT-S Registration & €55 Exam Fee",
                "paragraphs": [
                      "Registration for the CEnT-S is completed through the official CISIA portal (cisiaonline.it). The exam fee is fixed at €55.00 per sitting for all applicants (EU and non-EU), payable via credit card or PagoPA.",
                      "Candidates may retake the CEnT-S in subsequent macro-periods to improve their score. Participating universities will evaluate your best valid score in their admission ranking lists."
                ]
          }
    ],
    faqs: [
          {
                "question": "How much does the CEnT-S exam cost?",
                "answer": "The official CEnT-S registration fee is €55 per attempt, payable on the CISIA portal via international credit card or PagoPA."
          },
          {
                "question": "Is CEnT-S conducted entirely in English?",
                "answer": "Yes. All 65 questions across Reading Comprehension, Mathematics, Text & Data Reasoning, Biology, Chemistry, and Physics are written and administered in English."
          },
          {
                "question": "Which Italian universities accept the CEnT-S exam?",
                "answer": "Prominent universities accepting CEnT-S include the University of Bologna, University of Milan (Statale), Sapienza University of Rome, University of Padua, and University of Pavia for their English-taught bachelor programs."
          },
          {
                "question": "Are calculators permitted in the CEnT-S exam?",
                "answer": "No calculators are allowed during the CEnT-S exam. Calculations must be worked out manually or approximated mentally."
          },
          {
                "question": "Where can I take free full-length CEnT-S mock tests?",
                "answer": "ItaloStudy offers authentic full-length CEnT-S mock exams simulating CISIA test conditions with realistic timers, negative marking, and detailed answer explanations."
          }
    ],
  },
  'cent-s-exam-ultimate-guide': {
    title: 'CEnT-S Exam 2027: Complete Preparation Guide & Free Resources | ItaloStudy',
    description: 'Definitive CEnT-S 2027 preparation guide: official CISIA syllabus, question structure (55 MCQs), €55 fee, university cutoffs, and free full-length mocks.',
    canonical: 'https://italostudy.com/cent-s-exam-ultimate-guide',
    h1: 'CEnT-S Exam 2027 — The Ultimate Preparation Guide',
    intro: 'The CEnT-S (CISIA English Test — Sciences) is the official Italian university entrance exam for English-taught science and engineering programs. This guide covers everything you need: syllabus breakdown, important dates, registration steps, cutoff scores, and free mock tests on ItaloStudy.',
    relatedLinks: [
      { href: '/cent-s-syllabus-2027', label: 'CEnT-S Syllabus 2027 — Full Breakdown' },
      { href: '/cent-s-exam-pattern-2027', label: 'CEnT-S Exam Pattern & Marking Scheme' },
      { href: '/cent-s-mock', label: 'Free CEnT-S Mock Test 2027' },
      { href: '/cent-s-cutoff-2027', label: 'CEnT-S Cutoff Scores 2027' },
      { href: '/cent-s-registration-process-2027', label: 'CEnT-S Registration & Fee Guide (€55)' },
      { href: '/cent-s-important-dates-2027', label: 'CEnT-S Important Dates 2027' },
      { href: '/imat-vs-cents-2027', label: 'IMAT vs CEnT-S — Which to Choose?' },
      { href: '/study-in-italy-guide-2027', label: 'Study in Italy 2027 Ultimate Guide' },
    
      { href: '/cent-s-exam-fees', label: 'CEnT-S Exam Fees (€55 Guide)' },
      { href: '/cent-s-mock', label: 'Free CEnT-S Practice Test' },
      { href: '/cent-s-for-turkish-students', label: 'CEnT-S Guide for Turkish Students' },
    ],
    keyPoints: [
      'Official standardized exam fee is €55 per attempt on the CISIA portal',
      'Subjects: Mathematics (15 Qs), Text & Data Reasoning (15 Qs), Biology, Chemistry, and Physics',
      'Negative marking: -0.25 per wrong answer; +1 per correct answer',
      'Free full-length mock tests available on ItaloStudy with instant scoring',
      'Accepted for English-taught STEM programs at Milan, Bologna, Sapienza, Padua, and more',
    ],
    table: {
          "caption": "Official CEnT-S Exam Structure & CISIA Subject Distribution",
          "headers": [
                "Subject Module",
                "Questions",
                "Time Allotted",
                "Scoring Model"
          ],
          "rows": [
                [
                      "Mathematics",
                      "15 Questions",
                      "30 Minutes",
                      "+1.0 Correct, -0.25 Wrong, 0 Blank"
                ],
                [
                      "Text & Data Reasoning",
                      "15 Questions",
                      "30 Minutes",
                      "+1.0 Correct, -0.25 Wrong, 0 Blank"
                ],
                [
                      "Chemistry",
                      "10 Questions",
                      "20 Minutes",
                      "+1.0 Correct, -0.25 Wrong, 0 Blank"
                ],
                [
                      "Physics",
                      "10 Questions",
                      "20 Minutes",
                      "+1.0 Correct, -0.25 Wrong, 0 Blank"
                ],
                [
                      "Biology",
                      "5 Questions",
                      "10 Minutes",
                      "+1.0 Correct, -0.25 Wrong, 0 Blank"
                ],
                [
                      "Total Exam",
                      "55 Questions",
                      "110 Minutes",
                      "55 Max Score (€55 CISIA Fee)"
                ]
          ]
    },
    sections: [
          {
                "heading": "Complete Preparation Blueprint for CEnT-S",
                "paragraphs": [
                      "Preparing for the CEnT-S requires mastering both scientific problem solving and high-speed data interpretation. Since each wrong answer deducts 0.25 points, strategic guessing must be strictly controlled.",
                      "High scoring candidates prioritize Mathematics and Text & Data Reasoning, which account for over 54% of the total available points."
                ]
          }
    ],
    faqs: [
          {
                "question": "What is the passing score for CEnT-S?",
                "answer": "There is no fixed passing cutoff; admission is ranked based on merit relative to university seat quotas. Competitive target scores generally start at 35–42+ out of 55."
          },
          {
                "question": "How do I register for CEnT-S?",
                "answer": "Create an account on the CISIA website, select an available test session, and pay the €55 fee before the booking deadline."
          }
    ],
  },
  'cent-s-syllabus-2027': {
    title: 'CEnT-S Syllabus 2027: Official CISIA Subject Breakdown & PDF Download',
    description: 'Official CEnT-S exam syllabus 2027 by CISIA. Subject-wise topic breakdown for Math (15 Qs), Text & Data Reasoning (15 Qs), Biology, Chemistry & Physics + Free PDF.',
    canonical: 'https://italostudy.com/cent-s-syllabus-2027',
    h1: 'CEnT-S Syllabus 2027 — Complete Subject Breakdown & PDF',
    intro: 'The official CEnT-S syllabus covers five core modules designed by CISIA for English-taught STEM and Science degrees. Master the exact topic weightages, sample questions, and essential formulas.',
    relatedLinks: [
      { href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide 2027' },
      { href: '/cent-s-exam-pattern-2027', label: 'CEnT-S Exam Pattern & Format' },
      { href: '/best-books-for-cent-s-2027', label: 'Best Books for CEnT-S 2027' },
      { href: '/cent-s-preparation-strategy-2027', label: 'CEnT-S Preparation Strategy 2027' },
      { href: '/cent-s-difficulty-level-analysis', label: 'CEnT-S Difficulty Level Analysis' },
      { href: '/cent-s-mock', label: 'Free CEnT-S Mock Test 2027' },
    ],
    keyPoints: [
      'Mathematics (15 questions): Algebra, functions, coordinate geometry, trigonometry, logarithms, probability and calculus fundamentals',
      'Reasoning on Texts & Data (15 questions): Scientific literacy, graph and chart interpretation, logical deduction, and argument analysis',
      'Biology: Cytology, genetics, cellular respiration, Mendelian inheritance, human physiology basics',
      'Chemistry: Periodic trends, stoichiometry, chemical bonds, acid-base equilibrium, introductory organic nomenclature',
      'Physics: Mechanics, kinematics, thermodynamics, electromagnetism, and wave optics',
      'No calculator permitted — mental math and approximation shortcuts are essential',
    ],
    table: {
          "caption": "Official CEnT-S Syllabus & Subject Weightage Breakdown",
          "headers": [
                "Subject Section",
                "Question Count",
                "Key Topic Areas Covered",
                "Difficulty Level"
          ],
          "rows": [
                [
                      "Mathematics",
                      "15 Questions",
                      "Algebra, Functions, Coordinate Geometry, Trigonometry, Exponentials & Logarithms, Probability, Intro Calculus",
                      "High / Core"
                ],
                [
                      "Text & Data Reasoning",
                      "15 Questions",
                      "Scientific Graph Interpretation, Tabular Data Deduction, Logical Fallacies, Critical Reading",
                      "High / Analytical"
                ],
                [
                      "Chemistry",
                      "10 Questions",
                      "Atomic Structure, Periodic Trends, Stoichiometry, Chemical Equilibrium, Redox, Acid-Base, Organic Functional Groups",
                      "Medium-High"
                ],
                [
                      "Physics",
                      "10 Questions",
                      "Kinematics, Dynamics, Work & Energy, Thermodynamics, Hydrostatics, Electromagnetism, Wave Phenomena",
                      "Medium-High"
                ],
                [
                      "Biology",
                      "5 Questions",
                      "Cell Structure, Molecular Genetics, Photosynthesis, Cellular Respiration, Human Body System Basics",
                      "Medium"
                ]
          ]
    },
    faqs: [
          {
                "question": "What subjects are included in the CEnT-S syllabus?",
                "answer": "From November 2026, the CEnT-S has 65 questions in 140 minutes across six sections: Reading Comprehension, Mathematics, Reasoning on Texts & Data, Biology, Chemistry, and Physics. Scoring: +1 correct, 0 blank, -0.25 incorrect."
          },
          {
                "question": "Are calculators allowed in the CEnT-S exam?",
                "answer": "No calculators are permitted. All arithmetic, fractions, approximations, and unit conversions must be calculated by hand."
          },
          {
                "question": "Where can I download the official CEnT-S syllabus PDF?",
                "answer": "You can download the full syllabus topic breakdown and formula sheets directly on ItaloStudy for free."
          }
    ],
  },
  'cent-s-syllabus': {
    title: 'CEnT-S Syllabus 2027: Official CISIA Subject Breakdown & PDF Download',
    description: 'Official CEnT-S exam syllabus 2027 by CISIA. Subject-wise topic breakdown for Math (15 Qs), Text & Data Reasoning (15 Qs), Biology, Chemistry & Physics + Free PDF.',
    canonical: 'https://italostudy.com/cent-s-syllabus-2027',
    h1: 'CEnT-S Syllabus 2027 — Complete Subject Breakdown & PDF',
    intro: 'The official CEnT-S syllabus covers five core modules designed by CISIA for English-taught STEM and Science degrees. Master the exact topic weightages, sample questions, and essential formulas.',
    relatedLinks: [
      { href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide' },
      { href: '/cent-s-mock', label: 'Free CEnT-S Mock Test Simulator' },
      { href: '/cent-s-registration-process-2027', label: 'CEnT-S Registration & Fee Guide' },
    ],
    keyPoints: [
      'Full coverage of CISIA official module topics for Italian English STEM programs',
      'Detailed weightage breakdown for Mathematics, Logic, and Natural Sciences',
      'Step-by-step preparation plan and free mock tests',
    ],
    table: {
          "caption": "Official CEnT-S Syllabus & Subject Weightage Breakdown",
          "headers": [
                "Subject Section",
                "Question Count",
                "Key Topic Areas Covered",
                "Difficulty Level"
          ],
          "rows": [
                [
                      "Mathematics",
                      "15 Questions",
                      "Algebra, Functions, Coordinate Geometry, Trigonometry, Exponentials & Logarithms, Probability, Intro Calculus",
                      "High / Core"
                ],
                [
                      "Text & Data Reasoning",
                      "15 Questions",
                      "Scientific Graph Interpretation, Tabular Data Deduction, Logical Fallacies, Critical Reading",
                      "High / Analytical"
                ],
                [
                      "Chemistry",
                      "10 Questions",
                      "Atomic Structure, Periodic Trends, Stoichiometry, Chemical Equilibrium, Redox, Acid-Base, Organic Functional Groups",
                      "Medium-High"
                ],
                [
                      "Physics",
                      "10 Questions",
                      "Kinematics, Dynamics, Work & Energy, Thermodynamics, Hydrostatics, Electromagnetism, Wave Phenomena",
                      "Medium-High"
                ],
                [
                      "Biology",
                      "5 Questions",
                      "Cell Structure, Molecular Genetics, Photosynthesis, Cellular Respiration, Human Body System Basics",
                      "Medium"
                ]
          ]
    },
    faqs: [
          {
                "question": "What subjects are covered in the CEnT-S syllabus?",
                "answer": "The CEnT-S syllabus covers Mathematics, Text & Data Reasoning, Chemistry, Physics, and Biology."
          },
          {
                "question": "Is the CEnT-S syllabus identical to TOLC-I?",
                "answer": "While sharing mathematics and physics foundations, CEnT-S includes dedicated English text and data reasoning and biology modules."
          }
    ],
  },
  'cent-s-exam-pattern-2027': {
    title: 'CEnT-S Exam Pattern 2027 | Format, Marking Scheme & Structure | ItaloStudy',
    description: 'Understand the CEnT-S 2027 exam format: 50 MCQs in 100 minutes, subject distribution, and marking scheme explained.',
    canonical: 'https://italostudy.com/cent-s-exam-pattern-2027',
    h1: 'CEnT-S Exam Pattern 2027 — Format, Structure & Marking Scheme',
    intro: 'Knowing the CEnT-S exam pattern before you begin preparation saves time and improves strategy. Here is an exact breakdown of the 2027 format.',
    relatedLinks: [
      { href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide 2027' },
      { href: '/cent-s-syllabus-2027', label: 'CEnT-S Syllabus 2027 — Full Breakdown' },
      { href: '/cent-s-difficulty-level-analysis', label: 'CEnT-S Difficulty Level Analysis' },
      { href: '/cent-s-mock', label: 'Free CEnT-S Mock Test 2027' },
      { href: '/cent-s-passing-score-explained', label: 'CEnT-S Passing Score Explained' },
    ],
    keyPoints: [
      'Total Questions: 50 multiple choice questions (5 options each)',
      'Duration: 100 minutes (2 minutes per question average)',
      'Scoring: +1 correct, -0.25 wrong, 0 unanswered',
      'Subject split: Biology 18, Chemistry 12, Mathematics 10, Physics 8, GK 2 (approximate)',
      'Computer-based test (CBT) at designated CISIA centers in Italy',
      'Score range: typically 0 to 50; competitive scores start at 32+',
    ],
  },
  'cent-s-cutoff-2027': {
    title: 'CEnT-S Cutoff 2027 | University-Wise Score Analysis | ItaloStudy',
    description: 'CEnT-S 2027 cutoff scores by university. Historical trends, minimum qualifying scores, and score predictions.',
    canonical: 'https://italostudy.com/cent-s-cutoff-2027',
    h1: 'CEnT-S Cutoff Scores 2027 — University-Wise Analysis & Trends',
    intro: 'The CEnT-S cutoff scores vary by university and program. This page provides historical cutoff data, analysis of score trends, and what you need to target for 2027.',
    relatedLinks: [
      { href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide 2027' },
      { href: '/cent-s-registration-process-2027', label: 'CEnT-S Registration Process 2027' },
      { href: '/cent-s-important-dates-2027', label: 'CEnT-S Important Dates 2027' },
      { href: '/cent-s-passing-score-explained', label: 'CEnT-S Passing Score Explained' },
      { href: '/cent-s-mock', label: 'Free CEnT-S Mock Test 2027' },
      { href: '/study-in-italy/universities-2027', label: 'Top Universities in Italy 2027' },
    ],
    keyPoints: [
      'Top universities like Bologna and Pavia typically require 38–45+ out of 50',
      'Less competitive programs may accept scores from 28–32',
      'Cutoffs are affected by the total number of applicants each year',
      'Non-EU applicants may have separate quotas and different cutoff levels',
      'ItaloStudy tracks historical cutoff data and updates predictions annually',
      'Practice 5+ full mocks on ItaloStudy to benchmark your current score',
    ],
  },
  'cent-s-mock': {
    title: 'Free CEnT-S Mock Test 2027 | Full-Length Exam Simulator | ItaloStudy',
    description: 'Take a free CEnT-S 2027 mock test online. Full-length, timed, with instant results and detailed answer analysis.',
    canonical: 'https://italostudy.com/cent-s-mock',
    h1: 'Free CEnT-S Mock Test 2027 — Online Exam Simulator',
    intro: 'ItaloStudy offers free, full-length CEnT-S 2027 mock tests that replicate the real exam experience. Practice under timed conditions and get instant performance analysis.',
    relatedLinks: [
      { href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide 2027' },
      { href: '/cent-s-cutoff-2027', label: 'CEnT-S Cutoff Scores 2027' },
      { href: '/cent-s-previous-year-papers-pdf', label: 'CEnT-S Previous Year Papers PDF' },
      { href: '/cent-s-preparation-strategy-2027', label: 'CEnT-S Preparation Strategy 2027' },
      { href: '/imat-mock', label: 'Free IMAT Mock Test 2027' },
      { href: '/resources', label: 'Free Study Resources — ItaloStudy' },
    ],
    keyPoints: [
      'Unlimited free mock tests — no login required for basic access',
      'Full 65-question paper, 140-minute timer, real exam interface (Nov 2026+ format)',
      'Instant score report with subject-wise performance breakdown',
      'Compare your score against other ItaloStudy test-takers nationally',
      'Detailed answer explanations for every question',
      'Available in both English and Italian',
    ],
  },
  'cent-s-mock-test-free-2027': {
    title: 'Free CEnT-S Mock Test 2027 | Full-Length Exam Simulator | ItaloStudy',
    description: 'Take a free CEnT-S 2027 mock test online. Full-length, timed, with instant results and detailed answer analysis.',
    canonical: 'https://italostudy.com/cent-s-mock',
    h1: 'Free CEnT-S Mock Test 2027 — Online Exam Simulator',
    intro: 'ItaloStudy offers free, full-length CEnT-S 2027 mock tests that replicate the real exam experience. Practice under timed conditions and get instant performance analysis.',
    relatedLinks: [
      { href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide 2027' },
      { href: '/cent-s-cutoff-2027', label: 'CEnT-S Cutoff Scores 2027' },
      { href: '/cent-s-previous-year-papers-pdf', label: 'CEnT-S Previous Year Papers PDF' },
      { href: '/cent-s-preparation-strategy-2027', label: 'CEnT-S Preparation Strategy 2027' },
      { href: '/imat-mock', label: 'Free IMAT Mock Test 2027' },
      { href: '/resources', label: 'Free Study Resources — ItaloStudy' },
    ],
    keyPoints: [
      'Unlimited free mock tests — no login required for basic access',
      'Full 65-question paper, 140-minute timer, real exam interface (Nov 2026+ format)',
      'Instant score report with subject-wise performance breakdown',
      'Compare your score against other ItaloStudy test-takers nationally',
      'Detailed answer explanations for every question',
      'Available in both English and Italian',
    ],
  },
  'cent-s-previous-year-papers-pdf': {
    title: 'CEnT-S Past Papers Status (2027): Books & Mock Tests | ItaloStudy',
    description: 'CISIA has not published past year CEnT-S test papers. Practice accurately with ItaloStudy’s free digital CEnT-S mock test, 20-Mock Test Bundle, and all 6 CEnT-S 2027 books.',
    canonical: 'https://italostudy.com/cent-s-previous-year-papers-pdf',
    h1: 'CEnT-S Past Papers, Books & Mock Tests (2027)',
    intro: 'CISIA has not published previous year CEnT-S test papers publicly because live sessions run from a closed question bank. Prepare effectively with ItaloStudy’s free interactive CEnT-S mock simulation, 20-Mock Test Bundle, and all 6 official syllabus textbooks.',
    relatedLinks: [
      { href: '/cent-s-mock', label: 'Free Online CEnT-S Mock Simulation' },
      { href: '/best-books-for-cent-s-2027', label: 'Best Books for CEnT-S 2027 (6 Theory Books + 20 Mocks)' },
      { href: 'https://store.italostudy.com/cent-s-ultimate-20-mock-test-bundle-2027', label: 'CEnT-S Ultimate 20-Mock Test Bundle' },
      { href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide 2027' },
      { href: '/cent-s-syllabus-2027', label: 'CEnT-S Syllabus 2027' },
      { href: '/pricing', label: 'Global Plus All-Access Pass' },
    ],
    keyPoints: [
      'CISIA has NOT published previous year CEnT-S test papers publicly',
      'Practice in authentic computer-based format with ItaloStudy’s free digital CEnT-S mock',
      '20 full-length CEnT-S mock tests available (15 Pulse + 5 International with QR solutions)',
      '6 English CEnT-S 2027 textbooks (707 pages, 95 syllabus chapters, 465+ solved questions)',
      'Follows official +1 / -0.25 negative marking and timed section rules',
      'All CEnT-S books and mock packs are unlocked in the 1-Year Global Plus Pass',
    ],
  },
  'cent-s-preparation-strategy-2027': {
    title: 'CEnT-S Preparation Strategy 2027 | Study Plan & Tips | ItaloStudy',
    description: 'Proven CEnT-S preparation strategy: month-by-month study plan, subject prioritization, and expert tips to score 40+.',
    canonical: 'https://italostudy.com/cent-s-preparation-strategy-2027',
    h1: 'CEnT-S Preparation Strategy 2027 — Study Plan & Expert Tips',
    intro: 'A smart CEnT-S preparation strategy can be the difference between getting your first-choice university or not. Here is a proven, structured plan to maximize your score.',
    relatedLinks: [
      { href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide 2027' },
      { href: '/cent-s-syllabus-2027', label: 'CEnT-S Syllabus 2027 — Full Breakdown' },
      { href: '/best-books-for-cent-s-2027', label: 'Best Books for CEnT-S 2027' },
      { href: '/cent-s-mock', label: 'Free CEnT-S Mock Test 2027' },
      { href: '/cent-s-difficulty-level-analysis', label: 'CEnT-S Difficulty Level Analysis' },
      { href: '/cent-s-cutoff-2027', label: 'CEnT-S Cutoff Scores 2027' },
    ],
    keyPoints: [
      'Start 4–6 months before the exam for comfortable preparation',
      'Month 1–2: Master Biology and Chemistry (50% of exam)',
      'Month 3: Focus on Mathematics and Physics',
      'Month 4+: Full mock tests every week + weak area revision',
      'Use ItaloStudy\'s adaptive question bank to target weak topics',
      'Aim for at least 10 full mock tests before your exam date',
    ],
  },
  'best-books-for-cent-s-2026': {
    title: 'Best CEnT-S Preparation Books 2027: 6 Theory Books & 20 Mock Tests | ItaloStudy',
    description: 'Official ItaloStudy CEnT-S 2027 preparation books in English. Shop all 6 CISIA syllabus textbooks (707 pages, 465+ questions) plus Pulse & International mock test series.',
    canonical: 'https://italostudy.com/best-books-for-cent-s-2026',
    h1: 'Best Books for CEnT-S 2027: Official ItaloStudy Theory Library & Mock Series',
    intro: 'Every ItaloStudy 2027 textbook and mock test series is written natively in English for the official CISIA CEnT-S syllabus—covering all 6 subject theory textbooks (707 pages, 465+ explained questions) and up to 20 exam-length Pulse & International mock tests with QR step-by-step solutions.',
    relatedLinks: [
      { href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide 2027' },
      { href: '/cent-s-preparation-strategy-2027', label: 'CEnT-S Preparation Strategy 2027' },
      { href: '/cent-s-syllabus-2027', label: 'CEnT-S Syllabus 2027' },
      { href: '/cent-s-mock', label: 'Free CEnT-S Mock Test 2027' },
      { href: '/resources', label: 'Free Study Resources — ItaloStudy' },
    ],
    keyPoints: [
      'Complete CEnT-S 2027 Theory Book Bundle: All 6 section books (707 pages, 95 chapters, 465+ practice questions)',
      'Individual Subject Books: Reading & Comprehension (96p), Reasoning on Texts & Data (76p), Mathematics (115p), Biology (169p), Chemistry (137p), Physics (114p)',
      'CEnT-S Ultimate Bundle: 20 Full Mock Tests (15 Pulse + 5 International, 1,000+ questions, QR step-by-step solutions)',
      'Standalone Mock Series: International 5-Mock Series, Pulse Complete (15 mocks), Pulse Practice (10 mocks), Pulse Mini (5 mocks)',
      '100% English-language syllabus alignment with no-calculator worked examples for Politecnico di Milano, Sapienza, Padova & Bologna',
    ],
  },
  'best-books-for-cent-s-2027': {
    title: 'Best CEnT-S Preparation Books 2027: 6 Theory Books & 20 Mock Tests | ItaloStudy',
    description: 'Official ItaloStudy CEnT-S 2027 preparation books in English. Shop all 6 CISIA syllabus textbooks (707 pages, 465+ questions) plus Pulse & International mock test series.',
    canonical: 'https://italostudy.com/best-books-for-cent-s-2027',
    h1: 'Best Books for CEnT-S 2027: Official ItaloStudy Theory Library & Mock Series',
    intro: 'Every ItaloStudy 2027 textbook and mock test series is written natively in English for the official CISIA CEnT-S syllabus—covering all 6 subject theory textbooks (707 pages, 465+ explained questions) and up to 20 exam-length Pulse & International mock tests with QR step-by-step solutions.',
    relatedLinks: [
      { href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide 2027' },
      { href: '/cent-s-preparation-strategy-2027', label: 'CEnT-S Preparation Strategy 2027' },
      { href: '/cent-s-syllabus-2027', label: 'CEnT-S Syllabus 2027' },
      { href: '/cent-s-mock', label: 'Free CEnT-S Mock Test 2027' },
      { href: '/resources', label: 'Free Study Resources — ItaloStudy' },
    ],
    keyPoints: [
      'Complete CEnT-S 2027 Theory Book Bundle: All 6 section books (707 pages, 95 chapters, 465+ practice questions)',
      'Individual Subject Books: Reading & Comprehension (96p), Reasoning on Texts & Data (76p), Mathematics (115p), Biology (169p), Chemistry (137p), Physics (114p)',
      'CEnT-S Ultimate Bundle: 20 Full Mock Tests (15 Pulse + 5 International, 1,000+ questions, QR step-by-step solutions)',
      'Standalone Mock Series: International 5-Mock Series, Pulse Complete (15 mocks), Pulse Practice (10 mocks), Pulse Mini (5 mocks)',
      '100% English-language syllabus alignment with no-calculator worked examples for Politecnico di Milano, Sapienza, Padova & Bologna',
    ],
  },
  'cent-s-eligibility-criteria': {
    title: 'CEnT-S Eligibility Criteria 2027 | Who Can Apply? | ItaloStudy',
    description: 'CEnT-S 2027 eligibility requirements: age limit, educational qualifications, nationality, and documentation checklist.',
    canonical: 'https://italostudy.com/cent-s-eligibility-criteria',
    h1: 'CEnT-S Eligibility Criteria 2027 — Who Can Take the Exam?',
    intro: 'Before registering for CEnT-S 2027, confirm you meet the eligibility requirements. Both EU and non-EU students can take the exam with different application processes.',
    relatedLinks: [
      { href: '/cent-s-registration-process-2027', label: 'CEnT-S Registration Process 2027' },
      { href: '/cent-s-important-dates-2027', label: 'CEnT-S Important Dates 2027' },
      { href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide 2027' },
      { href: '/study-in-italy-guide-2027', label: 'Study in Italy 2027 Guide' },
      { href: '/study-in-italy/how-to-apply', label: 'How to Apply to Italian Universities' },
    ],
    keyPoints: [
      'Must have completed (or be in final year of) secondary education',
      'Open to both EU and non-EU (international) students',
      'No age limit for CEnT-S — anyone can apply',
      'Non-EU students must also complete pre-enrollment on Universitaly',
      'Valid passport or national ID required for exam day',
      'Academic transcripts and diploma must be submitted for university admission',
    ],
  },
  'cent-s-registration-process-2027': {
    title: 'CEnT-S Registration & Exam Fee 2027: €55 Fee, CISIA Portal & Dates',
    description: 'Official CEnT-S exam fee is €55 per test. Complete step-by-step registration guide on the CISIA portal, payment methods (Credit Card / PagoPA), and deadlines.',
    canonical: 'https://italostudy.com/cent-s-registration-process-2027',
    h1: 'CEnT-S Registration Process & Exam Fee (€55) — Official 2027 Guide',
    intro: 'Registering for the CEnT-S requires booking your test session through the official CISIA portal (cisia.eu). The standardized registration fee is exactly €55.00 per attempt. Follow this step-by-step walkthrough to register properly and avoid common account errors.',
    relatedLinks: [
      { href: '/cent-s-important-dates-2027', label: 'CEnT-S Important Dates & Deadlines' },
      { href: '/cent-s-eligibility-criteria', label: 'CEnT-S Eligibility Criteria' },
      { href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide 2027' },
      { href: '/study-in-italy/how-to-apply', label: 'Universitaly Pre-Enrollment Guide' },
      { href: '/cent-s-cutoff-2027', label: 'CEnT-S Cutoff Scores 2027' },
    ],
    keyPoints: [
      'Standardized Exam Fee: Exactly €55.00 per test attempt, payable on the CISIA portal',
      'Accepted Payment Modes: Visa/Mastercard credit cards, international debit cards, or Italian PagoPA',
      'Step 1: Create your student profile on cisia.eu with your passport or EU ID card',
      'Step 2: Select the CEnT-S exam and choose between @UNI (university center) or @HOME (remote proctoring)',
      'Step 3: Pay the €55 fee and immediately download your "Ricevuta di Pagamento" (Payment Receipt)',
      'Step 4: Non-EU international students must complete Universitaly pre-enrollment alongside CISIA registration',
    ],
    table: {
          "caption": "Italian Entrance Exam Fees Comparison (2027)",
          "headers": [
                "Exam Name",
                "Official Registration Fee",
                "Administering Body",
                "Accepted Payment Methods"
          ],
          "rows": [
                [
                      "CEnT-S (Sciences & STEM)",
                      "€55.00 per attempt",
                      "CISIA",
                      "Credit/Debit Card (Visa/Mastercard), PagoPA"
                ],
                [
                      "TOLC (TOLC-E, TOLC-I, TOLC-F)",
                      "€30.00 per attempt",
                      "CISIA",
                      "Credit/Debit Card, PagoPA, MAV"
                ],
                [
                      "IMAT (Medicine & Surgery)",
                      "€156.00 per attempt",
                      "MUR / Cineca",
                      "Universitaly Portal (PagoPA / Credit Card)"
                ],
                [
                      "TIL-I (Engineering)",
                      "€50.00 per attempt",
                      "Politecnico di Torino",
                      "Apply@PoliTo Platform"
                ]
          ]
    },
    faqs: [
          {
                "question": "How much is the CEnT-S registration fee in 2027?",
                "answer": "The CEnT-S exam fee is exactly €55.00 per attempt. It is paid directly on the CISIA portal."
          },
          {
                "question": "How do I pay the CEnT-S fee?",
                "answer": "Payment is completed online through the CISIA student area using credit card or PagoPA."
          }
    ],
  },
  'cent-s-exam-fee': {
    title: 'CEnT-S Exam Fee 2027: Official €55 Cost, Payment Methods & CISIA Guide',
    description: 'How much does the CEnT-S exam cost? Official CISIA fee is €55 per attempt. Learn accepted payment methods (Credit Card, PagoPA), refund policy & fee waivers.',
    canonical: 'https://italostudy.com/cent-s-registration-process-2027',
    h1: 'CEnT-S Exam Fee 2027 — Official €55 Cost & Payment Guide',
    intro: 'The official registration fee for the CEnT-S (CISIA English Test for Science) is set by the CISIA consortium at €55.00 for all candidates (EU and non-EU). Learn how to pay, what payment modes are accepted, and how retakes are billed.',
    relatedLinks: [
      { href: '/cent-s-registration-process-2027', label: 'CEnT-S Full Registration Process' },
      { href: '/cent-s-important-dates-2027', label: 'CEnT-S Exam Dates & Deadlines' },
      { href: '/cent-s-mock', label: 'Free CEnT-S Mock Test Simulator' },
    ],
    keyPoints: [
      'Cost: Fixed at €55.00 per attempt for both @HOME and @UNI modalities',
      'Payment methods: International credit/debit cards (Visa, Mastercard) and Italian PagoPA system',
      'Retake policy: You can retake the exam in different macro-periods for €55 per session; universities take your best score',
      'Receipt: Download your Ricevuta immediately upon payment to prove test registration',
    ],
    table: {
          "caption": "Italian University Entrance Exam Fees (2027)",
          "headers": [
                "Exam Name",
                "Standard Registration Fee",
                "Administering Body",
                "Payment Options"
          ],
          "rows": [
                [
                      "CEnT-S (Sciences & STEM)",
                      "€55.00 per attempt",
                      "CISIA",
                      "Credit/Debit Card, PagoPA"
                ],
                [
                      "TOLC (Italian & English)",
                      "€30.00 per attempt",
                      "CISIA",
                      "Credit/Debit Card, PagoPA"
                ],
                [
                      "IMAT (Medicine)",
                      "€156.00 per attempt",
                      "MUR / Cineca",
                      "Universitaly Portal"
                ]
          ]
    },
    faqs: [
          {
                "question": "What is the official CEnT-S exam fee?",
                "answer": "The official fee is €55 per attempt set by CISIA consortium."
          }
    ],
  },
  'cents-exam-fee': {
    title: 'CEnT-S Exam Fee 2027: Official €55 Cost, Payment Methods & CISIA Guide',
    description: 'How much does the CEnT-S exam cost? Official CISIA fee is €55 per attempt. Learn accepted payment methods (Credit Card, PagoPA), refund policy & fee waivers.',
    canonical: 'https://italostudy.com/cent-s-registration-process-2027',
    h1: 'CEnT-S Exam Fee 2027 — Official €55 Cost & Payment Guide',
    intro: 'The official registration fee for the CEnT-S (CISIA English Test for Science) is set by the CISIA consortium at €55.00 for all candidates (EU and non-EU). Learn how to pay, what payment modes are accepted, and how retakes are billed.',
    relatedLinks: [
      { href: '/cent-s-registration-process-2027', label: 'CEnT-S Full Registration Process' },
      { href: '/cent-s-important-dates-2027', label: 'CEnT-S Exam Dates & Deadlines' },
      { href: '/cent-s-mock', label: 'Free CEnT-S Mock Test Simulator' },
    ],
    keyPoints: [
      'Cost: Fixed at €55.00 per attempt for both @HOME and @UNI modalities',
      'Payment methods: International credit/debit cards (Visa, Mastercard) and Italian PagoPA system',
      'Retake policy: You can retake the exam in different macro-periods for €55 per session; universities take your best score',
      'Receipt: Download your Ricevuta immediately upon payment to prove test registration',
    ],
    table: {
          "caption": "Italian University Entrance Exam Fees (2027)",
          "headers": [
                "Exam Name",
                "Standard Registration Fee",
                "Administering Body",
                "Payment Options"
          ],
          "rows": [
                [
                      "CEnT-S (Sciences & STEM)",
                      "€55.00 per attempt",
                      "CISIA",
                      "Credit/Debit Card, PagoPA"
                ],
                [
                      "TOLC (Italian & English)",
                      "€30.00 per attempt",
                      "CISIA",
                      "Credit/Debit Card, PagoPA"
                ],
                [
                      "IMAT (Medicine)",
                      "€156.00 per attempt",
                      "MUR / Cineca",
                      "Universitaly Portal"
                ]
          ]
    },
    faqs: [
          {
                "question": "What is the official CEnT-S exam fee?",
                "answer": "The official fee is €55 per attempt set by CISIA consortium."
          }
    ],
  },
  'cent-s-important-dates-2027': {
    title: 'CEnT-S Important Dates 2027 | Exam Calendar & Deadlines | ItaloStudy',
    description: 'Key CEnT-S 2027 dates: registration window, exam sessions, result announcements, and university application deadlines.',
    canonical: 'https://italostudy.com/cent-s-important-dates-2027',
    h1: 'CEnT-S Important Dates 2027 — Exam Calendar & Key Deadlines',
    intro: 'Missing a CEnT-S 2027 deadline can cost you a full year. Bookmark this page — we update it as CISIA releases official dates.',
    relatedLinks: [
      { href: '/cent-s-registration-process-2027', label: 'CEnT-S Registration Step-by-Step' },
      { href: '/cent-s-eligibility-criteria', label: 'CEnT-S Eligibility Criteria' },
      { href: '/cent-s-preparation-strategy-2027', label: 'CEnT-S Preparation Strategy 2027' },
      { href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide 2027' },
      { href: '/study-in-italy/how-to-apply', label: 'How to Apply to Italian Universities' },
    ],
    keyPoints: [
      'Universitaly pre-enrollment: typically opens February–March 2027',
      'CEnT-S registration on CISIA: usually opens 6–8 weeks before exam',
      'Main CEnT-S exam sessions: September and October 2027',
      'Score validity: TOLC/CEnT-S scores valid for 18 months from test date',
      'University application deadlines vary: typically July–September for Italian institutions',
      'Visa application deadline for non-EU students: at least 3 months before course start',
    ],
  },
  'cent-s-difficulty-level-analysis': {
    title: 'CEnT-S Difficulty Level Analysis 2027 | Subject-Wise Breakdown | ItaloStudy',
    description: 'How hard is the CEnT-S exam? Detailed difficulty analysis by subject, comparison with other entrance exams, and scoring insights.',
    canonical: 'https://italostudy.com/cent-s-difficulty-level-analysis',
    h1: 'CEnT-S Difficulty Level Analysis — How Hard Is the Exam?',
    intro: 'The CEnT-S is considered moderately difficult — harder than typical high school exams but less demanding than IMAT. Here\'s a data-driven breakdown.',
    relatedLinks: [
      { href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide 2027' },
      { href: '/cent-s-syllabus-2027', label: 'CEnT-S Syllabus 2027' },
      { href: '/cent-s-preparation-strategy-2027', label: 'CEnT-S Preparation Strategy 2027' },
      { href: '/imat-difficulty-analysis-2027', label: 'IMAT Difficulty Level Analysis' },
      { href: '/imat-vs-cents-2027', label: 'IMAT vs CEnT-S Comparison' },
    ],
    keyPoints: [
      'Overall difficulty: 6/10 — accessible with 3–4 months of focused preparation',
      'Biology: 5/10 — conceptual, memorization-heavy; most students find this manageable',
      'Chemistry: 7/10 — requires both theory and numerical problem-solving ability',
      'Mathematics: 6/10 — high school calculus and algebra at advanced level',
      'Physics: 6/10 — conceptual understanding plus equation-based problems',
      'Compared to IMAT: CEnT-S is broader but less deeply analytical',
    ],
  },
  'cent-s-passing-score-explained': {
    title: 'CEnT-S Passing Score Explained 2027 | What Score Do You Need? | ItaloStudy',
    description: 'What is the CEnT-S passing score? Score ranges, university-specific requirements, and how scores are calculated explained.',
    canonical: 'https://italostudy.com/cent-s-passing-score-explained',
    h1: 'CEnT-S Passing Score Explained — What Score Do You Really Need?',
    intro: 'There is no single "passing score" in CEnT-S — admission depends on your score relative to other applicants and the specific university quota. This page explains how it works.',
    relatedLinks: [
      { href: '/cent-s-cutoff-2027', label: 'CEnT-S Cutoff Scores 2027' },
      { href: '/cent-s-exam-pattern-2027', label: 'CEnT-S Exam Pattern & Marking Scheme' },
      { href: '/cent-s-mock', label: 'Free CEnT-S Mock Test 2027' },
      { href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide 2027' },
      { href: '/study-in-italy/universities-2027', label: 'Top Universities in Italy 2027' },
    ],
    keyPoints: [
      'No fixed passing threshold — it\'s a merit-based ranking system',
      'Your score is compared against other applicants for the same course',
      'Competitive score for top universities (Bologna, Pavia): 38–45+ out of 50',
      'Minimum practical score to get any admission: 28+ in most years',
      'EU and non-EU students are ranked separately for quota seats',
      'Score of 35+ places you in the top 25% of test-takers historically',
    ],
  },

  // ─── IMAT Cluster ─────────────────────────────────────────────────
  'imat': {
    title: 'IMAT Exam 2027: Complete Medical Entrance Guide, Dates & Free Mocks | ItaloStudy',
    description: 'Ace the Italian IMAT exam 2027. Official MUR syllabus, past papers with solutions (2011–2025), university cutoffs, and free full-length simulated mocks.',
    canonical: 'https://italostudy.com/imat',
    h1: 'IMAT Exam 2027 — Medical Entrance Guide, Dates & Free Mocks',
    intro: 'The International Medical Admissions Test (IMAT) is the mandatory entrance exam for studying Medicine and Surgery (MBBS) in English at top Italian public universities. Prepare with verified past papers, realistic full-length computer simulations, ministerial scoring analytics, and university cutoff benchmarks.',
    relatedLinks: [
      { href: '/imat-past-papers', label: 'IMAT Past Papers with Worked Solutions (2011–2025)' },
      { href: '/imat-mock', label: 'Free IMAT Mock Exam Simulator' },
      { href: '/imat-dates-2027', label: 'IMAT Exam Dates & Schedule 2027' },
      { href: '/imat-syllabus-2027', label: 'Official IMAT Syllabus Breakdown' },
      { href: '/imat-cutoff-trends-2027', label: 'IMAT Cutoffs & Historical Rankings' },
      { href: '/imat-vs-neet', label: 'IMAT vs NEET Comparison Guide' },
      { href: '/study-in-italy/how-to-apply', label: 'Universitaly Pre-Enrollment Guide' },

      { href: '/imat-past-papers', label: 'IMAT Past Papers (2016–2026)' },
      { href: '/imat-mock', label: 'Free IMAT Practice Test (15 Questions)' },
      { href: '/imat-score-calculator', label: 'IMAT Score Calculator' },
      { href: '/imat-cutoff-estimator', label: 'IMAT Cutoff Estimator' },
      { href: '/imat-question-bank', label: 'IMAT Question Bank (2000+ Qs)' },
      { href: '/imat-preparation-books', label: 'IMAT Preparation Books' },
      { href: '/imat-scoring-system', label: 'IMAT Scoring System (+1.5 / -0.4)' },
      { href: '/tolc-med-vs-imat', label: 'TOLC-MED vs IMAT Guide' },
      { href: '/imat-from-india', label: 'IMAT Guide for Indian Students' },
      { href: '/study-medicine-italy-from-pakistan', label: 'Study Medicine in Italy from Pakistan' },
      { href: '/study-medicine-italy-from-bangladesh', label: 'Study Medicine in Italy from Bangladesh' },
    ],
    keyPoints: [
      'Exam Format: 60 multiple-choice questions in 100 minutes (MUR format)',
      'Subject Breakdown: Biology (23 Qs), Chemistry (15 Qs), Physics & Mathematics (13 Qs), Reading Skills & General Knowledge (9 Qs)',
      'Scoring: +1.5 points for correct, -0.4 points for incorrect, 0 points for unattempted',
      'Tuition Fees: Public Italian medical schools cost only €156 to €3,500/year based on family ISEE income',
      'DSU Scholarships: Up to €8,000/year living stipend + free university canteen + 100% tuition waiver',
      'Global Degree Recognition: Recognized across the European Union, UK (GMC), US (ECFMG/USMLE), and India (NMC/WHO)',
    ],
    table: {
          "caption": "Official IMAT Exam Structure & Marking Scheme (2027)",
          "headers": [
                "Subject Section",
                "Questions",
                "Maximum Score",
                "Suggested Time Allocation"
          ],
          "rows": [
                [
                      "Reading Skills & General Knowledge",
                      "4 Questions",
                      "6.0 Points (+1.5 per correct)",
                      "6 Minutes"
                ],
                [
                      "Logical Reasoning",
                      "5 Questions",
                      "7.5 Points (+1.5 per correct)",
                      "10 Minutes"
                ],
                [
                      "Biology",
                      "23 Questions",
                      "34.5 Points (+1.5 per correct)",
                      "35 Minutes"
                ],
                [
                      "Chemistry",
                      "15 Questions",
                      "22.5 Points (+1.5 per correct)",
                      "25 Minutes"
                ],
                [
                      "Physics & Mathematics",
                      "13 Questions",
                      "19.5 Points (+1.5 per correct)",
                      "24 Minutes"
                ],
                [
                      "Total IMAT Examination",
                      "60 Questions",
                      "90.0 Points (-0.4 per incorrect)",
                      "100 Minutes"
                ]
          ]
    },
    sections: [
          {
                "heading": "What is the IMAT Exam?",
                "paragraphs": [
                      "The International Medical Admissions Test (IMAT) is the mandatory national admissions examination required for entry into English-taught Medicine and Surgery (MD / Laurea Magistrale a Ciclo Unico) programs at Italian public universities.",
                      "Administered under the authority of the Italian Ministry of University and Research (MUR) and Cineca, IMAT is held simultaneously on a single designated date in September across certified test centers in Italy and over 20 countries worldwide."
                ]
          },
          {
                "heading": "Affordable Medical Education & DSU Scholarships in Italy",
                "paragraphs": [
                      "Italian public universities offer world-class European medical training with exceptionally low tuition fees ranging from €156 to €3,500 annually based on household income (ISEE Parificato).",
                      "Eligible international students can receive regional DSU scholarships providing 100% tuition waivers, free student cafeteria meals, university accommodation, and annual cash stipends of up to €7,000–€8,000."
                ]
          }
    ],
    faqs: [
          {
                "question": "When is the IMAT 2027 exam held?",
                "answer": "The IMAT is scheduled annually in mid-September. The official decree by MUR confirms the exact global test date in late spring."
          },
          {
                "question": "What is a competitive IMAT score for admission?",
                "answer": "Competitive cutoff scores vary by university. High-demand schools like Milan Statale, Bologna, and Pavia typically require 45–55+ out of 90. Universities in southern Italy or newer programs may accept scores between 35 and 45."
          },
          {
                "question": "Are Italian medical degrees recognized internationally?",
                "answer": "Yes. An Italian medical degree is directly recognized throughout the European Union (Directive 2005/36/EC), in the UK by the GMC, in the US via ECFMG/USMLE, and in India by the National Medical Commission (NMC)."
          },
          {
                "question": "Is IMAT an online or paper-based test?",
                "answer": "IMAT is an in-person, pen-and-paper examination administered simultaneously at official test centers worldwide."
          },
          {
                "question": "Where can I access free IMAT past papers and mock tests?",
                "answer": "ItaloStudy provides all official IMAT past papers from 2011 to 2025 with worked solutions, plus realistic full-length timed mock exams."
          }
    ],
  },
  'imat-exam-ultimate-guide-2027': {
    title: 'IMAT Exam 2027: Complete Medical Entrance Guide, Dates & Free Mocks | ItaloStudy',
    description: 'Ace the Italian IMAT exam 2027. Official MUR syllabus, past papers with solutions (2011–2025), university cutoffs, and free full-length simulated mocks.',
    canonical: 'https://italostudy.com/imat-exam-ultimate-guide-2027',
    h1: 'IMAT Exam 2027 — The Definitive Preparation Guide',
    intro: 'The IMAT (International Medical Admissions Test) is the official gateway to studying Medicine in English at Italian public universities. This comprehensive guide covers every aspect of IMAT 2027 preparation.',
    relatedLinks: [
      { href: '/imat-syllabus-2027', label: 'IMAT Syllabus — Full Breakdown' },
      { href: '/imat-exam-dates-2027', label: 'IMAT Exam Dates & Timeline' },
      { href: '/imat-registration-2027', label: 'IMAT Registration Guide' },
      { href: '/imat-mock', label: 'Free IMAT Mock Test Simulator' },
      { href: '/imat-past-papers', label: 'IMAT Past Papers PDF with Solutions' },
      { href: '/imat-cutoff-trends-2027', label: 'IMAT Cutoff Scores by University' },
      { href: '/imat-vs-neet', label: 'IMAT vs NEET Comparison' },
    
      { href: '/imat-past-papers', label: 'IMAT Past Papers (2016–2026)' },
      { href: '/imat-mock', label: 'Free IMAT Practice Test (15 Questions)' },
      { href: '/imat-score-calculator', label: 'IMAT Score Calculator' },
      { href: '/imat-cutoff-estimator', label: 'IMAT Cutoff Estimator' },
      { href: '/imat-question-bank', label: 'IMAT Question Bank (2000+ Qs)' },
      { href: '/imat-preparation-books', label: 'IMAT Preparation Books' },
      { href: '/imat-scoring-system', label: 'IMAT Scoring System (+1.5 / -0.4)' },
      { href: '/tolc-med-vs-imat', label: 'TOLC-MED vs IMAT Guide' },
      { href: '/imat-from-india', label: 'IMAT Guide for Indian Students' },
      { href: '/study-medicine-italy-from-pakistan', label: 'Study Medicine in Italy from Pakistan' },
      { href: '/study-medicine-italy-from-bangladesh', label: 'Study Medicine in Italy from Bangladesh' },
    ],
    keyPoints: [
      'IMAT exam date: mid-September annually across international and Italian test centers',
      'Official MUR format: 60 questions in 100 minutes (+1.5 correct, -0.4 incorrect)',
      'Public university tuition: €156–€3,500/year with regional DSU scholarship support',
      'Free full-length mock tests and 2011–2025 past papers with worked solutions on ItaloStudy',
      'Degrees recognized worldwide: WHO, NMC India, GMC UK, USMLE/ECFMG USA',
    ],
    table: {
          "caption": "Official IMAT Exam Structure & Marking Scheme (2027)",
          "headers": [
                "Subject Section",
                "Questions",
                "Maximum Score",
                "Suggested Time Allocation"
          ],
          "rows": [
                [
                      "Reading Skills & General Knowledge",
                      "4 Questions",
                      "6.0 Points (+1.5 per correct)",
                      "6 Minutes"
                ],
                [
                      "Logical Reasoning",
                      "5 Questions",
                      "7.5 Points (+1.5 per correct)",
                      "10 Minutes"
                ],
                [
                      "Biology",
                      "23 Questions",
                      "34.5 Points (+1.5 per correct)",
                      "35 Minutes"
                ],
                [
                      "Chemistry",
                      "15 Questions",
                      "22.5 Points (+1.5 per correct)",
                      "25 Minutes"
                ],
                [
                      "Physics & Mathematics",
                      "13 Questions",
                      "19.5 Points (+1.5 per correct)",
                      "24 Minutes"
                ],
                [
                      "Total IMAT Examination",
                      "60 Questions",
                      "90.0 Points (-0.4 per incorrect)",
                      "100 Minutes"
                ]
          ]
    },
    sections: [
          {
                "heading": "Complete Preparation Blueprint for IMAT",
                "paragraphs": [
                      "High scorers allocate over 65% of study hours to Biology and Chemistry, which combine for 38 out of 60 total questions (57 points out of 90).",
                      "With negative marking penalizing wrong answers by -0.4 points, strategic omission is essential to protect your total score."
                ]
          }
    ],
    faqs: [
          {
                "question": "What is the minimum passing score in IMAT?",
                "answer": "For EU students, the statutory minimum threshold is 20 points, but competitive admission cutoffs are typically between 35 and 55+ points."
          },
          {
                "question": "How do I register for the IMAT?",
                "answer": "Registration takes place on the Universitaly portal in July, where you select your exam test center and list university choices."
          }
    ],
  },
  'imat-syllabus-2027': {
    title: 'IMAT Syllabus 2027 | Complete Subject-Wise Topics | ItaloStudy',
    description: 'Full IMAT 2027 syllabus with detailed topic list for Biology, Chemistry, Physics, Math, and Logical Reasoning.',
    canonical: 'https://italostudy.com/imat-syllabus-2027',
    h1: 'IMAT Syllabus 2027 — Complete Subject-Wise Topic List',
    intro: 'The official IMAT syllabus is published by Cambridge Assessment and the Italian MUR. Understanding every topic is essential for targeted preparation.',
    relatedLinks: [
      { href: '/imat', label: 'IMAT Exam Ultimate Guide 2027' },
      { href: '/imat-exam-pattern-2027', label: 'IMAT Exam Pattern & Format' },
      { href: '/imat-preparation-books', label: 'Best Books for IMAT 2027' },
      { href: '/imat-preparation-strategy-2027', label: 'IMAT Preparation Strategy 2027' },
      { href: '/imat-difficulty-analysis-2027', label: 'IMAT Difficulty Level Analysis' },
      { href: '/imat-mock', label: 'Free IMAT Mock Test 2027' },
      { href: '/imat-biology-syllabus-2027', label: 'IMAT Biology Syllabus Guide 2027' },
      { href: '/imat-logical-reasoning-guide-2027', label: 'IMAT Logical Reasoning Guide 2027' },
    ],
    keyPoints: [
      'Biology: cell biology, genetics, metabolic pathways, the nervous system, ecology',
      'Chemistry: inorganic and organic chemistry, stoichiometry, chemical equilibrium',
      'Physics: kinematics, dynamics, thermodynamics, waves and optics, electrostatics',
      'Mathematics: algebra, geometry, functions, calculus, statistics and probability',
      'Logical Reasoning: argument analysis, data sufficiency, verbal reasoning',
      'General Knowledge: science and technology, humanities, current affairs',
    ],
    sections: [
      {
        heading: 'Biology & Chemistry — The Scoring Core',
        paragraphs: [
          'Biology accounts for 18 questions and Chemistry for 12 questions, together making up half the IMAT paper. Biology topics span cell biology, bioenergetics, genetics, molecular biology, anatomy, physiology, and ecology. Chemistry covers atomic structure, the periodic table, chemical bonding, stoichiometry, thermodynamics, acids and bases, organic chemistry, and biochemistry.',
          'High-scoring students typically master Biology first because it has the highest question count. Use Campbell Biology as your primary reference and cross-check each topic against the official MUR syllabus bulletin to ensure full coverage.',
        ],
      },
      {
        heading: 'Logical Reasoning, General Knowledge & Mathematics',
        paragraphs: [
          'Logical Reasoning contributes 10 questions and General Knowledge 12 questions — together the largest section at 22 questions. Question types include argument analysis, identifying assumptions, drawing conclusions, and data interpretation. General Knowledge covers scientific literacy, history, and social studies.',
          'Physics and Mathematics share 8 questions. Physics topics include mechanics, thermodynamics, electrostatics, and optics. Mathematics covers algebra, functions, geometry, and basic probability. Although this section has the fewest questions, correct answers here are worth the same +1.5 points each.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How many questions are on the IMAT and how is each section weighted?',
        answer: 'The IMAT has 60 multiple-choice questions in 100 minutes: 12 General Knowledge, 10 Logical Reasoning, 18 Biology, 12 Chemistry, and 8 Physics & Mathematics. Each correct answer earns +1.5 points, each wrong answer deducts -0.4, and unanswered questions score 0.',
      },
      {
        question: 'Is the IMAT syllabus the same every year?',
        answer: 'The core topic areas remain consistent, but MUR may adjust specific emphasis each year. Always check the official ministerial decree (Bando) published around April–May for the definitive syllabus.',
      },
    ],
  },
  'imat-exam-dates-2027': {
    title: 'IMAT Exam Dates 2027: Official Schedule, Deadlines & Test Centres | ItaloStudy',
    description: 'Official IMAT 2027 exam dates released by MUR. Registration schedule on Universitaly, global test center locations, results announcement & enrollment timeline.',
    canonical: 'https://italostudy.com/imat-exam-dates-2027',
    h1: 'IMAT Exam Dates 2027 — Official MUR Schedule & Deadlines',
    intro: 'The official IMAT examination is scheduled annually by the Italian Ministry of University and Research (MUR) in mid-September. Check the complete timeline from Universitaly pre-enrollment to exam day, results release, and university rankings.',
    relatedLinks: [
      { href: '/imat', label: 'IMAT Exam Ultimate Guide 2027' },
      { href: '/imat-registration-2027', label: 'IMAT Registration Step-by-Step' },
      { href: '/study-in-italy/how-to-apply', label: 'Universitaly Pre-Enrollment Guide' },
      { href: '/imat-cutoff-trends-2027', label: 'IMAT Cutoff Scores by University' },
      { href: '/imat-mock', label: 'Free IMAT Mock Exam Simulator' },
    ],
    keyPoints: [
      'IMAT Exam Date: Scheduled for mid-September across all global test locations simultaneously',
      'Universitaly Pre-Enrollment: Opens spring (February–April) for non-EU students needing visas',
      'Test Registration Window: Typically open for 2–3 weeks in July on the Universitaly portal',
      'Global Test Centers: Held in Italy, UK, USA, Canada, India, UAE, Saudi Arabia, Turkey, Germany, and more',
      'Results Timeline: Anonymized scores published within 14 days; final national ranking published in October',
    ],
  },
  'imat-dates': {
    title: 'IMAT Exam Dates 2027: Official Schedule, Deadlines & Test Centres | ItaloStudy',
    description: 'Official IMAT 2027 exam dates released by MUR. Registration schedule on Universitaly, global test center locations, results announcement & enrollment timeline.',
    canonical: 'https://italostudy.com/imat-exam-dates-2027',
    h1: 'IMAT Exam Dates 2027 — Official MUR Schedule & Deadlines',
    intro: 'The official IMAT examination is scheduled annually by the Italian Ministry of University and Research (MUR) in mid-September.',
    relatedLinks: [
      { href: '/imat-exam-dates-2027', label: 'IMAT Exam Dates Calendar' },
      { href: '/imat', label: 'IMAT Exam Ultimate Guide' },
    ],
    keyPoints: [
      'Exam held mid-September annually',
      'July Universitaly registration window',
      'Global testing centers across 20+ countries',
    ],
  },
  'imat-dates-2027': {
    title: 'IMAT Exam Dates 2027: Official Schedule, Deadlines & Test Centres | ItaloStudy',
    description: 'Official IMAT 2027 exam dates released by MUR. Registration schedule on Universitaly, global test center locations, results announcement & enrollment timeline.',
    canonical: 'https://italostudy.com/imat-exam-dates-2027',
    h1: 'IMAT Exam Dates 2027 — Official MUR Schedule & Deadlines',
    intro: 'The official IMAT examination is scheduled annually by the Italian Ministry of University and Research (MUR) in mid-September.',
    relatedLinks: [
      { href: '/imat-exam-dates-2027', label: 'IMAT Exam Dates Calendar' },
      { href: '/imat', label: 'IMAT Exam Ultimate Guide' },
      { href: '/study-in-italy/how-to-apply', label: 'How to Apply to Italian Universities' },
      { href: '/imat-preparation-strategy-2027', label: 'IMAT Preparation Strategy 2027' },
    ],
    keyPoints: [
      'IMAT 2027 exam: expected mid-September annually across 20+ countries',
      'Registration on Universitaly: opens approximately July',
      'Registration deadline: typically 3 weeks after opening',
      'IMAT results: usually released within 2–3 weeks after the exam',
      'University enrollment: October–November after national ranking list',
      'Non-EU visa application: submit Universitaly pre-enrollment starting spring',
    ],
    sections: [
      {
        heading: 'Key Dates in the IMAT 2027 Timeline',
        paragraphs: [
          'The annual IMAT cycle begins in spring when MUR publishes the ministerial decree (Bando), usually between February and April. This decree confirms the exact exam date, available universities, seat allocations for EU and non-EU students, and registration procedures. Non-EU students requiring a visa must start their Universitaly pre-enrollment as soon as the portal opens.',
          'Registration typically opens in July and remains available for approximately 2–3 weeks. The exam itself is held on a single day in mid-September, simultaneously at authorized test centers in Italy and over 20 countries worldwide. Anonymized results are published within 14 days, and the final national ranking list follows in October, triggering the enrollment process.',
        ],
      },
      {
        heading: 'What to Bring on Exam Day',
        paragraphs: [
          'Candidates must bring a valid passport or EU national ID card matching the document used during Universitaly registration. Arrive at the test center at least 60 minutes before the scheduled start time. No electronic devices, calculators, or reference materials are permitted inside the examination hall.',
          'The exam uses a pen-and-paper answer sheet (not computer-based). You will receive the question booklet and an optical mark recognition (OMR) answer sheet. Use only the provided pen to mark your answers. Corrections must follow the specific guidelines printed on the OMR sheet.',
        ],
      },
    ],
    faqs: [
      {
        question: 'When is the IMAT 2027 exam date?',
        answer: 'The exact date is confirmed in the MUR ministerial decree published in spring. Historically, IMAT is held in mid-September. Check italostudy.com for updates as soon as the Bando is published.',
      },
      {
        question: 'Can I take the IMAT exam outside Italy?',
        answer: 'Yes. IMAT is offered at authorized test centers in over 20 countries including the UK, USA, India, Turkey, Germany, UAE, Canada, and Saudi Arabia. You select your preferred center during Universitaly registration.',
      },
    ],
  },
  'imat-registration-2027': {
    title: 'IMAT Registration 2027 | How to Register Step-by-Step | ItaloStudy',
    description: 'Complete guide to IMAT 2027 registration: Universitaly account, exam booking, payment, and document checklist.',
    canonical: 'https://italostudy.com/imat-registration-2027',
    h1: 'IMAT Registration 2027 — Step-by-Step Registration Guide',
    intro: 'IMAT registration is done entirely through Universitaly (universitaly.it). Missing the deadline means waiting a full year. Follow these steps carefully.',
    relatedLinks: [
      { href: '/imat-exam-dates-2027', label: 'IMAT Exam Dates & Deadlines 2027' },
      { href: '/imat-dates-2027', label: 'IMAT Key Dates & Schedule 2027' },
      { href: '/imat-eligibility-criteria-2027', label: 'IMAT Eligibility Criteria 2027' },
      { href: '/imat', label: 'IMAT Exam Ultimate Guide 2027' },
      { href: '/study-in-italy/how-to-apply', label: 'How to Apply to Italian Universities' },
      { href: '/imat-cutoff-trends-2027', label: 'IMAT Cutoff Scores by University' },
    ],
    keyPoints: [
      'Step 1: Create an account on universitaly.it with a valid email',
      'Step 2: Complete your personal profile and upload your academic documents',
      'Step 3: Select IMAT and your preferred test center (Italy or overseas)',
      'Step 4: Pay the exam fee (€160 as of 2025; 2027 fee TBC)',
      'Step 5: Confirm registration and download your admit card',
      'Non-EU students: also complete the pre-enrollment section on Universitaly',
    ],
    sections: [
      {
        heading: 'Universitaly Registration Walkthrough',
        paragraphs: [
          'Registration for IMAT is exclusively handled through the Universitaly portal (universitaly.it), managed by the Italian Ministry of University and Research. Create an account using your personal email, then complete your academic profile by uploading scanned copies of your high school diploma, transcript, and a valid passport-size photograph.',
          'During registration, you will select up to three university preferences in order of priority and choose your exam test center location. Non-EU applicants must also complete the pre-enrollment (pre-iscrizione) section, which is required for student visa processing. Double-check all personal details — errors in names or document numbers can delay or invalidate your registration.',
        ],
      },
      {
        heading: 'Exam Fee & Payment',
        paragraphs: [
          'The IMAT registration fee has historically been around €100–€160 per attempt, payable through the Universitaly portal via PagoPA or credit card. The exact 2027 fee will be confirmed in the ministerial decree. Payment must be completed before the registration deadline — late payments are not accepted.',
          'Keep your payment receipt (Ricevuta di Pagamento) safe — you may need it for visa applications or university enrollment. If you paid but cannot attend the exam, the fee is generally non-refundable.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What documents do I need for IMAT registration?',
        answer: 'You need a valid passport or EU ID card, your high school diploma (or proof of expected completion), academic transcripts, and a passport-size photo. Non-EU students also need to complete the Universitaly pre-enrollment section for visa processing.',
      },
      {
        question: 'Can I change my university preferences after registering?',
        answer: 'University preferences can typically be modified until the registration deadline. After the deadline closes, changes are not permitted. Always verify the latest rules in the official MUR decree for the exam year.',
      },
    ],
  },
  'imat-exam-pattern-2027': {
    title: 'IMAT Exam Pattern 2027 | Format, Time & Marking Scheme | ItaloStudy',
    description: 'IMAT 2027 exam format: 60 questions in 100 minutes, subject distribution, and scoring system explained.',
    canonical: 'https://italostudy.com/imat-exam-pattern-2027',
    h1: 'IMAT Exam Pattern 2027 — Format, Structure & Marking Scheme',
    intro: 'Understanding the IMAT exam pattern before you sit the test is critical. Here is a precise breakdown of the 2027 format.',
    relatedLinks: [
      { href: '/imat', label: 'IMAT Exam Ultimate Guide 2027' },
      { href: '/imat-syllabus-2027', label: 'IMAT Syllabus 2027 — Detailed Topics' },
      { href: '/imat-difficulty-analysis-2027', label: 'IMAT Difficulty Level Analysis' },
      { href: '/imat-passing-score-explained-2027', label: 'IMAT Passing Score Explained' },
      { href: '/imat-mock', label: 'Free IMAT Mock Test 2027' },
    ],
    keyPoints: [
      'Total Questions: 60 multiple choice questions (5 options each)',
      'Duration: 100 minutes total',
      'Scoring: +1.5 correct, -0.4 wrong, 0 unanswered',
      'Section 1 — Logical Reasoning & GK: 30 questions',
      'Section 2 — Biology & Chemistry: 23 questions',
      'Section 3 — Physics & Mathematics: 7 questions',
    ],
    sections: [
      {
        heading: 'IMAT Scoring System Explained',
        paragraphs: [
          'Each IMAT question offers five answer options (A through E), with exactly one correct answer. A correct answer earns +1.5 points, an incorrect answer deducts -0.4 points, and leaving a question unanswered scores 0 points. The maximum possible score is 90 points (60 questions x 1.5), and the minimum is -24 points (60 x -0.4).',
          'This negative marking system means strategic guessing matters. If you can eliminate at least two wrong options, the expected value of guessing becomes positive. If you have no idea about a question, it is statistically better to leave it blank rather than guess randomly.',
        ],
      },
      {
        heading: 'Time Management Strategy',
        paragraphs: [
          'With 100 minutes for 60 questions, you have roughly 1 minute 40 seconds per question. However, Logical Reasoning questions often require more reading time, while some science questions can be answered in under a minute if you know the content well.',
          'A recommended approach: spend the first 5 minutes scanning the entire paper, then tackle your strongest section first to build confidence and bank easy points. Flag difficult questions and return to them after completing your strong areas. Reserve the last 10 minutes for review and to ensure your OMR sheet is correctly filled.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the maximum score on the IMAT?',
        answer: 'The maximum possible score is 90 points (60 questions x 1.5 points each). In practice, top scorers typically achieve 60–75 points. A score of 40+ is considered competitive for the best Italian universities.',
      },
      {
        question: 'Is there negative marking on the IMAT?',
        answer: 'Yes. Each wrong answer deducts 0.4 points from your total score. Unanswered questions receive 0 points. This makes random guessing disadvantageous — only guess if you can eliminate at least 2 of the 5 options.',
      },
    ],
  },
  'imat-cutoff-trends-2027': {
    title: 'IMAT Cutoff Scores 2027 | University-Wise Historical Data | ItaloStudy',
    description: 'IMAT 2027 cutoff score predictions by university. Historical cutoffs from 2012–2025 and what score you need to secure admission.',
    canonical: 'https://italostudy.com/imat-cutoff-trends-2027',
    h1: 'IMAT Cutoff Scores 2027 — University-Wise Historical Analysis',
    intro: 'IMAT cutoff scores vary significantly between universities and change each year based on applicant pool size and exam difficulty. Use historical data to set your target score.',
    relatedLinks: [
      { href: '/imat', label: 'IMAT Exam Ultimate Guide 2027' },
      { href: '/imat-passing-score-explained-2027', label: 'IMAT Passing Score Explained' },
      { href: '/imat-registration-2027', label: 'IMAT Registration Guide 2027' },
      { href: '/study-in-italy/universities-2027', label: 'Top Universities in Italy 2027' },
      { href: '/imat-mock', label: 'Free IMAT Mock Test 2027' },
    ],
    keyPoints: [
      'University of Milan: historically highest cutoff, typically 38–45+ out of 90',
      'University of Bologna: cutoff range 35–42; competitive but less than Milan',
      'University of Pavia, Naples, Rome: typically 30–38 range',
      'Cutoffs are published by each university after results; not pre-announced',
      'EU and non-EU applicants are ranked separately with different seat quotas',
      'Target score for safe admission: 40+ out of 90 for top universities',
    ],
  },
  'imat-mock': {
    title: 'Free IMAT Mock Test 2027 | Full-Length Online Practice | ItaloStudy',
    description: 'Take free IMAT 2027 mock tests online. Full-length, timed practice exams with instant scoring and question-level analysis.',
    canonical: 'https://italostudy.com/imat-mock',
    h1: 'Free IMAT Mock Test 2027 — Online Exam Simulator',
    intro: 'ItaloStudy provides free, full-length IMAT mock tests that replicate the real Cambridge Assessment exam environment. Practice under real exam conditions and track your progress.',
    relatedLinks: [
      { href: '/imat', label: 'IMAT Exam Ultimate Guide 2027' },
      { href: '/imat-past-papers', label: 'IMAT Previous Year Papers PDF' },
      { href: '/imat-preparation-strategy-2027', label: 'IMAT Preparation Strategy 2027' },
      { href: '/cent-s-mock', label: 'Free CEnT-S Mock Test 2027' },
      { href: '/resources', label: 'Free Study Resources — ItaloStudy' },
    ],
    keyPoints: [
      '60-question full mock — same format as the real IMAT exam',
      '100-minute countdown timer with section tracking',
      'Instant score report with per-subject analysis',
      'Detailed explanations for every answer — learn from mistakes immediately',
      'Historical score comparison — see how you rank among other students',
      'Unlimited free mocks available — no credit card required',
    ],
  },
  'imat-mock-test-free-2027': {
    title: 'Free IMAT Mock Test 2027 | Full-Length Online Practice | ItaloStudy',
    description: 'Take free IMAT 2027 mock tests online. Full-length, timed practice exams with instant scoring and question-level analysis.',
    canonical: 'https://italostudy.com/imat-mock',
    h1: 'Free IMAT Mock Test 2027 — Online Exam Simulator',
    intro: 'ItaloStudy provides free, full-length IMAT mock tests that replicate the real Cambridge Assessment exam environment. Practice under real exam conditions and track your progress.',
    relatedLinks: [
      { href: '/imat', label: 'IMAT Exam Ultimate Guide 2027' },
      { href: '/imat-past-papers', label: 'IMAT Previous Year Papers PDF' },
      { href: '/imat-preparation-strategy-2027', label: 'IMAT Preparation Strategy 2027' },
      { href: '/cent-s-mock', label: 'Free CEnT-S Mock Test 2027' },
      { href: '/resources', label: 'Free Study Resources — ItaloStudy' },
    ],
    keyPoints: [
      '60-question full mock — same format as the real IMAT exam',
      '100-minute countdown timer with section tracking',
      'Instant score report with per-subject analysis',
      'Detailed explanations for every answer — learn from mistakes immediately',
      'Historical score comparison — see how you rank among other students',
      'Unlimited free mocks available — no credit card required',
    ],
  },
  'imat-previous-year-papers-pdf': {
    title: 'IMAT Past Papers PDF (2011–2025) with Worked Solutions & Answer Keys | Free Download',
    description: 'Download official IMAT past papers (2011–2025) in PDF with verified answer keys and step-by-step worked solutions. 100% free master download & online mock simulator.',
    canonical: 'https://italostudy.com/imat-previous-year-papers-pdf',
    h1: 'IMAT Past Papers PDF (2011–2025) — Free Download with Worked Solutions',
    intro: 'Master the IMAT with official question booklets and answer keys from 2011 to 2025. Access free PDF downloads for printing and practice with our interactive online exam simulator that replicates real MUR timing and scoring.',
    relatedLinks: [
      { href: '/imat', label: 'IMAT Exam Ultimate Guide 2027' },
      { href: '/imat-mock', label: 'Free Online IMAT Mock Simulator' },
      { href: '/imat-syllabus-2027', label: 'Official IMAT Syllabus Breakdown' },
      { href: '/imat-cutoff-trends-2027', label: 'IMAT University Cutoff Trends' },
      { href: '/resources', label: 'Free Study Materials & Question Bank' },
    ],
    keyPoints: [
      'Complete archive: All 15 official IMAT exam papers from 2011 through 2024/2025',
      'Official answer keys: Verified against the Italian Ministry (MUR) answer releases',
      'Step-by-step worked solutions for challenging Math, Physics, and Logical Reasoning questions',
      'Instant Master ZIP download available for easy offline printing and practice',
      'Interactive CBT simulator mode: Practice on screen under genuine 100-minute time limits',
    ],
    table: {
          "caption": "Official IMAT Past Papers (2011–2025) Archive & Answer Keys",
          "headers": [
                "Exam Year",
                "Paper Format & Administering Body",
                "Answer Key Status",
                "Download Status"
          ],
          "rows": [
                [
                      "IMAT 2025",
                      "60 MCQs Cineca Ministerial Format",
                      "Official MUR Key + Worked Solutions",
                      "Free PDF Available"
                ],
                [
                      "IMAT 2024",
                      "60 MCQs Cineca Format (High Science Weight)",
                      "Official MUR Key + Worked Solutions",
                      "Free PDF Available"
                ],
                [
                      "IMAT 2023",
                      "60 MCQs Italian Ministerial Format",
                      "Official MUR Key + Worked Solutions",
                      "Free PDF Available"
                ],
                [
                      "IMAT 2022",
                      "60 MCQs Cambridge Assessment Admissions Testing",
                      "Official Key + Complete Explanations",
                      "Free PDF Available"
                ],
                [
                      "IMAT 2021",
                      "60 MCQs Cambridge Assessment Admissions Testing",
                      "Official Key + Complete Explanations",
                      "Free PDF Available"
                ],
                [
                      "IMAT 2011–2020 Archive",
                      "Full 10-Year Historical Cambridge Papers Bundle",
                      "Verified Solutions for All 600 Questions",
                      "Free PDF Available"
                ]
          ]
    },
    faqs: [
          {
                "question": "Where can I download authentic IMAT past papers?",
                "answer": "All official IMAT past papers from 2011 to 2025 with official keys and solutions are available for free download on ItaloStudy."
          },
          {
                "question": "Are Cambridge IMAT papers still relevant for the current exam?",
                "answer": "Yes! The core scientific syllabus for biology, chemistry, mathematics, and physics remains identical across years."
          }
    ],
  },
  'imat-past-papers': {
    title: 'IMAT Past Papers PDF (2011–2025) with Worked Solutions & Answer Keys | Free Download',
    description: 'Download official IMAT past papers (2011–2025) in PDF with verified answer keys and step-by-step worked solutions. 100% free master download & online mock simulator.',
    canonical: 'https://italostudy.com/imat-previous-year-papers-pdf',
    h1: 'IMAT Past Papers PDF (2011–2025) — Free Download with Worked Solutions',
    intro: 'Master the IMAT with official question booklets and answer keys from 2011 to 2025. Access free PDF downloads for printing and practice with our interactive online exam simulator that replicates real MUR timing and scoring.',
    relatedLinks: [
      { href: '/imat-past-papers', label: 'IMAT Previous Year Papers Master Archive' },
      { href: '/imat-mock', label: 'Free Online IMAT Mock Simulator' },
      { href: '/imat', label: 'IMAT Exam Ultimate Guide 2027' },
    ],
    keyPoints: [
      'Official papers from 2011 to 2025 with official answer keys',
      'Worked solutions for numerical and logic problems',
      '100% free instant access — no credit card or paywall',
    ],
    table: {
          "caption": "Official IMAT Past Papers (2011–2025) Archive & Answer Keys",
          "headers": [
                "Exam Year",
                "Paper Format & Administering Body",
                "Answer Key Status",
                "Download Status"
          ],
          "rows": [
                [
                      "IMAT 2025",
                      "60 MCQs Cineca Ministerial Format",
                      "Official MUR Key + Worked Solutions",
                      "Free PDF Available"
                ],
                [
                      "IMAT 2024",
                      "60 MCQs Cineca Format (High Science Weight)",
                      "Official MUR Key + Worked Solutions",
                      "Free PDF Available"
                ],
                [
                      "IMAT 2023",
                      "60 MCQs Italian Ministerial Format",
                      "Official MUR Key + Worked Solutions",
                      "Free PDF Available"
                ],
                [
                      "IMAT 2022",
                      "60 MCQs Cambridge Assessment Admissions Testing",
                      "Official Key + Complete Explanations",
                      "Free PDF Available"
                ],
                [
                      "IMAT 2021",
                      "60 MCQs Cambridge Assessment Admissions Testing",
                      "Official Key + Complete Explanations",
                      "Free PDF Available"
                ],
                [
                      "IMAT 2011–2020 Archive",
                      "Full 10-Year Historical Cambridge Papers Bundle",
                      "Verified Solutions for All 600 Questions",
                      "Free PDF Available"
                ]
          ]
    },
    faqs: [
          {
                "question": "Where can I download authentic IMAT past papers?",
                "answer": "All official IMAT past papers from 2011 to 2025 with official keys and solutions are available for free download on ItaloStudy."
          },
          {
                "question": "Are Cambridge IMAT papers still relevant for the current exam?",
                "answer": "Yes! The core scientific syllabus for biology, chemistry, mathematics, and physics remains identical across years."
          }
    ],
  },
  'imat-preparation-strategy-2027': {
    title: 'IMAT Preparation Strategy 2027 | Study Plan & Expert Tips | ItaloStudy',
    description: 'Proven IMAT 2027 preparation strategy: month-by-month study plan, books, resources, and tips from high scorers.',
    canonical: 'https://italostudy.com/imat-preparation-strategy-2027',
    h1: 'IMAT Preparation Strategy 2027 — Expert Study Plan & Tips',
    intro: 'Cracking IMAT requires more than hard work — it requires the right strategy. Here\'s a proven preparation plan based on data from thousands of ItaloStudy students.',
    relatedLinks: [
      { href: '/imat', label: 'IMAT Exam Ultimate Guide 2027' },
      { href: '/imat-syllabus-2027', label: 'IMAT Syllabus 2027 — Full Breakdown' },
      { href: '/imat-preparation-books', label: 'Best Books for IMAT 2027' },
      { href: '/imat-mock', label: 'Free IMAT Mock Test 2027' },
      { href: '/imat-difficulty-analysis-2027', label: 'IMAT Difficulty Level Analysis' },
      { href: '/imat-cutoff-trends-2027', label: 'IMAT Cutoff Scores 2027' },
    ],
    keyPoints: [
      'Start 6–12 months before the exam for a competitive score (40+)',
      'First 3 months: systematic syllabus coverage — Biology → Chemistry → Math/Physics',
      'Month 4–5: Logical Reasoning practice daily (30 min minimum)',
      'Month 6+: Weekly full mock tests — track scores and adjust weak areas',
      'Use official IMAT past papers as a baseline, then ItaloStudy question bank for depth',
      'Final 4 weeks: only revision + 2 full mocks per week, no new topics',
    ],
    sections: [
      {
        heading: 'Phase 1: Building Your Foundation (Months 1–3)',
        paragraphs: [
          'Begin with Biology, which carries the most questions (18 out of 60). Work through Campbell Biology chapter by chapter, focusing on cell biology, genetics, molecular biology, and human physiology. Simultaneously start Chemistry, covering atomic structure, the periodic table, chemical bonding, and organic chemistry.',
          'During this phase, solve topic-wise questions after completing each chapter. Use ItaloStudy\'s subject-specific question bank to test your understanding. Do not attempt full mock tests yet — build a solid conceptual foundation first.',
        ],
      },
      {
        heading: 'Phase 2: Practice and Mock Test Strategy (Months 4–6)',
        paragraphs: [
          'From month 4, begin daily Logical Reasoning practice (minimum 30 minutes). This section rewards consistent practice more than content study. Work through argument analysis, data sufficiency, and critical thinking exercises. Add Physics and Mathematics revision alongside.',
          'Start taking full-length timed mock tests from month 5 onwards. Aim for at least one full mock per week, increasing to two per week in the final month. After each mock, thoroughly analyze every incorrect answer. Track your scores to identify patterns in weak areas and adjust your study focus accordingly.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How many months should I study for the IMAT?',
        answer: 'Most successful candidates prepare for 6–12 months. If you have a strong science background (e.g., from A-levels or IB), 4–6 months of focused preparation can be sufficient. Students starting from scratch should allow 8–12 months.',
      },
      {
        question: 'Should I focus on Biology or Logical Reasoning first?',
        answer: 'Start with Biology because it has the highest question count (18 out of 60) and requires cumulative learning. Begin Logical Reasoning practice from month 3–4, as it benefits more from consistent daily practice than intensive studying.',
      },
    ],
  },
  'imat-best-books-2027': {
    title: 'Best Books for IMAT 2027 | Subject-Wise Book List | ItaloStudy',
    description: 'Top books for IMAT 2027 preparation: Biology, Chemistry, Physics, Math, and Logical Reasoning — with honest reviews.',
    canonical: 'https://italostudy.com/imat-best-books-2027',
    h1: 'Best Books for IMAT 2027 — Subject-Wise Recommendations',
    intro: 'The right books can cut months off your preparation time. Here\'s what high-scoring IMAT students actually use — not generic advice.',
    relatedLinks: [
      { href: '/imat', label: 'IMAT Exam Ultimate Guide 2027' },
      { href: '/imat-preparation-strategy-2027', label: 'IMAT Preparation Strategy 2027' },
      { href: '/imat-syllabus-2027', label: 'IMAT Syllabus 2027' },
      { href: '/imat-past-papers', label: 'IMAT Previous Year Papers PDF' },
      { href: '/resources', label: 'Free Study Resources — ItaloStudy' },
    ],
    keyPoints: [
      'Biology: Campbell Biology 12th Edition — the definitive IMAT biology resource',
      'Chemistry: Atkins\' Physical Chemistry + Morrison Boyd for Organic',
      'Mathematics: Calculus by James Stewart + IMAT-specific practice guides',
      'Physics: Serway & Jewett — Physics for Scientists and Engineers',
      'Logical Reasoning: A Guide to the LNAT (logic section patterns are similar)',
      'ItaloStudy question bank replaces most books for practice — free and IMAT-specific',
    ],
  },
  'imat-eligibility-criteria-2027': {
    title: 'IMAT Eligibility Criteria 2027 | Who Can Apply? | ItaloStudy',
    description: 'IMAT 2027 eligibility requirements: educational qualifications, nationality, age, and documentation needed to register.',
    canonical: 'https://italostudy.com/imat-eligibility-criteria-2027',
    h1: 'IMAT Eligibility Criteria 2027 — Complete Requirements Checklist',
    intro: 'Before registering for IMAT 2027, verify you meet all eligibility requirements. Both EU and non-EU students can sit the exam through different processes.',
    relatedLinks: [
      { href: '/imat-registration-2027', label: 'IMAT Registration Step-by-Step' },
      { href: '/imat-exam-dates-2027', label: 'IMAT Exam Dates & Deadlines' },
      { href: '/imat', label: 'IMAT Exam Ultimate Guide 2027' },
      { href: '/study-in-italy-guide-2027', label: 'Study in Italy 2027 Guide' },
      { href: '/study-in-italy/how-to-apply', label: 'How to Apply to Italian Universities' },
    ],
    keyPoints: [
      'Must hold or be completing a secondary school diploma (equivalent to Italian Maturità)',
      'Open to all nationalities — no country restrictions',
      'No age limit for the exam',
      'Non-EU students need pre-enrollment on Universitaly as an additional step',
      'Academic documents must be apostilled and translated into Italian',
      'English proficiency: IMAT is in English — no separate English certificate required',
    ],
  },
  'imat-passing-score-explained-2027': {
    title: 'IMAT Passing Score Explained 2027 | What Score Gets You In? | ItaloStudy',
    description: 'What IMAT score do you need to get into Italian medical school? Score ranges, university thresholds, and score calculation explained.',
    canonical: 'https://italostudy.com/imat-passing-score-explained-2027',
    h1: 'IMAT Passing Score Explained — What Score Gets You Into Medical School?',
    intro: 'There is no single IMAT "passing score" — admission depends on your ranking relative to other candidates and the seat quota at each university.',
    relatedLinks: [
      { href: '/imat-cutoff-trends-2027', label: 'IMAT Cutoff Scores by University' },
      { href: '/imat-exam-pattern-2027', label: 'IMAT Exam Pattern & Marking Scheme' },
      { href: '/imat-mock', label: 'Free IMAT Mock Test 2027' },
      { href: '/imat', label: 'IMAT Exam Ultimate Guide 2027' },
      { href: '/study-in-italy/universities-2027', label: 'Top Universities in Italy 2027' },
    ],
    keyPoints: [
      'Maximum raw score: 90 (60 questions × +1.5 each)',
      'Average IMAT score historically: approximately 28–32 out of 90',
      'Score to rank competitively for top universities: 40+ out of 90',
      'EU students are ranked separately from non-EU students',
      'Negative marks apply: -0.4 per wrong answer; strategic guessing matters',
      'Score of 35+ typically places you in the top 30% of all test-takers',
    ],
  },
  'imat-difficulty-analysis-2027': {
    title: 'IMAT Difficulty Analysis 2027 | How Hard Is the IMAT? | ItaloStudy',
    description: 'IMAT difficulty level by subject: Biology, Chemistry, Logical Reasoning. Comparison with NEET, BMAT, and CEnT-S.',
    canonical: 'https://italostudy.com/imat-difficulty-analysis-2027',
    h1: 'IMAT Difficulty Analysis 2027 — How Hard Is the Exam, Really?',
    intro: 'The IMAT is widely considered one of the harder medical entrance exams globally. Here is a data-driven difficulty breakdown by subject.',
    relatedLinks: [
      { href: '/imat', label: 'IMAT Exam Ultimate Guide 2027' },
      { href: '/imat-syllabus-2027', label: 'IMAT Syllabus 2027' },
      { href: '/imat-preparation-strategy-2027', label: 'IMAT Preparation Strategy 2027' },
      { href: '/cent-s-difficulty-level-analysis', label: 'CEnT-S Difficulty Level Analysis' },
      { href: '/imat-vs-cents-2027', label: 'IMAT vs CEnT-S Comparison' },
    ],
    keyPoints: [
      'Overall difficulty: 8/10 — requires 6–12 months of serious preparation',
      'Biology: 7/10 — deep, university-level content required',
      'Chemistry: 8/10 — organic chemistry and equilibrium calculations are challenging',
      'Logical Reasoning: 9/10 — the section most students underestimate',
      'Physics & Math: 7/10 — concept-heavy; requires strong fundamentals',
      'Harder than CEnT-S; comparable to BMAT; easier than UKCAT',
    ],
  },
  'imat-vs-cents-2027': {
    title: 'IMAT vs CEnT-S 2027 | Which Exam Should You Choose? | ItaloStudy',
    description: 'IMAT vs CEnT-S: full comparison of difficulty, programs, universities, preparation time, and career outcomes for international students.',
    canonical: 'https://italostudy.com/imat-vs-cents-2027',
    h1: 'IMAT vs CEnT-S 2027 — Which Italian University Entrance Exam Is Right for You?',
    intro: 'IMAT and CEnT-S are both Italian university entrance exams conducted in English, but for different disciplines. Choosing between Medicine (IMAT) and STEM/Sciences (CEnT-S) determines your preparation pathway.',
    relatedLinks: [
      { href: '/imat', label: 'IMAT Exam Ultimate Guide 2027' },
      { href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide 2027' },
      { href: '/study-in-italy-guide-2027', label: 'Study in Italy 2027 Guide' },
      { href: '/study-in-italy/universities-2027', label: 'Top Universities in Italy 2027' },
      { href: '/imat-mock', label: 'Free IMAT Mock Test 2027' },
      { href: '/cent-s-mock', label: 'Free CEnT-S Mock Test 2027' },
    ],
    keyPoints: [
      'IMAT: Entrance exam for Medicine & Surgery (MBBS) taught in English at Italian public universities',
      'CEnT-S: CISIA English Test for Science, used for English-taught STEM, Engineering, and Science Bachelor degrees',
      'Both exams are 100% in English — no Italian language requirement for sitting either exam',
      'Structure: IMAT has 60 questions in 100 minutes; CEnT-S has 65 questions in 140 minutes (Nov 2026+ format)',
      'Test delivery: IMAT is paper-based once per year (September); CEnT-S is computer-based with multiple sessions across the year',
      'Students can prepare for and attempt both exams in the same academic cycle',
    ],
    table: {
      caption: 'IMAT vs CEnT-S Side-by-Side Comparison',
      headers: ['Feature', 'IMAT', 'CEnT-S'],
      rows: [
        ['Purpose', 'Medicine & Surgery (MBBS) at Italian public universities', 'STEM, Engineering, and Science Bachelor degrees in English'],
        ['Administered By', 'Cambridge University Press & Assessment + MUR', 'CISIA (Consorzio Interuniversitario Sistemi Integrati per l\'Accesso)'],
        ['Format', '60 questions, 100 minutes, paper-based', '65 questions, 140 minutes, computer-based'],
        ['Scoring', '+1.5 correct, -0.4 wrong, 0 blank', '+1 correct, -0.25 wrong, 0 blank'],
        ['Sessions Per Year', 'Once (September)', 'Multiple sessions throughout the year'],
        ['Fee', '~€100 (varies by university)', '€55 on CISIA portal'],
        ['Delivery', 'Paper-based at authorized test centers', 'Computer-based @UNI or @CASA (remote)'],
      ],
    },
    sections: [
      {
        heading: 'Key Differences Between IMAT and CEnT-S',
        paragraphs: [
          'IMAT is exclusively for Medicine and Surgery programs taught in English at Italian public universities. It is administered once per year in September by Cambridge University Press & Assessment in collaboration with the Italian Ministry of University (MUR). The exam is paper-based and taken simultaneously across test centers in Italy and 20+ countries.',
          'CEnT-S (CISIA English Test for Sciences) is used for English-taught Engineering, Computer Science, Economics, Pharmacy, and Natural Science programs. Administered digitally by CISIA, it offers multiple test sessions per year and can be taken remotely (TOLC@CASA) or at university computer labs.',
        ],
      },
      {
        heading: 'Can You Take Both IMAT and CEnT-S?',
        paragraphs: [
          'Yes. Since IMAT runs only in September and CEnT-S has multiple sessions throughout the year, students can prepare for and attempt both exams in the same academic cycle. This is a common strategy for students open to both Medicine and STEM pathways in Italy.',
          'The subject overlap between the two exams is significant — both test Biology, Chemistry, Mathematics, and Logical Reasoning. IMAT has a stronger focus on Biology (18 questions), while CEnT-S gives more weight to Mathematics and Physics.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is IMAT harder than CEnT-S?',
        answer: 'IMAT is generally considered more competitive due to limited Medicine seats and high demand. The CEnT-S exam has more sessions per year and broader program availability, making it slightly more accessible for STEM-bound students.',
      },
      {
        question: 'Which exam should I choose — IMAT or CEnT-S?',
        answer: 'Choose IMAT if you want to study Medicine or Surgery in English in Italy. Choose CEnT-S if you are applying for Engineering, Computer Science, Economics, or other STEM programs at Italian universities offering English-taught degrees.',
      },
    ],
  },
  'imat-vs-neet-2027': {
    title: 'IMAT vs NEET 2027: Difficulty, Fees, Syllabus & MBBS in Italy Compared',
    description: 'Is IMAT easier than NEET? Comprehensive comparison of difficulty, syllabus, negative marking, tuition fees (€150–€3,000/yr), and European medical degree validity.',
    canonical: 'https://italostudy.com/imat-vs-neet-2027',
    h1: 'IMAT vs NEET 2027: The Definitive Comparison for Indian Students',
    intro: 'With over 2.4 million candidates competing for limited government medical seats in India, the Italian IMAT has emerged as a premier, affordable gateway to a world-class European medical degree (MD/MBBS). Here is a data-driven breakdown of difficulty, syllabus differences, tuition costs, and international degree recognition.',
    relatedLinks: [
      { href: '/imat', label: 'IMAT Exam Ultimate Guide 2027' },
      { href: '/imat-past-papers', label: 'IMAT Past Papers with Worked Solutions' },
      { href: '/study-in-italy/tuition-fees-2027', label: 'Italy Medical Tuition Fees & DSU Scholarships' },
      { href: '/study-in-italy/how-to-apply', label: 'Universitaly Pre-Enrollment Guide' },
      { href: '/imat-mock', label: 'Free IMAT Mock Exam Simulator' },
    ],
    keyPoints: [
      'Competition Ratio: NEET has 2,400,000+ applicants for ~55,000 government seats; IMAT offers direct English-taught public seats at Milan, Bologna, Rome, and Pavia',
      'Tuition Comparison: Private Indian medical colleges cost ₹50L–₹1.2 Crore; Italian public universities cost just €156–€3,500/year (₹15,000–₹3 Lakh/yr)',
      'Scholarships: Italian DSU regional scholarships offer up to €8,000/year stipend + free meals + 100% tuition waiver for qualified international students',
      'Syllabus & Difficulty: NEET requires massive factual memorization of NCERT; IMAT is 60 conceptual MCQs focusing on scientific application, logic, and critical reasoning',
      'Global Degree Recognition: Degrees are valid across the European Union, UK (GMC), US (ECFMG / USMLE), and India (NMC / NEXT / WHO)',
    ],
    table: {
          "caption": "IMAT (Italy) vs NEET (India) Comprehensive Comparison",
          "headers": [
                "Evaluation Parameter",
                "IMAT (Italy MBBS)",
                "NEET-UG (India MBBS)"
          ],
          "rows": [
                [
                      "Applicant Competition",
                      "~12,000–15,000 applicants total",
                      "~2.4 million candidates"
                ],
                [
                      "Selection Ratio (Govt)",
                      "~1 in 6 candidates admitted",
                      "~1 in 45 candidates for government seats"
                ],
                [
                      "Exam Structure",
                      "60 Questions in 100 Minutes",
                      "180 Questions in 200 Minutes"
                ],
                [
                      "Tuition Fees (Public)",
                      "€156 to €3,500/year (~₹15k to ₹3.2L/year)",
                      "₹50,000–₹1,00,000 (Govt) vs ₹60L–₹1.5Cr (Private)"
                ],
                [
                      "Scholarship Opportunities",
                      "DSU Regional: Up to €8,000/yr + free meals/housing",
                      "Limited merit-cum-means assistance"
                ],
                [
                      "Degree Recognition",
                      "Valid across EU, UK (GMC), USA (USMLE), India (NMC)",
                      "NMC (India), requires licensing exams abroad"
                ],
                [
                      "Language of Instruction",
                      "100% English at 16+ public Italian universities",
                      "English / Hindi / Regional Indian languages"
                ]
          ]
    },
    sections: [
          {
                "heading": "Why Medical Aspirants Target IMAT Along With NEET",
                "paragraphs": [
                      "The European medical qualification (Laurea Magistrale a Ciclo Unico) adheres to EU Directive 2005/36/EC, allowing graduates to practice medicine across 27 EU member states without needing requalification."
                ]
          }
    ],
    faqs: [
          {
                "question": "Is IMAT easier than NEET?",
                "answer": "The selection ratio is vastly better (1 in 6 vs 1 in 45+), but the exam demands high analytical speed and strong English scientific comprehension."
          }
    ],
  },
  'imat-vs-neet': {
    title: 'IMAT vs NEET 2027: Difficulty, Fees, Syllabus & MBBS in Italy Compared',
    description: 'Is IMAT easier than NEET? Comprehensive comparison of difficulty, syllabus, negative marking, tuition fees (€150–€3,000/yr), and European medical degree validity.',
    canonical: 'https://italostudy.com/imat-vs-neet-2027',
    h1: 'IMAT vs NEET 2027: The Definitive Comparison for Indian Students',
    intro: 'With over 2.4 million candidates competing for limited government medical seats in India, the Italian IMAT has emerged as a premier, affordable gateway to a world-class European medical degree (MD/MBBS).',
    relatedLinks: [
      { href: '/imat-vs-neet', label: 'IMAT vs NEET Complete In-Depth Guide' },
      { href: '/imat', label: 'IMAT Exam Ultimate Guide' },
      { href: '/study-in-italy/how-to-apply', label: 'Universitaly Pre-Enrollment Guide' },
    ],
    keyPoints: [
      'European medical degree at 1/10th the cost of Indian private colleges',
      'Entirely taught in English at historic public Italian medical faculties',
      'Full scholarship coverage available through Italian regional DSU programs',
    ],
    table: {
          "caption": "IMAT (Italy) vs NEET (India) Comprehensive Comparison",
          "headers": [
                "Evaluation Parameter",
                "IMAT (Italy MBBS)",
                "NEET-UG (India MBBS)"
          ],
          "rows": [
                [
                      "Applicant Competition",
                      "~12,000–15,000 applicants total",
                      "~2.4 million candidates"
                ],
                [
                      "Selection Ratio (Govt)",
                      "~1 in 6 candidates admitted",
                      "~1 in 45 candidates for government seats"
                ],
                [
                      "Exam Structure",
                      "60 Questions in 100 Minutes",
                      "180 Questions in 200 Minutes"
                ],
                [
                      "Tuition Fees (Public)",
                      "€156 to €3,500/year (~₹15k to ₹3.2L/year)",
                      "₹50,000–₹1,00,000 (Govt) vs ₹60L–₹1.5Cr (Private)"
                ],
                [
                      "Scholarship Opportunities",
                      "DSU Regional: Up to €8,000/yr + free meals/housing",
                      "Limited merit-cum-means assistance"
                ],
                [
                      "Degree Recognition",
                      "Valid across EU, UK (GMC), USA (USMLE), India (NMC)",
                      "NMC (India), requires licensing exams abroad"
                ],
                [
                      "Language of Instruction",
                      "100% English at 16+ public Italian universities",
                      "English / Hindi / Regional Indian languages"
                ]
          ]
    },
    sections: [
          {
                "heading": "Why Thousands of Medical Aspirants Choose IMAT Over NEET",
                "paragraphs": [
                      "Every year, hundreds of qualified medical candidates miss high NEET cutoffs due to intense competition for limited government seats in India. Italy offers an internationally recognized alternative: public medical schools teaching in 100% English with European clinical standards.",
                      "With affordable tuition scaled to parental income and DSU scholarships that cover living expenses, students can graduate debt-free with an MD degree recognized across Europe and North America."
                ]
          }
    ],
    faqs: [
          {
                "question": "Is IMAT easier to clear than NEET-UG?",
                "answer": "While IMAT requires deep critical thinking and scientific literacy in English, the competition ratio (~1:6 in Italy vs 1:45+ in Indian government colleges) is substantially more favorable for prepared students."
          },
          {
                "question": "Can Indian students practice in India after graduating in Italy?",
                "answer": "Yes. Italian medical degrees are recognized by the National Medical Commission (NMC), allowing graduates to sit the mandatory licensing examination (NExT) to practice in India."
          },
          {
                "question": "Do I need NEET qualification to study Medicine in Italy?",
                "answer": "Yes, Indian regulations require Indian citizens to qualify in NEET to be eligible for foreign medical recognition upon return, in addition to passing the IMAT for admission in Italy."
          }
    ],
  },

  'imat-biology-syllabus-2027': {
    title: 'IMAT Biology Syllabus 2027: Topics, Weightage & Study Guide | ItaloStudy',
    description: 'Complete IMAT 2027 Biology syllabus: cell biology, genetics, anatomy, physiology and ecology topics with weightage analysis and recommended study resources.',
    canonical: 'https://italostudy.com/imat-biology-syllabus-2027',
    h1: 'IMAT Biology Syllabus 2027 — Complete Topic List & Study Guide',
    intro: 'Biology carries the highest weightage in the IMAT, with 23 questions out of 60. This guide covers every topic on the official MUR syllabus, from cell biology and genetics to human physiology and ecology, with strategic preparation tips.',
    relatedLinks: [
      { href: '/imat-syllabus-2027', label: 'Full IMAT Syllabus 2027' },
      { href: '/imat-preparation-strategy-2027', label: 'IMAT Preparation Strategy' },
      { href: '/imat-preparation-books', label: 'Best IMAT Books 2027' },
      { href: '/imat-mock', label: 'Free IMAT Mock Test' },
    ],
    keyPoints: [
      '23 Biology questions out of 60 total — the single most important section',
      'Key topics: Cell Biology, Genetics, Molecular Biology, Human Anatomy & Physiology, Ecology',
      'Focus on conceptual understanding over rote memorization',
    ],
    sections: [
      {
        heading: 'Cell Biology, Genetics & Molecular Biology',
        paragraphs: [
          'Cell biology topics include cell membrane structure and transport mechanisms, organelle functions, the cell cycle (mitosis and meiosis), and cellular respiration (glycolysis, Krebs cycle, oxidative phosphorylation). Genetics covers Mendelian inheritance, non-Mendelian patterns (codominance, incomplete dominance, epistasis), sex-linked traits, pedigree analysis, and Hardy-Weinberg equilibrium.',
          'Molecular biology questions focus on DNA replication, transcription, translation, gene regulation, and biotechnology techniques (PCR, gel electrophoresis, recombinant DNA). These topics consistently appear in 6–8 questions per IMAT paper and form the backbone of the Biology section.',
        ],
      },
      {
        heading: 'Human Anatomy, Physiology & Ecology',
        paragraphs: [
          'Human physiology covers the cardiovascular system, respiratory system, digestive system, nervous system, endocrine system, immune system, and excretory system. Expect 4–6 questions requiring you to understand how these systems interact — not just memorize isolated facts.',
          'Ecology topics include food chains and webs, energy flow through ecosystems, biogeochemical cycles (carbon, nitrogen, water), population dynamics, and biodiversity. While ecology carries fewer questions (typically 2–3), these tend to be straightforward for prepared students and represent easy points.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Which Biology topics appear most frequently on the IMAT?',
        answer: 'Cell biology, genetics, and molecular biology consistently make up 40–50% of Biology questions. Human physiology (especially the cardiovascular and nervous systems) accounts for another 25–30%. Ecology and evolution make up the remainder.',
      },
      {
        question: 'Is IMAT Biology harder than A-level or IB Biology?',
        answer: 'IMAT Biology covers similar depth to A-level/IB HL Biology but requires faster application of knowledge under time pressure. The challenge is not content difficulty but rather answering 18 questions accurately within the overall 100-minute time limit.',
      },
    ],
  },
  'imat-logical-reasoning-guide-2027': {
    title: 'IMAT Logical Reasoning Guide 2027: Question Types & Strategies | ItaloStudy',
    description: 'Master IMAT 2027 Logical Reasoning and General Knowledge: question types, strategies, practice tips and free resources for the 22-question critical thinking section.',
    canonical: 'https://italostudy.com/imat-logical-reasoning-guide-2027',
    h1: 'IMAT Logical Reasoning Guide 2027 — Question Types & Strategies',
    intro: 'The Logical Reasoning and General Knowledge section accounts for 22 out of 60 IMAT questions. This guide breaks down every question type — from critical thinking and problem solving to reading comprehension — with proven strategies to maximise your score.',
    relatedLinks: [
      { href: '/imat-syllabus-2027', label: 'Full IMAT Syllabus 2027' },
      { href: '/imat-difficulty-analysis-2027', label: 'IMAT Difficulty Analysis' },
      { href: '/imat-mock', label: 'Free IMAT Mock Test' },
      { href: '/imat-preparation-strategy-2027', label: 'IMAT Preparation Strategy' },
    ],
    keyPoints: [
      '22 questions covering Critical Thinking, Problem Solving, Reading Comprehension and General Knowledge',
      'Most underestimated section — many students lose marks here',
      'Practice with timed drills to build speed and pattern recognition',
    ],
    sections: [
      {
        heading: 'Question Types in the Logical Reasoning Section',
        paragraphs: [
          'The 10 Logical Reasoning questions test critical thinking and problem-solving skills. Common question types include: identifying the main conclusion of an argument, finding assumptions and flaws in reasoning, strengthening or weakening arguments, and drawing valid inferences from given statements.',
          'Problem-solving questions may involve numerical reasoning, spatial patterns, or sequence identification. These questions do not require subject-specific knowledge but demand careful reading and systematic analysis. Practice with BMAT Section 1, TSA, and LNAT-style questions, which share similar formats.',
        ],
      },
      {
        heading: 'General Knowledge: What to Expect',
        paragraphs: [
          'The 12 General Knowledge questions cover a broad range: scientific literacy (Nobel Prize discoveries, major scientific milestones), history of science, Italian and European culture, global current affairs, and basic humanities. Questions are unpredictable and difficult to study for exhaustively.',
          'The best preparation strategy is consistent exposure to quality journalism and science communication over several months. Read sources like Nature News, BBC Science, and The Economist regularly. For Italian-specific knowledge, familiarize yourself with Italian political structure, UNESCO World Heritage sites, and notable Italian contributions to science and art.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I prepare for the IMAT Logical Reasoning section from textbooks?',
        answer: 'Standard textbooks are limited for this section. The best preparation comes from practicing real critical thinking questions: BMAT Section 1 past papers, TSA Oxford past papers, and ItaloStudy\'s question bank. Focus on understanding WHY each answer is correct, not just memorizing patterns.',
      },
      {
        question: 'How many marks is the General Knowledge section worth?',
        answer: 'General Knowledge has 12 questions worth 1.5 points each, totaling a maximum of 18 points — 20% of the total IMAT score. Despite being hard to study for, this section can significantly impact your ranking.',
      },
    ],
  },

  // ─── TOLC & TIL-I Cluster ──────────────────────────────────────────
  'tolc': {
    title: 'TOLC Exam 2027: Ultimate Guide, Syllabus, Dates & Free Mocks | ItaloStudy',
    description: 'Complete guide to CISIA TOLC exams (TOLC-I, TOLC-E, TOLC-F, English TOLC). Syllabus, dates, €30 registration fee, cutoffs & free simulated mock tests.',
    canonical: 'https://italostudy.com/tolc-exam-ultimate-guide-2027',
    h1: 'TOLC Exam 2027 — Complete Guide for All CISIA TOLC Types',
    intro: 'The TOLC (Test OnLine CISIA) is Italy\'s standardized computer-based entrance examination required for Engineering (TOLC-I), Economics (TOLC-E), Pharmacy (TOLC-F), and other undergraduate degrees across Italy. Prepare with authentic online mocks and complete topic breakdowns.',
    relatedLinks: [
      { href: '/tolc-syllabus-2027', label: 'TOLC Syllabus Breakdown & PDF' },
      { href: '/tolc-mock-test-free-2027', label: 'Free Online TOLC Mock Simulator' },
      { href: '/tolc-exam-dates-2027', label: 'TOLC Exam Dates & Booking Calendar' },
      { href: '/tolc-registration-2027', label: 'CISIA TOLC Registration Guide' },
      { href: '/tolc-cutoff-trends-2027', label: 'TOLC University Cutoff Scores' },
    ],
    keyPoints: [
      'TOLC-I: For Engineering, Computer Science, and Mathematics programs',
      'TOLC-E: For Economics, Management, and Finance programs',
      'TOLC-F: For Pharmacy, Chemistry, and Pharmaceutical Technology (CTF)',
      'Delivered both @UNI (university computer labs) and @HOME (remote online proctoring)',
      'Standardized exam fee of €30 per attempt on the official CISIA portal',
      'Scores valid across multiple Italian universities for 12–18 months',
    ],
    table: {
          "caption": "Overview of CISIA TOLC Examinations for Italian Universities",
          "headers": [
                "TOLC Type",
                "Eligible Programs",
                "Structure & Duration",
                "Key Subjects Tested"
          ],
          "rows": [
                [
                      "English TOLC-E",
                      "Economics, Business & Finance",
                      "36 Questions in 90 Minutes",
                      "Logic (13 Qs), Reading (10 Qs), Mathematics (13 Qs)"
                ],
                [
                      "English TOLC-I",
                      "Engineering & Applied Sciences",
                      "50 Questions in 110 Minutes",
                      "Mathematics (20 Qs), Logic (10 Qs), Science (10 Qs), Reading (10 Qs)"
                ],
                [
                      "English TOLC-F",
                      "Pharmacy, Biotech & Life Sciences",
                      "50 Questions in 72 Minutes",
                      "Biology (15 Qs), Chemistry (15 Qs), Math (7 Qs), Physics (7 Qs), Logic (6 Qs)"
                ],
                [
                      "TOLC-MED / VET",
                      "Italian Medicine & Veterinary",
                      "Administered per national decrees",
                      "Refer to current ministerial call"
                ]
          ]
    },
    sections: [
          {
                "heading": "Understanding CISIA TOLC Tests for International Students",
                "paragraphs": [
                      "TOLC (Test OnLine CISIA) examinations are widely used aptitude tests across Italian public universities. For English-taught degrees, CISIA offers dedicated English TOLC variants (English TOLC-E, English TOLC-I, and English TOLC-F).",
                      "TOLC tests can be taken multiple times per year, and students can choose between test center sessions (@UNI) or remote online sessions (@CASA) depending on university announcements."
                ]
          }
    ],
    faqs: [
          {
                "question": "How much does the CISIA TOLC exam cost?",
                "answer": "The official CISIA fee for any TOLC or English TOLC exam sitting is €30.00."
          },
          {
                "question": "Can I take the English TOLC from outside Italy?",
                "answer": "Yes. Students can take TOLC@CASA from their home country during authorized remote testing sessions."
          },
          {
                "question": "How long is a TOLC test score valid?",
                "answer": "Most Italian universities accept TOLC scores taken within the previous calendar year or active academic cycle (typically 12 to 18 months)."
          }
    ],
  },
  'tolc-exam-ultimate-guide-2027': {
    title: 'TOLC Exam 2027 Ultimate Guide | TOLC-E, TOLC-I & Free Mocks | ItaloStudy',
    description: 'Complete TOLC 2027 guide: TOLC-I, TOLC-E, TOLC-F explained with registration steps, syllabus, €30 fee, cutoffs, and free full-length simulated mock tests.',
    canonical: 'https://italostudy.com/tolc-exam-ultimate-guide-2027',
    h1: 'TOLC Exam 2027 — Ultimate Guide for All TOLC Types',
    intro: 'TOLC (Test OnLine CISIA) is Italy\'s computer-based university entrance exam, available in multiple versions for different academic disciplines. This guide covers TOLC-I (Engineering), TOLC-E (Economics), TOLC-F (Pharmacy), and more.',
    relatedLinks: [
      { href: '/tolc-syllabus-2027', label: 'TOLC Syllabus 2027' },
      { href: '/tolc-mock-test-free-2027', label: 'Free TOLC Mock Test' },
      { href: '/tolc-exam-dates-2027', label: 'TOLC Exam Dates & Schedule' },
      { href: '/tolc-registration-2027', label: 'TOLC Registration Guide' },
      { href: '/imat', label: 'IMAT Exam Ultimate Guide' },
      { href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide' },
    ],
    keyPoints: [
      'TOLC-I: Engineering, Computer Science & STEM degrees',
      'TOLC-E: Economics, Business Administration & Finance',
      'TOLC-F: Pharmacy, Biotechnology & Chemistry programs',
      'Standardized €30 fee per session on the CISIA portal',
      'One score accepted by multiple universities across Italy',
      'Free practice tests and question banks on ItaloStudy',
    ],
    table: {
          "caption": "Overview of CISIA TOLC Examinations for Italian Universities",
          "headers": [
                "TOLC Type",
                "Eligible Programs",
                "Structure & Duration",
                "Key Subjects Tested"
          ],
          "rows": [
                [
                      "English TOLC-E",
                      "Economics, Business & Finance",
                      "36 Questions in 90 Minutes",
                      "Logic (13 Qs), Reading (10 Qs), Mathematics (13 Qs)"
                ],
                [
                      "English TOLC-I",
                      "Engineering & Applied Sciences",
                      "50 Questions in 110 Minutes",
                      "Mathematics (20 Qs), Logic (10 Qs), Science (10 Qs), Reading (10 Qs)"
                ],
                [
                      "English TOLC-F",
                      "Pharmacy, Biotech & Life Sciences",
                      "50 Questions in 72 Minutes",
                      "Biology (15 Qs), Chemistry (15 Qs), Math (7 Qs), Physics (7 Qs), Logic (6 Qs)"
                ]
          ]
    },
    faqs: [
          {
                "question": "What is the fee for taking a TOLC test?",
                "answer": "The official CISIA fee for any TOLC or English TOLC exam is €30 per attempt."
          },
          {
                "question": "Can international students take English TOLC from outside Italy?",
                "answer": "Yes! When universities schedule TOLC@CASA (at home) sessions, students worldwide can sit the exam from their home computer."
          }
    ],
  },
  'tolc-syllabus-2027': {
    title: 'TOLC Syllabus 2027: Complete Subject-Wise Breakdown & Topics | ItaloStudy',
    description: 'Detailed TOLC syllabus 2027 for TOLC-I, TOLC-E, and TOLC-F. Mathematics, Logic, Science, and Reading Comprehension question distribution.',
    canonical: 'https://italostudy.com/tolc-syllabus-2027',
    h1: 'TOLC Syllabus 2027 — Official CISIA Topic Breakdown',
    intro: 'Master the subject requirements for every TOLC variant. Understand section weightages, timing, and question types for Engineering (TOLC-I), Economics (TOLC-E), and Sciences (TOLC-F).',
    relatedLinks: [
      { href: '/tolc-exam-ultimate-guide-2027', label: 'TOLC Exam Ultimate Guide' },
      { href: '/tolc-mock-test-free-2027', label: 'Free TOLC Mock Test' },
      { href: '/tolc-pattern-guide', label: 'TOLC Exam Pattern & Marking' },
    ],
    keyPoints: [
      'TOLC-I: Math (20 Qs), Logic (10 Qs), Science (10 Qs), Reading (10 Qs) + English section (30 Qs)',
      'TOLC-E: Logic (13 Qs), Reading Comprehension (13 Qs), Mathematics (13 Qs) + English (30 Qs)',
      'TOLC-F: Biology (15 Qs), Chemistry (15 Qs), Math (7 Qs), Physics (7 Qs), Logic (6 Qs) + English (30 Qs)',
      'Negative marking: +1 for correct, -0.25 for incorrect, 0 for unanswered',
      'Detailed study plans and practice questions available on ItaloStudy',
    ],
    sections: [
      {
        heading: 'TOLC-I Syllabus: Engineering & STEM',
        paragraphs: [
          'The TOLC-I tests four core areas across 50 questions in 110 minutes. Mathematics dominates with 20 questions covering algebra, geometry, trigonometry, logarithms, and basic calculus. The Logic section has 10 questions on verbal reasoning, pattern recognition, and deductive arguments.',
          'Science contributes 10 questions drawn from physics (mechanics, thermodynamics, electromagnetism) and basic chemistry (atomic structure, stoichiometry). Reading Comprehension rounds out the exam with 10 questions testing your ability to extract information from academic passages. An additional 30-question English section is scored separately and does not count toward admission.',
        ],
      },
      {
        heading: 'TOLC-E Syllabus: Economics & Business',
        paragraphs: [
          'The TOLC-E has 36 questions in 90 minutes split across three sections. Logic (13 questions) tests verbal reasoning, syllogisms, and problem-solving. Reading Comprehension (10 questions) requires analyzing passages from economics, social sciences, and current affairs.',
          'Mathematics (13 questions) covers arithmetic, percentages, equations, inequalities, graphs, and basic statistics. The TOLC-E does not include science questions, making it accessible to students from both scientific and humanities backgrounds.',
        ],
      },
      {
        heading: 'TOLC-F Syllabus: Pharmacy & Life Sciences',
        paragraphs: [
          'The TOLC-F has 50 questions in 72 minutes — the most time-pressured TOLC variant. Biology (15 questions) covers cell biology, genetics, anatomy, and ecology. Chemistry (15 questions) tests general and organic chemistry, including nomenclature and reactions.',
          'Mathematics (7 questions) and Physics (7 questions) cover fundamentals such as algebra, mechanics, and thermodynamics. Logic (6 questions) tests basic reasoning skills. The tight time limit means you have roughly 1.4 minutes per question, so practice under timed conditions is essential.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is the TOLC syllabus the same every year?',
        answer: 'The topic areas and question distribution remain consistent year to year as defined by CISIA. However, specific questions change with every exam session since they are drawn from a large question bank.',
      },
      {
        question: 'Does the English section count toward my TOLC-I admission score?',
        answer: 'No. The 30-question English section is scored separately and typically used by universities to determine whether you need additional English language support. Only the main sections (Math, Logic, Science, Reading) count for admission ranking.',
      },
      {
        question: 'Can I use a calculator during the TOLC?',
        answer: 'No. Calculators are not permitted during any TOLC exam. All mathematical questions are designed to be solvable with mental arithmetic or basic pen-and-paper methods.',
      },
    ],
  },
  'tolc-mock-test-free-2027': {
    title: 'Free TOLC Mock Test 2027: Online Exam Simulator | ItaloStudy',
    description: 'Take free TOLC mock tests online for TOLC-I and TOLC-E. Full-length timed practice exams with instant CISIA-style scoring and worked solutions.',
    canonical: 'https://italostudy.com/tolc-mock-test-free-2027',
    h1: 'Free TOLC Mock Test 2027 — Online Exam Simulator',
    intro: 'Simulate the exact CISIA computer-based testing environment with ItaloStudy\'s free TOLC mock exams. Timed sections, negative marking, and in-depth performance analytics.',
    relatedLinks: [
      { href: '/tolc-exam-ultimate-guide-2027', label: 'TOLC Exam Ultimate Guide' },
      { href: '/tolc-syllabus-2027', label: 'TOLC Syllabus Breakdown' },
      { href: '/tolc-cutoff-trends-2027', label: 'TOLC University Cutoff Scores' },
    ],
    keyPoints: [
      'Full-length simulations with authentic CISIA section timers',
      'Instant raw and normalized scoring breakdown',
      'Step-by-step worked explanations for every question',
      'Unlimited practice attempts — 100% free',
    ],
    sections: [
      {
        heading: 'How the TOLC Mock Test Works',
        paragraphs: [
          'ItaloStudy\'s TOLC mock tests replicate the exact CISIA computer-based testing format. Each mock features the same number of questions, section breakdown, and time limits as the real exam. The scoring follows the official formula: +1 for correct answers, -0.25 for incorrect answers, and 0 for unanswered questions.',
          'After completing a mock, you receive a detailed score report showing your raw score, section-wise performance, and time spent per question. This helps you identify weak areas and adjust your study plan accordingly.',
        ],
      },
      {
        heading: 'Why Practice with Timed Mocks',
        paragraphs: [
          'Time management is one of the biggest challenges on the TOLC. The TOLC-F gives you only 72 minutes for 50 questions (about 1.4 minutes each), while the TOLC-I allows 110 minutes for 50 questions (2.2 minutes each). Practicing under real time constraints builds the pacing instincts you need on exam day.',
          'Mock tests also help you develop a negative-marking strategy. Since incorrect answers cost 0.25 points, you need to learn when to guess and when to skip. Our analytics track your guessing accuracy so you can make data-driven decisions about your approach.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are the mock test questions the same as the real TOLC?',
        answer: 'The questions are original but designed to match the difficulty, topic distribution, and format of real CISIA TOLC exams. CISIA does not publicly release past papers, so our questions are based on the official syllabus and question style guidelines.',
      },
      {
        question: 'How many times can I take the free TOLC mock test?',
        answer: 'Unlimited. You can retake the mock as many times as you want. Each attempt generates a fresh set of questions so you get varied practice every time.',
      },
      {
        question: 'Do I need to create an account to take the mock test?',
        answer: 'Basic access is free without any account. Creating a free ItaloStudy account lets you save your score history and track improvement over time.',
      },
    ],
  },
  'tolc-exam-pattern-2027': {
    title: 'TOLC Exam Pattern 2027: Sections, Questions, Time & Scoring | ItaloStudy',
    description: 'Official TOLC 2027 exam pattern: number of questions, sections, time limits and scoring rules for TOLC-I, TOLC-E, TOLC-F and English TOLC variants.',
    canonical: 'https://italostudy.com/tolc-exam-pattern-2027',
    h1: 'TOLC Exam Pattern 2027 — Sections, Questions & Scoring Rules',
    intro: 'The TOLC is a computer-based exam administered by CISIA. Each variant (TOLC-I, TOLC-E, TOLC-F) has a different structure. This guide covers the number of questions, sections, time allocation, and the scoring formula for each TOLC type.',
    relatedLinks: [
      { href: '/tolc-exam-ultimate-guide-2027', label: 'TOLC Exam Ultimate Guide' },
      { href: '/tolc-syllabus-2027', label: 'TOLC Syllabus Breakdown' },
      { href: '/tolc-mock-test-free-2027', label: 'Free TOLC Mock Test' },
    ],
    keyPoints: [
      'TOLC-I: 50 questions in 110 minutes across Math, Logic, Science, Reading',
      'TOLC-E: 36 questions in 90 minutes across Math, Logic, Reading',
      'Scoring: +1 correct, -0.25 incorrect, 0 unanswered',
    ],
    sections: [
      {
        heading: 'Understanding TOLC Scoring and Negative Marking',
        paragraphs: [
          'All TOLC variants use the same scoring formula: +1 point for each correct answer, -0.25 points for each incorrect answer, and 0 points for unanswered questions. This negative marking system means blind guessing is statistically neutral (expected value of a random guess among 4 options is zero), but eliminating even one wrong option makes an educated guess worthwhile.',
          'Your raw score is the sum of all section scores. Universities then use this raw score for ranking. Some universities also set minimum section scores — for example, a minimum of 8 out of 20 in Mathematics to avoid OFA (Obblighi Formativi Aggiuntivi, additional educational obligations).',
        ],
      },
      {
        heading: 'Time Management Across TOLC Variants',
        paragraphs: [
          'Time pressure varies significantly by TOLC type. TOLC-I gives 110 minutes for 50 questions (2.2 min/question), which is relatively generous. TOLC-E allows 90 minutes for 36 questions (2.5 min/question). The TOLC-F is the tightest at 72 minutes for 50 questions (1.4 min/question).',
          'On test day, you can move freely between questions within each section but cannot return to a completed section. Mark uncertain questions for review and return to them if time permits rather than spending too long on a single problem.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is there a penalty for leaving questions unanswered on the TOLC?',
        answer: 'No. Unanswered questions receive 0 points with no penalty. If you cannot eliminate any options, leaving a question blank is a valid strategy to protect your score.',
      },
      {
        question: 'Can I go back to previous questions during the TOLC?',
        answer: 'You can navigate freely within each section, but once you submit a section and move to the next, you cannot return to it. Plan your time within each section carefully.',
      },
    ],
  },
  'tolc-eligibility-criteria-2027': {
    title: 'TOLC Eligibility Criteria 2027: Who Can Take the TOLC? | ItaloStudy',
    description: 'TOLC 2027 eligibility: who can register, age requirements, international student rules, and which high school diplomas qualify for CISIA TOLC exams.',
    canonical: 'https://italostudy.com/tolc-eligibility-criteria-2027',
    h1: 'TOLC Eligibility Criteria 2027 — Who Can Take the Exam?',
    intro: 'The TOLC is open to any student who has completed or is in the final year of secondary education. International students can sit the English TOLC or the standard Italian version. Here are the full eligibility requirements and registration prerequisites.',
    relatedLinks: [
      { href: '/tolc-registration-2027', label: 'TOLC Registration Guide' },
      { href: '/tolc-exam-dates-2027', label: 'TOLC Exam Dates 2027' },
      { href: '/tolc-exam-ultimate-guide-2027', label: 'TOLC Exam Ultimate Guide' },
    ],
    keyPoints: [
      'Open to any student with a completed or in-progress high school diploma',
      'International students can sit the English TOLC at participating universities',
      'No age limit — registration requires a valid CISIA account and €30 fee',
    ],
    sections: [
      {
        heading: 'Who Can Register for the TOLC',
        paragraphs: [
          'The CISIA TOLC is open to anyone who has completed secondary education (high school diploma or equivalent) or is currently in their final year of secondary school. There is no age limit and no nationality restriction. Both EU and non-EU citizens can register and take the exam.',
          'Final-year students can take the TOLC before graduating. Their scores remain valid and can be used for university applications once they provide proof of their completed diploma. This allows students to secure their admission ranking early.',
        ],
      },
      {
        heading: 'Registration Requirements and Documentation',
        paragraphs: [
          'To register, you need a valid email address and a government-issued identity document (passport, national ID card, or residence permit). International students should use the same name and document they will use for university enrollment.',
          'Registration is done through the official CISIA portal at cisiaonline.it. After creating an account, you select the TOLC type, choose a test date and location, and pay the €30 exam fee online. Non-EU students planning to study in Italy should also complete pre-enrollment on Universitaly, which is a separate requirement from the TOLC.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I take the TOLC if I am still in high school?',
        answer: 'Yes. Students in their final year of secondary education can register for and take the TOLC. The score is valid for university applications once you provide your diploma upon graduation.',
      },
      {
        question: 'Do I need IELTS or TOEFL to take the English TOLC?',
        answer: 'No. The English TOLC does not require a separate English language certification. The exam itself is conducted in English, and your performance on it serves as proof of English proficiency for many Italian universities.',
      },
    ],
  },
  'tolc-previous-year-papers-pdf': {
    title: 'TOLC Previous Year Papers & Sample Questions PDF | Free Download | ItaloStudy',
    description: 'Download free TOLC sample papers and official CISIA practice questions in PDF. Includes worked solutions and answer keys for TOLC-I, TOLC-E, and TOLC-F.',
    canonical: 'https://italostudy.com/tolc-previous-year-papers-pdf',
    h1: 'TOLC Previous Year Papers & Practice Questions — Free PDF Download',
    intro: 'Practice with official CISIA sample booklets and verified practice sets for TOLC-I, TOLC-E, and TOLC-F. Review worked mathematical derivations and logic explanations.',
    relatedLinks: [
      { href: '/tolc-exam-ultimate-guide-2027', label: 'TOLC Exam Ultimate Guide' },
      { href: '/tolc-mock-test-free-2027', label: 'Free Online TOLC Mock Simulator' },
      { href: '/tolc-syllabus-2027', label: 'TOLC Syllabus Breakdown' },
    ],
    keyPoints: [
      'Authentic CISIA practice question booklets and sample papers',
      'Step-by-step worked solutions for quantitative and reasoning sections',
      'Free instant download with offline printable formatting',
    ],
    sections: [
      {
        heading: 'Why CISIA Does Not Release Past TOLC Papers',
        paragraphs: [
          'Unlike exams such as the IMAT (which publishes official past papers through the Ministry of University and Research), CISIA draws TOLC questions from a secure, rotating question bank. This means every test session uses a different set of questions, and no official "past papers" exist in the traditional sense.',
          'CISIA does provide free official practice tests on their platform (called "esercitazioni") which follow the same format and difficulty level. These are the closest thing to official past papers and are essential for understanding the question style.',
        ],
      },
      {
        heading: 'How to Practice Effectively Without Past Papers',
        paragraphs: [
          'The best preparation strategy combines CISIA\'s official practice tests with third-party resources. ItaloStudy\'s TOLC mock tests are designed to match the exact format, difficulty, and scoring system of real TOLC exams. Each mock generates fresh questions from a large question bank, so you get varied practice every time.',
          'Focus your practice on timed conditions. The TOLC is a speed test as much as a knowledge test — particularly the TOLC-F with its 72-minute time limit for 50 questions. Regular timed practice builds the pacing skills that make the difference between a good score and a great one.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Where can I find official CISIA practice questions?',
        answer: 'CISIA offers free practice tests (esercitazioni) on their website at cisiaonline.it after you create an account. These tests follow the official format and are the most authentic practice available.',
      },
      {
        question: 'Are the sample papers PDF files the same as real TOLC exams?',
        answer: 'No. Since CISIA uses a rotating question bank, the sample papers contain representative questions in the official format but are not copies of previously administered exams.',
      },
    ],
  },
  'tolc-exam-dates-2027': {
    title: 'TOLC Exam Dates 2027: Calendar, Booking Deadlines & Sessions | ItaloStudy',
    description: 'Check official TOLC 2027 exam dates: CISIA calendar, booking deadlines, @HOME and @UNI sessions across Italian universities.',
    canonical: 'https://italostudy.com/tolc-exam-dates-2027',
    h1: 'TOLC Exam Dates 2027 — Official CISIA Calendar & Deadlines',
    intro: 'TOLC sessions are offered monthly from February through November by participating Italian universities. View the complete session schedule and booking deadlines.',
    relatedLinks: [
      { href: '/tolc-registration-2027', label: 'TOLC Registration Guide' },
      { href: '/tolc-exam-ultimate-guide-2027', label: 'TOLC Exam Ultimate Guide' },
    ],
    keyPoints: [
      'Sessions held from February to November across all Italian universities',
      'Booking closes approximately 7–10 days before each exam date',
      'You can sit one TOLC per calendar month',
    ],
    sections: [
      {
        heading: 'TOLC@UNI vs TOLC@CASA Sessions',
        paragraphs: [
          'TOLC@UNI sessions are held at university computer labs across Italy. You take the test on-site under supervision. TOLC@CASA sessions are conducted remotely — you take the exam from your own computer at home using CISIA\'s secure browser with webcam proctoring.',
          'Both formats use the same questions, scoring, and time limits. The choice depends on what your target university offers and your location. International students outside Italy typically use TOLC@CASA. Check each university\'s announcement (bando) to see which sessions they accept.',
        ],
      },
      {
        heading: 'Planning Your Test Date',
        paragraphs: [
          'Universities publish their application deadlines in their annual bando. Work backward from the deadline to choose a test date that gives you enough time to receive your score (usually within 48 hours) and submit your application. Most students benefit from taking the TOLC early — if you are unsatisfied with your score, you can retake it after a minimum 30-day waiting period.',
          'Peak testing months are March through June, when most students prepare for the following academic year. Sessions during these months fill up faster, so book early. Booking typically closes 7 to 10 days before each exam date.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How soon after the exam do I receive my TOLC score?',
        answer: 'TOLC results are typically available within 48 hours of completing the exam. You can check your score by logging into your CISIA account.',
      },
      {
        question: 'Can I retake the TOLC if I am unhappy with my score?',
        answer: 'Yes. You can retake any TOLC variant after a minimum 30-day waiting period from your last attempt. There is no limit on the total number of attempts, but you must pay the €30 fee each time.',
      },
    ],
  },
  'tolc-registration-2027': {
    title: 'TOLC Registration 2027: CISIA Portal Guide & €30 Fee | ItaloStudy',
    description: 'How to register for the TOLC in 2027: step-by-step CISIA portal guide, €30 exam fee payment methods, and university deadline tracking.',
    canonical: 'https://italostudy.com/tolc-registration-2027',
    h1: 'TOLC Registration 2027 — Official CISIA Portal Guide',
    intro: 'Registering for any TOLC test requires creating an account on the CISIA portal (cisia.eu), selecting your test date, and completing the €30 fee payment.',
    relatedLinks: [
      { href: '/tolc-exam-dates-2027', label: 'TOLC Exam Dates Calendar' },
      { href: '/tolc-exam-ultimate-guide-2027', label: 'TOLC Exam Ultimate Guide' },
    ],
    keyPoints: [
      'Standardized exam fee of €30 per test session',
      'Select between @UNI (in-person) or @HOME (remote online proctored)',
      'Immediate payment receipt confirmation generated upon payment',
    ],
    sections: [
      {
        heading: 'Step-by-Step CISIA Registration Process',
        paragraphs: [
          'Step 1: Go to cisiaonline.it and create a free account using your email, name, and date of birth. Step 2: Verify your email and log in. Step 3: Navigate to "Iscrizioni" (Registrations) and select the TOLC type you need (TOLC-I, TOLC-E, TOLC-F, or English TOLC). Step 4: Choose your preferred test date and format (@UNI or @CASA).',
          'Step 5: Upload a valid identity document (passport or national ID). Step 6: Complete the €30 payment via credit card, debit card, or bank transfer. Step 7: Receive your booking confirmation email. Keep this email — you will need it on test day along with the same identity document you uploaded.',
        ],
      },
      {
        heading: 'Payment Methods and Troubleshooting',
        paragraphs: [
          'The €30 fee is payable online through the CISIA portal. Accepted methods include Visa, Mastercard, and Italian PagoPA bank transfers. International students may find that some non-European cards are declined — in this case, try a different card or contact your bank to authorize international transactions to Italy.',
          'Once paid, the fee is non-refundable, even if you do not attend the exam. If you need to change your test date, you must cancel your current booking (if the cancellation window is still open) and register again for a new date, paying another €30 fee.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is the €30 TOLC fee refundable if I miss the exam?',
        answer: 'No. The CISIA exam fee is non-refundable. If you cannot attend, you will need to register and pay again for a new session.',
      },
      {
        question: 'Can I register for multiple TOLC types at the same time?',
        answer: 'Yes. You can register for different TOLC types (e.g., both TOLC-I and TOLC-E) in the same period. However, you can only take one exam of the same type per calendar month.',
      },
    ],
  },
  'tolc-cutoff-trends-2027': {
    title: 'TOLC Cutoff Scores 2027: University Score Benchmarks | ItaloStudy',
    description: 'TOLC cutoff scores for top Italian universities: Milan, Bologna, Sapienza, Padua, and Turin. Historical admission benchmarks and score calculator.',
    canonical: 'https://italostudy.com/tolc-cutoff-trends-2027',
    h1: 'TOLC Cutoff Scores 2027 — University-Wise Analysis',
    intro: 'Understand what TOLC score you need for admission into competitive Engineering, Economics, and Science degrees across Italy.',
    relatedLinks: [
      { href: '/tolc-exam-ultimate-guide-2027', label: 'TOLC Exam Ultimate Guide' },
      { href: '/tolc-passing-score-explained-2027', label: 'TOLC Passing Score Explained' },
    ],
    keyPoints: [
      'Bologna and Milan typically require 28–35+ for competitive engineering programs',
      'Economics cutoffs range from 24 to 32 depending on applicant quotas',
      'Universities publish minimum qualifying thresholds in their annual "Bando"',
    ],
    sections: [
      {
        heading: 'How TOLC Cutoffs Work at Italian Universities',
        paragraphs: [
          'Unlike exams with a fixed pass mark, TOLC cutoffs are determined by each university individually. Admission is competitive and merit-based: universities rank all applicants by TOLC score and admit from the top down until seats are filled. This means the cutoff changes every year depending on the number of applicants and the quality of scores.',
          'Each university publishes its admission criteria in an annual "bando" (call for applications). Some universities set a minimum qualifying score — if you score below it, you cannot be considered regardless of available seats. Others use the TOLC purely for ranking with no minimum threshold.',
        ],
      },
      {
        heading: 'Indicative Cutoff Ranges by University and Program',
        paragraphs: [
          'Politecnico di Milano (Engineering): historically competitive with effective cutoffs around 32–38 out of 50 for popular programs like Computer Science and Aerospace. Less competitive programs may admit with scores in the mid-20s.',
          'University of Bologna (Engineering/Economics): typical cutoffs range from 25 to 32 depending on the specific degree program and year. Sapienza University of Rome: generally lower cutoffs in the 20–28 range due to larger intake. University of Padua and University of Turin: moderate cutoffs, usually 24–30 for engineering programs.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do TOLC cutoffs change from year to year?',
        answer: 'Yes. Cutoffs fluctuate based on the number of applicants, available seats, and overall score distribution each year. Historical cutoffs give a useful benchmark but are not guaranteed.',
      },
      {
        question: 'Can I apply to multiple universities with one TOLC score?',
        answer: 'Yes. A single TOLC score is accepted by all participating universities. You can apply to as many universities as you want using the same score, as long as it falls within their acceptance window (typically 12–18 months).',
      },
    ],
  },
  'tolc-passing-score-explained-2027': {
    title: 'TOLC Passing Score Explained 2027: OFA & Admission Scores | ItaloStudy',
    description: 'What is a good TOLC score? Understanding qualifying scores, OFA (additional educational obligations), and rankings for Italian universities.',
    canonical: 'https://italostudy.com/tolc-passing-score-explained-2027',
    h1: 'TOLC Passing Score Explained 2027',
    intro: 'There is no single pass/fail mark for the TOLC. Admission is ranked on merit, and universities often set OFA (Obblighi Formativi Aggiuntivi) thresholds for basic math competency.',
    relatedLinks: [
      { href: '/tolc-cutoff-trends-2027', label: 'TOLC Cutoff Scores by University' },
      { href: '/tolc-exam-ultimate-guide-2027', label: 'TOLC Exam Ultimate Guide' },
    ],
    keyPoints: [
      'OFA threshold: Usually 8–10 out of 20 in the Math section to avoid remedial courses',
      'Competitive score: Aim for 70%+ of total points for top-tier university seats',
    ],
    sections: [
      {
        heading: 'Understanding OFA (Obblighi Formativi Aggiuntivi)',
        paragraphs: [
          'OFA stands for "Obblighi Formativi Aggiuntivi" — additional educational obligations. If your TOLC score falls below a certain threshold in specific sections (usually Mathematics), you are admitted to your degree program but must complete mandatory remedial courses during your first year.',
          'The OFA threshold varies by university but is typically 8 to 10 points out of 20 in the Mathematics section. If you score below this, you must attend extra math classes and pass an OFA exam before the end of your first year. Failing to clear the OFA within the deadline may prevent you from registering for second-year courses.',
        ],
      },
      {
        heading: 'What Score Should You Aim For?',
        paragraphs: [
          'For competitive admission to top-tier programs (Politecnico di Milano Engineering, Bocconi Economics), aim for 70% or higher of the total raw score. This translates to roughly 35+ out of 50 for TOLC-I or 25+ out of 36 for TOLC-E.',
          'For mid-range universities, a score in the 50–65% range is usually sufficient for admission. Even if you score just above the minimum, remember that the TOLC can be retaken after 30 days — many students improve significantly on their second or third attempt after targeted preparation.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What happens if I fail to clear OFA in my first year?',
        answer: 'You remain enrolled but typically cannot register for second-year courses until the OFA is satisfied. Some universities allow you to continue attending lectures while retaking the OFA exam. Check your university\'s specific regulations.',
      },
      {
        question: 'Is there a minimum TOLC score needed to apply to any university?',
        answer: 'Some universities set a minimum qualifying score, while others admit purely on ranking. If a university uses a minimum, it will be published in their annual bando. Without meeting the minimum, your application will not be considered.',
      },
    ],
  },
  'tolc-difficulty-analysis-2027': {
    title: 'TOLC Difficulty Analysis 2027: How Hard Is It? | ItaloStudy',
    description: 'In-depth analysis of TOLC difficulty compared to IMAT, SAT, and standard high school curricula. Subject-by-subject challenge breakdown.',
    canonical: 'https://italostudy.com/tolc-difficulty-analysis-2027',
    h1: 'TOLC Difficulty Analysis 2027 — How Hard Is the Exam?',
    intro: 'Assess the true difficulty of the CISIA TOLC. Learn which sections challenge students most and how to prepare effectively.',
    relatedLinks: [
      { href: '/tolc-syllabus-2027', label: 'TOLC Syllabus Breakdown' },
      { href: '/tolc-exam-ultimate-guide-2027', label: 'TOLC Exam Ultimate Guide' },
    ],
    keyPoints: [
      'Overall difficulty: 6/10 — very manageable with 2–3 months of targeted preparation',
      'Time pressure in the Mathematics module is the primary challenge',
      'No calculator permitted during the test',
    ],
    sections: [
      {
        heading: 'Difficulty by Section',
        paragraphs: [
          'Mathematics is consistently rated as the most challenging section across all TOLC types. The questions cover a broad range from algebra and geometry to trigonometry and basic analysis, and the no-calculator rule means you must be confident with mental computation and estimation techniques.',
          'Logic sections are moderate in difficulty. The questions test pattern recognition, verbal reasoning, and deductive logic. Most students find that regular practice improves their logic scores faster than any other section. Science sections (TOLC-I and TOLC-F) test fundamental concepts at a high school level, without the advanced material found on exams like the IMAT.',
        ],
      },
      {
        heading: 'Common Pitfalls and How to Avoid Them',
        paragraphs: [
          'The biggest pitfall is poor time management. Many students spend too long on difficult questions in the first section and run out of time later. Use a systematic approach: answer easy questions first, mark uncertain ones, and return to them if time allows.',
          'Another common mistake is excessive negative marking from random guessing. The -0.25 penalty means that guessing among 4 options has an expected value of zero, but guessing among 3 remaining options (after eliminating one) has a positive expected value. Learn to skip questions where you cannot eliminate any option.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How does TOLC difficulty compare to the IMAT?',
        answer: 'The TOLC is generally considered easier than the IMAT. TOLC questions are closer to standard high school curriculum level, while the IMAT includes more advanced biology, chemistry, and physics concepts at first-year university level. However, the TOLC-F time pressure can make it feel harder despite simpler content.',
      },
      {
        question: 'How much preparation time do I need for the TOLC?',
        answer: 'Most students can prepare adequately in 2 to 3 months of consistent study. If your high school background is strong in mathematics and science, 4 to 6 weeks of focused mock test practice may be sufficient.',
      },
    ],
  },
  'tolc-best-books-2027': {
    title: 'Best Books for TOLC 2027: Top Study Guides & Materials | ItaloStudy',
    description: 'Recommended books and study resources for TOLC-I, TOLC-E, and TOLC-F. Review AlphaTest, CISIA guides, and free online question banks.',
    canonical: 'https://italostudy.com/tolc-best-books-2027',
    h1: 'Best Books for TOLC 2027 — Subject-Wise Recommendations',
    intro: 'Discover the most effective preparation materials for your TOLC exam, from Italian prep manuals to English study resources.',
    relatedLinks: [
      { href: '/tolc-exam-ultimate-guide-2027', label: 'TOLC Exam Ultimate Guide' },
      { href: '/tolc-mock-test-free-2027', label: 'Free Online TOLC Mocks' },
    ],
    keyPoints: [
      'AlphaTest and EdiTEST manuals for core Italian question patterns',
      'Schaum\'s Outlines for Mathematics and Physics fundamentals',
      'ItaloStudy online question bank for English-language practice',
    ],
  },
  'tolc-preparation-strategy-2027': {
    title: 'TOLC Preparation Strategy 2027: Study Plan & Tips | ItaloStudy',
    description: 'Step-by-step TOLC preparation strategy: 8-week study schedule, math problem shortcuts, and CISIA mock test practice tips.',
    canonical: 'https://italostudy.com/tolc-preparation-strategy-2027',
    h1: 'TOLC Preparation Strategy 2027 — Expert Study Plan',
    intro: 'A structured study plan is key to scoring in the top percentile on your TOLC. Follow this proven 8-week preparation roadmap.',
    relatedLinks: [
      { href: '/tolc-mock-test-free-2027', label: 'Free Online TOLC Mocks' },
      { href: '/tolc-syllabus-2027', label: 'TOLC Syllabus Breakdown' },
    ],
    keyPoints: [
      'Weeks 1–4: Core content revision and formula mastery',
      'Weeks 5–8: Timed section practice and full-length mock exams',
    ],
  },
  'tolc-vs-imat-2027': {
    title: 'TOLC vs IMAT 2027: Differences, Difficulty & Which to Take | ItaloStudy',
    description: 'TOLC vs IMAT comparison: Medicine vs STEM/Economics, difficulty rating, exam format, fees, and university admissions criteria.',
    canonical: 'https://italostudy.com/tolc-vs-imat-2027',
    h1: 'TOLC vs IMAT 2027 — Key Differences & Comparison',
    intro: 'Understand the differences between Italy\'s two major entrance exams: IMAT for Medicine and TOLC for Engineering, Economics, and Sciences.',
    relatedLinks: [
      { href: '/imat', label: 'IMAT Exam Ultimate Guide' },
      { href: '/tolc-exam-ultimate-guide-2027', label: 'TOLC Exam Ultimate Guide' },
    ],
    keyPoints: [
      'IMAT is specifically for Medicine and Surgery (MD/MBBS)',
      'TOLC is for Bachelor degrees in Engineering, Economics, Pharmacy, and Sciences',
      'IMAT is annual in September; TOLC offers multiple sessions throughout the year',
    ],
  },
  'imat-biology-syllabus-2027': {
    title: 'IMAT Biology Syllabus 2027 | Complete Topic List | ItaloStudy',
    description: 'Full IMAT 2027 Biology syllabus: cell biology, genetics, anatomy, ecology, and molecular biology topics with preparation tips.',
    canonical: 'https://italostudy.com/imat-biology-syllabus-2027',
    h1: 'IMAT Biology Syllabus 2027 — Complete Topic Breakdown',
    intro: 'Biology carries the highest weight in the IMAT exam with 23 questions. Mastering the full syllabus is critical for a competitive score. This guide breaks down every Biology topic tested in IMAT 2027.',
    relatedLinks: [
      { href: '/imat-syllabus-2027', label: 'Full IMAT Syllabus 2027' },
      { href: '/imat-exam-pattern-2027', label: 'IMAT Exam Pattern & Format' },
      { href: '/imat-preparation-books', label: 'Best Books for IMAT 2027' },
      { href: '/imat-preparation-strategy-2027', label: 'IMAT Preparation Strategy 2027' },
      { href: '/imat-mock', label: 'Free IMAT Mock Test 2027' },
    ],
    keyPoints: [
      '23 Biology questions out of 60 total — the single largest section',
      'Cell Biology: organelles, membrane transport, cell cycle, mitosis and meiosis',
      'Genetics: Mendelian inheritance, DNA replication, transcription, translation, mutations',
      'Human Anatomy & Physiology: nervous system, cardiovascular, respiratory, digestive systems',
      'Molecular Biology: enzymes, metabolic pathways, ATP production, protein synthesis',
      'Ecology & Evolution: ecosystems, food chains, natural selection, speciation, biodiversity',
    ],
  },
  'imat-logical-reasoning-guide-2027': {
    title: 'IMAT Logical Reasoning Guide 2027 | Tips & Practice | ItaloStudy',
    description: 'Master IMAT 2027 Logical Reasoning: question types, strategies, practice tips, and common traps to avoid in the General Knowledge section.',
    canonical: 'https://italostudy.com/imat-logical-reasoning-guide-2027',
    h1: 'IMAT Logical Reasoning Guide 2027 — Strategies & Practice Tips',
    intro: 'The Logical Reasoning and General Knowledge section accounts for a significant portion of the IMAT exam. Many students underestimate this section, but strong logical reasoning skills can boost your overall score considerably.',
    relatedLinks: [
      { href: '/imat-syllabus-2027', label: 'Full IMAT Syllabus 2027' },
      { href: '/imat-exam-pattern-2027', label: 'IMAT Exam Pattern & Format' },
      { href: '/imat-difficulty-analysis-2027', label: 'IMAT Difficulty Analysis' },
      { href: '/imat-preparation-strategy-2027', label: 'IMAT Preparation Strategy 2027' },
      { href: '/imat-mock', label: 'Free IMAT Mock Test 2027' },
    ],
    keyPoints: [
      'Logical Reasoning & General Knowledge: approximately 30 questions in the IMAT exam',
      'Question types: argument analysis, deductive reasoning, data interpretation, verbal reasoning',
      'General Knowledge covers: science and technology, humanities, current affairs, ethical reasoning',
      'Time strategy: allocate roughly 1.5 minutes per question in this section',
      'Practice tip: work through past IMAT papers to identify recurring patterns',
      'Common trap: overthinking — the correct answer is usually the most logically direct one',
    ],
  },
  'tolc-exam-pattern-2027': {
    title: 'TOLC Exam Pattern 2027 | Format, Sections & Scoring | ItaloStudy',
    description: 'TOLC 2027 exam pattern: sections, question count, duration, scoring system, and what to expect on test day for all TOLC variants.',
    canonical: 'https://italostudy.com/tolc-exam-pattern-2027',
    h1: 'TOLC Exam Pattern 2027 — Format, Sections & Scoring Guide',
    intro: 'The TOLC (Test OnLine CISIA) is administered by CISIA and comes in several variants depending on your chosen degree program. Understanding the exact format and scoring is essential for effective preparation.',
    relatedLinks: [
      { href: '/tolc-exam-ultimate-guide-2027', label: 'TOLC Exam Ultimate Guide 2027' },
      { href: '/tolc-syllabus-2027', label: 'TOLC Syllabus 2027' },
      { href: '/tolc-preparation-strategy-2027', label: 'TOLC Preparation Strategy' },
      { href: '/tolc-mock-test-free-2027', label: 'Free TOLC Mock Test 2027' },
      { href: '/imat-vs-cents-2027', label: 'TOLC vs IMAT Comparison' },
    ],
    keyPoints: [
      'TOLC-I (Engineering): 50 questions in 110 minutes — Math, Logic, Science, Reading Comprehension',
      'TOLC-E (Economics): 36 questions in 90 minutes — Logic, Math, Reading Comprehension',
      'TOLC-MED (Medicine, Italian-taught): 50 questions in 100 minutes — Biology, Chemistry, Math, Physics, Reading',
      'Scoring: +1 correct, 0 unanswered, -0.25 incorrect across all variants',
      'Computer-based test: taken at CISIA-authorized test centers or online (TOLC@CASA)',
      'Multiple sessions available throughout the year — you can retake after a minimum waiting period',
    ],
  },
  'tolc-eligibility-criteria-2027': {
    title: 'TOLC Eligibility Criteria 2027 | Who Can Apply? | ItaloStudy',
    description: 'TOLC 2027 eligibility: educational requirements, nationality rules, registration prerequisites, and documentation needed.',
    canonical: 'https://italostudy.com/tolc-eligibility-criteria-2027',
    h1: 'TOLC Eligibility Criteria 2027 — Complete Requirements Guide',
    intro: 'The TOLC exam is open to a wide range of students, including those still completing their final year of secondary school. Here are the eligibility requirements for registering and taking the TOLC in 2027.',
    relatedLinks: [
      { href: '/tolc-exam-ultimate-guide-2027', label: 'TOLC Exam Ultimate Guide 2027' },
      { href: '/tolc-registration-2027', label: 'TOLC Registration Guide' },
      { href: '/tolc-exam-dates-2027', label: 'TOLC Exam Dates 2027' },
      { href: '/study-in-italy-guide-2027', label: 'Study in Italy 2027 Guide' },
      { href: '/study-in-italy/how-to-apply', label: 'How to Apply to Italian Universities' },
    ],
    keyPoints: [
      'Open to current final-year secondary school students and graduates',
      'No nationality restrictions — both EU and non-EU students can register',
      'Registration through cisiaonline.it — requires a valid email and identity document',
      'Fee: approximately €30 per attempt (may vary by test center)',
      'No age limit — mature students and career changers are welcome',
      'Non-EU students should also complete Universitaly pre-enrollment for university admission',
    ],
  },
  'til-i-exam-guide-2027': {
    title: 'TIL-I Exam Guide 2027 | Politecnico di Torino Engineering Exam | ItaloStudy',
    description: 'Complete TIL-I 2027 exam guide: syllabus, registration, cutoffs, and preparation tips for Politecnico di Torino engineering admission.',
    canonical: 'https://italostudy.com/til-i-exam-guide-2027',
    h1: 'TIL-I Exam Guide 2027 — Politecnico di Torino Engineering Admission',
    intro: 'The TIL-I is the entrance test for international engineering students at Politecnico di Torino, one of Italy\'s top technical universities. This guide covers everything you need to know.',
    relatedLinks: [
      { href: '/tolc-exam-ultimate-guide-2027', label: 'TOLC Exam Ultimate Guide 2027' },
      { href: '/study-in-italy-guide-2027', label: 'Study in Italy 2027 Guide' },
      { href: '/study-in-italy/universities-2027', label: 'Top Universities in Italy 2027' },
      { href: '/exams', label: 'All Italian University Entrance Exams' },
    ],
    keyPoints: [
      'TIL-I is specific to Politecnico di Torino — not a national exam',
      'Covers Mathematics, Physics, and Logical Reasoning',
      'Conducted online — can be taken from your home country',
      'Registration through Politecnico di Torino\'s official admissions portal',
      'Competitive cutoff: aim for 70%+ to be safe for most engineering programs',
      'ItaloStudy provides TIL-I specific practice resources and study materials',
    ],
  },

  // ─── Study in Italy Cluster ────────────────────────────────────────
  'study-in-italy-guide-2027': {
    title: 'Study in Italy 2027 | Complete Guide for International Students | ItaloStudy',
    description: 'Complete guide to studying in Italy in 2027: admission process, top universities, costs, scholarships, visas, and entrance exams.',
    canonical: 'https://italostudy.com/study-in-italy-guide-2027',
    h1: 'Study in Italy 2027 — Complete Guide for International Students',
    intro: 'Italy offers world-class education at some of the most affordable tuition fees in Europe. This guide covers everything an international student needs to know about studying in Italy in 2027.',
    relatedLinks: [
      { href: '/study-in-italy/universities-2027', label: 'Top Universities in Italy 2027' },
      { href: '/study-in-italy/without-ielts', label: 'Study in Italy Without IELTS' },
      { href: '/study-in-italy/tuition-fees-2027', label: 'Tuition Fees & Scholarships in Italy' },
      { href: '/study-in-italy/how-to-apply', label: 'How to Apply to Italian Universities' },
      { href: '/imat', label: 'IMAT Exam Ultimate Guide 2027' },
      { href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide 2027' },
    ],
    keyPoints: [
      'Italy has 3 universities in the QS World Top 200 (Bologna, Politecnico Milan, Sapienza)',
      'Annual tuition fees: €900–€4,000 at public universities (income-based)',
      'DSU scholarships available: full tuition waiver + monthly stipend + accommodation',
      'Entrance exams required: IMAT (medicine), CEnT-S (sciences), TOLC (engineering)',
      'Non-EU students must complete pre-enrollment on Universitaly by April each year',
      'Student visa (Type D) required — apply through Italian consulate in your country',
    ],
  },
  'study-in-italy/universities-2027': {
    title: 'Top Universities in Italy 2027 | English-Taught Programs | ItaloStudy',
    description: 'Best Italian universities for international students in 2027. Ranking, English programs, tuition fees, and admission requirements.',
    canonical: 'https://italostudy.com/study-in-italy/universities-2027',
    h1: 'Top Universities in Italy 2027 — English Programs for International Students',
    intro: 'Italy\'s public universities offer high-quality education at very low cost. Here are the top institutions for international students looking for English-taught programs.',
    relatedLinks: [
      { href: '/study-in-italy-guide-2027', label: 'Study in Italy 2027 Guide' },
      { href: '/study-in-italy/tuition-fees-2027', label: 'Tuition Fees & DSU Scholarships' },
      { href: '/study-in-italy/how-to-apply', label: 'How to Apply to Italian Universities' },
      { href: '/imat', label: 'IMAT — Medicine in Italy' },
      { href: '/cent-s', label: 'CEnT-S — Sciences in Italy' },
    ],
    keyPoints: [
      'University of Bologna: Italy\'s oldest university, strong in Science and Medicine',
      'Politecnico di Milano: #1 in Italy for Engineering and Design',
      'University of Milan (Statale): top choice for IMAT Medicine programs',
      'Sapienza University Rome: largest in Europe; strong research programs',
      'University of Pavia: historic, competitive Medical faculty with English IMAT seats',
      'All public universities charge income-based fees — low-income students may pay €0',
    ],
    sections: [
      {
        heading: 'Italy\'s Leading Public Universities for International Students',
        paragraphs: [
          'The University of Bologna, founded in 1088 and the oldest continuously operating university in the world, offers English-taught Medicine and Surgery along with Engineering and Economics programs. Sapienza University of Rome, the largest university in Europe by enrollment, hosts strong research faculties in Medicine, Architecture, and Humanities.',
          'Politecnico di Milano consistently ranks first in Italy and among the top 150 globally for Engineering and Design (QS 2027). The University of Padova and University of Pavia round out the top five for IMAT Medicine applicants, both offering internationally recognized clinical training.',
        ],
      },
      {
        heading: 'Private Universities and Specialized Institutions',
        paragraphs: [
          'Bocconi University (Milan) is Italy\'s top private business school, ranked among the world\'s best for Economics, Finance, and Management. Luiss University in Rome and Cattolica del Sacro Cuore offer respected programs in Law, Political Science, and Economics. Private tuition ranges from €10,000 to €25,000 per year.',
          'Humanitas University and Vita-Salute San Raffaele University in Milan provide English-taught Medicine programs with strong hospital-integrated clinical training, though both charge higher tuition than public universities.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Which Italian university is best for Medicine taught in English?',
        answer: 'The University of Milan (Statale), University of Pavia, University of Bologna, Sapienza University Rome, and University of Padova are the most popular public universities for English-taught Medicine via the IMAT exam.',
      },
      {
        question: 'Are Italian university degrees recognized internationally?',
        answer: 'Yes. Italian medical degrees comply with EU Directive 2005/36/EC and are recognized across all 27 EU member states, the UK (GMC), USA (ECFMG/USMLE), and India (NMC). Engineering degrees from Politecnico di Milano are recognized worldwide.',
      },
    ],
  },
  'study-in-italy/without-ielts': {
    title: 'Study in Italy Without IELTS 2027 | Which Universities Accept? | ItaloStudy',
    description: 'Can you study in Italy without IELTS? List of Italian universities that accept students without IELTS or TOEFL in 2027.',
    canonical: 'https://italostudy.com/study-in-italy/without-ielts',
    h1: 'Study in Italy Without IELTS 2027 — Universities & Requirements',
    intro: 'Many Italian universities do not require IELTS or TOEFL for English-taught programs — especially if your previous education was in English or you pass an internal language test.',
    relatedLinks: [
      { href: '/study-in-italy-guide-2027', label: 'Study in Italy 2027 Guide' },
      { href: '/study-in-italy/how-to-apply', label: 'How to Apply to Italian Universities' },
      { href: '/imat', label: 'IMAT — Medicine in English in Italy' },
      { href: '/study-in-italy/universities-2027', label: 'Top Universities in Italy 2027' },
    ],
    keyPoints: [
      'Most Italian public universities assess English via their own entrance exam (IMAT, etc.)',
      'Students from English-medium secondary schools are often exempt from IELTS',
      'IMAT is itself an English-language test — no separate IELTS required',
      'Some universities offer Italian-language programs with no English requirement',
      'Alternative proof of English: TOEFL, Cambridge C1/C2, or a signed declaration',
      'Always verify with the specific university — policies vary by program',
    ],
    sections: [
      {
        heading: 'English-Taught Programs That Don\'t Require IELTS',
        paragraphs: [
          'Most English-taught Medicine programs at Italian public universities admit students solely through the IMAT exam, which is itself conducted entirely in English. Since IMAT tests scientific comprehension and logical reasoning in English, universities accept it as proof of English proficiency and do not require a separate IELTS or TOEFL score.',
          'Similarly, CISIA\'s English TOLC exams (TOLC-I, TOLC-E, TOLC-F) and the CEnT-S test serve as language verification for Engineering, Economics, and Science programs. Students who score well on these exams demonstrate sufficient English ability for academic study.',
        ],
      },
      {
        heading: 'Alternative English Proof Options',
        paragraphs: [
          'Students who completed secondary education in an English-medium school can provide a Medium of Instruction (MOI) certificate signed by their school or education board. This is widely accepted by Italian universities as an alternative to standardized English tests.',
          'Some universities also accept Cambridge English certificates (C1 Advanced or C2 Proficiency), Pearson PTE Academic, or conduct their own brief English interview during enrollment. Always check the specific admission call (bando) of your target university for the exact requirements.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I get into an Italian medical school without IELTS?',
        answer: 'Yes. All public university English-taught Medicine programs in Italy use the IMAT exam for admission. The IMAT is conducted in English and serves as proof of English proficiency — no separate IELTS or TOEFL is needed.',
      },
      {
        question: 'What is a Medium of Instruction (MOI) certificate?',
        answer: 'An MOI certificate is an official letter from your school confirming that your secondary education was delivered in English. Most Italian universities accept this as proof of English proficiency when applying for English-taught programs.',
      },
    ],
  },
  'study-in-italy/tuition-fees-2027': {
    title: 'Tuition Fees in Italy 2027 | University Costs & DSU Scholarships | ItaloStudy',
    description: 'Complete breakdown of tuition fees at Italian universities in 2027. DSU scholarships, income-based fee waivers, and living costs.',
    canonical: 'https://italostudy.com/study-in-italy/tuition-fees-2027',
    h1: 'Tuition Fees in Italy 2027 — Costs, Scholarships & Financial Aid',
    intro: 'Italian public universities have some of the lowest tuition fees in Europe. Income-based fee structures mean many students pay very little — or nothing at all.',
    relatedLinks: [
      { href: '/study-in-italy-guide-2027', label: 'Study in Italy 2027 Guide' },
      { href: '/study-in-italy/universities-2027', label: 'Top Universities in Italy 2027' },
      { href: '/study-in-italy/how-to-apply', label: 'How to Apply to Italian Universities' },
      { href: '/study-in-italy/without-ielts', label: 'Study in Italy Without IELTS' },
    ],
    keyPoints: [
      'Annual tuition at public universities: €900–€4,000 (income-based via ISEE)',
      'Students with ISEE under €13,000: may qualify for full tuition waiver',
      'DSU scholarships: cover full tuition + €5,000–€6,000 annual stipend + accommodation',
      'Private universities (Bocconi, Luiss, etc.): €10,000–€25,000 per year',
      'Living costs: approximately €600–€1,100 per month depending on city',
      'Milan and Rome are most expensive; Pavia, Bologna, Padua are more affordable',
    ],
    sections: [
      {
        heading: 'How ISEE Works for International Students',
        paragraphs: [
          'ISEE (Indicatore della Situazione Economica Equivalente) is Italy\'s official household income indicator used to calculate university fees. International students must apply for an ISEE Parificato, which converts their family\'s foreign income and assets into the Italian equivalent. Students with an ISEE below €13,000 are exempt from tuition at most public universities.',
          'To obtain an ISEE Parificato, students provide translated and apostilled income documents from their home country to a CAF (Centro di Assistenza Fiscale) office in Italy. Processing takes 2-4 weeks, and the resulting ISEE value determines your tuition bracket for the entire academic year.',
        ],
      },
      {
        heading: 'DSU Regional Scholarships',
        paragraphs: [
          'DSU (Diritto allo Studio Universitario) scholarships are funded by Italian regional governments and awarded based on income and academic merit. Benefits typically include full tuition waiver, a stipend of €5,000-€6,000 per year, free university cafeteria meals, and subsidized campus housing.',
          'Each region manages its own DSU agency — EDISU in Pavia, ER.GO in Emilia-Romagna, LazioDiSCo in Rome, and ARDSU in Tuscany. Application deadlines are usually August-September for the following academic year. First-year students qualify based on ISEE alone; from the second year, minimum academic credits (ECTS) are also required.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does it cost to study at an Italian public university?',
        answer: 'Tuition at Italian public universities ranges from €0 to €4,000 per year based on your ISEE household income indicator. Students with an ISEE below €13,000 are typically exempt from tuition fees entirely.',
      },
      {
        question: 'What is a DSU scholarship and how do I apply?',
        answer: 'DSU (Diritto allo Studio Universitario) is an Italian regional scholarship covering tuition, a €5,000-€6,000 annual stipend, free meals, and campus housing. Apply through your region\'s DSU agency (e.g., EDISU, ER.GO) in August-September with your ISEE Parificato documents.',
      },
    ],
  },
  'study-in-italy/how-to-apply': {
    title: 'Universitaly Pre-Enrollment 2027: Step-by-Step Guide, Documents & Deadlines',
    description: 'Complete official Universitaly pre-enrollment guide for 2027. Step-by-step tutorial: portal registration, CIMEA comparability, summary A/B form, visa & deadlines.',
    canonical: 'https://italostudy.com/study-in-italy/how-to-apply',
    h1: 'Universitaly Pre-Enrollment 2027 — Official Step-by-Step Guide',
    intro: 'Pre-enrollment on the official Universitaly portal (universitaly.it) is a mandatory requirement by the Italian Ministry of Foreign Affairs (MAECI) and MUR for all international students applying to Italian universities and securing an Italian Type D study visa. Follow this definitive guide to navigate the portal smoothly.',
    relatedLinks: [
      { href: '/study-in-italy-guide-2027', label: 'Study in Italy Complete Guide' },
      { href: '/study-in-italy/universities-2027', label: 'Top Italian Universities for International Students' },
      { href: '/study-in-italy/tuition-fees-2027', label: 'Tuition Fees & Regional DSU Scholarships' },
      { href: '/study-in-italy/without-ielts', label: 'Study in Italy Without IELTS (MOI Guide)' },
      { href: '/imat-registration-2027', label: 'IMAT Registration & Pre-Enrollment Guide' },
      { href: '/cent-s-registration-process-2027', label: 'CEnT-S Registration & Fee Guide' },
    
      { href: '/universitaly-pre-enrollment-guide', label: 'Official Universitaly Pre-Enrollment Guide' },
      { href: '/study-medicine-italy-from-pakistan', label: 'Study Medicine from Pakistan' },
      { href: '/study-medicine-italy-from-bangladesh', label: 'Study Medicine from Bangladesh' },
      { href: '/imat-from-india', label: 'Study Medicine from India' },
    ],
    keyPoints: [
      'Step 1: Create and verify your account on universitaly.it using your official passport details',
      'Step 2: Initiate Pre-Enrollment application (Domanda di Preiscrizione) and select your target university and degree course',
      'Step 3: Upload academic credentials, high school diploma / transcripts, and CIMEA Statement of Comparability or DOV (Declaration of Value)',
      'Step 4: University validates your pre-enrollment dossier directly on the portal and issues Summary Form A/B (Riepilogo)',
      'Step 5: The Italian Embassy / Consulate in your home country receives your verified application through the system',
      'Step 6: Book your Visa appointment (Type D National Study Visa) with your stamped Summary Form and financial proof (€6,000/year minimum)',
    ],
    sections: [
      {
        heading: 'Document Requirements for Universitaly Pre-Enrollment',
        paragraphs: [
          'The core document package includes a valid passport, official high school diploma with transcripts (translated into Italian and apostilled or legalized), and a CIMEA Statement of Comparability or the traditional Declaration of Value (Dichiarazione di Valore) from the Italian Embassy. Passport-sized photographs and proof of any entrance exam scores (IMAT, CEnT-S, or TOLC results) must also be uploaded.',
          'Non-EU students residing outside Italy must also obtain a student visa (Type D National Study Visa) from the Italian Embassy or VFS Global center. This requires proof of financial means (minimum €6,197 per year), health insurance valid in Italy, and confirmed accommodation. Processing times vary by country — allow 4-8 weeks from submission.',
        ],
      },
      {
        heading: 'Common Mistakes to Avoid During Pre-Enrollment',
        paragraphs: [
          'The most frequent errors include using a name spelling that does not exactly match the passport, uploading untranslated documents, and missing university-specific internal deadlines. Each university sets its own deadline within the broader Universitaly calendar — check the admission call (bando) for your specific degree program.',
          'Students can only submit one pre-enrollment application per academic year on Universitaly. If you need to change your university or program choice after submission, you must contact both the current and target university to request a formal transfer of application.',
        ],
      },
    ],
    faqs: [
      {
        question: 'When does Universitaly pre-enrollment open for the 2027-2028 academic year?',
        answer: 'Universitaly pre-enrollment typically opens in March or April and remains available through July-August depending on the specific university deadlines.',
      },
      {
        question: 'Can I apply to multiple Italian universities through Universitaly?',
        answer: 'Non-EU students requiring a study visa can only submit one pre-enrollment application for one degree program at one university per academic year on Universitaly.',
      },
      {
        question: 'What financial proof is needed for an Italian student visa?',
        answer: 'You need to demonstrate at least €6,197 per year (approximately €516/month) through personal or parental bank statements, or proof of an official scholarship covering your living expenses.',
      },
    ],
  },
  'universitaly-pre-enrollment-2027': {
    title: 'Universitaly Pre-Enrollment 2027: Step-by-Step Guide, Documents & Deadlines',
    description: 'Complete official Universitaly pre-enrollment guide for 2027. Step-by-step tutorial: portal registration, CIMEA comparability, summary A/B form, visa & deadlines.',
    canonical: 'https://italostudy.com/universitaly-pre-enrollment-2027',
    h1: 'Universitaly Pre-Enrollment 2027 — Official Step-by-Step Guide',
    intro: 'Pre-enrollment on the official Universitaly portal (universitaly.it) is a mandatory requirement by the Italian Ministry of Foreign Affairs (MAECI) and MUR for all international students applying to Italian universities and securing an Italian Type D study visa. Follow this definitive guide to navigate the portal smoothly.',
    relatedLinks: [
      { href: '/study-in-italy/how-to-apply', label: 'Complete University Application & Visa Guide' },
      { href: '/study-in-italy/tuition-fees-2027', label: 'Tuition Fees & DSU Scholarship Guide' },
      { href: '/imat', label: 'IMAT Exam Ultimate Guide' },
      { href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide' },
    
      { href: '/universitaly-pre-enrollment-guide', label: 'Official Universitaly Pre-Enrollment Guide' },
      { href: '/study-medicine-italy-from-pakistan', label: 'Study Medicine from Pakistan' },
      { href: '/study-medicine-italy-from-bangladesh', label: 'Study Medicine from Bangladesh' },
      { href: '/imat-from-india', label: 'Study Medicine from India' },
    ],
    keyPoints: [
      'Official portal walkthrough for 2027–2028 academic year intake',
      'CIMEA Statement of Comparability vs Embassy Declaration of Value (DOV)',
      'Downloading Summary Form A/B (Riepilogo) for Italian consulate visa appointments',
      'Timeline milestones: February opening through autumn embassy deadlines',
    ],
    table: {
          "caption": "Universitaly Pre-Enrollment & Visa Roadmap (2027–2028 Academic Year)",
          "headers": [
                "Stage & Milestone",
                "Key Timeline",
                "Action Required",
                "Required Documents"
          ],
          "rows": [
                [
                      "1. Account Registration",
                      "February – April",
                      "Register profile on universitaly.it",
                      "Valid Passport, Personal Info"
                ],
                [
                      "2. Course Selection & Application",
                      "April – June",
                      "Choose University & Degree Program; submit pre-enrollment",
                      "Transcripts, High School Diploma, CIMEA / DoV"
                ],
                [
                      "3. University Verification",
                      "May – July",
                      "University reviews dossier and issues Summary Sheet (Riepilogo)",
                      "Confirmed academic documents"
                ],
                [
                      "4. Student Visa (Type D) Filing",
                      "June – August",
                      "Submit visa dossier at Italian Embassy or VFS Global consulate",
                      "Summary Sheet, Proof of Funds (€6k+/yr), Housing, Insurance"
                ],
                [
                      "5. Matriculation & Arrival",
                      "September – October",
                      "Arrive in Italy, take entrance exam (if required), finalize enrollment",
                      "Original authenticated documents, Codice Fiscale"
                ]
          ]
    },
    sections: [
          {
                "heading": "What is Universitaly Pre-Enrollment?",
                "paragraphs": [
                      "Universitaly is the official portal of the Italian Ministry of Universities and Research (MUR). It is the mandatory digital bridge connecting international students, Italian higher education institutions, and Italian embassies worldwide.",
                      "All non-EU students residing abroad must complete pre-enrollment on Universitaly to obtain the official summary sheet (Riepilogo) required to apply for an Italian National Study Visa (Type D)."
                ]
          }
    ],
    faqs: [
          {
                "question": "What is the deadline for Universitaly pre-enrollment for 2027?",
                "answer": "Universitaly pre-enrollment generally opens in the spring (March/April) and remains open through July–August depending on individual university deadlines and degree quotas."
          },
          {
                "question": "Can I apply to multiple universities on Universitaly?",
                "answer": "Non-EU students requiring a study visa can only submit one pre-enrollment application for one degree course at one university per academic year."
          },
          {
                "question": "What is CIMEA and is it required for Universitaly?",
                "answer": "CIMEA provides the Statement of Comparability and Verification for foreign academic diplomas. Most Italian universities accept CIMEA certificates as an online alternative to the traditional Embassy Declaration of Value (DoV)."
          },
          {
                "question": "What proof of financial means is required for an Italian student visa?",
                "answer": "Italian visa regulations require demonstration of at least €467.65 per month for the duration of the academic year (~€6,000 per year) via personal or parental bank statements, or proof of an official scholarship."
          }
    ],
  },
  'universitaly-pre-enrollment-guide': {
    title: 'Universitaly Pre-Enrollment 2027: Step-by-Step Guide, Documents & Deadlines',
    description: 'Complete official Universitaly pre-enrollment guide for 2027. Step-by-step tutorial: portal registration, CIMEA comparability, summary A/B form, visa & deadlines.',
    canonical: 'https://italostudy.com/study-in-italy/how-to-apply',
    h1: 'Universitaly Pre-Enrollment 2027 — Official Step-by-Step Guide',
    intro: 'Pre-enrollment on the official Universitaly portal (universitaly.it) is a mandatory requirement by the Italian Ministry of Foreign Affairs (MAECI) and MUR for all international students applying to Italian universities and securing an Italian Type D study visa.',
    relatedLinks: [
      { href: '/study-in-italy/how-to-apply', label: 'Universitaly Pre-Enrollment Walkthrough' },
      { href: '/study-in-italy/tuition-fees-2027', label: 'Italian Tuition & DSU Scholarships' },
    ],
    keyPoints: [
      'Mandatory registration for non-EU students applying to Italian universities',
      'Required documentation checklist and official deadlines',
      'Embassy visa validation and Summary Form download',
    ],
    table: {
          "caption": "Universitaly Pre-Enrollment & Visa Roadmap (2027–2028 Academic Year)",
          "headers": [
                "Stage & Milestone",
                "Key Timeline",
                "Action Required",
                "Required Documents"
          ],
          "rows": [
                [
                      "1. Account Registration",
                      "February – April",
                      "Register profile on universitaly.it",
                      "Valid Passport, Personal Info"
                ],
                [
                      "2. Course Selection & Application",
                      "April – June",
                      "Choose University & Degree Program; submit pre-enrollment",
                      "Transcripts, High School Diploma, CIMEA / DoV"
                ],
                [
                      "3. University Verification",
                      "May – July",
                      "University reviews dossier and issues Summary Sheet (Riepilogo)",
                      "Confirmed academic documents"
                ],
                [
                      "4. Student Visa (Type D) Filing",
                      "June – August",
                      "Submit visa dossier at Italian Embassy or VFS Global consulate",
                      "Summary Sheet, Proof of Funds (€6k+/yr), Housing, Insurance"
                ],
                [
                      "5. Matriculation & Arrival",
                      "September – October",
                      "Arrive in Italy, take entrance exam (if required), finalize enrollment",
                      "Original authenticated documents, Codice Fiscale"
                ]
          ]
    },
    faqs: [
          {
                "question": "What is Universitaly pre-enrollment?",
                "answer": "It is the official governmental procedure for non-EU students to gain university approval and study visa clearance for Italy."
          },
          {
                "question": "When should I start my Universitaly application?",
                "answer": "Begin preparing documents as early as February/March so you can submit your application as soon as the university portal opens."
          }
    ],
  },

  // ─── Support Pages ─────────────────────────────────────────────────
  'about': {
    title: 'About ItaloStudy | Europe & International Studies Prep',
    description: 'Learn about ItaloStudy (ITALOSTUDY PRIVATE LIMITED) — preparing students across 85+ countries for European and global university admissions.',
    canonical: 'https://italostudy.com/about',
    h1: 'About ItaloStudy — Preparing Students for Europe & Studies Abroad',
    intro: 'ItaloStudy, operated by ITALOSTUDY PRIVATE LIMITED, builds focused exam preparation, digital mock testing, and published books via the ItaloStudy Store for IMAT, CEnT-S, TOLC, TIL-I, Bocconi, IELTS, and SAT across 85+ countries.',
    relatedLinks: [
      { href: 'https://store.italostudy.com', label: 'ItaloStudy Store — Books & Mock Packs' },
      { href: '/imat', label: 'IMAT Exam Ultimate Guide 2027' },
      { href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide 2027' },
      { href: '/study-in-italy-guide-2027', label: 'Study in Italy & Europe 2027 Guide' },
      { href: '/pricing', label: 'ItaloStudy Pricing Plans' },
      { href: '/contact', label: 'Contact ItaloStudy' },
    ],
    keyPoints: [
      'Led by Utkarsh Sharma (Founder & CEO), Lavesh Sharma (Director), Arpit Gulpadiya (Founding Member), and Spandan (Founding Member)',
      'Thousands of students prepared across 85+ countries for Europe and study-abroad admissions',
      'Comprehensive books and mock packs available on the ItaloStudy Store',
      'Covers IMAT, CEnT-S, TOLC, TIL-I, Bocconi, IELTS, and SAT under one global platform',
    ],
  },
  'pricing': {
    title: 'ItaloStudy Pricing | Explorer, Global & 1-Year Global Plus Pass | ItaloStudy',
    description: 'ItaloStudy pricing plans: free Explorer tier, Global Admission subscription, and 1-Year Global Plus Pass including all video courses, Store books, and mock test packs.',
    canonical: 'https://italostudy.com/pricing',
    h1: 'ItaloStudy Pricing — Explorer, Global & Global Plus Pass',
    intro: 'Start free with Explorer, choose Global for full practice and admission support, or pay once for the 1-Year Global Plus Pass covering all courses and Store books.',
    relatedLinks: [
      { href: '/courses', label: 'Video Courses & Target Batches' },
      { href: 'https://store.italostudy.com/', label: 'ItaloStudy Store — Books & Mock Packs' },
      { href: '/imat-mock', label: 'Free IMAT Mock Test 2027' },
      { href: '/cent-s-mock', label: 'Free CEnT-S Mock Test 2027' },
      { href: '/study-in-italy-guide-2027', label: 'Study in Italy 2027 Guide' },
    ],
    keyPoints: [
      'Explorer (Free): daily sample questions, starter mock test, and basic analytics',
      'Global Plan: unlimited question bank, full mock exams, Doubtster AI, 24/7 CEnT-S seat tracker & admission concierge',
      'Global Plus (1-Year One-Time Pass): everything in Global plus all video courses (and upcoming courses) + included Store books & mock packs with no auto-renewal',
      'One plan covers every exam: IMAT, CEnT-S, TOLC, TIL-I, Bocconi, IELTS, and SAT',
      'Regional pricing automatically shown in EUR, INR, USD, PKR, BDT and local currencies',
    ],
    table: {
      caption: 'ItaloStudy Membership Plans Comparison',
      headers: ['Feature', 'Explorer', 'Global', 'Global Plus (1-Year Pass)'],
      rows: [
        ['Practice Questions', '5 / day', 'Unlimited', 'Unlimited'],
        ['Full Mock Simulations', '1 Free', 'Unlimited', 'Unlimited'],
        ['All Video Courses (+ Upcoming)', 'No', 'No', 'Included for 1 Year'],
        ['Store Books & Mock Packs', 'No', 'No', 'Included Free'],
        ['24/7 CEnT-S Seat Tracker', 'No', 'Telegram + Web', 'Telegram + Web'],
        ['Billing Type', 'Free Forever', 'Monthly / Quarterly', 'One-Time Payment (No Auto-Renewal)'],
      ],
    },
    faqs: [
      {
        question: 'What is Global Plus, and is it a one-time payment?',
        answer: 'Global Plus is a 1-year all-access pass paid once with zero auto-renewal. It unlocks everything in Global plus all active and upcoming video courses and included Store books and mock packs.',
      },
      {
        question: 'Do I need a separate plan for IMAT, CEnT-S, TOLC, and TIL-I?',
        answer: 'No. One Global or Global Plus plan covers every exam on ItaloStudy: IMAT, CEnT-S, TIL-I, Bocconi, IELTS, SAT, and TOLC.',
      },
      {
        question: 'Is Explorer really free?',
        answer: 'Yes. Explorer includes daily sample questions, a trial learning module, a starter mock simulation, and basic analytics at no cost.',
      },
    ],
  },
  'contact': {
    title: 'Contact ItaloStudy | Get Help & Support | ItaloStudy',
    description: 'Contact ItaloStudy for exam preparation help, technical support, or partnership inquiries.',
    canonical: 'https://italostudy.com/contact',
    h1: 'Contact ItaloStudy — We Are Here to Help',
    intro: 'Have questions about IMAT, CEnT-S, or your Italian university application? Our team is available to help you navigate every step.',
    relatedLinks: [
      { href: '/about', label: 'About ItaloStudy' },
      { href: '/imat', label: 'IMAT Exam Ultimate Guide 2027' },
      { href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide 2027' },
      { href: '/study-in-italy-guide-2027', label: 'Study in Italy 2027 Guide' },
    ],
    keyPoints: [
      'Email support: hello@italostudy.com',
      'WhatsApp community for quick questions and peer support',
      'Response time: within 24 hours on weekdays',
      'Technical issues with the platform: use the in-app support button',
      'Partnership and institutional inquiries welcome',
    ],
  },
  'privacy': {
    title: 'Privacy Policy | ItaloStudy',
    description: 'ItaloStudy\'s privacy policy: how we collect, use, and protect your personal data.',
    canonical: 'https://italostudy.com/privacy',
    h1: 'ItaloStudy Privacy Policy',
    intro: 'Your privacy matters to us. This policy explains what data we collect, why we collect it, and how we protect it.',
    relatedLinks: [
      { href: '/terms', label: 'Terms of Service' },
      { href: '/refund', label: 'Refund Policy' },
      { href: '/contact', label: 'Contact ItaloStudy' },
    ],
    keyPoints: [],
  },
  'terms': {
    title: 'Terms of Service | ItaloStudy',
    description: 'ItaloStudy terms of service: usage rules, account policies, and user responsibilities.',
    canonical: 'https://italostudy.com/terms',
    h1: 'ItaloStudy Terms of Service',
    intro: 'By using ItaloStudy, you agree to these terms. Please read them carefully.',
    relatedLinks: [
      { href: '/privacy', label: 'Privacy Policy' },
      { href: '/refund', label: 'Refund Policy' },
      { href: '/contact', label: 'Contact ItaloStudy' },
    ],
    keyPoints: [],
  },
  'refund': {
    title: 'Refund Policy | ItaloStudy',
    description: 'ItaloStudy refund policy: eligibility, process, and timeline for refund requests on premium plans.',
    canonical: 'https://italostudy.com/refund',
    h1: 'ItaloStudy Refund Policy',
    intro: 'ItaloStudy provides digital educational services. Because these products are delivered instantly upon purchase, refunds are only issued when a verifiable technical or billing failure has occurred. All subscription and digital purchases are final.',
    relatedLinks: [
      { href: '/pricing', label: 'ItaloStudy Pricing Plans' },
      { href: '/privacy', label: 'Privacy Policy' },
      { href: '/contact', label: 'Contact ItaloStudy' },
    ],
    keyPoints: [],
  },
  'blog': {
    title: 'ItaloStudy Blog | IMAT, CEnT-S & Study in Italy Resources',
    description: 'Expert articles on IMAT preparation, CEnT-S strategy, studying in Italy, and Italian university admissions for international students.',
    canonical: 'https://italostudy.com/blog',
    h1: 'ItaloStudy Blog — Expert Resources for International Students',
    intro: 'In-depth articles on IMAT, CEnT-S, studying in Italy, visa processes, university rankings, and student life in Italy.',
    relatedLinks: [
      { href: '/imat', label: 'IMAT Exam Ultimate Guide 2027' },
      { href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide 2027' },
      { href: '/study-in-italy-guide-2027', label: 'Study in Italy 2027 Guide' },
      { href: '/resources', label: 'Free Study Resources' },
    ],
    keyPoints: [
      'IMAT preparation guides and syllabus analysis',
      'CEnT-S strategy articles and mock test breakdowns',
      'University rankings and comparison articles',
      'Student visa guides and Universitaly tutorials',
      'Life in Italy as an international student',
    ],
  },
  'exams': {
    title: 'Italian University Entrance Exams | IMAT, CEnT-S, TOLC Guide | ItaloStudy',
    description: 'Complete guide to all Italian university entrance exams: IMAT, CEnT-S, TOLC-E, TOLC-I, and TIL-I — with syllabus, dates, and preparation resources.',
    canonical: 'https://italostudy.com/exams',
    h1: 'Italian University Entrance Exams — Complete Guide',
    intro: 'Italy requires entrance exams for most university programs. This page covers every major exam: IMAT for medicine, CEnT-S for sciences, TOLC for engineering and more.',
    relatedLinks: [
      { href: '/imat', label: 'IMAT — Medicine in Italy' },
      { href: '/cent-s', label: 'CEnT-S — Sciences in Italy' },
      { href: '/tolc-exam-ultimate-guide-2027', label: 'TOLC Exam Guide 2027' },
      { href: '/til-i-exam-guide-2027', label: 'TIL-I Exam Guide 2027' },
      { href: '/study-in-italy-guide-2027', label: 'Study in Italy 2027 Guide' },
    ],
    keyPoints: [
      'IMAT: Medicine in English — MUR / Universitaly exam, September',
      'CEnT-S: Sciences & STEM in English — CISIA computer-based exam across multiple macro-periods',
      'TOLC-E: Economics & Business programs — year-round CISIA computer test',
      'TOLC-I: Engineering, Computer Science & Technology — year-round CISIA computer test',
      'TIL-I: Politecnico di Torino engineering — online test',
      'All preparation resources and mock tests available free on ItaloStudy',
    ],
  },
  'courses': {
    title: 'Prep Courses for IMAT & CEnT-S | Expert-Led Video Lessons | ItaloStudy',
    description: 'Browse expert-led online prep courses for IMAT, CEnT-S, TOLC, and TIL-I. Lifetime access, structured video lectures, and practice to get you exam-ready.',
    canonical: 'https://italostudy.com/courses',
    h1: 'Italian University Entrance Exam Prep Courses',
    intro: 'ItaloStudy offers structured, expert-led online courses for every major Italian university entrance exam. Each course includes comprehensive video lessons, topic-by-topic breakdowns, and practice resources to help you score higher.',
    relatedLinks: [
      { href: '/imat', label: 'IMAT Exam Guide 2027' },
      { href: '/cent-s', label: 'CEnT-S Exam Guide 2027' },
      { href: '/pricing', label: 'ItaloStudy Pricing Plans' },
      { href: '/imat-mock', label: 'Free IMAT Mock Test' },
      { href: '/study-in-italy-guide-2027', label: 'Study in Italy 2027 Guide' },
    ],
    keyPoints: [
      'Expert instructors with proven exam track records',
      'Structured video lectures aligned to the official exam syllabus',
      'Lifetime course access — study at your own pace',
      'Available for IMAT, CEnT-S, TOLC, and TIL-I exams',
      'Pair with ItaloStudy practice questions for maximum results',
    ],
    extraSchema: {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Italian University Entrance Exam Preparation",
      "description": "Expert-led online courses covering IMAT, CEnT-S, TOLC, and TIL-I Italian university entrance exams with structured video lectures and practice materials.",
      "provider": {
        "@type": "Organization",
        "name": "ItaloStudy",
        "url": "https://italostudy.com"
      },
      "hasCourseInstance": [
        {
          "@type": "CourseInstance",
          "courseMode": "online",
          "courseWorkload": "PT40H"
        }
      ]
    },
  },
  'method': {
    title: 'ItaloStudy Method | How We Help You Score Higher | ItaloStudy',
    description: 'Learn about the ItaloStudy preparation method: adaptive learning, mock tests, analytics, and expert content for IMAT and CEnT-S.',
    canonical: 'https://italostudy.com/method',
    h1: 'The ItaloStudy Method — How We Help You Score Higher',
    intro: 'Our preparation method is built on three pillars: structured content, realistic practice, and data-driven improvement.',
    relatedLinks: [
      { href: '/imat-mock', label: 'Free IMAT Mock Test 2027' },
      { href: '/cent-s-mock', label: 'Free CEnT-S Mock Test 2027' },
      { href: '/about', label: 'About ItaloStudy' },
      { href: '/pricing', label: 'Pricing Plans' },
      { href: '/resources', label: 'Free Study Resources' },
    ],
    keyPoints: [
      'Adaptive question bank: difficulty adjusts based on your performance',
      'Full mock tests that replicate the real exam environment exactly',
      'Score analytics: identify weak subjects and track improvement over time',
      'Expert-written content covering every topic in the IMAT and CEnT-S syllabus',
      'Community support: learn with thousands of students on the same journey',
    ],
  },
};


function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export default async function handler(req, res) {
  try {
    // Derive the page key from the request URL
    const reqUrl = new URL(req.url, 'https://italostudy.com');
    // Strip leading slash and any query params
    const rawPath = reqUrl.pathname.replace(/^\//, '').replace(/\/$/, '');
    let pageMeta = PAGE_SEO[rawPath];

    // --- DYNAMIC COURSE SEO INTERCEPTION ---
    // Handles /courses/:slug (individual course pages from Supabase)
    if (!pageMeta && rawPath.startsWith('courses/')) {
      const slug = rawPath.split('/')[1];
      if (slug) {
        try {
          const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(slug);
          const supabaseUrl = process.env.VITE_SUPABASE_URL || 'https://jyjhpqtqbwtxxgijxetq.supabase.co';
          const supabaseKey = process.env.VITE_SUPABASE_PUBLISHABLE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp5amhwcXRxYnd0eHhnaWp4ZXRxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc2MTgyNjUsImV4cCI6MjA4MzE5NDI2NX0.5HaHhfgPQbIRKmHZE61ggrtj-lKi5JlBU9tsOfQ_d3c';
          
          const queryParam = isUuid ? `id=eq.${slug}` : `slug=eq.${slug}`;
          const fetchUrl = `${supabaseUrl}/rest/v1/courses?${queryParam}&select=title,description,banner_url&limit=1`;
          
          const response = await fetch(fetchUrl, {
            headers: {
              'apikey': supabaseKey,
              'Authorization': `Bearer ${supabaseKey}`
            }
          });
          
          if (response.ok) {
            const data = await response.json();
            if (data && data.length > 0) {
              const course = data[0];
              pageMeta = {
                title: `${course.title} - Online Prep Course | ItaloStudy`,
                description: course.description || `Enroll in ${course.title} to prepare for your Italian medical entrance exam. Get lifetime access to expert-led lessons and practice.`,
                canonical: `https://italostudy.com/courses/${slug}`,
                h1: course.title,
                intro: course.description || 'Master your exam with this expert-led course.',
                keyPoints: [
                  'Lifetime access to course materials',
                  'Taught by expert educators',
                  'Comprehensive video lectures and practice'
                ],
                ogImage: course.banner_url || null,
                extraSchema: {
                  '@context': 'https://schema.org',
                  '@type': 'Course',
                  'name': course.title,
                  'description': course.description || `Prepare for Italian university entrance exams with ${course.title}.`,
                  'url': `https://italostudy.com/courses/${slug}`,
                  'provider': {
                    '@type': 'Organization',
                    'name': 'ItaloStudy',
                    'url': 'https://italostudy.com',
                    'sameAs': ['https://www.instagram.com/italostudy/', 'https://www.youtube.com/@ItaloStudy']
                  },
                  'offers': {
                    '@type': 'Offer',
                    'category': 'Paid',
                    'url': `https://italostudy.com/courses/${slug}`
                  }
                }
              };
            }
          }
        } catch (err) {
          console.error('Error fetching course for SSR:', err);
        }
      }
    }
    // ---------------------------------------

    const templatePath = path.join(process.cwd(), 'dist', 'index.html');
    let html = fs.readFileSync(templatePath, 'utf8');

    if (pageMeta) {
      // Inject precise SEO meta tags
      const safeTitle = escapeHtml(pageMeta.title);
      const safeDesc = escapeHtml(pageMeta.description);
      const safeCanonical = escapeHtml(pageMeta.canonical);
      const safeH1 = escapeHtml(pageMeta.h1);
      const safeIntro = escapeHtml(pageMeta.intro);

      html = html.replace(/<title>.*?<\/title>/, `<title>${safeTitle}</title>`);
      html = html.replace(/<meta name="description" content=".*?"\s*\/>/, `<meta name="description" content="${safeDesc}" />`);
      html = html.replace(/<link rel="canonical" href=".*?"\s*\/>/, `<link rel="canonical" href="${safeCanonical}" />`);
      html = html.replace(/<meta property="og:title" content=".*?"\s*\/>/, `<meta property="og:title" content="${safeTitle}" />`);
      html = html.replace(/<meta property="og:description" content=".*?"\s*\/>/, `<meta property="og:description" content="${safeDesc}" />`);
      html = html.replace(/<meta property="og:url" content=".*?"\s*\/>/, `<meta property="og:url" content="${safeCanonical}" />`);
      html = html.replace(/<meta property="twitter:title" content=".*?"\s*\/>/, `<meta property="twitter:title" content="${safeTitle}" />`);
      html = html.replace(/<meta property="twitter:description" content=".*?"\s*\/>/, `<meta property="twitter:description" content="${safeDesc}" />`);

      if (pageMeta.ogImage) {
        html = html.replace(/<meta property="og:image" content=".*?"\s*\/>/, `<meta property="og:image" content="${pageMeta.ogImage}" />`);
        html = html.replace(/<meta name="twitter:image" content=".*?"\s*\/>/, `<meta name="twitter:image" content="${pageMeta.ogImage}" />`);
      }

      // Inject BreadcrumbList and FAQPage structured data (JSON-LD) for rich snippets
      const breadcrumbsLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Home',
            'item': 'https://italostudy.com/',
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': pageMeta.h1 || pageMeta.title.split('|')[0].trim(),
            'item': pageMeta.canonical,
          },
        ],
      };
      let jsonLdScripts = `\n  <script data-ssr-schema="breadcrumb" type="application/ld+json">${JSON.stringify(breadcrumbsLd)}</script>`;

      if (pageMeta.faqs && pageMeta.faqs.length > 0) {
        const faqLd = {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          'mainEntity': pageMeta.faqs.map(f => ({
            '@type': 'Question',
            'name': f.question,
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': f.answer,
            },
          })),
        };
        jsonLdScripts += `\n  <script data-ssr-schema="faq" type="application/ld+json">${JSON.stringify(faqLd)}</script>`;
      }
      if (pageMeta.extraSchema) {
        jsonLdScripts += `\n  <script data-ssr-schema="extra" type="application/ld+json">${JSON.stringify(pageMeta.extraSchema)}</script>`;
      }
      // Article schema with author for E-E-A-T (YMYL exam content)
      const articleLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        'headline': pageMeta.h1 || pageMeta.title.split('|')[0].trim(),
        'description': pageMeta.description,
        'url': pageMeta.canonical,
        'dateModified': '2026-12-21',
        'author': [
          {
            '@type': 'Person',
            'name': 'Utkarsh Sharma',
            'jobTitle': 'Founder & CEO',
            'url': 'https://italostudy.com/about',
          },
          {
            '@type': 'Organization',
            'name': 'ItaloStudy Editorial Team',
            'url': 'https://italostudy.com/about',
          },
        ],
        'publisher': {
          '@type': 'Organization',
          'name': 'ItaloStudy',
          'url': 'https://italostudy.com',
          'logo': { '@type': 'ImageObject', 'url': 'https://italostudy.com/logo.webp' },
        },
      };
      jsonLdScripts += `\n  <script data-ssr-schema="article" type="application/ld+json">${JSON.stringify(articleLd)}</script>`;
      html = html.replace('</head>', `${jsonLdScripts}\n</head>`);

      // Inject visible SSR content block inside #root before React hydration
      const keyPointsHtml = pageMeta.keyPoints && pageMeta.keyPoints.length > 0
        ? `\n    <section class="ssr-keypoints">\n      <h2>Key Highlights</h2>\n      <ul>\n${pageMeta.keyPoints.map(pt =>
            `        <li>${escapeHtml(pt)}</li>`
          ).join('\n')}\n      </ul>\n    </section>`
        : '';

      const tableHtml = pageMeta.table && Array.isArray(pageMeta.table.headers) && Array.isArray(pageMeta.table.rows)
        ? `\n    <section class="ssr-table-wrap">\n      <table>\n        ${pageMeta.table.caption ? `<caption>${escapeHtml(pageMeta.table.caption)}</caption>\n        ` : ''}<thead>\n          <tr>${pageMeta.table.headers.map(h => `<th>${escapeHtml(h)}</th>`).join('')}</tr>\n        </thead>\n        <tbody>\n${pageMeta.table.rows.map(row =>
            `          <tr>${row.map(cell => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`
          ).join('\n')}\n        </tbody>\n      </table>\n    </section>`
        : '';

      const sectionsHtml = pageMeta.sections && pageMeta.sections.length > 0
        ? pageMeta.sections.map(sec =>
            `\n    <section class="ssr-section">\n      <h2>${escapeHtml(sec.heading)}</h2>\n${(sec.paragraphs || []).map(p =>
              `      <p>${escapeHtml(p)}</p>`
            ).join('\n')}\n    </section>`
          ).join('')
        : '';

      const faqsHtml = pageMeta.faqs && pageMeta.faqs.length > 0
        ? `\n    <section class="ssr-faq-list">\n      <h2>Frequently Asked Questions</h2>\n      <dl>\n${pageMeta.faqs.map(f =>
            `        <dt>${escapeHtml(f.question)}</dt>\n        <dd>${escapeHtml(f.answer)}</dd>`
          ).join('\n')}\n      </dl>\n    </section>`
        : '';

      const relatedLinksHtml = pageMeta.relatedLinks && pageMeta.relatedLinks.length > 0
        ? `\n    <section class="ssr-related-pages">\n      <h2>Related Pages</h2>\n      <ul>\n${pageMeta.relatedLinks.map(l => {
            const href = l.href.startsWith('http') ? l.href : `https://italostudy.com${l.href}`;
            return `        <li><a href="${escapeHtml(href)}">${escapeHtml(l.label)}</a></li>`;
          }).join('\n')}\n      </ul>\n    </section>`
        : '';

      const authorHtml = `\n    <p class="ssr-byline">By <a href="https://italostudy.com/about">Utkarsh Sharma</a>, ItaloStudy Editorial Team · Last updated December 2026</p>`;

      const ssrContent = `<div id="root">
  <article id="ssr-page-content" class="ssr-page-shell">
    <h1>${safeH1}</h1>${authorHtml}
    <p class="ssr-intro">${safeIntro}</p>${keyPointsHtml}${tableHtml}${sectionsHtml}${faqsHtml}${relatedLinksHtml}
  </article>
</div>`;

      html = html.replace('<div id="root"></div>', ssrContent);
    } else {
      // Unknown page — return 404 so search engines don't index thin/empty content
      html = html.replace(/<title>.*?<\/title>/, `<title>Page Not Found | ItaloStudy</title>`);
      html = html.replace(/<meta name="robots" content=".*?"\s*\/>/, `<meta name="robots" content="noindex, nofollow" />`);
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
      return res.status(404).send(html);
    }

    const isRoot = reqUrl.pathname === '/' || reqUrl.pathname === '';
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', isRoot
      ? 'no-store, no-cache, must-revalidate, max-age=0'
      : 's-maxage=86400, stale-while-revalidate=86400');
    return res.status(200).send(html);
  } catch (err) {
    console.error('Static SEO SSR error:', err);
    try {
      const fallback = fs.readFileSync(path.join(process.cwd(), 'dist', 'index.html'), 'utf8');
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.status(200).send(fallback);
    } catch {
      return res.status(500).send('Internal Server Error');
    }
  }
}
