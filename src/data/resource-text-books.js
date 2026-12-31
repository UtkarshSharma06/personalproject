// Resource page texts for the free sample pages of the six CEnT-S 2027 theory books
import { links, table } from './resource-text-parts.js';

const store = (slug) => `https://store.italostudy.com/ItaloStudy-CEnT-S-${slug}-Theory-Textbook`;
const bundle = ['https://store.italostudy.com/cent-s-2027-complete-theory-book-bundle', 'All six CEnT-S 2027 theory books in one bundle (paid)'];

export const bookSamples = {
  'cent-s-biology-exam-preparation-book-pdf-2027': {
    title: 'CEnT-S Biology Book PDF 2027: Free Sample Pages | ItaloStudy',
    description: 'Free sample of our CEnT-S biology book for 2027: the full table of contents, plus pages on X-linked inheritance and the plant cell with exercises and answers.',
    label: 'CEnT-S biology',
    h1: 'CEnT-S Biology Book PDF 2027: Free Sample',
    intro: 'These six pages come from our CEnT-S biology theory book. You get the cover, the two-page table of contents and two real pages, one on inheritance and one on the plant cell. The full book has 169 pages and is a paid product.',
    html: `<h2>What you can learn from the free pages</h2>
<p><strong>Page 77, inheritance.</strong> A woman with normal vision has a colour-blind father. She marries a man with normal vision. What about their children? She got the X with the changed gene from her father, so she is a carrier. Each son has a ½ chance of being colour-blind and no daughter is affected. For any child, before you know if it is a boy or a girl, the chance of a colour-blind son is ¼. The page also explains linked genes, traits controlled by many genes and family trees.</p>
<p><strong>Page 56, the plant cell.</strong> What does a potato cell have that a liver cell doesn’t? Not a chloroplast, because the potato grows underground. It has amyloplasts, which store starch. Then there are six exercises with answers.</p>
<h2>Biology in the CEnT-S</h2>
<p>There are 10 biology questions in 20 minutes. A wrong answer costs 0.25 points. Check your admission call before you start, because some engineering and economics degrees don’t count biology.</p>
<h2>What is in the full book</h2>
${table(['Unit', 'Chapters'], [
  ['Biological molecules', 'Water, carbohydrates and lipids, proteins and enzymes, nucleic acids and ATP'],
  ['Cell biology', 'Cells with and without a nucleus, the eukaryotic cell, the plant cell'],
  ['Cell division and inheritance', 'Genomes and gene expression, cell cycle, Mendel'],
  ['Plants and ecology', 'Plant structure, photosynthesis, ecosystems and food chains'],
  ['Animal anatomy and physiology', 'Tissues, muscles and bones, digestion, breathing, circulation, kidneys, nervous system'],
])}
<p>There are 21 chapters, a test for each of the five units and two timed sections of 10 questions, with the answers explained.</p>
<h2>A quick test before you study</h2>
<ul>
<li>Do plant cells have mitochondria? Yes. They respire day and night.</li>
<li>Why doesn’t a plant cell burst in pure water? The cell wall pushes back.</li>
<li>Where does the Calvin cycle happen? In the stroma of the chloroplast.</li>
</ul>
<p>If one of these surprised you, start with cells.</p>
<h2>More biology practice</h2>
${links([
  ['/cent-s-syllabus-2027', 'CEnT-S syllabus 2027, with every biology topic'],
  ['/cent-s-previous-year-papers-pdf', 'CEnT-S sample paper PDF with solutions'],
  ['/resources/cent-s-chemistry-exam-preparation-book-pdf-2027', 'Free sample of the chemistry book'],
  [store('Biology'), 'CEnT-S biology theory book in our store (paid)'],
  bundle,
])}`,
  },
  'cent-s-chemistry-exam-preparation-book-pdf-2027': {
    title: 'CEnT-S Chemistry Book PDF 2027: Free Sample Pages | ItaloStudy',
    description: 'Free sample of our CEnT-S chemistry book for 2027: contents of all 21 chapters, plus pages on gas laws and titration with solved examples and exercises.',
    label: 'CEnT-S chemistry',
    h1: 'CEnT-S Chemistry Book PDF 2027: Free Sample',
    intro: 'A free look inside our CEnT-S chemistry theory book. The six pages show the full table of contents and two pages of real teaching: the gas laws, and titration with reacting quantities. The complete book has 137 pages and is a paid product.',
    html: `<h2>What the free pages teach</h2>
<p><strong>Page 59, gases.</strong> It gives you pV = nRT with both values of R, so you can see which units go with which. One mole of any ideal gas takes up 22.4 dm³ at 0 °C and 1 atm. The solved example: what volume do 8.8 g of CO₂ fill? 8.8 ÷ 44 = 0.20 mol, and 0.20 × 22.4 = <strong>4.48 dm³</strong>.</p>
<p><strong>Page 56, titration.</strong> 25.0 cm³ of NaOH is neutralised by 20.0 cm³ of 0.100 mol/dm³ sulfuric acid. The acid has 0.002 mol, and it needs twice as much NaOH, 0.004 mol. Divide by 0.025 dm³ and you get <strong>0.160 mol/dm³</strong>. The option 0.080 is there for people who forget the 1 : 2.</p>
<p>Six exercises follow, with answers: limiting reactant, yield, dilution and percentage by mass.</p>
<h2>Chemistry in the CEnT-S</h2>
<p>You get 10 questions and 20 minutes, without a calculator. The numbers are chosen so that you can do them by hand. If your sum becomes ugly, look for a mistake in the units first. The most common one is using cm³ where dm³ is needed.</p>
<h2>What is in the full book</h2>
${table(['Unit', 'Topics'], [
  ['1. Matter', 'States of matter, mixtures, the basic laws'],
  ['2. Atoms', 'Atomic structure, electron configuration, the periodic table'],
  ['3. Bonding', 'Lewis structures, shapes, forces between molecules'],
  ['4. Quantities', 'Formulas, the mole, equations, concentration'],
  ['5. Energy and rate', 'Gases, heat of reaction, equilibrium, catalysts'],
  ['6. Compounds', 'Names, solutions, acids and bases, redox'],
  ['7. Organic chemistry', 'Hydrocarbons, isomers, functional groups with oxygen'],
  ['8. Applied chemistry', 'Everyday life, environment and safety'],
])}
<p>Each unit has its own test. At the end there are two timed sections of 10 questions, and the answers are explained.</p>
<h2>Where to start if chemistry is your weak subject</h2>
<p>With unit 4. Gases, solutions, titration and redox all use the mole. Once you can go from grams to moles and back without thinking, a good part of the section gets easier.</p>
<h2>More chemistry practice</h2>
${links([
  ['/cent-s-syllabus-2027', 'CEnT-S chemistry topics in the 2027 syllabus'],
  ['/cent-s-mock', 'CEnT-S mock test online'],
  ['/resources/cent-s-biology-exam-preparation-book-pdf-2027', 'Free sample of the biology book'],
  [store('Chemistry'), 'CEnT-S chemistry theory book in our store (paid)'],
  bundle,
])}`,
  },
  'cent-s-mathematics-exam-preparation-book-pdf-2027': {
    title: 'CEnT-S Mathematics Book PDF 2027: Free Sample | ItaloStudy',
    description: 'Free sample of our CEnT-S mathematics book for 2027: contents of 16 chapters, plus pages on graphs and plane geometry with solved examples and exercises.',
    label: 'CEnT-S maths',
    h1: 'CEnT-S Mathematics Book PDF 2027: Free Sample',
    intro: 'Six free pages from our CEnT-S mathematics theory book: the cover, the contents of all 16 chapters, and one page each on functions and plane geometry. The full book has 115 pages, covers the topics on the CISIA list and is a paid product.',
    html: `<h2>What the free pages teach</h2>
<p><strong>Page 60, solving with a graph.</strong> How many solutions does 2ˣ = 3 − x have? You can’t solve it with algebra, and you don’t need to. One side always goes up, the other always goes down, so they meet at most once. At x = 1 both are 2. The answer is <strong>one</strong>.</p>
<p><strong>Page 47, a circle around a square.</strong> A square has sides of 4. What is the area between it and the circle through its corners? The diagonal is 4√2, so the radius is 2√2 and the circle has area 8π. Take away the square: <strong>8π − 16</strong>.</p>
<p>The page ends with a summary of triangles, polygons and circles and eight exercises with answers.</p>
<h2>Maths in the CEnT-S</h2>
<p>Maths has 15 questions in 30 minutes. With reasoning it is the largest section, and most degrees count it. There is no calculator. There is also no calculus and no trigonometry in the CISIA list, so you can leave derivatives and sine rules for later.</p>
<h2>What is in the full book</h2>
${table(['Unit', 'Topics'], [
  ['Numbers', 'Number sets, divisibility and primes, powers, roots, percentages'],
  ['Algebra', 'Polynomials, equations, inequalities and systems'],
  ['Geometry', 'Plane figures, solids, coordinate geometry'],
  ['Functions', 'Properties, graphs, the elementary functions'],
  ['Exponentials and logarithms', 'Rules, equations'],
  ['Counting and probability', 'Permutations, combinations, probability'],
  ['Statistics', 'Tables, charts, mean, median and mode'],
])}
<p>There is a test after every unit and two timed sections of 15 questions in 30 minutes, like the exam.</p>
<h2>Try these without a calculator</h2>
<ul>
<li>f(x) = 2x − 3 and g(x) = x² + 1. What is f(g(2))? g(2) = 5, so the answer is 7.</li>
<li>Two similar triangles have areas of 20 and 45 cm². What is the ratio of their sides? The areas are 4 : 9, so the sides are 2 : 3.</li>
<li>Can 5, 7 and 13 be the sides of a triangle? No, because 5 + 7 is less than 13.</li>
</ul>
<h2>More maths practice</h2>
${links([
  ['/cent-s-syllabus-2027', 'CEnT-S mathematics syllabus 2027'],
  ['/cent-s-previous-year-papers-pdf', 'CEnT-S sample paper with solved maths questions'],
  ['/resources/cent-s-reasoning-on-texts-and-data-exam-preparation-book-pdf-2027', 'Free sample of the reasoning book'],
  [store('Mathematics'), 'CEnT-S mathematics theory book in our store (paid)'],
  bundle,
])}`,
  },
  'cent-s-physics-exam-preparation-book-pdf-2027': {
    title: 'CEnT-S Physics Book PDF 2027: Free Sample Pages | ItaloStudy',
    description: 'Free sample of our CEnT-S physics book for 2027: contents of 16 chapters, plus pages on accelerated motion and floating bodies with solved examples.',
    label: 'CEnT-S physics',
    h1: 'CEnT-S Physics Book PDF 2027: Free Sample',
    intro: 'Six free pages from our CEnT-S physics theory book. They have the full table of contents, a page on motion with constant acceleration and a page on fluids with six exercises. The complete book has 114 pages and is a paid product.',
    html: `<h2>What the free pages teach</h2>
<p><strong>Page 33, braking distance.</strong> A car at 20 m/s brakes at 5 m/s². How far does it go before it stops? The question has no time in it, so use the equation without time: v² = v₀² + 2aΔx. You get 400 ÷ 10 = <strong>40 m</strong>. At twice the speed it needs four times the distance.</p>
<p><strong>Page 57, Archimedes.</strong> A metal block weighs 27 N in air and 17 N in water. The water carries 10 N. The block is 27 ÷ 10 = 2.7 times as dense as water, so its density is <strong>2700 kg/m³</strong>. That is aluminium.</p>
<h2>Physics in the CEnT-S</h2>
<p>Physics is the shortest section: 5 questions in 10 minutes. One wrong answer has less effect than in maths, but the section can still decide between two people with nearly the same score. Most questions need one formula and one step.</p>
<h2>What is in the full book</h2>
${table(['Unit', 'Chapters'], [
  ['Quantities and measurement', 'Units, graphs, vectors'],
  ['Motion', 'Straight line, circular and relative motion'],
  ['Forces and energy', 'Newton’s laws, work, energy and power'],
  ['Fluids and heat', 'Fluids at rest and in motion, ideal gas, thermodynamics'],
  ['Electricity, magnetism and waves', 'Charge and field, Ohm’s law, magnets, sound and light'],
])}
<p>There are 16 chapters, five unit tests and four timed sections of 5 questions in 10 minutes.</p>
<h2>How much time to give physics</h2>
<p>About one hour in ten, if your degree counts all sections equally. Do motion and forces first. Fluids are next, because three formulas cover most of it: pressure is ρgh, Pascal’s principle and Archimedes’ principle.</p>
<h2>Check yourself</h2>
<ul>
<li>A press has pistons of 5 and 250 cm². You push the small one with 40 N. The large one gives 2000 N.</li>
<li>Wood with a density of 600 kg/m³ floats in water. 40% of it is above the surface.</li>
<li>From rest, with constant acceleration, a body covers 1, 3, 5 and 7 parts of the way in equal times.</li>
</ul>
<h2>More physics practice</h2>
${links([
  ['/cent-s-syllabus-2027', 'CEnT-S physics topics in the 2027 syllabus'],
  ['/cent-s-mock', 'CEnT-S mock test online'],
  ['/resources/cent-s-mathematics-exam-preparation-book-pdf-2027', 'Free sample of the mathematics book'],
  [store('Physics'), 'CEnT-S physics theory book in our store (paid)'],
  bundle,
])}`,
  },
  'cent-s-reading-and-comprehension-exam-preparation-book-pdf-2027': {
    title: 'CEnT-S Reading Comprehension Book PDF: Free Sample | ItaloStudy',
    description: 'Free sample of our CEnT-S reading and comprehension book for 2027: how to find the main idea, words in context, exercises with answers and full contents.',
    label: 'CEnT-S reading',
    h1: 'CEnT-S Reading and Comprehension Book PDF 2027: Free Sample',
    intro: 'Six free pages from the book we wrote for the new CEnT-S reading section. One page shows how to find the main idea of a paragraph, another how to work out a word you don’t know. The full book has 96 pages and is a paid product.',
    html: `<h2>What the free pages teach</h2>
<p><strong>Page 31, the table model.</strong> Think of a paragraph as a table. The main idea is the top, and the details are the legs that hold it up. The example is a text about bicycles in the 1890s. It says they gave ordinary people more freedom than any political reform, and then talks about a clerk, young women and long skirts. Why does the writer mention skirts? Because they are one more leg for the claim about freedom.</p>
<p><strong>Page 24, words in context.</strong> For a vocabulary question, take three steps:</p>
<ul>
<li>Cover the word and guess what should be there.</li>
<li>Choose the option closest to your guess.</li>
<li>Put it in the sentence and read it again.</li>
</ul>
<p>The page has exercises with words such as <em>evasive</em>, <em>garrulous</em> and <em>friable</em>. Try one: “The old professor was garrulous; his students, by contrast, hardly said a word.” The contrast tells you that <em>garrulous</em> means very talkative.</p>
<h2>The section in the test</h2>
<p>Reading and comprehension has 10 questions in 30 minutes and comes first. It was added in November 2026, so older books and mock tests don’t have it. The texts are non-fiction, literary or from newspapers, at B2 level.</p>
<h2>What is in the full book</h2>
<ul>
<li>11 chapters: how reading works, words in context, long sentences, paragraphs, main idea and tone, what is implied, the three text types, question types, common traps and timing</li>
<li>7 short drills, one skill at a time</li>
<li>6 passages with questions: two non-fiction, two literary, two from journalism</li>
<li>One timed section with three passages</li>
<li>Answers with explanations</li>
</ul>
<h2>Who needs it?</h2>
<p>CISIA says you don’t need special preparation. If you read English books and newspapers easily, a sample paper with a timer may be enough. If you often run out of time, or choose the option that sounds right but isn’t in the text, practise this section on its own.</p>
<h2>More reading practice</h2>
${links([
  ['/resources/cent-s-reading-and-comprehension-syllabus-pdf', 'CEnT-S reading and comprehension syllabus, free PDF'],
  ['/cent-s-previous-year-papers-pdf', 'CEnT-S sample paper with a reading section'],
  ['/cent-s-mock', 'CEnT-S mock test online'],
  [store('2027-Reading-and-Comprehension'), 'CEnT-S reading and comprehension book in our store (paid)'],
  bundle,
])}`,
  },
  'cent-s-reasoning-on-texts-and-data-exam-preparation-book-pdf-2027': {
    title: 'CEnT-S Reasoning on Texts and Data PDF: Free Sample | ItaloStudy',
    description: 'Free sample of our CEnT-S reasoning on texts and data book: diagrams for “all” and “some” statements, a grid for logic puzzles, exercises with answers.',
    label: 'CEnT-S reasoning',
    h1: 'CEnT-S Reasoning on Texts and Data Book PDF: Free Sample',
    intro: 'Five free pages from our CEnT-S reasoning book, with two methods you can use at once: circles for “all, some, none” questions and a grid for “who does what” puzzles. The full book has 76 pages and is a paid product.',
    html: `<h2>Method 1: draw circles</h2>
<p>“All the violinists in the orchestra are students. Some students in the orchestra are Spanish.” Does it follow that some violinists are Spanish?</p>
<p>Draw violinists inside students. Now draw the Spanish circle so that it touches students but not violinists. Both sentences are still true and the conclusion is false. So it <strong>doesn’t follow</strong>. What does follow is simpler: some Spanish members are students. One drawing that breaks a conclusion is enough to reject it.</p>
<h2>Method 2: make a grid</h2>
<p>Anna, Bea and Carlo study physics, law and medicine. Anna doesn’t study medicine, Bea doesn’t study law, and Carlo studies physics. Put a tick for Carlo and cross out the rest of his row and column. Bea has only medicine left, and Anna gets law. With three names you can do it in your head. With five you can’t.</p>
<h2>What the section is like</h2>
<p>Reasoning on texts and data has 15 questions in 30 minutes. You don’t need any outside knowledge. It has three kinds of question: logic, reading tables and charts, and small problems with percentages or averages. Most degrees that use the CEnT-S look at it, and two minutes a question is tight.</p>
<h2>What is in the full book</h2>
${table(['Unit', 'Chapters'], [
  ['Logic', 'And, or, not; every and some; if and only if; sets and diagrams'],
  ['Data', 'Tables and charts; what you can and can’t conclude from them'],
  ['Problem solving', 'Estimating, percentages, ratios, averages, setting up an equation'],
])}
<p>There are 10 chapters, a test for each unit and two timed sections of 15 questions. The answers are explained.</p>
<h2>Two exercises from page 28</h2>
<ul>
<li>70% of people like coffee and 50% like tea. What is the smallest share that likes both? 70 + 50 − 100 = <strong>20%</strong>.</li>
<li>“No dentist is a pilot. All pilots are athletes.” Can a dentist be an athlete? <strong>Yes.</strong> Nothing says that only pilots are athletes.</li>
</ul>
<h2>More reasoning practice</h2>
${links([
  ['/cent-s-previous-year-papers-pdf', 'CEnT-S sample paper with solved reasoning questions'],
  ['/resources/cent-s-free-mock-test-pdf', 'Mock test 5: longer argument questions'],
  ['/cent-s-syllabus-2027', 'CEnT-S reasoning topics in the 2027 syllabus'],
  [store('Reasoning-on-Texts-and-Data'), 'CEnT-S reasoning book in our store (paid)'],
  bundle,
])}`,
  },
};
