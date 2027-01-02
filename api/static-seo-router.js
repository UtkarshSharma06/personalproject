import fs from 'fs';
import path from 'path';
import { blogPage, byMonth, cleanTitle } from '../src/data/blog-page.js';
import { guideSeo } from '../src/data/guides/format.js';
import cents from '../src/data/guides/cents.js';
import imat from '../src/data/guides/imat.js';
import tolc from '../src/data/guides/tolc.js';
import italy from '../src/data/guides/italy.js';
import { homeItSeo } from '../src/data/home-it.js';
import { homeTrSeo } from '../src/data/home-tr.js';
import { alternates } from '../src/data/nav.js';
import { emptyShell, HOME_HEAD, HOME_ROOT } from '../src/data/page-shell.js';
import { pdfGroups, samplePaper, samplePapersFaqs, samplePapersSeo } from '../src/data/cents-pdfs.js';

// Per-page SEO metadata and initial SSR content (H1, intro, and visible Related Pages)
const PAGE_SEO = {
  // ─── Homepage & Localization ──────────────────────────────────────
  // Keep in step with src/data/home.ts and src/components/home/HomeSections.tsx
  '': {
    title: 'ItaloStudy | Free CEnT-S, IMAT & Bocconi Mock Tests & Papers 2027',
    description: 'Free mock tests for the CEnT-S, IMAT and Bocconi test 2027, with practice questions, sample papers, past papers and books. See exam dates and the syllabus.',
    canonical: 'https://italostudy.com/',
    h1: 'CEnT-S, IMAT and Bocconi mock tests. Know the exam before you sit it.',
    intro: 'ItaloStudy has practice tests, sample papers, past papers and books for the 2027 exams. Start with a free CEnT-S, IMAT or Bocconi mock test, then practice the subjects where you lost marks.',
    relatedLinks: [
      { href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide' },
      { href: '/cent-s-mock', label: 'Free CEnT-S Mock Test Simulator' },
      { href: '/cent-s-syllabus-2027', label: 'CEnT-S Syllabus Breakdown' },
      { href: '/imat', label: 'IMAT Exam Ultimate Guide' },
      { href: '/imat-mock', label: 'Free IMAT Mock Exam Simulator' },
      { href: '/imat-past-papers', label: 'IMAT Past Papers with Answers' },
      { href: '/imat-cutoff-trends-2027', label: 'IMAT Cutoff Trends & Analysis' },
      { href: '/bocconi', label: 'Bocconi Entrance Exam 2027' },
      { href: '/bocconi-mock-test', label: 'Free Bocconi Mock Test' },
      { href: '/bocconi-test-sample-questions-pdf', label: 'Bocconi Test Sample Questions PDF' },
      { href: '/bocconi-test-math-syllabus', label: 'Bocconi Test Syllabus and Math Questions' },
      { href: '/bocconi-sat-score', label: 'Bocconi SAT Score' },
      { href: '/bocconi-acceptance-rate', label: 'Bocconi Acceptance Rate' },
      { href: '/blog/bocconi-test-2027', label: 'Bocconi Test Guide 2027/28' },
      { href: '/learn-italian', label: 'Learn Italian Online, A1 to C2' },
      { href: '/ita-l2-test', label: 'ITA L2 Test: Pass Marks, Dates and Samples' },
      { href: '/italian-worksheets-pdf', label: 'Italian Worksheets PDF with Answers' },
      { href: '/tolc-exam-ultimate-guide-2027', label: 'TOLC Exam Ultimate Guide' },
      { href: '/til-i-exam-guide-2027', label: 'Politecnico di Torino Admission 2027' },
      { href: '/courses', label: 'ItaloStudy Live & Video Prep Courses' },
      { href: '/study-in-italy-guide-2027', label: 'Study in Italy Complete Guide' },
      { href: '/study-in-italy/universities-2027', label: 'Top Italian Universities for International Students' },
      { href: '/study-in-italy/tuition-fees-2027', label: 'Tuition Fees & DSU Scholarships in Italy' },
      { href: 'https://store.italostudy.com/', label: 'ItaloStudy Store — CEnT-S & IMAT 2027 Books & Mock Packs' },
      { href: 'https://store.italostudy.com/cent-s-2027-complete-theory-book-bundle', label: 'CEnT-S 2027 Complete Theory Textbook Bundle (6 Subjects)' },
      { href: 'https://store.italostudy.com/imat-2027-complete-book-bundle', label: 'IMAT 2027 Complete Book Bundle' },
      { href: 'https://store.italostudy.com/bocconi-online-test-2027-subject-bundle', label: 'Bocconi Online Test 2027 Books (4 PDFs)' },
      { href: 'https://store.italostudy.com/guide/cent-s-preparation-guide-2027', label: 'CEnT-S 2027 Preparation Guide & Recommended Books' },
      { href: 'https://store.italostudy.com/guide/imat-preparation-guide-2027', label: 'IMAT 2027 Preparation Guide & Study Materials' },
      { href: 'https://store.italostudy.com/guide/cent-s-vs-imat-comparison-2027', label: 'CEnT-S vs IMAT: What Changed & What to Buy' },
      { href: '/resources', label: 'Free Study Materials & Exam Resources' },
      { href: '/app', label: 'ItaloStudy App for Android and iPhone (coming soon)' },
      { href: '/imat-score-calculator', label: 'IMAT Score Calculator' },
      { href: '/cent-s-previous-year-papers-pdf', label: 'CEnT-S Sample Paper and Exam Questions' },
      { href: '/cent-s-exam-preparation-book-pdf-free-download', label: 'Free CEnT-S Exam Preparation PDFs' },
      { href: '/universitaly-pre-enrollment-guide', label: 'Universitaly Pre-Enrollment Guide' },
      { href: '/pricing', label: 'ItaloStudy Platform Pricing & Free Tier' },
      { href: '/blog', label: 'ItaloStudy Admissions & Preparation Blog' },
      { href: '/cent-s-important-dates-2027', label: 'CEnT-S Exam Dates 2027' },
      { href: '/cent-s-registration-process-2027', label: 'CEnT-S Registration 2027' },
      { href: '/cent-s-exam-pattern-2027', label: 'CEnT-S Exam Pattern 2027' },
      { href: '/best-books-for-cent-s-2027', label: 'Best Books for CEnT-S 2027' },
      { href: '/imat-exam-dates-2027', label: 'IMAT Exam Dates 2027' },
      { href: '/imat-registration-2027', label: 'IMAT Registration 2027' },
      { href: '/imat-syllabus-2027', label: 'IMAT Syllabus 2027' },
      { href: '/imat-question-bank', label: 'IMAT Question Bank' },
      { href: '/imat-preparation-books', label: 'IMAT Preparation Books' },
      { href: '/imat-vs-cents-2027', label: 'IMAT vs CEnT-S' },
      { href: '/study-in-italy/without-ielts', label: 'Study in Italy Without IELTS' },
      { href: '/about', label: 'About ItaloStudy' },
      { href: '/it', label: 'Italiano: simulazioni IMAT e CEnT-S' },
      { href: '/tr', label: 'Türkçe: CEnT-S ve IMAT deneme sınavları' },
    ],
    keyPoints: [
      'CEnT-S mock test, sample paper and exam questions in the 2027 format',
      'IMAT mock test, question bank and past papers from 2016 to 2026',
      'Bocconi mock test, sample questions with answers and the math syllabus',
      'IMAT score calculator and cutoff estimator',
      'CEnT-S and IMAT 2027 exam dates, syllabus and registration guides',
      'CEnT-S, IMAT and Bocconi preparation books and mock test bundles',
      'A free account with one full mock test and five practice questions every day',
    ],
    table: {
      caption: 'CEnT-S, IMAT and Bocconi 2027: dates, syllabus and format',
      headers: ['', 'CEnT-S', 'IMAT', 'Bocconi'],
      rows: [
        ['For degrees in', 'Engineering, economics, pharmacy, science', 'Medicine, dentistry, veterinary medicine', 'Economics, business, AI and law at Bocconi'],
        ['Exam dates', 'January to September 2027, in five windows', 'September 2027, expected. Date not announced yet', 'Until 21 January 2027. Applicants from Italy: until 22 April'],
        ['Registration', 'Open on the CISIA website, €55 for each test', 'On Universitaly. In 2026: 26 August to 9 September, €130', 'On Bocconi’s website, €60 for each attempt'],
        ['Exam pattern', '65 questions in 140 minutes', '60 questions in 100 minutes', '50 questions in 75 minutes'],
        ['Marking', '+1 right, -0.25 wrong, 0 blank', '+1.5 right, -0.4 wrong, 0 blank', '+1 right, -0.2 wrong, 0 blank. -0.33 with three options'],
        ['Syllabus', 'Reading, maths, reasoning, biology, chemistry, physics', 'Biology, chemistry, physics, maths, logic, reading and general knowledge', 'Math, reading, numerical reasoning, critical thinking'],
      ],
    },
    sections: [
      {
        heading: 'Proctored mock tests',
        paragraphs: [
          'Full CEnT-S, IMAT and Bocconi simulations with the real timing, the real marking and your camera on. The camera check watches for a phone, a second person or an empty chair. At the end you see your marks by subject and where you lost them.',
        ],
      },
      {
        heading: 'CEnT-S, IMAT and Bocconi practice questions',
        paragraphs: [
          'Practice every form the exam uses: diagrams, reading passages, and tables and data. Each question has a detailed explanation, step by step, and shows why the option you picked was wrong.',
        ],
      },
      {
        heading: 'Sample papers, past papers and exam guides',
        paragraphs: [
          'CISIA has not released any past CEnT-S papers, so practice with sample questions in the 2027 format instead. IMAT past papers from 2016 to 2026 are available as PDFs with answers.',
          'The Bocconi entrance exam has 50 questions in 75 minutes: 24 in math, 11 in reading, 6 in numerical reasoning and 9 in critical thinking. You see three on each screen and can’t go back. Take the free mock test before you pay €60 for the real one.',
          'The TOLC 2027 guide helps you find the TOLC your degree asks for: TOLC-I for engineering, TOLC-E for economics, TOLC-F for pharmacy, TOLC-SU for humanities and TOLC-B for biology.',
        ],
      },
      {
        heading: 'Preparation books and mock test bundles',
        paragraphs: [
          'CEnT-S mock test bundles have 5 to 20 full-length mock tests in PDF, with answer keys and solutions. There are five IMAT 2027 theory books and six CEnT-S 2027 theory books.',
          'There are four Bocconi test 2027 books, one for each part of the online test: mathematics, reading comprehension, numerical reasoning and critical thinking. Together they have 266 pages, 322 questions and 7 section tests.',
        ],
      },
      {
        heading: 'CEnT-S and IMAT video courses',
        paragraphs: [
          'Video courses in English. The CEnT-S Reasoning on Texts and Data course is open now. The IMAT, biology, chemistry, mathematics and physics courses are coming soon.',
        ],
      },
      {
        heading: 'What our students say',
        paragraphs: [
          'George Sadrish Veliyath scored 40 out of 55 in the CEnT-S, on the earlier 55-question exam, and was admitted to the University of Padua. Watch the video review on this page. ItaloStudy is rated 4.5 on Trustpilot, with more than 100 reviews.',
        ],
      },
    ],
    faqs: [
      { question: 'Is there a free CEnT-S mock test?', answer: 'Yes. A free account gives you one full mock test and five practice questions every day.' },
      { question: 'Where can I find CEnT-S past papers?', answer: 'CISIA has not released any. The closest thing is a mock test in the same format, with the same sections, timing and marking.' },
      { question: 'What is the CEnT-S exam?', answer: 'The CEnT-S (CISIA English Test – Science) is the entrance test for degrees taught in English at Italian public universities: engineering, economics, pharmacy and science. It has 65 questions in 140 minutes, and you register on the CISIA website for €55.' },
      { question: 'What is the IMAT exam?', answer: 'The IMAT (International Medical Admissions Test) is the entrance exam for medicine, dentistry and veterinary medicine taught in English at Italian public universities. It has 60 questions in 100 minutes and takes place once a year, in September.' },
      { question: 'What is the Bocconi entrance exam?', answer: 'It’s Bocconi University’s own test for bachelor and Law programs: 50 questions in 75 minutes, taken at home, €60 for each attempt. It counts for 55% of the selection, and your school grades for the other 45%. Bocconi also accepts the SAT and the ACT.' },
      { question: 'Is there a free Bocconi mock test?', answer: 'Yes, and you don’t need an account. It has 50 questions in 75 minutes, three on each screen and no going back, like the real test. You get a score for each area and an explanation for every question.' },
      { question: 'When is the IMAT 2027 exam date?', answer: 'It has not been announced. September 2027 is likely. The 2026 exam was on 29 September, and its date came out in a decree on 6 August.' },
      { question: 'How many questions are in the CEnT-S 2027 exam?', answer: '65 questions in 140 minutes: 10 in reading, 15 in maths, 15 in reasoning, 10 in biology, 10 in chemistry and 5 in physics.' },
      { question: 'How is the IMAT score calculated?', answer: 'A right answer adds 1.5 marks, a wrong answer takes away 0.4 and a blank counts 0. With 60 questions, the highest score is 90.' },
      { question: 'Which books are best for CEnT-S preparation?', answer: 'Start with the CISIA syllabus, then use one theory book for each part of the exam. ItaloStudy has six, one each for reading, reasoning, maths, biology, chemistry and physics.' },
      { question: 'How do I register for the IMAT 2027?', answer: 'You register on the Universitaly website and then pay the exam fee. In 2026 registration was open from 26 August to 9 September and the fee was €130. The dates for 2027 will be in the new decree, expected in August.' },
      { question: 'When does Universitaly pre-enrollment open for 2027?', answer: 'It usually opens in spring, and each university sets its own deadline. Non-EU students living outside Italy need it for a study visa. Visa applications for 2027/28 close on 31 October 2027.' },
      { question: 'Can I study in Italy without IELTS?', answer: 'Often, yes. Many universities accept another English certificate, and some accept a school diploma earned in English. The admission call of your degree has the rule.' },
      { question: 'Can I study in Italy for free or with a scholarship?', answer: 'Some students do. Public universities charge no tuition if your family’s ISEE income is under €22,000. Students from lower-income families can also apply for a regional DSU scholarship.' },
      { question: 'Is there an ItaloStudy discount code?', answer: 'Yes. The code NEW30 takes 30% off every plan and course. Enter it in the coupon box at checkout.' },
      { question: 'What is ItaloStudy?', answer: 'ItaloStudy is an online exam preparation platform for students applying to Italian universities. It has mock tests, practice questions, past papers, books and video courses for the CEnT-S, IMAT, Bocconi test and TOLC.' },
    ],
  },
  'app': {
    title: 'ItaloStudy App: CEnT-S & IMAT Prep for Android and iPhone',
    description: 'Practice questions, timed mock tests, video lessons and a study plan for the CEnT-S and IMAT 2027 in one app. Coming soon on Google Play and the App Store.',
    canonical: 'https://italostudy.com/app',
    h1: 'ItaloStudy App: practice, mocks and lessons for the CEnT-S and IMAT',
    intro: 'The ItaloStudy app is coming soon on Google Play and the App Store. Until then, use the same account in your browser.',
    keyPoints: [
      'Practice by subject and topic, with an explanation for every question',
      'Full CEnT-S mock tests with real timing and real sections',
      'Video courses in maths, physics, chemistry, biology and reasoning',
      'A study plan that ends on exam day and splits each day between your subjects',
      'Books you buy in the app open in the app',
      'Free: 5 practice questions a day and 1 full mock',
    ],
    relatedLinks: [
      { href: '/cent-s-mock', label: 'CEnT-S mock test' },
      { href: '/imat-mock', label: 'IMAT mock test' },
      { href: '/courses', label: 'CEnT-S and IMAT video courses' },
      { href: '/pricing', label: 'ItaloStudy plans' },
    ],
  },
  'it': homeItSeo,
  'tr': homeTrSeo,
  // ─── CEnT-S Cluster ───────────────────────────────────────────────
  'cent-s-previous-year-papers-pdf': {
    ...samplePapersSeo,
    canonical: 'https://italostudy.com/cent-s-previous-year-papers-pdf',
    relatedLinks: [
      { href: '/cent-s-mock', label: 'Free Online CEnT-S Mock Simulation' },
      { href: '/best-books-for-cent-s-2027', label: 'Best Books for CEnT-S 2027 (6 Theory Books + 20 Mocks)' },
      { href: 'https://store.italostudy.com/cent-s-ultimate-20-mock-test-bundle-2027', label: 'CEnT-S Ultimate 20-Mock Test Bundle' },
      { href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide 2027' },
      { href: '/cent-s-syllabus-2027', label: 'CEnT-S Syllabus 2027' },
      { href: '/pricing', label: 'Global Plus All-Access Pass' },
      { href: '/it/simulazione-cent-s', label: 'Simulazione CEnT-S e domande svolte (italiano)' },
      { href: '/tr/cents-sinavi-sorulari', label: 'CEnT-S sınavı soruları PDF (Türkçe)' },
    ],
    html: `
<p><strong><a href="${samplePaper.href}">Download the ${samplePaper.title} (PDF)</a></strong>. ${samplePaper.note}</p>
<h2>All free CEnT-S PDFs</h2>
${pdfGroups.map((group) => `<h3>${group.heading}</h3>
<p>${group.text}</p>
<ul>${group.items.map((item) => `<li><a href="${item.href}">${item.title}</a>: ${item.note}</li>`).join('')}</ul>`).join('\n')}`,
    sections: [
      {
        heading: 'Why there are no CEnT-S past papers',
        paragraphs: [
          'The CEnT-S is held in several windows a year. CISIA draws the questions from a private bank and uses them again, so publishing a paper would spoil the next test. A site that offers a leaked official paper is not offering a real one.',
          'The IMAT works differently. It is held once a year, and every paper since 2011 is public.',
        ],
      },
      {
        heading: 'What to practise with instead',
        paragraphs: [
          'Start with the free tests in the CISIA practice area. They come from the people who write the exam.',
          'Then take our free mock test. It has the current format: reading 10 questions in 30 minutes, maths 15 in 30, reasoning 15 in 30, biology 10 in 20, chemistry 10 in 20 and physics 5 in 10.',
          'For more full tests, use the Mock Ladder, which has five in the same format. Our older packs, Pulse and International, have 55 questions per test. Use them for extra questions and not for timing.',
        ],
      },
    ],
    faqs: samplePapersFaqs,
  },
  'best-books-for-cent-s-2027': {
    title: 'Best CEnT-S Preparation Books 2027: 6 Theory Books & 20 Mock Tests | ItaloStudy',
    description: 'CEnT-S 2027 books in English: six theory books (707 pages, 465+ solved questions) and mock tests, including five in the current format of 65 questions in 140 minutes.',
    canonical: 'https://italostudy.com/best-books-for-cent-s-2027',
    h1: 'Best Books for CEnT-S 2027: Six Theory Books and Mock Tests',
    intro: 'ItaloStudy publishes one English theory book for each of the six CEnT-S sections: 707 pages, 95 chapters and 465+ solved questions. For full tests in the current format, there is the Mock Ladder with five tests of 65 questions.',
    relatedLinks: [
      { href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide 2027' },
      { href: '/cent-s-preparation-strategy-2027', label: 'CEnT-S Preparation Strategy 2027' },
      { href: '/cent-s-syllabus-2027', label: 'CEnT-S Syllabus 2027' },
      { href: '/cent-s-mock', label: 'Free CEnT-S Mock Test 2027' },
      { href: '/resources', label: 'Free Study Resources — ItaloStudy' },
      { href: 'https://store.italostudy.com/cent-s-2027-complete-theory-book-bundle', label: 'Buy CEnT-S 2027 Complete Theory Bundle (6 Books)' },
      { href: 'https://store.italostudy.com/cent-s-mock-ladder-5-full-length-mock-tests-2027', label: 'CEnT-S Mock Ladder: 5 Tests in the Current Format' },
      { href: 'https://store.italostudy.com/cent-s-ultimate-20-mock-test-bundle-2027', label: 'Buy CEnT-S 20-Mock Test Bundle 2027' },
      { href: 'https://store.italostudy.com/cent-s-international-5-mock-test-series-2027', label: 'CEnT-S International 5-Mock Series' },
      { href: 'https://store.italostudy.com/products', label: 'View All ItaloStudy Store Products' },
    ],
    keyPoints: [
      'Reading and Comprehension: 96 pages, 11 chapters',
      'Reasoning on Texts and Data: 76 pages, 10 chapters',
      'Mathematics: 115 pages, 16 chapters, 100 solved questions',
      'Biology: 169 pages, 21 chapters, 80 solved questions',
      'Chemistry: 137 pages, 21 chapters, 100 solved questions',
      'Physics: 114 pages, 16 chapters, 70 solved questions',
      'Mock Ladder: 5 full tests in the current format, 65 questions in 140 minutes',
    ],
    sections: [
      {
        heading: 'Which book should you buy?',
        paragraphs: [
          'Take a free mock test first. If you lose points in one or two sections, buy only those books. Maths and reasoning have 15 questions each, so they are the best place to start.',
          'Buy the full set if you need most of the subjects, or if your university counts all six sections. Some don’t: Politecnico di Torino leaves biology out.',
        ],
      },
      {
        heading: 'Which mock tests have the current format?',
        paragraphs: [
          'The CEnT-S has 65 questions in 140 minutes. The Mock Ladder has that format. The Pulse packs (5, 10 or 15 tests) and the International pack (5 tests) have 55 questions per test, the earlier format. They are useful for extra questions, with answer keys and QR solutions, but not for timing.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are the CEnT-S books in English?',
        answer: 'Yes, all six books and all the mock packs are in English, like the exam.',
      },
      {
        question: 'Can I buy one book, or only the full set?',
        answer: 'Both. Every book is sold alone and in the set of six. The 1-Year Global Plus Pass includes all of them.',
      },
      {
        question: 'Can I prepare for the CEnT-S without buying a book?',
        answer: 'Many students do. The CISIA syllabus and practice tests are free, and your school books cover most of the topics.',
      },
    ],
  },

  // ─── IMAT Cluster ─────────────────────────────────────────────────


  // ─── Support Pages ─────────────────────────────────────────────────
  'about': {
    title: 'About ItaloStudy | Europe & International Studies Prep',
    description: 'Learn about ItaloStudy (ITALOSTUDY PRIVATE LIMITED) — preparing students across 85+ countries for European and global university admissions.',
    canonical: 'https://italostudy.com/about',
    h1: 'About ItaloStudy — Preparing Students for Europe & Studies Abroad',
    intro: 'ItaloStudy, operated by ITALOSTUDY PRIVATE LIMITED, builds focused exam preparation, digital mock testing, and published books via the ItaloStudy Store for IMAT, CEnT-S, TOLC, Bocconi, IELTS and SAT across 85+ countries.',
    relatedLinks: [
      { href: 'https://store.italostudy.com', label: 'ItaloStudy Store — Books & Mock Packs' },
      { href: '/imat', label: 'IMAT Exam Ultimate Guide 2027' },
      { href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide 2027' },
      { href: '/study-in-italy-guide-2027', label: 'Study in Italy & Europe 2027 Guide' },
      { href: '/pricing', label: 'ItaloStudy Pricing Plans' },
      { href: '/contact', label: 'Contact ItaloStudy' },
      { href: '/method', label: 'Our Teaching Method' },
    ],
    keyPoints: [
      'Led by Utkarsh Sharma (Founder & CEO), Lavesh Sharma (Director), Arpit Gulpadiya (Founding Member), and Spandan (Founding Member)',
      'Thousands of students prepared across 85+ countries for Europe and study-abroad admissions',
      'Comprehensive books and mock packs available on the ItaloStudy Store',
      'Covers IMAT, CEnT-S, TOLC, Bocconi, IELTS and SAT under one global platform',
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
      'One plan covers every exam: IMAT, CEnT-S, TOLC, Bocconi, IELTS and SAT',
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
        question: 'Is there an ItaloStudy discount code?',
        answer: 'Yes. The code NEW30 takes 30% off every plan and course. Enter it in the coupon box at checkout.',
      },
      {
        question: 'What is Global Plus, and is it a one-time payment?',
        answer: 'Global Plus is a 1-year all-access pass paid once with zero auto-renewal. It unlocks everything in Global plus all active and upcoming video courses and included Store books and mock packs.',
      },
      {
        question: 'Do I need a separate plan for IMAT, CEnT-S and TOLC?',
        answer: 'No. One Global or Global Plus plan covers every exam on ItaloStudy: IMAT, CEnT-S, Bocconi, IELTS, SAT and TOLC.',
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
      'Email support: info@italostudy.com',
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
  // Text comes from src/data/blog-page.js; the handler adds the list of articles
  'blog': {
    title: blogPage.title,
    description: blogPage.description,
    canonical: 'https://italostudy.com/blog',
    h1: blogPage.h1.join(' '),
    intro: blogPage.lead,
    relatedLinks: [
      { href: '/imat', label: 'IMAT Exam Ultimate Guide 2027' },
      { href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide 2027' },
      { href: '/study-in-italy-guide-2027', label: 'Study in Italy 2027 Guide' },
      { href: '/resources', label: 'Free Study Resources' },
    ],
  },
  'exams': {
    title: 'Italian Entrance Exams 2027: IMAT, CEnT-S, Bocconi and TOLC',
    description: 'Which entrance exam does your degree in Italy ask for? IMAT for medicine, CEnT-S for other degrees in English, TOLC for degrees in Italian, and Bocconi’s own test.',
    canonical: 'https://italostudy.com/exams',
    h1: 'Italian University Entrance Exams 2027',
    intro: 'The IMAT is for medicine in English. The CEnT-S is for other degrees in English, such as engineering, economics, pharmacy and science. The TOLC is for degrees taught in Italian. Bocconi University has its own test. Your admission call says which one counts.',
    relatedLinks: [
      { href: '/imat', label: 'IMAT — Medicine in Italy' },
      { href: '/cent-s', label: 'CEnT-S — Sciences in Italy' },
      { href: '/bocconi', label: 'Bocconi Entrance Exam 2027' },
      { href: '/tolc-exam-ultimate-guide-2027', label: 'TOLC Exam Guide 2027' },
      { href: '/til-i-exam-guide-2027', label: 'Politecnico di Torino Admission 2027' },
      { href: '/study-in-italy-guide-2027', label: 'Study in Italy 2027 Guide' },
    ],
    keyPoints: [
      'IMAT: medicine, dentistry and veterinary medicine in English. 60 questions in 100 minutes, once a year in September, booked on Universitaly',
      'CEnT-S: engineering, economics, pharmacy and science in English. 65 questions in 140 minutes, five windows from November 2026 to September 2027, €55',
      'Bocconi test: bachelor and Law programs at Bocconi University. 50 questions in 75 minutes, taken at home, €60',
      'TOLC-E: economics and business degrees in Italian. CISIA test, €35',
      'TOLC-I: engineering and computer science degrees in Italian. CISIA test, €35',
      'TIL-I: ended. Politecnico di Torino now takes the TOLC-I or the CEnT-S',
      'Medicine in Italian: no entrance test. There is an open first semester with three national exams',
    ],
  },
  'courses': {
    title: 'IMAT and CEnT-S Video Courses 2027 | ItaloStudy',
    description: 'Video courses for the CEnT-S and IMAT 2027, taught in English. CEnT-S Reasoning on Texts and Data is open. The other subjects are coming soon.',
    canonical: 'https://italostudy.com/courses',
    h1: 'CEnT-S and IMAT Video Courses',
    intro: 'The CEnT-S Reasoning on Texts and Data course is open now. Courses for CEnT-S biology, chemistry, maths and physics and for the IMAT are coming soon.',
    relatedLinks: [
      { href: '/imat', label: 'IMAT Exam Guide 2027' },
      { href: '/cent-s', label: 'CEnT-S Exam Guide 2027' },
      { href: '/pricing', label: 'ItaloStudy Pricing Plans' },
      { href: '/imat-mock', label: 'Free IMAT Mock Test' },
      { href: '/study-in-italy-guide-2027', label: 'Study in Italy 2027 Guide' },
    ],
    keyPoints: [
      'Open now: CEnT-S Reasoning on Texts and Data, the section with 15 questions in 30 minutes',
      'Coming soon: CEnT-S Biology, Chemistry, Mathematics and Physics',
      'Coming soon: IMAT 2027 Complete Course',
      'All lessons are in English',
      'The 1-Year Global Plus Pass includes every course',
    ],
    extraSchema: {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Italian University Entrance Exam Preparation",
      "description": "Video courses in English for the CEnT-S and IMAT entrance exams for Italian universities.",
      "provider": {
        "@type": "Organization",
        "name": "ItaloStudy",
        "url": "https://italostudy.com"
      },
      "hasCourseInstance": [
        {
          "@type": "CourseInstance",
          "courseMode": "online"
        }
      ]
    },
  },
  'method': {
    title: 'ItaloStudy Method | How We Help You Score Higher | ItaloStudy',
    description: 'How to prepare for the IMAT and CEnT-S with ItaloStudy: a first mock test, practice by subject, timed simulations and a review of every mistake.',
    canonical: 'https://italostudy.com/method',
    h1: 'The ItaloStudy Method — How We Help You Score Higher',
    intro: 'Start with a mock test, work on the subjects that cost you marks, then sit full simulations with the clock on.',
    relatedLinks: [
      { href: '/imat-mock', label: 'Free IMAT Mock Test 2027' },
      { href: '/cent-s-mock', label: 'Free CEnT-S Mock Test 2027' },
      { href: '/about', label: 'About ItaloStudy' },
      { href: '/pricing', label: 'Pricing Plans' },
      { href: '/resources', label: 'Free Study Resources' },
    ],
    keyPoints: [
      'Practice questions by subject, with worked solutions',
      'Full mock tests with the real sections, timing and negative marking',
      'Marks by subject after each test, so you see where you lose points',
      'Topics from the CISIA syllabus for the CEnT-S and the ministry decree for the IMAT',
      'Community support: learn with thousands of students on the same journey',
    ],
  },

  // The exam and admission guides are written in src/data/guides
  ...Object.fromEntries(Object.values({ ...cents, ...imat, ...tolc, ...italy }).map(guide => [guide.slug, guideSeo(guide)])),
};


function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Every published article with a link, grouped by month like the page itself, plus the exam lists. */
async function blogContent() {
  const link = (href, label) => `<a href="${escapeHtml(href)}">${escapeHtml(label)}</a>`;
  const { which, archive } = blogPage;
  const whichHtml = `
    <section class="ssr-section">
      <h2>${escapeHtml(which.heading)}</h2>
${which.exams.map(exam => `      <h3>${escapeHtml(exam.name)}</h3>
      <p>${escapeHtml(exam.text)}</p>
      <ul>
${exam.links.map(([label, href, note]) => `        <li>${link(href, label)} (${escapeHtml(note)})</li>`).join('\n')}
      </ul>`).join('\n')}
      <p>${escapeHtml(which.more.text)} ${which.more.links.map(([label, href]) => link(href, label)).join(', ')}</p>
    </section>`;

  try {
    const base = process.env.VITE_SUPABASE_URL || 'https://jyjhpqtqbwtxxgijxetq.supabase.co';
    const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_LZduUlJ96GYtgyo0l-iTzw_P-8Glk_v';
    const response = await fetch(`${base}/rest/v1/blog_posts?select=title,slug,excerpt,created_at&order=created_at.desc`, {
      headers: { apikey: key },
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) throw new Error(`blog_posts: ${response.status}`);
    const posts = await response.json();
    const recent = posts.slice(0, 10);
    const url = post => `https://italostudy.com/blog/${post.slug}`;

    return {
      html: `
    <section class="ssr-section">
      <h2>Latest articles</h2>
${recent.map(post => `      <h3>${link(url(post), cleanTitle(post.title))}</h3>
      <p>${escapeHtml(post.excerpt || '')}</p>`).join('\n')}
    </section>${whichHtml}
    <section class="ssr-section">
      <h2>${escapeHtml(archive)}</h2>
${byMonth(posts.slice(10)).map(([month, list]) => `      <h3>${month}</h3>
      <ul>
${list.map(post => `        <li>${link(url(post), cleanTitle(post.title))}</li>`).join('\n')}
      </ul>`).join('\n')}
    </section>`,
      extraSchema: {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'ItaloStudy Blog',
        url: 'https://italostudy.com/blog',
        blogPost: recent.map(post => ({ '@type': 'BlogPosting', headline: cleanTitle(post.title), url: url(post), datePublished: post.created_at })),
      },
    };
  } catch (err) {
    console.error('Error fetching articles for SSR:', err);
    return { html: whichHtml };
  }
}

export default async function handler(req, res) {
  try {
    // Derive the page key from the request URL
    const reqUrl = new URL(req.url, 'https://italostudy.com');
    // Strip leading slash and any query params
    const rawPath = reqUrl.pathname.replace(/^\//, '').replace(/\/$/, '');

    // Only files that no longer exist reach this point. An old copy of a page (Cloudflare
    // keeps them for hours) is asking for a file from an earlier deployment: load the page
    // again under an address that is not in any cache.
    if (rawPath.startsWith('assets/')) {
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
      if (!rawPath.endsWith('.js')) return res.status(404).send('Not found');
      res.setHeader('Content-Type', 'text/javascript; charset=utf-8');
      return res.status(200).send(`(function () {
  var key = 'italostudy_stale_reload', n = 0;
  try { n = +sessionStorage.getItem(key) || 0; sessionStorage.setItem(key, n + 1); } catch (e) { n = /[?&]fresh=/.test(location.search) ? 9 : 0; }
  if (n > 5 || window.__staleReload) return;
  window.__staleReload = true;
  var url = new URL(location.href);
  url.searchParams.set('fresh', Date.now());
  location.replace(url);
})();
export default function () { return null; }
`);
    }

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
                description: course.description || `Enroll in ${course.title} to prepare for your Italian university entrance exam. Get lifetime access to expert-led lessons and practice.`,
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

    if (rawPath === 'blog') pageMeta = { ...pageMeta, ...(await blogContent()) };

    const templatePath = path.join(process.cwd(), 'dist', 'index.html');
    let html = emptyShell(fs.readFileSync(templatePath, 'utf8'));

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
      const isHome = rawPath === '';
      // /it and /tr are the homepage in Italian and Turkish
      const lang = rawPath === 'it' || rawPath === 'tr' ? rawPath : 'en';
      const isAnyHome = isHome || lang !== 'en';
      const labels = pageMeta.labels || {};
      if (lang !== 'en') html = html.replace('<html lang="en"', `<html lang="${lang}"`);
      let jsonLdScripts = isAnyHome ? '' : `\n  <script data-ssr-schema="breadcrumb" type="application/ld+json">${JSON.stringify(breadcrumbsLd)}</script>`;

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
        'dateModified': '2026-12-28',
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
      const homeLd = {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${pageMeta.canonical}#webpage`,
        'url': pageMeta.canonical,
        'name': pageMeta.title,
        'description': pageMeta.description,
        'inLanguage': lang,
        'dateModified': '2026-12-28',
        'isPartOf': { '@id': 'https://italostudy.com/#website' },
        'publisher': { '@id': 'https://italostudy.com/#organization' },
        'about': [
          { '@type': 'Thing', 'name': 'CEnT-S', 'description': 'CISIA English Test – Science, the entrance test for engineering, economics, pharmacy and science degrees taught in English in Italy', 'url': 'https://italostudy.com/cent-s' },
          { '@type': 'Thing', 'name': 'IMAT', 'description': 'International Medical Admissions Test, the entrance exam for medicine, dentistry and veterinary medicine taught in English in Italy', 'url': 'https://italostudy.com/imat' },
        ],
      };
      jsonLdScripts += `\n  <script data-ssr-schema="${isAnyHome ? 'webpage' : 'article'}" type="application/ld+json">${JSON.stringify(isAnyHome ? homeLd : articleLd)}</script>`;

      // SpeakableSpecification for key exam pages (AI search citation)
      const speakablePages = [
        'cent-s', 'cent-s-exam-ultimate-guide', 'cent-s-syllabus-2027', 'cent-s-mock',
        'cent-s-exam-dates-2027', 'cent-s-registration-process-2027', 'cent-s-exam-pattern-2027',
        'cent-s-passing-score-explained', 'cent-s-cutoff-2027', 'cent-s-important-dates-2027',
        'imat', 'imat-exam-ultimate-guide-2027', 'imat-syllabus-2027', 'imat-mock',
        'imat-exam-dates-2027', 'imat-registration-2027', 'imat-past-papers',
        'imat-previous-year-papers-pdf', 'imat-cutoff-trends-2027',
        'imat-vs-neet-2027', 'imat-vs-cents-2027',
        'tolc-exam-ultimate-guide-2027', 'tolc-syllabus-2027', 'tolc-mock',
        'universitaly-pre-enrollment-guide', 'study-in-italy-guide-2027',
        'study-in-italy/how-to-apply', 'study-in-italy/tuition-fees-2027',
        'study-in-italy/universities-2027',
      ];
      if (speakablePages.includes(rawPath)) {
        const speakableLd = {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          'name': pageMeta.h1 || pageMeta.title.split('|')[0].trim(),
          'url': pageMeta.canonical,
          'speakable': {
            '@type': 'SpeakableSpecification',
            'cssSelector': ['.ssr-intro', '.ssr-keypoints', 'h1'],
          },
        };
        jsonLdScripts += `\n  <script data-ssr-schema="speakable" type="application/ld+json">${JSON.stringify(speakableLd)}</script>`;
      }

      // The homepage and the React pages with an Italian or Turkish version. The static pages carry their own tags
      const languages = alternates(`/${rawPath}`);
      const hreflang = languages
        ? languages.map(([l, page]) => `\n  <link rel="alternate" hreflang="${l}" href="https://italostudy.com${page}" />`).join('')
        : '';

      // The font of the pages built with src/components/apple
      const fontPreload = isAnyHome || rawPath === 'app' || rawPath === 'blog'
        ? '\n  <link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>' + (lang === 'tr' ? '\n  <link rel="preload" href="/fonts/inter-turkish.woff2" as="font" type="font/woff2" crossorigin>' : '')
        : '';

      const headHtml = `${fontPreload}${hreflang}${jsonLdScripts}\n`;
      html = html.replace('</head>', () => `${isHome ? HOME_HEAD.join(headHtml) : headHtml}</head>`);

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
        ? `\n    <section class="ssr-faq-list">\n      <h2>${labels.faqs || 'Frequently Asked Questions'}</h2>\n      <dl>\n${pageMeta.faqs.map(f =>
            `        <dt>${escapeHtml(f.question)}</dt>\n        <dd>${escapeHtml(f.answer)}</dd>`
          ).join('\n')}\n      </dl>\n    </section>`
        : '';

      const relatedLinksHtml = pageMeta.relatedLinks && pageMeta.relatedLinks.length > 0
        ? `\n    <section class="ssr-related-pages">\n      <h2>${labels.related || 'Related Pages'}</h2>\n      <ul>\n${pageMeta.relatedLinks.map(l => {
            const href = l.href.startsWith('http') ? l.href : `https://italostudy.com${l.href}`;
            return `        <li><a href="${escapeHtml(href)}">${escapeHtml(l.label)}</a></li>`;
          }).join('\n')}\n      </ul>\n    </section>`
        : '';

      const authorHtml = labels.byline ? `\n    <p class="ssr-byline">${labels.byline}</p>` : `\n    <p class="ssr-byline">By <a href="https://italostudy.com/about">Utkarsh Sharma</a>, ItaloStudy Editorial Team · Last updated December 2026</p>`;

      // First slide of src/components/home/PWHeroSlider.tsx, so it shows before the app starts
      const slideHtml = isAnyHome
        ? `\n  <div class="ssr-slide"><picture><source media="(max-width: 767px)" srcset="/italostudy-doubtster-slider-mobile.webp" width="900" height="399"><img src="/italostudy-doubtster-slider-desktop.webp" width="1920" height="362" fetchpriority="high" decoding="sync" alt="ItaloStudy × Doubtster - Every Doubt Answered Right Where You Study"></picture></div>`
        : '';

      const ssrContent = `<div id="root">${slideHtml}
  <article id="ssr-page-content" class="ssr-page-shell">
    <h1>${safeH1}</h1>${authorHtml}
    <p class="ssr-intro">${safeIntro}</p>${pageMeta.html || ''}${keyPointsHtml}${tableHtml}${sectionsHtml}${faqsHtml}${relatedLinksHtml}
  </article>
</div>`;

      html = html.replace('<div id="root"></div>', () => (isHome ? HOME_ROOT.join(ssrContent) : ssrContent));
    } else {
      // Unknown page — set self-referencing canonical + noindex so Google doesn't
      // see 180+ pages all claiming the homepage as canonical (the main cause of
      // "Duplicate without user-selected canonical" in GSC).
      // Return 200 so the React SPA still works for client-side navigation.
      const selfCanonical = `https://italostudy.com${reqUrl.pathname === '/' ? '/' : reqUrl.pathname}`;
      html = html.replace(/<link rel="canonical" href=".*?"\s*\/>/, `<link rel="canonical" href="${escapeHtml(selfCanonical)}" />`);
      html = html.replace(/<meta name="robots" content=".*?"\s*\/>/, `<meta name="robots" content="noindex, nofollow" />`);
      html = html.replace(/<meta property="og:url" content=".*?"\s*\/>/, `<meta property="og:url" content="${escapeHtml(selfCanonical)}" />`);
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
      return res.status(200).send(html);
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
      const fallback = emptyShell(fs.readFileSync(path.join(process.cwd(), 'dist', 'index.html'), 'utf8'));
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.status(200).send(fallback);
    } catch {
      return res.status(500).send('Internal Server Error');
    }
  }
}
