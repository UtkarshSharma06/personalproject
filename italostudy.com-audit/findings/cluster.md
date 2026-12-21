# Keyword cluster and content gap analysis: italostudy.com

Date: 2026-12-21. Data: 12 WebSearch queries plus a raw-HTML fetch of 165 sitemap URLs (no JavaScript rendering). No paid tools: search volume, difficulty scores and current positions are unmeasured (null). Demand, difficulty and opportunity are qualitative judgments. `keyword_discover.py` returned no keywords (crawl summary holds no page corpus); autocomplete was not used. Competitor sites and cisiaonline.it could not be fetched from this session.

## Priority findings

### [Critical] CEnT-S format contradictions
/cent-s and /cent-s-exam-ultimate-guide say 55Q/110min; /cent-s-exam-pattern-2027 says 50Q/100min with a 'GK' section; /cent-s-for-turkish-students says 60Q/100min; blogs say 65Q/140min from Nov 2026. WebSearch summary of the CISIA announcement (cisiaonline.it/en/news/cent-s-changes-test-structure-and-macro-periods) supports 65/140; page not fetched directly.

Fix: Verify against CISIA, then set one source-of-truth table.

### [Critical] IMAT format contradictions
/imat: Bio 23, Chem 15, Phys/Math 13, LR 5, GK 4. /imat-exam-pattern-2027: Section 1 LR+GK 30, Bio+Chem 23. /imat-score-calculator: GK 12, LR 8, Bio 18, Chem 12, Phys/Math 10.

Fix: Verify against the current MUR decree; fix pattern page and calculator.

### [Critical] PoliTo TIL-I page outdated
polito.it snippet: CISIA tests from 2027/28. Site blog agrees, /til-i-exam-guide-2027 and nav still present TIL.

Fix: 301 to the switch article; note 2026/27 history.

### [Critical] Empty shell pages in sitemap
/, /imat-exam-for-indian-students, /imat-biology-syllabus-2027, /imat-logical-reasoning-guide-2027, /tolc-exam-pattern-2027, /tolc-eligibility-criteria-2027 and most /resources/* return about 5-13 words and no links in raw HTML, with self canonicals. A JavaScript-rendering crawler may see more.

Fix: Server-render them or remove/redirect.

### [High] Primary hubs have no internal links
/cent-s and /imat have 0 inbound raw-HTML links; nav points to the ultimate-guide URLs (81 and 87 inbound). /imat and /imat-exam-ultimate-guide-2027 share an identical title.

Fix: Keep /cent-s and /imat (2,100+ words), 301 the ultimate guides (about 380 words), repoint links.

### [High] Thin spokes
Most *-2027 spokes are 67-200 words including page chrome; TOLC spokes are 67-135.

Fix: Expand the ones with distinct intent; merge the rest into hubs.

### [High] Blog is disconnected
43 of 57 /blog/ posts receive no <a> link from any sitemap page in raw HTML.

Fix: Server-render blog index links and link each post to its hub.

## Keyword opportunities

| Keyword | Cluster | Intent | Demand (inferred) | Difficulty | Opportunity | SERP observed | Action | Target |
|---|---|---|---|---|---|---|---|---|
| cent-s exam | CEnT-S | informational | high | medium | high | CISIA official, university pages, prep-site guides | Fix format to 65Q/140min; keep /cent-s as the only hub | /cent-s |
| cent-s exam pattern 2027 / 65 questions | CEnT-S | informational | medium | low | high | CISIA news, third-party guides updated to 65Q | Rewrite spoke (says 50Q/100min); absorb /blog/cent-s-2027-new-exam-pattern | /cent-s-exam-pattern-2027 |
| cent-s syllabus 2027 | CEnT-S | informational | medium | medium | high | CISIA, guides | Expand (335w), add Reading and comprehension; consolidate blog breakdown | /cent-s-syllabus-2027 |
| cent-s mock test free | CEnT-S | transactional | high | medium | high | CISIA practice area, prep sites with free mocks | One canonical free-mock page on new format | /cent-s-mock |
| cent-s registration / fee / dates 2027 | CEnT-S | informational | medium | medium | medium | CISIA, university pages | Merge registration and fees; publish a dated session table | /cent-s-registration-process-2027 |
| cent-s passing score / minimum score | CEnT-S | informational | medium | low | medium | third-party guides | Expand (147w) with per-university minima and sources | /cent-s-passing-score-explained |
| cent-s vs tolc | CEnT-S | informational | medium | low | high | Medium post, CISIA, prep blogs | New comparison page | new page |
| imat preparation course | IMAT | commercial | high | high | medium | imatbuddy, medicmind, uniadmissions, entermedschool | Build a course/product landing page with proof and price | new page |
| imat past papers | IMAT | transactional | high | high | medium | prep sites with solved archives | Merge the two past-paper pages | /imat-past-papers |
| imat mock test free | IMAT | transactional | high | high | medium | prep sites | One canonical free-mock page | /imat-mock |
| imat cut off by university | IMAT | informational | high | medium | high | thisislocomotive, leapscholar, imatbuddy | One data-table page with 2023-2026 EU/non-EU scores; merge thin trends page | /blog/imat-2026-cut-off-scores-expected-final-by-university |
| imat 2027 (dates, registration) | IMAT | informational | high | high | high | guides, university pages; no 2027 decree date surfaced | Keep one 2027 guide; mark dates as not yet announced | /imat |
| imat syllabus 2027 | IMAT | informational | medium | medium | high | prep sites | Expand (120w) from official decree; fix section counts | /imat-syllabus-2027 |
| how long to prepare for imat | IMAT | informational | medium | low | high | leapscholar, medicmind, blackstone | Expand strategy spoke with 3/6/9-month plans | /imat-preparation-strategy-2027 |
| study medicine in italy in english | Study in Italy | informational | high | high | medium | university pages, medschool.it, aggregators | Medicine-in-Italy bridge page linking IMAT, fees, visa, country pages | new page |
| imat for indian students | Country | informational | medium | medium | high | leapscholar and India agencies | 301 empty shell to /imat-from-india | /imat-from-india |
| english taught medicine universities italy (per-university) | Study in Italy | informational | high | medium | high | university pages, aggregators | Programmatic but data-rich university pages (seats, cutoffs, fees) | new page |
| tolc test english / which tolc do I need | TOLC | informational | medium | medium | medium | CISIA, university pages | Rewrite hub: explain English TOLC-E/I/F were replaced by CEnT-S | /tolc-exam-ultimate-guide-2027 |
| politecnico di torino admission test 2027 | TIL/CEnT-S | informational | medium | medium | high | polito.it, College Council | 301 /til-i-exam-guide-2027 to the PoliTo switch article | /blog/politecnico-di-torino-admission-test-2027 |
| universitaly pre-enrollment 2027 | Study in Italy | informational | high | medium | medium | universitaly, agencies | Merge three competing pages | /universitaly-pre-enrollment-guide |

## Questions (question-mining fallback; inferred from search results, not observed PAA boxes)

| Question | Intent | Funnel | Answered on site | Target | Format |
|---|---|---|---|---|---|
| What is the CEnT-S and how is it different from English TOLC? | informational | awareness | partial | /cent-s | definition + table |
| How many questions and minutes is the CEnT-S in 2027? | informational | consideration | contradictory (50/55/60/65) | /cent-s-exam-pattern-2027 | section table |
| How many times can I take the CEnT-S? | informational | consideration | unverified | /cent-s-registration-process-2027 | short answer |
| How do I register for the CEnT-S and what does it cost? | informational | decision | yes | /cent-s-registration-process-2027 | numbered steps |
| Which test do I need: IMAT, TOLC or CEnT-S? | informational | awareness | partial | /exams | decision table |
| What IMAT score do non-EU students need at each university? | informational | consideration | partial (blog) | /blog/imat-2026-cut-off-scores-expected-final-by-university | table |
| How hard is the IMAT? | informational | awareness | thin | /imat-difficulty-analysis-2027 | data-backed answer |
| How many months do I need to prepare for the IMAT? | informational | consideration | thin | /imat-preparation-strategy-2027 | study-plan table |
| Do I need Italian or IELTS to study medicine in Italy? | informational | awareness | partial | /study-in-italy/without-ielts | short answer + university list |
| Has Politecnico di Torino dropped the TIL? | informational | consideration | yes in blog, contradicted by /til-i-exam-guide-2027 | /blog/politecnico-di-torino-admission-test-2027 | short answer |

## Competitor snapshot

Recurring organic results across the 12 WebSearch queries. Direct page fetches were blocked (domains not in the session's network allowlist), so cells come from search snippets only. medschool.it also appears (enrollment and study-method blog content). On CEnT-S queries, pavaedu.com, eucrack.com and axoprep.com surfaced and already describe the 65-question format.

| Dimension | italostudy.com | thisislocomotive.com | imatbuddy.com | entermedschool.com |
|---|---|---|---|---|
| Landing pages | Broad: CEnT-S, IMAT, TOLC, TIL, Study in Italy, countries | IMAT courses, CEnT-S guide, cut-off pages per year, FAQ | IMAT course, courses index, cut-off/results posts, guides | IMAT course pages, results by year, tips |
| Depth | Many spokes 67-170 words; several 2,000-6,000 word blogs and hubs | Multi-year cut-off archive (2021-2026) | Full IMAT guides; 900+ videos, 5,600+ questions claimed | Free self-study plus paid courses |
| Proof | Third-party Trustpilot page exists; on-page proof not assessed | Trustpilot reviews | Testimonials, purchase guarantee | Trustpilot reviews, claimed admission rate |
| Tools/assets | Mock simulators, score calculator, cutoff estimator, free tests | FAQ, cut-off data; other tools not verified | Past-paper solutions, study planners | Past-question archive, WhatsApp support |
| Pricing clarity | /pricing page with tiers | Not verified | EUR 279 (listed down from 400) | EUR 849 course / 2,099 boot camp (third-party roundup) |
| Schema | Not assessed here (see schema audit) | Not verified | Not verified | Not verified |

## Content gap matrix

| Topic | Gap type | Funnel | Why it matters | Format | Priority | Effort |
|---|---|---|---|---|---|---|
| CEnT-S 2027 format consistency (65Q/140min, Reading section) | accuracy/freshness | consideration | Site states 50, 55, 60 and 65 questions | update all pages + syllabus Reading section | critical | medium |
| IMAT section breakdown consistency | accuracy | consideration | Three different breakdowns across /imat, pattern page and calculator; calculator may mis-score | single sourced table | critical | low |
| PoliTo TIL retirement | outdated | consideration | TIL-I guide still presents TIL as current | 301 + update nav | critical | low |
| University-level pages for English medicine and CEnT-S programmes (seats, cutoffs, fees) | missing topic | decision | Competitors and aggregators hold cutoff-by-university queries | data pages | high | high |
| Multi-year IMAT cutoff archive EU/non-EU | depth | decision | thisislocomotive covers 2021-2026 | sortable table | high | medium |
| CEnT-S vs English TOLC | missing comparison | awareness | Active SERP query; no page | comparison | high | low |
| IMAT video course / prep-course landing page with student proof | commercial | decision | Every IMAT competitor has one | landing page | high | medium |
| Scholarships (DSU, ISEE) and student visa | missing evergreen page | decision | Only a 2026 blog on scholarships; visa link target not in sitemap | evergreen guides | medium | medium |
| Polimi, Bocconi and other university-specific tests | thin coverage | consideration | Only Bocconi blog surfaced | hub row + pages | medium | medium |

## Hub-and-spoke architecture

Rules: each spoke links to and from its pillar; spokes in a group link to each other; CEnT-S, IMAT and Study in Italy pillars cross-link.

**CEnT-S** (pillar `/cent-s`)
- Exam basics: pattern, syllabus, difficulty, passing score + cutoff (merge)
- Apply: registration + fees (merge), dates, eligibility
- Prepare: mock, strategy, books, past papers/practice

**IMAT** (pillar `/imat`)
- Exam basics: pattern + scoring system, syllabus (+ biology, logical reasoning), difficulty
- Apply and admission: registration, dates, eligibility, cutoffs + estimator
- Prepare: past papers, mock, strategy, books, question bank
- Compare: vs NEET, vs CEnT-S

**Study in Italy** (pillar `/study-in-italy-guide-2027`)
- Choose: universities, tuition + scholarships, without IELTS
- Apply: Universitaly pre-enrollment, visa (missing)
- Country: India, Pakistan, Bangladesh, Turkey (CEnT-S hub cross-link)

**TOLC (reduce)** (pillar `/tolc-exam-ultimate-guide-2027`)
- Keep, if Italian-language TOLC is in scope: TOLC types + syllabus, registration + dates, scores/OFA, practice

Current state: hubs are bypassed, most spokes link to only 2-6 pages, and shell pages link to none.

## Cannibalization candidates

Based on titles, URLs and intent; SERP overlap was not computed (Audit Mode). Check Search Console before redirecting.

| Competing URLs | Keep |
|---|---|
| /cent-s + /cent-s-exam-ultimate-guide + /blog/cent-s-exam-2027-complete-guide + /blog/cent-s-exam-2026-complete-guide | /cent-s |
| /imat + /imat-exam-ultimate-guide-2027 + /blog/imat-2027-the-complete-guide + 2026 'ultimate/preparation' blogs | /imat |
| /cent-s-mock + /cent-s-mock-test-free-2027 + /cent-s-free-practice-test | /cent-s-mock (keep the 15-question test only if it targets 'practice questions') |
| /imat-mock + /imat-mock-test-free-2027 + /imat-free-practice-test + /resources/free-imat-mock-test | /imat-mock |
| /imat-past-papers + /imat-previous-year-papers-pdf | /imat-past-papers |
| /imat-vs-neet + /imat-vs-neet-2027 + /blog/imat-vs-neet-which-is-better... | /imat-vs-neet |
| /imat-preparation-books + /imat-best-books-2027 | /imat-preparation-books |
| /best-books-for-cent-s-2026 + -2027 (identical title, both self-canonical) | -2027 |
| /imat-vs-cents-2027 + /blog/imat-vs-cent-s + /tolc-med-vs-imat + /tolc-vs-imat-2027 | /imat-vs-cents-2027 (IMAT vs CEnT-S); one IMAT vs TOLC page |
| /imat-from-india + /imat-exam-for-indian-students | /imat-from-india |
| /blog/imat-2026-exam-date + /blog/IMAT-2026-exam-date | one URL; also reconcile Sept 29 (analysis post) vs Sept 30 |
| /universitaly-pre-enrollment-guide + /study-in-italy/how-to-apply + /blog/Universitaly-pre-enrollment-2026-2027... | /universitaly-pre-enrollment-guide |
| /study-in-italy-guide-2027 + /blog/study-in-italy-2026-international-students-complete-guide + /blog/how-to-study-in-italy... | one guide |
| /blog/til-exam-politecnico-di-torino-2027... + /blog/politecnico-di-torino-admission-test-2027 | the latter |
