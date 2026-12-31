// Resource page texts for the seven older CEnT-S mock tests. The corrections were worked out
// again question by question in December 2026: the PDFs themselves are unchanged.
import { links, table } from './resource-text-parts.js';

const oldFormat = `<h2>Is this the current CEnT-S format?</h2>
<p>No. It has 55 questions in five sections: 15 maths, 15 reasoning, 10 biology, 10 chemistry and 5 physics. Since November 2026 the CEnT-S has 65 questions in 140 minutes, with a reading and comprehension section at the start. If you want to time yourself, allow 110 minutes for this paper: two minutes a question, the same as in the real sections. For a full rehearsal use the <a href="/cent-s-previous-year-papers-pdf">CEnT-S 2027 sample paper</a>.</p>`;

const corrections = (intro, rows) => `<h2>Corrections to the answer key</h2>
<p>${intro}</p>
${table(['Question', 'In the PDF', 'Correct'], rows)}`;

const symbols = (examples) => `<h2>If a symbol looks strange</h2>
<p>Some maths signs were damaged when this PDF was made. ${examples}</p>`;

export const mockTests = {
  'cent-s-mock-test-1-feb-pdf': {
    title: 'CEnT-S Mock Test 1 PDF: 55 Questions with Answer Key | ItaloStudy',
    description: 'Free CEnT-S mock test PDF with 55 questions and an answer key: maths, reasoning on texts and tables, biology, chemistry and physics. Corrections included.',
    label: 'CEnT-S practice',
    h1: 'CEnT-S Mock Test 1: Free PDF with Answer Key',
    intro: 'A CEnT-S practice paper written by ItaloStudy, with 55 questions on 17 pages. The maths is at school level and the reasoning part has many short texts and tables, so it is a good first paper. It has an answer key and no worked solutions.',
    html: `<h2>What is in this mock test</h2>
<ul>
<li><strong>Maths, questions 1 to 15:</strong> quadratic equations, straight lines, circles, logarithms, averages, counting and dice.</li>
<li><strong>Reasoning, 16 to 30:</strong> short texts on climate, remote work and medicine, tables of library loans and sales, a survey of 200 students.</li>
<li><strong>Biology, 31 to 40:</strong> how proteins are made, a pea plant cross, respiration, enzymes, the kidney.</li>
<li><strong>Chemistry, 41 to 50:</strong> quantum numbers, half-life, neutralisation, a buffer, redox.</li>
<li><strong>Physics, 51 to 55:</strong> force, waves, a circuit, heat and refraction.</li>
</ul>
<h2>Two questions from the paper, solved</h2>
<p><strong>Question 29.</strong> Of 200 students, 120 like pizza, 90 like burgers and 50 like both. How many like neither? Add the two groups and take away the students you counted twice: 120 + 90 − 50 = 160. So 200 − 160 = <strong>40</strong>.</p>
<p><strong>Question 44.</strong> How much 0.5 M HCl neutralises 25 mL of 0.2 M Ba(OH)₂? The base has 25 × 0.2 = 5 mmol, and each unit gives two OH⁻, so 10 mmol. You need 10 mmol of acid: 10 ÷ 0.5 = <strong>20 mL</strong>. Most mistakes here come from forgetting the 2.</p>
${corrections('We solved the paper again and found mistakes in the key. Use this table when you mark your answers. Leave out questions 11 and 40 and count your score out of 53.', [
  ['11', 'C, 5.5', 'The mean is 5.17. No option is right'],
  ['17', 'B, February', 'D, April: 140 of 200 is 70%'],
  ['27', 'C, product C', 'A, product A: +33% against +30%'],
  ['35', 'E', 'E. Statement C is wrong too, so accept both'],
  ['40', 'B', 'No option fits well. With fewer top predators, the animals they ate increase, and plant eaters go down'],
  ['42', 'C, 100 minutes', 'B, 75 minutes: 0.8 to 0.1 is three half-lives'],
  ['50', 'E', 'E. The element is arsenic, so B is right as well'],
])}
${oldFormat}
${symbols('In question 10, read 5 to the power of x. In question 3 the sign before the = is θ.')}
<h2>What next</h2>
${links([
  ['/resources/cent-s-mock-test-free-pdf', 'CEnT-S mock test 4, more difficult, with diagrams'],
  ['/cent-s-mock', 'CEnT-S mock test online, 65 questions with a timer'],
  ['/cent-s-syllabus-2027', 'CEnT-S syllabus 2027'],
  ['/cent-s-passing-score-explained', 'What is a good CEnT-S score?'],
])}`,
  },
  'cent-s-mock-test-2-feb-pdf': {
    title: 'CEnT-S Mock Test 2 PDF: Logic and Science Questions | ItaloStudy',
    description: 'CEnT-S mock test 2 as a free PDF: 55 questions with an answer key and our list of corrections. Best used for logic, biology, chemistry and physics practice.',
    label: 'CEnT-S practice',
    h1: 'CEnT-S Mock Test 2: Free PDF for Logic and Science Practice',
    intro: 'This 15-page practice paper has 55 questions and an answer key. Use it for the logic and science parts, which are short and close to CEnT-S level. The maths part is much harder than the test and its key has many mistakes, so read the corrections on this page first.',
    html: `<h2>What to practise with it</h2>
<ul>
<li><strong>Reasoning, questions 16 to 29:</strong> what follows from two statements, how to negate a sentence, sets, clock angles, average speed, discounts. This is the best part of the paper.</li>
<li><strong>Biology, 31 to 40:</strong> meiosis, DNA, photosynthesis, blood vessels, the liver, food chains, a pea plant cross.</li>
<li><strong>Chemistry, 41 to 50:</strong> the periodic table, pH, redox, bond shapes, oxidation states, functional groups.</li>
<li><strong>Physics, 51 to 55:</strong> vectors, acceleration, Newton’s first law, units, the spectrum.</li>
</ul>
<p>The science questions are short facts. If you need more than 30 seconds for one, note the topic and go back to it later.</p>
<h2>Three questions from the paper, solved</h2>
<p><strong>Question 24.</strong> What is the angle between the hands of a clock at 3:15? The minute hand is on the 3, at 90°. The hour hand has moved a quarter of the way from 3 to 4, so it is at 97.5°. The angle is <strong>7.5°</strong>, not zero.</p>
<p><strong>Question 28.</strong> A shop takes 10% off, then 20% off the new price. What is left is 0.9 × 0.8 = 0.72 of the price. The total discount is <strong>28%</strong>, not 30%.</p>
<p><strong>Question 18.</strong> “If it rains, the ground is wet.” The only thing you can be sure of is: <strong>if the ground is not wet, it did not rain</strong>.</p>
${corrections('Seven questions have a wrong letter in the key, and seven can’t be answered as they are printed. Skip questions 1, 3, 4, 5, 6, 13 and 30 and count your score out of 48.', [
  ['1', 'A', 'Skip. The conditions contradict each other'],
  ['2', 'B', 'A: x &gt; 4'],
  ['3', 'B, 2160', 'Skip. It is 1980°, which isn’t an option'],
  ['4', 'A', 'Skip. It is xy/(x + 2y), which isn’t an option'],
  ['5', 'D', 'Skip. The two sums don’t match'],
  ['6', 'C, 5', 'Skip. There are two solutions, −4 and 3'],
  ['7', 'C, 12/35', 'A, 3/10'],
  ['9', 'C, 4', 'D. It is −4 from the left and 4 from the right'],
  ['10', 'B, 84', 'A, 72'],
  ['12', 'A', 'D, 8 cm'],
  ['13', 'C, 1024', 'Skip. It is 64, which isn’t an option'],
  ['19', 'B', 'C, undistributed middle'],
  ['23', 'B', 'B. Option E says the same, so accept both'],
  ['30', 'D', 'Skip. None of the words gives 10,920'],
  ['33', 'E', 'E. Oxygen, option B, is a product too'],
  ['35', 'C, large intestine', 'B. The small intestine absorbs most of the water'],
])}
<p>For maths at the right level, use the <a href="/cent-s-previous-year-papers-pdf">CEnT-S 2027 sample paper</a>. It has a solution for every question.</p>
${oldFormat}
${symbols('In question 8 the roots are α and β, and α² and β². The logic questions print correctly.')}
<h2>What next</h2>
${links([
  ['/resources/cent-s-reasoning-on-texts-and-data-exam-preparation-book-pdf-2027', 'Free sample chapter: reasoning on texts and data'],
  ['/cent-s-mock', 'CEnT-S mock test online'],
  ['/cent-s-difficulty-level-analysis', 'How hard is the CEnT-S, section by section?'],
])}`,
  },
  'cent-s-mock-test-3-feb-pdf': {
    title: 'CEnT-S Mock Test 3 PDF: Tables, Graphs and Diagrams | ItaloStudy',
    description: 'CEnT-S practice questions with tables, graphs and diagrams: a free 24-page mock test PDF with 55 questions, an answer key and our corrections.',
    label: 'CEnT-S practice',
    h1: 'CEnT-S Mock Test 3: Questions with Tables and Diagrams (PDF)',
    intro: 'This is the paper to take if you lose marks on tables, graphs and diagrams. It has 55 questions on 24 pages, with an answer key and no worked solutions. It is more difficult than mock test 1, and some of the maths goes beyond the CEnT-S.',
    html: `<h2>What kind of questions are in it</h2>
<ul>
<li><strong>Tables:</strong> families by income and children, marks of 50 students, transport in a city, defect rates, sales in four regions.</li>
<li><strong>Graphs:</strong> two lines that cross, a circle and a line, a heating curve, the size of atoms.</li>
<li><strong>Diagrams:</strong> a chloroplast, a nerve cell, a plant stem, a hydraulic lift, a battery, three electric charges.</li>
<li><strong>Puzzles:</strong> a driver’s route, books on shelves, a race, three friends and their cars.</li>
</ul>
<p>Questions 4, 9 and 10 use iterated functions and derivatives. They aren’t on the CEnT-S maths list, so skip them if you are short of time.</p>
<h2>Three questions from the paper, solved</h2>
<p><strong>Question 17.</strong> Sixty books are on three shelves. The first two have the same number and the third has 15 more. So 3 times the first shelf plus 15 is 60, and the first shelf has 15 books. The third has 30. <strong>Move 5 books to each of the other two</strong> and every shelf has 20.</p>
<p><strong>Question 29.</strong> When did the defect rate go up? In 2021 it was 50 of 1000, or 5%. In 2022 it was 80 of 2000, or 4%. In 2023 it was 30 of 500, or 6%. <strong>Only in 2023.</strong> The number of bad pieces tells you nothing until you divide by the total.</p>
<p><strong>Question 53.</strong> A hydraulic lift has pistons of 0.02 m² and 0.50 m², with a 1500 kg car on the large one. The pressure is the same on both sides: 15,000 N × 0.02 ÷ 0.50 = <strong>600 N</strong>.</p>
${corrections('Skip questions 11, 21, 38, 40, 41 and 54 and count your score out of 49.', [
  ['7', 'B, 8 cm', 'A, 6 cm: the two volumes give 12 = 2r'],
  ['11', 'B, 0.4', 'Skip. It is 30/65, about 0.46'],
  ['12', 'C, 12', 'C is right, but the mean should be 29.8, not 28.4'],
  ['21', 'B', 'Skip. The clues contradict each other'],
  ['28', 'A', 'B. Blue is 3rd by wins and 2nd by points'],
  ['31', 'B, 8', 'C, 16. The chromatids have separated and the cell hasn’t divided yet'],
  ['38, 40', 'C', 'Skip. The arrow in the picture points to a different part'],
  ['41', 'E, 87.5%', 'Skip. It is 32.7%, which isn’t an option'],
  ['54', 'A', 'Skip. The force is 5.0 × 10⁻³ N, which isn’t an option'],
])}
<p>Mock test 4 has questions 40 and 41 again, with a clear picture and the right options.</p>
${oldFormat}
${symbols('In question 1, find a⁴ + 1/a⁴ for a = 2 + √3. In question 8 the options mean “k is not equal to”.')}
<h2>What next</h2>
${links([
  ['/resources/cent-s-mock-test-free-pdf', 'CEnT-S mock test 4 PDF'],
  ['/cent-s-previous-year-papers-pdf', 'CEnT-S sample paper 2027 with solutions'],
  ['/cent-s-mock', 'CEnT-S mock test online'],
  ['/cent-s-exam-pattern-2027', 'CEnT-S exam pattern 2027'],
])}`,
  },
  'cent-s-mock-test-free-pdf': {
    title: 'CEnT-S Mock Test Free PDF: 55 Questions and Answers | ItaloStudy',
    description: 'Free CEnT-S mock test PDF (test 4): 55 harder questions in maths, reasoning, biology, chemistry and physics, with diagrams, answers and corrections.',
    label: 'CEnT-S practice',
    h1: 'CEnT-S Mock Test Free PDF: Test 4, with Answers',
    intro: 'Mock test 4 is the last one of our February 2026 series and one of the harder ones. It has 55 questions on 22 pages, clear diagrams in the science part and an answer key. Take it after you have finished the syllabus, not before.',
    html: `<h2>What you will find</h2>
<ul>
<li><strong>Maths, 1 to 15:</strong> logarithms with different bases, a circle from two points, coloured balls, a square inside a triangle, exponential growth.</li>
<li><strong>Reasoning, 16 to 30:</strong> negating an “if” sentence, clubs in a small town, car sales, recipes, workers and days, profit after a discount, average speed.</li>
<li><strong>Biology, 31 to 40:</strong> collagen, the path of a protein through the cell, sea otters and kelp, hormones, DNA and RNA.</li>
<li><strong>Chemistry, 41 to 50:</strong> a mixture that loses mass when heated, equilibrium, weak acids, a heating curve, freezing points.</li>
<li><strong>Physics, 51 to 55:</strong> a block on a slope, a gas that expands, vectors, the field between two wires.</li>
</ul>
<p>Most of the physics is above CEnT-S level. If you get two of the five, don’t worry about it.</p>
<h2>Three questions from the paper, solved</h2>
<p><strong>Question 28.</strong> A car goes 120 km at 60 km/h and comes back at 40 km/h. What is the average speed? Not 50. The trip takes 2 + 3 = 5 hours for 240 km, so <strong>48 km/h</strong>.</p>
<p><strong>Question 27.</strong> A shopkeeper adds 40% to the cost and then gives a 25% discount. 1.40 × 0.75 = 1.05, so there is a <strong>5% profit</strong>.</p>
<p><strong>Question 41.</strong> Ten grams of CaCO₃ and CaO lose 1.44 g when heated. That is CO₂, and 1.44 ÷ 44 = 0.0327 mol. The same amount of CaCO₃ weighs 3.27 g, which is <strong>32.7%</strong> of the sample.</p>
${corrections('Three questions lost their chart and two can’t be answered as printed. Skip 1, 2, 22, 23 and 29 and count your score out of 50.', [
  ['1', 'E, 11', 'Skip. The smallest number is 4, which isn’t an option'],
  ['2', 'C', 'Skip. Half of the question is missing'],
  ['20', 'E, 50', 'E is right, but the numbers in the text don’t add up to 200 people'],
  ['22, 23, 29', 'C', 'Skip. The chart isn’t in the PDF'],
  ['25', 'C, 7.5', 'D, 8. You can’t hire half a worker'],
])}
${oldFormat}
${symbols('In question 5 the signs mean log₂, log₄ and log₈. In question 11 both terms are square roots. In question 53, option A is P₁V₁ ln 3.')}
<h2>What next</h2>
${links([
  ['/cent-s-previous-year-papers-pdf', 'CEnT-S sample paper in the 2027 format, with solutions'],
  ['/cent-s-mock', 'Free CEnT-S mock test online'],
  ['/resources/cent-s-free-mock-test-pdf', 'CEnT-S mock test 5 PDF'],
  ['/cent-s-cutoff-2027', 'CEnT-S scores that got students in'],
])}`,
  },
  'cent-s-free-mock-test-pdf': {
    title: 'Free CEnT-S Mock Test PDF 5: Critical Reasoning | ItaloStudy',
    description: 'Free CEnT-S mock test PDF with long reasoning questions: arguments, assumptions, seating and data tables. 55 questions on 12 pages, with an answer key.',
    label: 'CEnT-S practice',
    h1: 'Free CEnT-S Mock Test PDF: Test 5, with Longer Reasoning Texts',
    intro: 'Mock test 5 has the longest reasoning questions of our older papers: eleven of them start with a short text you have to judge. There are 55 questions on 12 pages in two columns, so it is also the best one to print. The answer key is on the last page.',
    html: `<h2>What is in the paper</h2>
<ul>
<li><strong>Maths, 1 to 15:</strong> multiples and divisors, roots of a quadratic equation, points on a line, reading a cubic graph, the domain of a function, average age.</li>
<li><strong>Reasoning, 16 to 30:</strong> arguments about hospitals, drug laws and crime, a famous puzzle about who is married, machines that work together, two large data tables.</li>
<li><strong>Biology, 31 to 40:</strong> nucleotides, a phospholipid, the Golgi apparatus, meiosis, the Calvin cycle, competition between barnacles.</li>
<li><strong>Chemistry, 41 to 50:</strong> acids, molar mass, enthalpy and entropy, quantum numbers, molecular shape, redox.</li>
<li><strong>Physics, 51 to 55:</strong> cyclists on a track, work, a floating cube, light and sound, units.</li>
</ul>
<h2>How to read the argument questions</h2>
<p>Read the question before the text. It tells you what to look for: a hidden assumption, a flaw, or a fact that would change your mind. Then find the conclusion, which often follows <em>therefore</em>, <em>so</em> or <em>this shows</em>. Only after that look at the reasons. Two minutes is enough if you don’t read the text three times.</p>
<h2>Three questions from the paper, solved</h2>
<p><strong>Question 23.</strong> Al looks only at Beth, and Beth looks at Charles. Al is married and Charles is not. Is a married person looking at an unmarried one? Try both cases. If Beth is married, she is looking at Charles. If she isn’t, Al is looking at her. The answer is <strong>yes</strong> either way.</p>
<p><strong>Question 26.</strong> Six machines finish an order in 8 hours. How much longer do five need? The work is 48 machine-hours, and 48 ÷ 5 = 9.6 hours. That is 1.6 hours more, or <strong>96 minutes</strong>.</p>
<p><strong>Question 53.</strong> A cube floats with 60% under fresh water and 50% under salt water. The weight is the same, so the densities are in the ratio 0.60 ÷ 0.50 = <strong>1.2</strong>.</p>
${corrections('Skip question 8 and count your score out of 54.', [
  ['8', 'C', 'Skip. The two statements it asks about aren’t printed'],
  ['30', 'C, 5.35 million', 'D, 6.25 million: 1.9 ÷ 0.4 ÷ 0.76'],
])}
<p>The booklet says “official” on every page. It means the official booklet of our own mock test. It isn’t a CISIA paper, and CISIA doesn’t publish past CEnT-S papers.</p>
${oldFormat}
<h2>What next</h2>
${links([
  ['/cent-s-mock', 'CEnT-S mock test online, with the new reading section'],
  ['/cent-s-previous-year-papers-pdf', 'All free CEnT-S practice PDFs'],
  ['/resources/cent-s-reasoning-on-texts-and-data-exam-preparation-book-pdf-2027', 'Sample chapter on logic and diagrams'],
  ['/cent-s-preparation-strategy-2027', 'CEnT-S study plan'],
])}`,
  },
  'cent-s-international-mock-test-1-pdf': {
    title: 'Easy CEnT-S Practice Test PDF: 55 Basic Questions | ItaloStudy',
    description: 'An easy CEnT-S practice test for beginners: 55 short questions on maths, logic, biology, chemistry and physics basics. Free 14-page PDF with answer key.',
    label: 'CEnT-S practice',
    h1: 'CEnT-S International Mock Test 1: Easy Practice PDF for Beginners',
    intro: 'Start here if you haven’t done science for a while. International Mock Test 1 has 55 short questions on the basics, with an answer key on 14 pages. It is easier than the real CEnT-S, so a high score means your foundations are fine, not that you are ready.',
    html: `<h2>What it checks</h2>
${table(['Section', 'Questions', 'Examples'], [
  ['Maths', '1 to 15', 'Absolute value, logarithms, averages, a 3-4-5 triangle, domain of a function'],
  ['Reasoning', '16 to 30', 'Necessary and sufficient, cause and correlation, biased surveys'],
  ['Biology', '31 to 40', 'Cell organelles, blood cells, enzymes, meiosis'],
  ['Chemistry', '41 to 50', 'Atomic number, pH, bonds, the mole, oxidation'],
  ['Physics', '51 to 55', 'Units, speed, vectors, inertia'],
])}
<h2>Use it as a 30-minute test of your basics</h2>
<p>The questions are one line long, so you don’t need two hours. Give yourself 30 minutes and mark the paper by section.</p>
<ul>
<li><strong>Two or fewer mistakes in a section:</strong> go on to exam-level questions there.</li>
<li><strong>Three to five:</strong> read the theory once, then practise.</li>
<li><strong>More than five:</strong> begin your study plan with this subject.</li>
</ul>
<h2>Three questions from the paper, solved</h2>
<p><strong>Question 1.</strong> |x − 3| = 5. The distance from 3 is 5, so x can be <strong>8 or −2</strong>. Half of the people who get this wrong forget the second one.</p>
<p><strong>Question 13.</strong> What is the smallest value of x² − 4x + 7? Write it as (x − 2)² + 3. A square is never negative, so the minimum is <strong>3</strong>.</p>
<p><strong>Question 27.</strong> What does a necessary condition mean? That it <strong>must be there</strong>, not that it is enough. You need a ticket to board a train, but a ticket doesn’t get you there on time.</p>
<h2>Questions you can skip</h2>
<p>Questions 4, 5, 6 and 12 are about determinants, trigonometry, derivatives and the dot product. They aren’t in the CEnT-S syllabus. We solved the whole paper again, and its answer key has no mistakes.</p>
${oldFormat}
${symbols('In maths, a double quote before a number is a minus sign. In question 11 it stands for a square root.')}
<h2>What next</h2>
${links([
  ['/resources/cent-s-mock-test-1-feb-pdf', 'CEnT-S mock test 1, one step harder'],
  ['/cent-s-syllabus-2027', 'CEnT-S syllabus 2027, topic by topic'],
  ['/cent-s-mock', 'Free CEnT-S practice test online'],
  ['/cent-s', 'What is the CEnT-S?'],
])}`,
  },
  'cent-s-international-mock-test-2-pdf': {
    title: 'CEnT-S International Mock Test 2 PDF (Advanced) | ItaloStudy',
    description: 'Advanced practice PDF with 55 questions and an answer key: coding and logic puzzles, biology, chemistry and physics. Which parts fit the CEnT-S and which don’t.',
    label: 'CEnT-S practice',
    h1: 'CEnT-S International Mock Test 2: Advanced PDF with Answers',
    intro: 'This 13-page paper has 55 questions with four options each and an answer key. The logic, biology and chemistry parts are good CEnT-S practice. The maths is university level and mostly outside the CEnT-S syllabus, so don’t judge yourself by it.',
    html: `<h2>Which parts to do</h2>
${table(['Part', 'Questions', 'Worth your time for the CEnT-S?'], [
  ['Maths', '1 to 15', 'Only 6, 13 and 14. The rest is calculus, complex numbers, matrices and similar'],
  ['Logic', '16 to 30', 'Yes'],
  ['Biology', '31 to 40', 'Yes. Short questions on facts'],
  ['Chemistry', '41 to 50', 'Yes'],
  ['Physics', '51 to 55', 'Question 51 for sure. The others are good to know'],
])}
<p>If you also prepare for another exam with calculus, the maths part is a fair challenge.</p>
<h2>Four questions from the paper, solved</h2>
<p><strong>Question 6.</strong> Five red and five blue balls. You take two. What is the chance that they have the same colour? The first can be anything. Of the 9 balls left, 4 match it: <strong>4/9</strong>.</p>
<p><strong>Question 14.</strong> How many digits does 5²⁰ have, if log 2 = 0.3010? log 5 = 1 − 0.3010 = 0.6990, and 20 × 0.6990 = 13.98. So the number has <strong>14 digits</strong>.</p>
<p><strong>Question 19.</strong> A company has 500 people, 40% women. The staff grows by 20% and the number of women by 25%. Now there are 600 people and 250 women: <strong>41.67%</strong>.</p>
<p><strong>Question 29.</strong> In a row of 40 students, A is 13th from the left and B is 9th from the right. Between them there are 40 − 13 − 9 = <strong>18</strong>.</p>
${corrections('Skip questions 17 and 28 and count your score out of 53.', [
  ['3', 'A', 'A. Option C says the same thing in reverse, so accept both'],
  ['12', 'B, 2', 'A, 1: 2 − 4 + 2m = 0'],
  ['17', 'C', 'Skip. No option follows the code'],
  ['28', 'B', 'Skip. All four words can be formed'],
])}
${oldFormat}
<h2>If the formulas look like code</h2>
<p>Some maths questions show the raw typing of the formula. <em>\\sin</em> means sin, <em>\\pi</em> means π, and <em>a^2</em> means a². Two terms in a row, such as <em>n{2^n}</em>, are a fraction: n over 2ⁿ.</p>
<h2>What next</h2>
${links([
  ['/cent-s-previous-year-papers-pdf', 'CEnT-S sample paper with maths at the right level'],
  ['/resources/cent-s-mock-test-free-pdf', 'CEnT-S mock test 4 PDF'],
  ['/cent-s-syllabus-2027', 'What is and isn’t in the CEnT-S syllabus'],
  ['/cent-s-mock', 'CEnT-S mock test online'],
])}`,
  },
};
