# Content quality and E-E-A-T: italostudy.com (2026-12-21)

**Content quality: 36/100. E-E-A-T: 31/100. AI citation readiness: 35/100.** Scores are judgement calls on this skill's model, not Google metrics.

## Method and limits
- 165 live sitemap URLs fetched with curl (Googlebot user-agent string); one 308 redirect excluded, 164 analysed. Word counts are raw-HTML text without nav, header, footer and the related-links list. JavaScript was not rendered. Googlebot renders JS, so thin raw HTML does not prove thin indexed content.
- The live HTML came from cache (homepage last-modified 16 Dec), so it may lag the repository.
- The cause of the Dec 8-9 drop is not established by this audit. No Search Console data was available, and the December 2026 spam update could not be independently confirmed.
- Exam facts were checked for internal consistency only, not against CISIA or MUR.

## E-E-A-T
| Factor (weight) | Score | Basis |
|---|---|---|
| Experience (20%) | 35 | No dated, attributable student results or first-hand accounts in the guides. Testimonials are partly hardcoded. |
| Expertise (25%) | 30 | No subject expert or reviewer named; serious factual conflicts. |
| Authoritativeness (25%) | 35 | Company name, team page, LinkedIn and social links exist; no external citations or recognition assessed (no backlink data). |
| Trustworthiness (30%) | 25 | Privacy, terms, refund and contact exist, but the refund text conflicts and claims disagree. |

## 1. Empty pages (critical)
30 of 164 URLs ship an empty `#root`:
- `/`: PAGE_SEO[''] in the router is never served live. Likely cause (inferred): Vercel serves `dist/index.html` from the filesystem before the rewrite.
- `/imat-biology-syllabus-2027`, `/imat-exam-for-indian-students`, `/imat-logical-reasoning-guide-2027`, `/tolc-eligibility-criteria-2027`, `/tolc-exam-pattern-2027`: no PAGE_SEO entry; they carry the homepage title and description.
- All 24 `/resources/*` URLs: metadata only.

## 2. Thin content
- Router: 72 entries, median 95 words (h1 + intro + key points + tables + FAQs); 65 under 300. privacy, terms, refund are 16-25 words.
- Live non-empty: 46 under 150 words, 8 at 150-299. Most exam-cluster pages (CEnT-S, IMAT, TOLC, study-in-italy) are 50-135 words and fail a topical coverage bar as raw HTML. Word count is not itself a ranking factor; the problem is that these pages answer little before JS runs, and AI crawlers generally do not run it.
- Stronger: most blog posts (37 of 57 at or over 1,500 words), static guides (/imat, /cent-s about 1,700; country guides 2,000+).
- The React versions of the cluster pages were not measured.

## 3. Cross-page fact contradictions
| Fact | Conflict |
|---|---|
| CEnT-S Biology/Physics question split | Biology 10, Physics 5 (blogs, /cent-s) vs Biology 5, Physics 10 (SSR ultimate guide and syllabus tables) vs Biology 18 of 50 (/cent-s-exam-pattern-2027) |
| CEnT-S length | 55 questions/110 min vs 50/100 min (/cent-s-exam-pattern-2027, /cent-s-mock-test-free-2027) vs 60/90 min (unrendered HomeAboutCENTS i18n) |
| CEnT-S fee | EUR 35 (/cent-s, registration page) vs EUR 55 (/blog/cisia-test-centres-abroad, /blog/cent-s-preparation-books-mock-tests-2027) |
| TOLC fee | EUR 30 (tolc guide, fee tables) vs EUR 35 (/tolc-registration-2027, blog) |
| IMAT fee | EUR 130 (several blogs) vs EUR 156 (SSR fee tables; some blogs use 156 for tuition) |
| IMAT Biology count | 23 (/imat) vs 18 (/imat-past-papers, /imat-score-calculator, others) vs approx. 15 (blog) |
| IMAT 2026 date | 30 September (/blog/IMAT-2026-exam-date) vs 29 September (/blog/imat-2026-exam-analysis-how-it-went) vs 8-18 September estimate (/blog/imat-2026-exam-date) |
| Student count | 5,000+ vs 12,000+ |
| Refund policy | 7-day full refund (SSR /refund) vs non-refundable (React Refund page) |
| Support email | hello@italostudy.com (router contact) vs info@italostudy.com (legal pages) |

Most of the site says Biology 10 / Physics 5, so the SSR tables look wrong. Verify every row at the official source. The `/cent-s-exam-pattern-2027` cutoffs and score ranges "out of 50" rest on the old format; other pages give targets out of 55.

## 4. Social proof and trust
- Student counts: 5,000+ and 12,000+ (About). Unused i18n strings also say 15,000+, "4.9/5, 2,100+ verified reviews".
- `TrustpilotSection.tsx` (rendered on the homepage): rating 4.5 and "100+" reviews are hardcoded, overriding settings; featured reviews are hardcoded with date strings such as "Just now" and "2 days ago" that never age. Verify they match real Trustpilot entries. One says exam questions came directly from the question bank, which invites a leak or cheating reading.
- A blog page shows "4.2 star Trustpilot".
- "98% satisfaction" is in the router (not served on `/`); "98% pass rate" is in `src/utils/seo-schemas.ts` (JSON-LD added client-side on the home, /it and /tr pages). No source for either. `HeroSection.tsx` with "98% Pass Rate" is not imported.
- `src/pages/Syllabus.tsx` uses pravatar.cc stock avatars beside "5,000+ Students".
- Refund: SSR says "If you are not satisfied within 7 days of purchase, contact us for a full refund"; the React policy says no discretionary refunds. This is a consumer-protection and payment-dispute risk as well as a trust one.
- "Official" is used for ItaloStudy and its pages ("ItaloStudy is the official... study platform"). ItaloStudy is not CISIA or MUR.
- Present: privacy, terms, refund (last updated 1 July 2026), contact with email and 24h response, company legal name. Not seen in the legal pages: registered postal address or company registration number.

## 5. Authors and freshness
- Blogs are signed "ItaloStudy Team"; country guides "ItaloStudy Editorial Team"; `/cent-s`, `/imat` and SSR cluster pages have no byline or date. Team bios give no medical or exam-teaching credentials tied to articles.
- Cluster titles say 2027, but 40 blog URLs/titles still target 2026. Keep dated reports; update or redirect stale evergreen guides. Bumping the year without changing facts adds no freshness.

## 6. AI-generated content signals
- `content_quality.py` sample (16 pages): no filler hits; few AI phrases ("in summary", "state-of-the-art"). Overall 81-99 on substantial pages; 88-92 with `thin-content` on SSR pages; homepage `empty-input`. The script is advisory and does not detect AI or factual error.
- Qualitative risk markers that matter more: many near-template cluster pages, unreviewed contradictions, promises such as "boost your IMAT score by 20+ points", and claimed analytics ("45,000+ mock attempts", unrendered i18n).

## 7. Uniqueness
- Router near-duplicates: best-books 2026/2027 (100%), cent-s-exam-fee/cents-exam-fee (100%), imat past papers pair (87%), universitaly pair (66%), syllabus alias (63%), dates aliases (61%).
- Live: identical title and description on `/imat` and `/imat-exam-ultimate-guide-2027`, and on the two best-books URLs. Overlap over 25% is limited elsewhere (India/international study guides 50%, the two mock pages 48%).
- Cannibalisation: two IMAT 2026 date posts differing only by letter case in the slug (`IMAT-` and `imat-`) with conflicting dates; `/imat-vs-neet` and `-2027`; past-papers pair; universitaly guide and how-to-apply.
- `/blog/IMAT-2026-exam-date` has two canonical tags pointing to different URLs and a concatenated double title. 55 of 57 blog URLs have two H1s.

## 8. Metadata
`metadata_template.py`: 164 pages, templated ratio 0.0, site risk low, no shared CTA. Secondary: brand name inside description on 9 pages, description echoing title on 2. 131 titles exceed 60 characters and 83 descriptions exceed 160. Resource descriptions run from 9 to 281 words. Candidate rows: `fixes/04-titles-and-descriptions.csv`.

## 9. Readability and AI citation
Blogs and static guides use headings, tables and FAQs and are readable. Citation readiness is held back by empty or thin raw HTML, no named author, few source links (not systematically counted), and conflicting facts. No formal readability score was computed.

## Recommendations, in order
1. Fix the refund SSR text.
2. Build one verified exam-facts source (format, fees, dates) and correct all pages.
3. Server-render the homepage and /resources; fix or delist the 5 empty cluster URLs.
4. Remove unsubstantiated stats, "Official", and hardcoded review data.
5. Consolidate duplicates and very thin TOLC/IMAT/CEnT-S variants with 301s into a few deep guides.
6. Add named authors and reviewers, sources to CISIA/MUR, and real update dates.
7. Pull Search Console page and query data for before and after Dec 8 to see which templates lost traffic.
