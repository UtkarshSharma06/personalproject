// Text of the single resource pages. api/resource-dynamic.js puts it in the first HTML and
// src/pages/ResourceDetail.tsx shows it around the PDF. A resource that isn't listed here gets
// its title and description from the database. intro and h1 are plain text, html is HTML.
import { bookSamples } from './resource-text-books.js';
import { mockTests } from './resource-text-mocks.js';
import { links, table } from './resource-text-parts.js';

export const resourceText = {
  ...mockTests,
  ...bookSamples,
  'free-imat-mock-test': {
    title: 'IMAT Mock Test PDF with Answer Key (Free Download) | ItaloStudy',
    description: 'Free IMAT mock test PDF: 60 questions in the current format, 100 minutes, with an answer key. Read it on the page or download it and print it.',
    label: 'IMAT',
    h1: 'IMAT Mock Test PDF with Answer Key',
    intro: 'This is a full IMAT practice test on paper, written by ItaloStudy. It has 60 questions with five options each, for 100 minutes, and the answer key is on the last page. You can read the PDF on this page, or download it with a free account.',
    html: `<h2>How to use it</h2>
<p>Print it, put your phone away and set a timer for 100 minutes. The IMAT gives 1.5 points for a right answer, takes away 0.4 for a wrong one and gives nothing for a blank. The highest score is 90.</p>
<h2>The IMAT format</h2>
<ul><li>Biology: 23 questions</li><li>Chemistry: 15 questions</li><li>Physics and maths: 13 questions</li><li>Logical reasoning: 5 questions</li><li>Reading and general knowledge: 4 questions</li></ul>
<p>These numbers come from the 2026 ministry decree. The decree for 2027 is expected in the summer.</p>
<h2>After this test</h2>
<ul><li><a href="/imat-past-papers">IMAT past papers from 2011 to 2026, with answers</a></li><li><a href="/imat-mock">IMAT mock tests online, with a timer</a></li><li><a href="/imat-score-calculator">IMAT score calculator</a></li><li><a href="/imat-question-bank">IMAT question bank by subject</a></li><li><a href="/imat-syllabus-2027">IMAT syllabus 2027</a></li><li><a href="/resources">All free study PDFs</a></li></ul>`,
  },
  'cent-s-2026-syllabus-pdf': {
    title: 'CEnT-S 2026 Syllabus PDF: What Is Out of Date for 2027 | ItaloStudy',
    description: 'The 22-page CEnT-S 2026 study guide as a free PDF, with a list of what no longer matches the test: question numbers, times and topics such as calculus.',
    label: 'CEnT-S 2026',
    h1: 'CEnT-S 2026 Syllabus PDF, and What Changed for 2027',
    intro: 'This 22-page guide has theory notes and formulas for maths, reasoning, biology, chemistry and physics. Its description of the test is out of date, so use it for revision only. For the topics and times of the test you will sit, take the 2027 syllabus.',
    html: `<h2>Numbers in this PDF that are wrong today</h2>
<p>The guide says the CEnT-S has about 80 questions in about 100 minutes. The test has 65 questions in 140 minutes. Each section has its own timer.</p>
${table(['Section', 'This PDF says', 'CEnT-S 2027'], [
  ['Reading and comprehension', 'Not a section', '10 questions, 30 minutes'],
  ['Mathematics', 'About 20', '15 questions, 30 minutes'],
  ['Reasoning on texts and data', 'About 20', '15 questions, 30 minutes'],
  ['Biology', 'About 18', '10 questions, 20 minutes'],
  ['Chemistry', 'About 12', '10 questions, 20 minutes'],
  ['Physics', 'About 10', '5 questions, 10 minutes'],
])}
<p>The marking in the PDF is right: 1 point for a correct answer, 0 for a blank and 0.25 off for a wrong one.</p>
<h2>Maths topics you can skip</h2>
<p>Part 2 of the PDF teaches limits, derivatives, integrals and trigonometry. None of them is on the CISIA maths list for the CEnT-S. Ellipses and hyperbolas aren’t on it either. If your time is short, start with these instead: percentages, equations and inequalities, areas and volumes, lines and circles, reading graphs, logarithms, counting, probability and averages.</p>
<h2>What the PDF is still good for</h2>
<ul>
<li><strong>Logic, page 10.</strong> Valid and invalid ways to reason from an “if” sentence. The classic mistake: “If it rains, the ground is wet. The ground is wet, so it rained.” The ground may be wet for another reason.</li>
<li><strong>Biology, pages 12 to 15.</strong> Molecules of life, cells, mitosis and meiosis, DNA to protein, genetics and the human body.</li>
<li><strong>Chemistry.</strong> The periodic table, bonds and shapes, the mole and gas laws, acids and bases, organic chemistry, oxidation and reduction.</li>
<li><strong>Physics.</strong> Motion and forces, energy and heat, electricity, magnetism and waves.</li>
<li><strong>The last pages.</strong> Formulas for maths and physics and a biology table, handy in the final week.</li>
</ul>
<h2>Two things to read with care</h2>
<p>The guide says the results make one national ranking. They don’t. Each university sets its own rules for the CEnT-S and makes its own list, so the admission call of your degree is the page to read. The guide also tells you to skip the passage and go straight to the questions. In the new reading section you have three minutes a question, which is enough to read the text first.</p>
<h2>Use these for the 2027 test</h2>
${links([
  ['/cent-s-syllabus-2027', 'CEnT-S syllabus 2027, topic by topic'],
  ['/pdf/cent-s-syllabus-2027.pdf', 'CEnT-S syllabus 2027 as a 4-page PDF checklist'],
  ['/resources/cent-s-reading-and-comprehension-syllabus-pdf', 'Reading and comprehension syllabus with examples'],
  ['/cent-s-previous-year-papers-pdf', 'CEnT-S sample paper in the 2027 format, with solutions'],
  ['/cent-s-exam-pattern-2027', 'CEnT-S exam pattern and timing'],
])}`,
  },
  'cent-s-reading-and-comprehension-syllabus-pdf': {
    title: 'CEnT-S Reading and Comprehension Syllabus 2027 PDF | ItaloStudy',
    description: 'Free 12-page PDF on the CEnT-S reading and comprehension section: 10 questions in 30 minutes, the three text types, question types and worked examples.',
    label: 'CEnT-S 2027',
    h1: 'CEnT-S Reading and Comprehension Syllabus 2027 (PDF)',
    intro: 'Reading and comprehension joined the CEnT-S in November 2026. It comes first in the test: 10 questions in 30 minutes, on English texts at B2 level. This free 12-page PDF splits it into six units, with typical question wording and worked examples.',
    html: `<h2>What CISIA says about the section</h2>
<p>CISIA describes it in one short paragraph. You need English at B2 level, which is upper intermediate. The questions check if you can find the general point of a text, see how its parts connect and understand what is only suggested. You don’t need to know anything about the subject of the text.</p>
<p>The texts are of three kinds:</p>
<ul>
<li><strong>Non-fiction:</strong> essays, history, popular science. From books and magazines printed since the 1890s.</li>
<li><strong>Literary:</strong> novels, short stories, memoirs. Also since the 1890s, so some of the English is old.</li>
<li><strong>Journalistic:</strong> news, features and opinion from the last ten years.</li>
</ul>
<h2>What CISIA hasn’t published</h2>
<p>There is no official list of question types, and CISIA doesn’t say how many passages there are or how long they are. The PDF marks these parts as our estimate: about two passages, with around five questions each. Don’t plan your timing as if that were certain.</p>
<h2>The six units in the PDF</h2>
${table(['Unit', 'You practise', 'A typical question'], [
  ['1. Literal meaning', 'Finding a fact, also when the option uses other words', 'According to the passage, …'],
  ['2. Main idea', 'Summary, title, why the text was written', 'Which title best suits the passage?'],
  ['3. Structure', 'What a paragraph does, linking words, what “it” refers to', 'In line 6, “this approach” refers to …'],
  ['4. Meaning in context', 'Words, causes, contrasts, claim and evidence', '“X” is closest in meaning to …'],
  ['5. What is implied', 'Conclusions, attitude, irony', 'It can be inferred that …'],
  ['6. Text types', 'Fact or opinion, narrator, argument', 'Which statement is an opinion?'],
])}
<h2>One example</h2>
<p>“The minister’s plan to extend the school day met with a lukewarm response. Teachers’ unions did not reject it outright, but they asked how the extra hours would be paid for.” What does <em>lukewarm</em> mean here?</p>
<p>The dictionary meaning is slightly warm, and that is one of the options. It doesn’t fit a response to a plan. The unions neither refused nor supported it, so the answer is <em>unenthusiastic</em>.</p>
<h2>How to split 30 minutes</h2>
<ul>
<li>Read the first passage once, in 4 to 5 minutes. Note what each paragraph does.</li>
<li>Answer its questions in 8 to 9 minutes. Go back to the line for every detail.</li>
<li>Do the same with the second passage in 13 to 14 minutes.</li>
<li>Use what is left for the questions you marked. When the time is up the section closes, and you can’t come back to it.</li>
</ul>
<p>A wrong answer costs 0.25 points and a blank costs nothing. The PDF also has a table of common wrong options and a six-week plan of about 30 minutes a day.</p>
<h2>Keep practising</h2>
${links([
  ['/resources/cent-s-reading-and-comprehension-exam-preparation-book-pdf-2027', 'Free sample of the CEnT-S reading book'],
  ['/cent-s-previous-year-papers-pdf', 'CEnT-S sample paper with a reading section and solutions'],
  ['/cent-s-mock', 'CEnT-S mock test online, with section timers'],
  ['/cent-s-syllabus-2027', 'CEnT-S syllabus 2027 for all six sections'],
])}`,
  },
  'cent-s-pulse-series-2026-mock-schedule-syllabus': {
    title: 'CEnT-S Mock Test Schedule: Pulse Series 2026 PDF | ItaloStudy',
    description: 'The CEnT-S Pulse Series 2026 schedule as a PDF: 15 mock tests in three months, from easy to very hard. The series is over. How to copy the plan for 2027.',
    label: 'CEnT-S 2026',
    h1: 'CEnT-S Pulse Series 2026: Mock Test Schedule (PDF)',
    intro: 'The Pulse Series was our set of 15 live CEnT-S mock tests, five a month from May to July 2026. It has ended, and it used the format from before November 2026. The five-page PDF is still a useful model if you want to plan your own mocks for 2027.',
    html: `<h2>The 2026 schedule</h2>
${table(['Month', 'Mock tests and dates', 'Level'], [
  ['May', 'Warm-up 3–5, Skill refinement 9–11, Accuracy 15–17, Momentum 21–23, Peak readiness 27–30', 'Easy to super hard'],
  ['June', 'Speed and accuracy 3–5, Advanced skill 9–11, High-yield 17–19, Comprehensive 23–25, Stress tolerance 28–30', 'Medium-hard to expert'],
  ['July', 'Test mastery 4–6, Strategic analysis 10–12, Optimized final 16–18, Performance maximizer 22–24, Ultimate challenge 28–30', 'Very hard and harder'],
])}
<p>Each mock was open for three or four days. You could try it four times in those days, and your best attempt counted for the ranking.</p>
<h2>Why the gaps matter</h2>
<p>There are about six days between one mock and the next. That is the useful part of this plan. A mock takes a bit over two hours, and going through your mistakes takes longer. If you do two mocks in a row, you repeat the same errors twice.</p>
<h2>How to copy it for the CEnT-S 2027</h2>
<ul>
<li><strong>Count back from your test date.</strong> Choose a date in the <a href="/cent-s-important-dates-2027">CEnT-S 2027 calendar</a> and start the mocks eight to ten weeks before.</li>
<li><strong>Weeks 1 to 4:</strong> one mock a week. Write down every wrong answer and its topic.</li>
<li><strong>Weeks 5 to 8:</strong> one mock every five or six days. Study only the topics on your list in between.</li>
<li><strong>Last two weeks:</strong> two or three mocks at the hour of your real test, then stop two days before.</li>
</ul>
<p>Use mocks with 65 questions and 140 minutes. A mock with 55 questions has no reading section, so it can’t show you if your timing works.</p>
<h2>Is the syllabus on page 1 still right?</h2>
<p>Mostly. It names maths, logic, basic sciences and reading. Two details have changed: reading is now a section of its own, and trigonometry isn’t on the CISIA maths list. The <a href="/cent-s-syllabus-2027">CEnT-S syllabus 2027</a> has every topic.</p>
<h2>Mock tests for 2027</h2>
${links([
  ['/cent-s-mock', 'CEnT-S mock test online in the 2027 format'],
  ['/cent-s-previous-year-papers-pdf', 'CEnT-S sample paper PDF with answers and solutions'],
  ['/cent-s-preparation-strategy-2027', 'CEnT-S study plan'],
  ['https://store.italostudy.com/cent-s-mock-ladder-5-full-length-mock-tests-2027', 'Mock Ladder: five full-length CEnT-S 2027 mock tests (paid)'],
])}`,
  },
  'how-to-register-for-imat-2026-italy': {
    title: 'How to Register for the IMAT: PDF Guide and 2026 Updates | ItaloStudy',
    description: 'A free 29-page PDF on IMAT registration, documents and choosing a university, with the points that turned out different in 2026 and what to expect in 2027.',
    label: 'IMAT',
    h1: 'How to Register for the IMAT: PDF Guide with 2026 Updates',
    intro: 'This 29-page guide explains IMAT registration on Universitaly, the documents and how to choose a university. It was written before the 2026 decree came out, so some dates and rules in it were guesses. Read the corrections below together with the PDF.',
    html: `<h2>What was different in 2026</h2>
<p>The IMAT 2026 is over. These points come from ministry decree 1005 of 6 August 2026 and replace what the PDF says.</p>
${table(['Point', 'The PDF says', 'What the 2026 decree said'], [
  ['Test date', 'Mid-September', '29 September 2026'],
  ['Start time', '11:00 in Italy', '13:30 in Italy'],
  ['Universities you can list, EU group', 'Up to 4', 'As many as you like, in order'],
  ['Where you sit the test', 'At your first-choice university', 'You choose the place yourself'],
  ['Lowest score to be ranked', '20 for everyone', '20 in the EU group, more than 0 in the non-EU group'],
  ['Ranking', 'About 13 October', '26 October 2026'],
])}
<p>Registration was open from 26 August to 9 September 2026 and the fee was €130. The PDF got both right.</p>
<h2>IMAT registration in five steps</h2>
<ul>
<li>Open an account on Universitaly with your name exactly as on your passport.</li>
<li>Choose medicine and dentistry, or veterinary medicine. You can’t do both.</li>
<li>Put your universities in order. Non-EU students who live abroad have one university only.</li>
<li>Choose the city for the test. In 2026 there were 17 universities in Italy and 25 places abroad.</li>
<li>Pay. Without the payment you aren’t registered.</li>
</ul>
<h2>Non-EU students have one more job, and it comes first</h2>
<p>Pre-enrolment on Universitaly is for the visa. IMAT registration is for the test. They have similar names and people mix them up every year. If you live outside the EU you need both, and the pre-enrolment has the earlier deadline. Each university sets its own.</p>
<p>The PDF says a Declaration of Value is a must. Many universities accept a CIMEA statement instead. Ask yours which one it takes before you pay for either.</p>
<h2>The parts worth reading</h2>
<ul>
<li><strong>Section 5:</strong> document checklists for the test, the pre-enrolment and the visa.</li>
<li><strong>Section 7:</strong> how to pick a university when you only have one choice.</li>
<li><strong>Section 8:</strong> the answer sheet. Only the sheet is marked, never the question booklet.</li>
</ul>
<p>The seats and cut-off scores in section 6 are from 2025, and many are marked as estimates. The <a href="/imat-cutoff-trends-2027">IMAT cut-off page</a> has newer figures. For the visa, plan on showing €10,179.85 for the year. The €6,000 in the PDF is no longer enough.</p>
<h2>When does IMAT 2027 registration open?</h2>
<p>Nobody knows yet. The ministry publishes the rules in summer, and the last three tests were all in September. Late August is a fair guess, but wait for the decree.</p>
<h2>More for your application</h2>
${links([
  ['/imat-registration-2027', 'IMAT registration 2027, step by step'],
  ['/universitaly-pre-enrollment-guide', 'Universitaly pre-enrolment guide'],
  ['/imat-exam-dates-2027', 'IMAT exam dates 2027'],
  ['/imat-from-india', 'IMAT from India'],
  ['/imat-eligibility-criteria-2027', 'Who can take the IMAT'],
])}`,
  },
  'imat-2026-detailed-syllabus-study-guide-italy': {
    title: 'IMAT Syllabus PDF: 30-Page Study Guide by Subject | ItaloStudy',
    description: 'Free IMAT syllabus PDF with theory notes: biology, chemistry, physics, maths and logic in 30 pages, plus common traps, formulas and when guessing pays.',
    label: 'IMAT',
    h1: 'IMAT Syllabus PDF: A 30-Page Study Guide by Subject',
    intro: 'This free PDF goes through the IMAT syllabus subject by subject and adds short theory notes, typical mistakes and formulas. It was written for 2026. The split of the 60 questions is the same one the ministry used that year.',
    html: `<h2>How the 60 questions are divided</h2>
${table(['Section', 'Questions', 'Most points', 'In the PDF'], [
  ['Biology', '23', '34.5', 'Part 2'],
  ['Chemistry', '15', '22.5', 'Part 3'],
  ['Physics and maths', '13', '19.5', 'Part 4'],
  ['Logical reasoning', '5', '7.5', 'Part 5'],
  ['Reading and general knowledge', '4', '6', 'Part 5'],
])}
<p>You have 100 minutes. A right answer gives 1.5 points, a wrong one takes away 0.4 and a blank gives 0, so the highest score is 90. If two people have the same score, biology decides first.</p>
<h2>What each part covers</h2>
<ul>
<li><strong>Biology:</strong> molecules of life, cells, cell division, genetics, DNA to protein, biotechnology, the human body, how cells make energy.</li>
<li><strong>Chemistry:</strong> atoms and the periodic table, bonds, the mole and gas laws, acids and bases, organic chemistry, redox.</li>
<li><strong>Physics and maths:</strong> motion and forces, heat and fluids, electricity, functions, geometry, probability.</li>
<li><strong>Logic and general knowledge:</strong> syllogisms, “if” statements, assumptions, sequences, reading passages, international institutions.</li>
</ul>
<h2>Three traps from part 7</h2>
<ul>
<li>Heat changes the shape of a protein but doesn’t break its peptide bonds. Digestion does.</li>
<li>Crossing over happens in prophase I of meiosis, not in metaphase I.</li>
<li>In pV = nRT with R = 8.314, pressure is in pascals, volume in cubic metres and temperature in kelvin.</li>
</ul>
<h2>Should you guess on the IMAT?</h2>
<p>Part 6 does the sum. With five options, a blind guess loses 0.02 points on average. Cross out one option and the average is +0.075. Cross out two and it is +0.23. So leave a question blank only when you can’t rule out anything.</p>
<h2>What is out of date</h2>
<ul>
<li>The PDF expects the test in mid-September. It was on 29 September 2026.</li>
<li>Registration was from 26 August to 9 September, not in July.</li>
<li>In 2026, 17 universities in Italy held the test. The PDF counts 13.</li>
<li>The cut-off scores in part 6 are rough estimates from earlier years. Use the <a href="/imat-cutoff-trends-2027">IMAT cut-off page</a>.</li>
</ul>
<p>The syllabus for 2027 will be in the ministry decree, probably in August. Until then the 2026 list is the best thing to study from.</p>
<h2>Next steps</h2>
${links([
  ['/imat-syllabus-2027', 'IMAT syllabus 2027: every official topic and what to be able to do'],
  ['/imat-biology-syllabus-2027', 'IMAT biology topics'],
  ['/imat-logical-reasoning-guide-2027', 'IMAT logical reasoning guide'],
  ['/imat-past-papers', 'IMAT past papers with answers'],
  ['/resources/free-imat-mock-test', 'Free IMAT mock test PDF'],
])}`,
  },
  'imat-exam-date-2026': {
    title: 'IMAT 2026 Date: MUR Notice of 4 July in English (PDF) | ItaloStudy',
    description: 'The ministry notice of 4 July 2026 with the admission test dates for 2026/27, translated into English. The IMAT was then moved from 30 to 29 September.',
    label: 'IMAT 2026',
    h1: 'IMAT 2026 Exam Date: the Ministry Notice in English',
    intro: 'This two-page PDF is the notice the Italian ministry (MUR) published on 4 July 2026, in Italian. It gave 30 September for the IMAT. A decree of 6 August then moved the test to 29 September 2026, and that is when it was held.',
    html: `<h2>The dates in the notice, in English</h2>
${table(['Degree', 'Date in the notice of 4 July 2026'], [
  ['Medicine, dentistry and veterinary medicine in English (the IMAT)', '30 September. Later changed to 29 September'],
  ['Health professions, bachelor’s degrees', '16 September in Italian, 17 September in English'],
  ['Health professions, master’s degrees', '5 October in Italian, 7 October in English'],
  ['Primary education', '11 September'],
  ['Architecture', 'By 30 September. Each university chose its own day'],
])}
<p>The notice also says that the content of the medicine and health tests would come in later decrees. For the IMAT that was <a href="https://www.mur.gov.it/it/atti-e-normativa/decreto-ministeriale-n-1005-del-06-08-2026" rel="noopener">decree 1005 of 6 August 2026</a>, with the final date, the fee, the seats and the test cities.</p>
<h2>What happened after it</h2>
<ul>
<li>26 August to 9 September: registration on Universitaly</li>
<li>29 September, 13:30 Italian time: the test</li>
<li>8 October: scores, published by code</li>
<li>26 October: ranking</li>
</ul>
<h2>What this tells you about the IMAT 2027</h2>
<p>A date in an early notice can still change. In 2026 the final one came less than eight weeks before the test. If you have to travel to a test city, buy a ticket you can change, or wait for the decree.</p>
<p>The ministry hasn’t announced the 2027 date. The test was on 17 September in 2024 and 2025 and on 29 September in 2026, so September is likely.</p>
<h2>A few Italian words in the PDF</h2>
<ul>
<li><strong>Avviso:</strong> notice</li>
<li><strong>Prova di ammissione:</strong> admission test</li>
<li><strong>Corso di laurea magistrale a ciclo unico:</strong> a single degree of five or six years, such as medicine</li>
<li><strong>Professioni sanitarie:</strong> health professions, such as nursing and physiotherapy</li>
<li><strong>Bando:</strong> the call with a university’s own rules</li>
</ul>
<h2>Read next</h2>
${links([
  ['/imat-exam-dates-2027', 'IMAT exam dates 2027 and the full 2026 calendar'],
  ['/blog/IMAT-2026-exam-date', 'Why the IMAT 2026 date moved'],
  ['/imat-registration-2027', 'IMAT registration 2027'],
  ['/imat-past-papers', 'IMAT past papers, 2026 included'],
])}`,
  },
  'imat-excellence-series-2026-mock-schedule': {
    title: 'IMAT Mock Test Schedule: 15 Mocks in 3 Phases (PDF) | ItaloStudy',
    description: 'The IMAT Excellence Series 2026 schedule as a PDF: 15 full mock tests from May to August in three phases. It has ended. Use it to plan mocks for the IMAT 2027.',
    label: 'IMAT 2026',
    h1: 'IMAT Mock Test Schedule: Excellence Series 2026 (PDF)',
    intro: 'The IMAT Excellence Series was 15 live mock tests of 100 minutes each, from 10 May to 5 August 2026. It is over. The three-page PDF shows how we spaced the tests and made them harder, and you can copy the plan for the IMAT 2027.',
    html: `<h2>The three phases</h2>
${table(['Phase', 'Dates in 2026', 'Tests', 'Aim'], [
  ['1. Foundation', '10 May to 7 June', '5, from easy to super hard', 'See where you stand and find the gaps'],
  ['2. Performance', '11 June to 6 July', '5, from medium to super hard', 'Fewer mistakes, better timing'],
  ['3. Pre-peak', '9 July to 5 August', '5, from medium-hard to super hard', 'Full tests that feel like the exam'],
])}
<p>Every mock was open for three days, with four attempts. The ranking used the best attempt in proctored mode on a computer. On a phone you could practise without a ranking.</p>
<h2>What is good about this plan</h2>
<p>There is about one mock a week, so you have five days to work on what went wrong. The first test is easy on purpose. Its job is to show you which subject to start with.</p>
<p>It has one weak point. The series ended on 5 August and the IMAT was on 29 September, almost eight weeks later. Don’t stop in August. Those weeks are the best time for real past papers.</p>
<h2>A mock plan for the IMAT 2027</h2>
<ul>
<li><strong>March or April:</strong> one past paper with a timer. Count your points by subject.</li>
<li><strong>May to July:</strong> a mock every week or two. Study the topics you lost points on before the next one.</li>
<li><strong>August:</strong> a paper every week. Register on Universitaly when it opens, probably at the end of the month.</li>
<li><strong>September:</strong> two papers a week at the time of the real test, then rest for two days.</li>
</ul>
<p>The ministry hasn’t published the date yet. September is what the last three years suggest.</p>
<h2>How to count your score</h2>
<p>1.5 points for a right answer, minus 0.4 for a wrong one. With 40 right, 12 wrong and 8 blank you have 60 − 4.8 = 55.2 points out of 90. Write down the wrong and the blank answers separately. Many wrong answers mean you guess too much. Many blanks mean there are topics you haven’t studied.</p>
<h2>Mocks and papers you can use now</h2>
${links([
  ['/resources/free-imat-mock-test', 'Free IMAT mock test PDF with answer key'],
  ['/imat-mock', 'IMAT mock test online'],
  ['/imat-past-papers', 'IMAT past papers from 2011 to 2026'],
  ['/imat-score-calculator', 'IMAT score calculator'],
  ['/imat-preparation-strategy-2027', 'IMAT study plan'],
])}`,
  },
  'study-in-italy-2026-27-community-faq': {
    title: 'Study in Italy from India: SAT, Funds and DSU FAQ (PDF) | ItaloStudy',
    description: 'Nine questions Indian students ask about studying in Italy: SAT admission, proof of funds, loans, late replies and scholarships. Free PDF with updated figures.',
    label: 'Study in Italy',
    h1: 'Study in Italy from India: 9 Questions Answered (PDF)',
    intro: 'This 15-page PDF from June 2026 answers nine questions Indian students asked us about SAT admission, money for the visa, slow universities and scholarships. The short answers are below. One figure in the PDF is wrong now: the money you must show for the visa.',
    html: `<h2>Correction: how much money to show</h2>
<p>The PDF calls €10,179.85 an older figure and gives about €6,000 as the legal minimum. It is the other way round. Plan on <strong>€10,179.85 for the year</strong>, about €848 a month. Tuition comes on top. If a guide or an agent tells you €6,000, it is out of date.</p>
<h2>The nine questions in short</h2>
<h3>1. Which Italian universities accept the SAT?</h3>
<p>Some do, mostly for engineering, economics and management. The PDF lists the Politecnico di Milano, the Politecnico di Torino, Bocconi, LUISS and others. The rule can change every year and from one degree to the next, so look for the SAT in this year’s admission call.</p>
<h3>2. What SAT score do I need?</h3>
<p>The minimum only lets you apply. Bocconi’s is 1040, with at least 520 in each part, and most people who get in have more. The <a href="/bocconi-sat-score">Bocconi SAT page</a> has the details for 2027.</p>
<h3>3 and 4. How much money, and for how many years?</h3>
<p>For one year, not for the whole degree. This is true for a six-year medicine degree too. You show the money again when you renew your residence permit.</p>
<h3>5. Is it different at each Italian consulate in India?</h3>
<p>The amount is the same. The papers they ask for can differ. Use the checklist of the consulate for your state: New Delhi, Mumbai, Bengaluru or Kolkata.</p>
<h3>6. Can I use an education loan?</h3>
<p>Yes, if the money is already in the account and shows on the bank statement. The PDF quotes the Mumbai checklist for 2025/26 on this. A sanction letter alone isn’t enough. A scholarship counts only once you have the award letter.</p>
<h3>7. The university hasn’t answered for two months. Is that normal?</h3>
<p>It happens, above all if you applied on the last day. Check the portal and your spam folder, then write to the international office with your application number.</p>
<h3>8. How do I get the DSU scholarship?</h3>
<p>You apply to the region of your university, usually in summer, before you know if you have a place. It depends on your family’s income. For 2026/27 the national income limit was €28,339.88 of ISEE, and a student living away from home got at least €7,171.11. You need income papers from India, translated and legalised, so start in spring.</p>
<h3>9. What else is there?</h3>
<p>The PDF has a table with the Italian government grant, awards from universities, and who can apply. Its deadlines are for 2026/27.</p>
<h2>Dates for 2027/28</h2>
<p>The last day to apply for a study visa is 31 October 2027. University deadlines are much earlier, and many close between winter and early summer.</p>
<h2>Read next</h2>
${links([
  ['/study-in-italy-guide-2027', 'Study in Italy guide 2027'],
  ['/study-in-italy/how-to-apply', 'How to apply to an Italian university'],
  ['/study-in-italy/tuition-fees-2027', 'Tuition fees and scholarships'],
  ['/universitaly-pre-enrollment-guide', 'Universitaly pre-enrolment'],
  ['/imat-from-india', 'Medicine in Italy from India'],
])}`,
  },
};
