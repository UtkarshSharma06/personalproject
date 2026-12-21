# italostudy.com - GEO / AI Search Readiness (tested 2026-12-21, recheck 2027-01-20)

## Score: 49/100 (heuristic checklist, not a citation prediction)
| Dimension | Weight | Score |
|---|---|---|
| Citability | 25% | 45 |
| Structural readability | 20% | 62 |
| Multi-modal | 15% | 35 |
| Authority and brand | 20% | 30 |
| Technical accessibility | 20% | 72 |

## AI crawler access (robots.txt)
| Crawler | Governs | Status |
|---|---|---|
| OAI-SearchBot | ChatGPT Search | Allowed (via `*`, not named) |
| ChatGPT-User | User-triggered fetch | Allowed |
| Claude-SearchBot | Claude search | Allowed (via `*`) |
| PerplexityBot | Perplexity | Allowed |
| Googlebot / Bingbot | Google Search and AI Overviews / Bing and Copilot | Allowed |
| GPTBot, ClaudeBot | Training | Allowed |
| Google-Extended | Gemini/Vertex training and grounding (not Search inclusion) | Allowed |
| Applebot-Extended | Apple training | Allowed (via `*`) |
| CCBot, cohere-ai, anthropic-ai, Bytespider, Mercury | Training/other | Allowed |

- Named groups contain only `Allow: /`, so those bots do not inherit the `*` disallows for /dashboard, /admin, /api/ etc. Repeat the disallows in each group or merge the groups.
- Spoofed user agents (OAI-SearchBot, Claude-SearchBot, PerplexityBot, GPTBot, ChatGPT-User, Googlebot, bingbot) got HTTP 200 on 5 pages. Responses show Cloudflare in front; IP-based bot rules cannot be tested this way, so check the Cloudflare AI-bot settings and logs.
- RSL 1.0: none found (/license.xml, /rsl.xml 404; no robots.txt License line). Optional.

## llms.txt
PRESENT at /llms.txt (200, 3,371 bytes, well formed). The task brief said it was missing; that is wrong. /.well-known/llms.txt and /llms-full.txt are 404 (not required). No Google ranking weight. No prompt-like instructions seen in it.

## Rendering
- Homepage server HTML has an empty `#root` and a skeleton: no H1, no body text. Meta tags and JSON-LD only. Fetchers that do not run JavaScript cannot read the homepage.
- Crawl of 165 unique sitemap URLs (all 200): 33 have under 50 words of body text in server HTML, 76 under 200, 86 under 400. Counting strips nav/header/footer (approximate). Empty ones include /, /imat-biology-syllabus-2027, /imat-logical-reasoning-guide-2027, /imat-exam-for-indian-students, /tolc-exam-pattern-2027, /tolc-eligibility-criteria-2027 and most /resources/* pages.
- 49 of 165 have a table, 73 FAQPage markup, 36 Article/BlogPosting markup. (FAQPage no longer earns Google rich results for most sites; the Q&A text itself is what helps extraction.)

## Citability and structure
Strengths: /imat (~1,750 words) and /cent-s (~1,710 words) are server-rendered, with H2/H3, direct first sentences, tables, and FAQs. These are the best citation candidates. /cent-s-exam-fees and /imat-score-calculator show an editorial byline and date.
Weaknesses:
- Many "guide" pages are 135-200 word templates of bullet "Key Highlights" (/imat-vs-cents-2027 166 words, /imat-syllabus-2027, /cent-s-cutoff-2027, mock-test-free pages, /about). Little to quote.
- /imat and /cent-s have no JSON-LD in the served HTML (no Article, author, dateModified).
- Bylines are "ItaloStudy Editorial Team"; no named expert, few or no outbound links to CISIA/MUR sources beside claims.
- "Status Verified Official" on /cent-s reads as an official endorsement; reword.
- /imat and /imat-exam-ultimate-guide-2027 share an identical title (two competing pages); CEnT-S has a similar overlap.
- Blog post /blog/why-italostudy-best-exam-prep-platform has a title tag stuffed with dozens of keywords and unsupported superlatives ("world's most advanced"). Fix (spam signal).

## Factual contradictions (highest priority: assistants may repeat any version)
| Fact | Versions on site |
|---|---|
| CEnT-S name | "CISIA English Test - Science" (/cent-s); "Centro di Eccellenza Test - Scienze" (/cent-s-exam-fees); "Centro Nazionale Test per lo Studio" (/blog/imat-vs-cent-s) |
| CEnT-S fee | EUR 35 fixed (/cent-s, ultimate guide); EUR 30-50, "confirmed when registration opens" (/cent-s-exam-fees) |
| CEnT-S format | 55 q / 110 min (/cent-s); 50 q / 100 min (/cent-s-mock-test-free-2027); "50-55, 100-110" (/imat-vs-cents-2027); cutoffs "out of 50" (/cent-s-cutoff-2027) |
| IMAT sections | 4 GK, 5 logic, 23 bio, 15 chem, 13 phys/math (/imat); 12, 8, 18, 12, 10 (/imat-score-calculator, so the tool likely gives wrong breakdowns) |
| IMAT administrator | MUR (/imat); "Cambridge Assessment" presented as current (/imat-mock-test-free-2027, /imat-syllabus-2027). Wikipedia says MUR alone since 2023. 20 pages mention Cambridge; review each |
| Free mocks | "Unlimited free mocks" (blog, mock landing pages; 15 pages match) vs /pricing: Explorer = 1 mock, 5 questions/day |
| Student count | "12,000+" (/about); "15,000+ STEM students" (/cent-s) |
| CEnT-S "2027" schedule | /cent-s table headed 2027 lists Nov 2025 - Oct 2026 sessions, all now past |
| Certification | /cent-s, /imat "Last updated May 2026" while titled 2027 |

Verify fee, format and dates against CISIA (cisiaonline.it) and MUR before editing. They were not confirmed against an official source in this audit.

## Search & Entity Grounding Check (WebSearch Proxy)
Not a live assistant snapshot. Results vary by model, session and location; directional only. US-only search tool. It does not show Google AI Overviews, so AI Overview citation is UNTESTED.

| # | Query (type) | appeared | domain_cited | Sources returned | Errors |
|---|---|---|---|---|---|
|1| ItaloStudy (Brand) | yes, via Trustpilot | no | de.trustpilot.com, then unrelated Italian-studies pages | None observed |
|2| "ItaloStudy" review reddit OR trustpilot OR linkedin OR youtube (Brand, supplementary) | yes | no | trustpilot.com, ch.trustpilot.com, unrelated | Review counts differ (49 vs 63) |
|3| CEnT-S exam preparation 2027 (Category) | no | no | cisiaonline.it, pavaedu.com, medium.com, gradding.com, go2tr.com, apps.apple.com | n/a |
|4| IMAT mock test free (Category) | no | no | leapscholar.com, thisislocomotive.com, testmocks.com, medschool.it, meditaliano.vercel.app, practicetestgeeks.com | n/a |
|5| study medicine in Italy entrance exam (Use-case) | no | no | wikipedia.org, unimi.it, uniroma1.it, unicatt.it, unipv.it, unipd.it, hunimed.eu | n/a |
|6| Italian university admission test prep (Category) | no | no | unimi.it, unipd.it, uniroma1.it, unicatt.it, unifi.it, unige.it, cisiaonline.it | n/a |
|7| IMAT vs CEnT-S (Use-case) | no | no | en.wikipedia.org (IMAT), radiotherapy pages (IMRT/VMAT) | n/a |

italostudy.com was returned in 0 of 7 queries. Re-run the same seven on 2027-01-20.

## Off-site entity matrix
Instagram, Facebook, LinkedIn, YouTube, X and Trustpilot pages could not be opened (blocked by this session's network settings), so their contents are unverified.

| Platform | URL | links_to_site | name_match | facts_status | Notes |
|---|---|---|---|---|---|
| Trustpilot | trustpilot.com/review/italostudy.com | domain-keyed | yes | 4.1, 49 (63 on ch page), from search summary | Not in sameAs |
| Instagram | instagram.com/italostudycom | unverified | handle has "com" suffix | unverified | in sameAs |
| Facebook | facebook.com/italostudy | unverified | yes (handle) | unverified | in sameAs |
| LinkedIn | linkedin.com/company/italostudy | unverified | yes | unverified | not surfaced in search |
| YouTube | youtube.com/@italostudy | unverified | yes | unverified | not surfaced in search |
| X | x.com/italostudy | unverified | yes | unverified | not surfaced in search |
| WhatsApp invite | chat.whatsapp.com/... | n/a | n/a | n/a | Not an identity profile; remove from sameAs |
| Wikidata/Wikipedia, Reddit | none surfaced | - | - | - | Absence is from limited search only |

Entity grounding: weak. No independent editorial coverage, directory or forum mention surfaced. Organization JSON-LD lacks legalName (ITALOSTUDY PRIVATE LIMITED, per /about), founder, and Trustpilot in sameAs; address is only "IT" (confirm it matches the company's real registration). Name variants "Italo Study" and "ItaloStudy" are declared.

## Platform readiness (qualitative; no measured scores)
- Google AI Overviews: crawlable; limited by JS-only homepage, shell pages, contradictions, thin entity.
- ChatGPT Search: OAI-SearchBot allowed; homepage and 32 other sitemap URLs give it almost nothing to read.
- Perplexity: allowed; /imat and /cent-s are extractable; no Reddit/YouTube signal found.
- Bing Copilot: Bingbot allowed; same rendering limits. Submit sitemaps in Bing Webmaster Tools and consider IndexNow (status not checked).

## Top 5 changes
1. Fix the contradictions above from one source-of-truth data file, citing CISIA/MUR; correct the IMAT calculator first. Codebase/CMS, 2-4 days.
2. Server-render the homepage and the 33 empty URLs (or noindex/remove from sitemap). Codebase, 2-4 days.
3. Expand or merge the template pages; put a 40-60 word direct answer and a comparison table first (start with IMAT vs CEnT-S); consolidate duplicate hubs. CMS, 1-3 weeks.
4. Add Article + Organization markup to /imat and /cent-s, named author/reviewer with credentials, real dateModified, official source links; enrich Organization and drop WhatsApp from sameAs. Codebase/CMS, 2-3 days.
5. Build independent signals: YouTube explainers linking to the guides, honest Reddit/student-community participation, consistent profiles, relevant directory listings. Off-Site Accounts, ongoing (months).
