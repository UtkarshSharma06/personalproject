# SXO Analysis: italostudy.com (2026-12-21)

## Verdict
Page type is NOT the main problem for the guide queries: italostudy.com publishes guides where guides rank. The main findings, in order:

1. **CRITICAL: contradictory and false exam facts.**
2. **CRITICAL (mock queries): "free mock test" pages contain no test.**
3. **HIGH: one URL, two versions (raw SSR HTML vs React render).**
4. **HIGH: many very thin templated pages.**

None of these is proven to be the cause of the signup drop. No Search Console or GA4 data was available.

## Exam facts (verified on live pages with a Googlebot user agent)
CISIA's current CEnT-S format is 65 questions / 6 sections / 140 min from November 2026 (CISIA news page as reported by WebSearch; the host could not be fetched directly). CISIA's booking-fee guide, via WebSearch, says EUR 55 (page undated).

| URL | What it says |
|---|---|
| /cent-s | 55 q, 110 min, EUR 35 |
| /cent-s-exam-ultimate-guide | 55 q, EUR 35; table gives Physics 10 / Biology 5 (reversed against other pages) |
| /cent-s-exam-pattern-2027 (raw) | 50 q, 100 min, Biology 18 / Chemistry 12 / Maths 10 / Physics 8 / GK 2 |
| /cent-s-mock-test-free-2027 (raw) | 50 q, 100 min |
| /blog/cent-s-exam-2027-complete-guide | 55 q, 110 min, EUR 55 |
| /blog/cent-s-2027-new-exam-pattern | 65 q, 140 min (correct per CISIA) |
| /cent-s-for-turkish-students | "CEnT-S replaced the IMAT as the primary entrance exam for English-taught medical programs"; Biology 18; fee EUR 30-50 |
| /tolc-med-vs-imat | "CEnT-S expected to fully replace IMAT"; "The new exam replacing IMAT" |

The IMAT replacement claim is false per current sources (IMAT remains the English-medicine test). Source of the Turkish page: public/cent-s-for-turkish-students.html line 350.
The React source also has 55-question copy (CentsUltimateGuide, CentsPatternGuide, CentsFreeMockTest, CentsMockLanding with a different subject split) and centsCatalog.ts sells 55-question mocks.
/imat is titled 2027 and labels its syllabus "2027 Official Syllabus", stamped "Last Updated May 2026"; search results indicate 2027 official IMAT details are not yet announced.

## SERP analysis
Source: WebSearch tool (US-only, not google.com, no live SERP features). Types are classified from titles, URLs and the tool's summary.

### "CEnT-S exam 2027 preparation"
Results: pavaedu guide, eucrack book (Product), eucrack blog, **italostudy blog 2027 guide (#4)**, eucrack blog x3, eucrack home, eucrack mock tests (Tool), **italostudy /cent-s (#9)**, thisislocomotive guide. Dominant: long guide/Blog (about 7 of 10). Consensus about 70%. Ranking competitors already describe the 65-question format; both italostudy URLs that rank show 55.

### "IMAT mock test free"
Results: leapscholar, testmocks, blackstonetutors, **italostudy /imat-mock (#4)**, imatmock.com, imatnerd, imatbuddy, wrexaedge (9 returned). Dominant: Tool / mock hub, about 80% (classification from titles). Competitors offer a startable test.

### "study medicine in Italy 2027"
Results: Wikipedia, Mastersportal (ranking list), consultancy and guide pages, university admission pages (UCBM). Dominant: informational guides, about 70%. italostudy not present.

### SERP Features & Question Signals
| Feature | Observation |
|---|---|
| AI Overview | Not observable with this tool |
| Featured Snippet | Not observable |
| People Also Ask | Hidden. Question-mining fallback (live Google PAA box hidden in WebSearch), inferred from result titles: What changed in the 2027 CEnT-S format? How do I book and what does it cost? CEnT-S vs TOLC? Can I study medicine without IMAT? |
| Video / Image packs, Local Pack | Not observable |
| Discussions / Forums | None returned |
| Related Searches | Not observable |
| Turkish query | "CEnT-S sinavi hazirlik..." returned mostly unrelated exam pages plus Lemon Academy and Pava; italostudy's Turkish pages did not appear. Possible low-competition opening |

## Page-type comparison
| Query | italostudy page | SERP type | Severity |
|---|---|---|---|
| CEnT-S preparation | /cent-s, blog guide (Hybrid/Blog) | Guide | ALIGNED (accuracy problem, not type) |
| IMAT mock free | /imat-mock (hub, login to start) | Tool | MEDIUM |
| Free CEnT-S / IMAT mock 2027 | /cent-s-mock-test-free-2027, /imat-mock-test-free-2027 (about 120-125 word stubs) | Tool | CRITICAL |
| Study medicine in Italy | /imat (guide); /study-in-italy-guide-2027 (154 words) | Deep guide | HIGH |
| Brand / "Italian university prep" | / (Landing, 10 words raw, no H1) | Landing | MEDIUM |

The raw stub promises "no login required for basic access" but has no start button or link to a test; the React version of the CEnT-S page likewise shows no start control in source (only related links). CentsMockLanding redirects anonymous users to app.italostudy.com/auth.

## SSR vs rendered
- Googlebot and Chrome user agents received the same size/content on the pages compared (tiny variation on two). No user-agent cloaking was observed. This used a spoofed UA, not Google IPs. middleware.ts serves stubs only to social preview bots.
- But on routes with a React root and module script, createRoot() replaces the SSR body. Google renders JavaScript, so it can see different facts from the raw HTML. Confirmed in source: /cent-s-exam-pattern-2027 raw says 50 q / 100 min; CentsPatternGuide says 55 q / 110 min / EUR 55. Rendered DOM was not captured in a browser.
- Fix: one data source for exam facts, and SSR output that matches the component.

## Thin and templated pages
84 URLs in sitemap-core + sitemap-authority, all 200. Raw HTML word count: 43 have 50-199 words, 9 have under 50 (3 are short legal pages; 6 are the app shell with 0 body words: /, /imat-biology-syllabus-2027, /imat-exam-for-indian-students, /imat-logical-reasoning-guide-2027, /tolc-eligibility-criteria-2027, /tolc-exam-pattern-2027). Word counts include no JS rendering.
The short cluster pages follow one template (intro, 6 bullets, related links) across CEnT-S / IMAT / TOLC and year variants. /best-books-for-cent-s-2026 and -2027 serve the same content, each self-canonical. This resembles scaled or doorway-style content, which spam systems target; that is a judgement, not a confirmed penalty.

## User stories
1. As a CEnT-S applicant (awareness), I want the current format, because a wrong plan wastes a sitting, but sources conflict. Signal: ranking results split between 55 and 65 questions.
2. As an IMAT candidate (consideration), I want to start a timed mock now, because I need a score baseline, but signup walls block me. Signal: "free mock test" titles from imatmock, imatbuddy, leapscholar.
3. As an international would-be medic (awareness), I want routes, dates and costs, because family money and visa timing are at stake, but 2027 dates are provisional. Signal: consultancy and university results for "study medicine in Italy 2027".
4. As a book or mock buyer (decision), I want material matching the new format, because outdated mocks mislead, but product pages still say 55. Signal: eucrack book and mock results.
5. As a Turkish applicant (awareness), I want Turkish-language guidance, but results are off-topic. Signal: Turkish query.

## Persona scores (site journey)
| Persona | Relevance | Clarity | Trust | Action | Total | Rating |
|---|---|---|---|---|---|---|
| Turkish student | 14 | 10 | 4 | 12 | 40 | Needs work (boundary) |
| Indian medical aspirant | 15 | 11 | 9 | 11 | 46 | Needs work |
| Mock-test seeker | 17 | 10 | 10 | 9 | 46 | Needs work |
| CEnT-S applicant (any) | 20 | 14 | 6 | 16 | 56 | Needs work |
| EU student | 16 | 13 | 9 | 15 | 53 | Needs work |

- Turkish (weakest): false IMAT claim on the main Turkish-audience page, which is mostly English; /tr is 76 words. Fix: correct the facts, translate fully, link the Turkish blog guide.
- Indian: /imat-exam-for-indian-students is an empty shell in raw HTML. Fix: server-render NEET comparison, non-EU seats, fees, visa timeline.
- Mock seeker: fix by putting a no-login sample test above the fold, sign-up after the score.
- CEnT-S applicant: publish one canonical 65-question facts block and reuse it everywhere.
- EU student: add an EU-specific route section (ranking, fees, private-university dates); EU-only content was not found on the pages sampled.

Trust context: WebSearch summary of Trustpilot reports TrustScore 4/5 from 49 reviews (other regional views show 94); not fetched directly.

## SXO Gap Score (separate from SEO Health Score)
| Dimension | /cent-s | Homepage | Evidence (/cent-s ; homepage) |
|---|---|---|---|
| Page type /15 | 13 | 9 | guide matches SERP ; landing with no server content |
| Content depth /15 | 8 | 2 | about 2,100 words but outdated ; 10 words |
| UX /15 | 9 | 6 | numbered sections, login CTA ; skeleton until JS |
| Schema /15 | 3 | 10 | no JSON-LD in raw HTML ; WebSite + EducationalOrganization |
| Media /15 | 7 | 2 | 13 images ; none in raw |
| Authority /15 | 6 | 7 | generic editorial byline ; review signals not on page |
| Freshness /10 | 2 | 4 | old format ; 2027 wording only |
| **Total /100** | **48** | **40** | |

## Signup drop (30-40/day to 14-20/day)
- Timing: December 2026 spam update began Dec 8 and is reported complete (sources say Dec 9). Fits, but does not prove causation.
- italostudy still appears for CEnT-S and IMAT mock queries in WebSearch, so there is no sign of full removal there (not Google).
- Confounder: commit 1d26ff8 (2026-12-07) redesigned /pricing with paid plans and courses, one day before the drop. Deploy date not verified.
- Other confounders: season, referrals, signup-flow breakage. Commits Dec 12-17 changed SEO pages after the drop, so today's pages differ from the pre-drop ones.
- Test: in GSC compare clicks by page and query, Nov 24-Dec 7 vs Dec 9-20; in GA4 compare signups by channel and landing page. If organic clicks held and conversion fell, investigate pricing and the signup flow, not SEO.

## Priority actions
1. Correct the IMAT-replacement claims and unify format and fee site-wide after checking CISIA.
2. Make SSR and React output identical for each URL.
3. Ship a real no-login sample mock on the mock URLs, or redirect the stubs to the working hub.
4. Consolidate or noindex the thin cluster pages and the duplicate 2026/2027 pages.
5. Server-render the 6 empty-shell pages.
6. Then deepen the medicine guide and Turkish content. Related: /seo content, /seo schema.

## Limitations
- WebSearch is not a live Google SERP: no rank positions, PAA, AI Overview or packs.
- www.cisiaonline.it was blocked by the network policy; allow it to verify format and fee directly.
- No rendered-DOM or above-the-fold check (curl only). No GSC, GA4 or backlink data.
- Blog and resources sitemaps were not fully crawled.
- Persona and gap scores are judgement calls.
