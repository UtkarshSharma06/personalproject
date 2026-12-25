# Keyword opportunity and content gaps: store.italostudy.com

WebSearch result summaries (US-only, no live PAA or SERP features visible) used as a question-mining fallback; no volume, difficulty or rank data.

## Limitations
- The crawler was blocked by a local proxy setting (0 pages); analysis uses the fetched homepage, products, bundle, blog, one mock page and sitemap
- Competitor hosts not reachable: store.medschool.it, medschool.it, www.testbusters.it, eucrack.gumroad.com
- Difficulty and opportunity are qualitative judgments
- keyword-discovery.json returned no keywords; autocomplete not used
- Store did not appear in the unrestricted search results; this is not a rank measurement

## Findings
- **Critical: Blog article body is '[object Object]' in server-rendered HTML.** /blog/best-books-for-imat-2027: <p>intro</p><div>[object Object]</div>. The JavaScript-rendered view was not checked. Fix: Serialize the article content to HTML in the SSR template.
- **High: Thin internal linking in server HTML.** Homepage has 0 <a> links; IMAT bundle and blog post link only to home or /products among catalog pages. Fix: Add SSR related-product, category and bundle links.
- **High: Cannibalization risk (inferred, not SERP-measured).** Blog post and IMAT bundle both target 'IMAT books 2027'; 6 CEnT-S mock products share 'CEnT-S mock test'; italostudy.com already has /best-books-for-cent-s-2027, /cent-s-mock and /imat. Fix: One primary URL per keyword. Do not publish a second CEnT-S best-books article on the store; strengthen and interlink with the parent-site page. Keep exam information on italostudy.com or the store, not both.
- **Medium: 'Updated for the 2027 syllabus' claims.** Blog FAQ and product FAQ claim 2027 / latest syllabus alignment; searches found no published MUR IMAT 2027 syllabus. Fix: Say which syllabus version the books follow and state the update policy.
- **Low: Double slash in blog breadcrumb URL.** https://store.italostudy.com//blog/best-books-for-imat-2027 in BreadcrumbList JSON-LD. Fix: Normalize URL joining.

## Keyword opportunities
Search volume, difficulty score and position are unmeasured (null).

| Keyword | Cluster | Intent | Est. difficulty | Opportunity | Action | Target |
|---|---|---|---|---|---|---|
| IMAT books 2027 | IMAT books | commercial | medium | high | Make the bundle page the one commercial target; retarget the blog to comparison intent and link to the bundle | /imat-2027-complete-book-bundle |
| best IMAT preparation books | IMAT books | commercial | medium | high | Fix the blog body, then expand into an honest multi-publisher comparison with a comparison table | /blog/best-books-for-imat-2027 |
| IMAT books PDF | IMAT books | transactional | medium | high | Put PDF format, page counts and a downloadable sample on the bundle page | /imat-2027-complete-book-bundle |
| IMAT preparation material | IMAT books | commercial | medium | medium | Create an IMAT collection page with books by subject | new: /imat-books |
| IMAT biology book | IMAT subjects | transactional | medium | high | Add sample chapter, contents list and syllabus mapping | /imat-2027-biology-book-pdf |
| IMAT chemistry book | IMAT subjects | transactional | low-medium | high | Same template as biology | /imat-2027-chemistry-book-pdf |
| IMAT physics and maths book | IMAT subjects | transactional | low-medium | medium | Same template as biology | /imat-2027-physics-mathematics-book-pdf |
| IMAT logical reasoning book | IMAT subjects | transactional | low-medium | high | Explain how it covers the post-2024 logic style; show sample questions | /imat-2027-logical-reasoning-problem-solving-book-pdf |
| IMAT mock test PDF | IMAT practice | transactional | medium | medium | No IMAT mock product seen in catalog titles; publish a free sample set first, consider a paid pack | new: /blog/free-imat-practice-questions |
| IMAT past papers with answers | IMAT practice | informational | high | medium | Guide to official past papers with a note on format changes; link to book pages | new: /blog/imat-past-papers-guide |
| IMAT syllabus PDF 2027 | IMAT info | informational | medium-high | high | Publish a syllabus tracker: 2026 topics now, 2027 update when the MUR annex is released | new: /blog/imat-2027-syllabus |
| how to prepare for IMAT | IMAT info | informational | high | medium | Study plan that maps weeks to book chapters | new: /blog/imat-study-plan |
| study medicine in Italy books | IMAT books | commercial | low-medium | medium | Cover on the IMAT collection page; do not make a separate page | new: /imat-books |
| CEnT-S mock test | CEnT-S mocks | transactional | medium | high | One collection page comparing the 6 mock products; link a free mock | new: /cent-s-mock-tests |
| CEnT-S mock test PDF | CEnT-S mocks | transactional | low | high | Target on the collection page and the 20-mock bundle | /cent-s-ultimate-20-mock-test-bundle-2027 |
| CEnT-S study material | CEnT-S books | commercial | low | high | Collection page for theory books plus mocks | new: /cent-s-study-material |
| CEnT-S preparation book | CEnT-S books | transactional | low | high | Strengthen bundle title, sample pages, contents | /cent-s-2027-complete-theory-book-bundle |
| CEnT-S biology book | CEnT-S books | transactional | low | medium | Sample chapter and syllabus mapping | /ItaloStudy-CEnT-S-Biology-Theory-Textbook |
| CEnT-S mathematics book | CEnT-S books | transactional | low | medium | Sample chapter and syllabus mapping | /ItaloStudy-CEnT-S-Mathematics-Theory-Textbook |
| CEnT-S reasoning on texts and data | CEnT-S books | informational | low | medium | Free question walkthrough linking to the textbook | /ItaloStudy-CEnT-S-Reasoning-on-Texts-and-Data-Theory-Textbook |
| CEnT-S vs IMAT | Decision | informational | medium | high | Comparison guide that routes medicine applicants to IMAT products and science applicants to CEnT-S | new: /blog/cent-s-vs-imat |

## Questions (question-mining fallback, not live PAA)
'autocomplete_or_forum' here means drawn from search-result titles and summaries.

| Question | Source type | Intent | Funnel | Answered on site | Target | Format |
|---|---|---|---|---|---|---|
| What are the best books for IMAT 2027? | autocomplete_or_forum | commercial | consideration | partial (FAQ schema only; visible article body is broken) | /blog/best-books-for-imat-2027 | comparison table |
| Are high school or A-level books enough for the IMAT? | autocomplete_or_forum | informational | consideration | unverified | new: /blog/imat-study-plan | short answer + table |
| Is there a free IMAT biology book? | inferred_question | commercial | consideration | unverified | /imat-2027-biology-book-pdf | sample download |
| Where can I get IMAT past papers with answers? | autocomplete_or_forum | informational | awareness | no page seen in sitemap | new: /blog/imat-past-papers-guide | link list |
| When is the IMAT 2027 syllabus released? | inferred_question | informational | awareness | no page seen in sitemap | new: /blog/imat-2027-syllabus | dated short answer |
| Are these books aligned with the official syllabus? | inferred_question | commercial | decision | yes on the bundle page; 2027 claim needs care | /imat-2027-complete-book-bundle | FAQ |
| What is the difference between CEnT-S and IMAT? | autocomplete_or_forum | informational | awareness | no page seen in sitemap | new: /blog/cent-s-vs-imat | comparison table |
| Is there an official CEnT-S simulation or mock test? | autocomplete_or_forum | informational | consideration | no page seen in sitemap | new: /cent-s-mock-tests | steps list |
| How many CEnT-S mock tests should I take? | inferred_question | commercial | decision | unverified | new: /cent-s-mock-tests | short answer + pack table |
| Which CEnT-S mock pack should I buy (Pulse, International or Mock Ladder)? | inferred_question | commercial | decision | no comparison seen | new: /cent-s-mock-tests | comparison table |
| How do I access the PDF after buying? | inferred_question | transactional | decision | yes | /imat-2027-complete-book-bundle | FAQ |

## Competitor snapshot
Sellers that recurred on the organic results of the IMAT book and CEnT-S book queries. Competitor domains could not be fetched (not reachable from this session), so cells come from search-result summaries only.

| Dimension | ItaloStudy Store (target) | Medschool.it / Testbusters | EuCrack Study Abroad | UniAdmissions (Ultimate IMAT Collection) |
|---|---|---|---|---|
| landing pages | 19 products listed; 6 IMAT and 13 CEnT-S URLs in sitemap; 1 blog post | Book pages, store, several IMAT guides | Gumroad plus retailer listings (B&N, Booktopia, Indigo) | Retailer listings |
| depth | IMAT bundle: 543 pages, 1,016 questions | Theory, exercise and mock books; eBook and paperback | CEnT-S: 600+ questions, 2 mocks | 5-in-1 paperback; edition may be old |
| proof | No reviews, author or reviewer credentials seen in fetched pages | not verified | Retail distribution; reviews not verified | ISBN, wide retail distribution |
| schema | OnlineStore, Product, Offer, FAQPage, BreadcrumbList, Article | not verified | not verified | not verified |
| free tools/assets | Blog claims a free sample; no sample link in server HTML. Parent site offers a CEnT-S mock simulator | Blog guides and past-paper list | not verified | not verified |
| pricing clarity | Clear; IMAT bundle EUR 49 (was 60), singles EUR 12 (was 39) | IMAT Essential theory ebook EUR 29.90 (snippet) | CEnT-S ebook USD 39.99 at B&N (snippet) | USD 49.99 paperback at B&N (snippet) |

## Content gap matrix
| Topic | Type | Funnel | Why it matters | Format | Priority | Effort |
|---|---|---|---|---|---|---|
| Blog article body renders as [object Object] in server HTML | technical/content | consideration | Non-JS crawlers see no article; the only content asset is effectively empty to them | Fix SSR serializer | critical | low |
| Homepage has no server-rendered body or links; product pages link to no sibling products | internal linking | decision | Weak discovery and authority flow between products | SSR body plus related-product links | critical | medium |
| Free sample chapters per book | trial asset | decision | No sample link visible; competitors and free books set the expectation | Gated or ungated PDF preview | high | low |
| CEnT-S mock tests collection and pack comparison | collection page | decision | Six overlapping mock products with no single target | Collection page with table | high | medium |
| CEnT-S study material and IMAT books collections | collection page | decision | Only ?cat= filter URLs exist for categories | Clean category URLs with copy | high | medium |
| CEnT-S vs IMAT | comparison | awareness | Audience confusion decides which product line they need | Guide with table | high | low |
| IMAT 2027 syllabus tracker | information | awareness | No 2027 PDF found in results; early page can be updated on release | Dated guide | high | low |
| Reviews, author and reviewer credentials, sample solutions | trust/E-E-A-T | decision | None seen on fetched pages | Product page blocks; real reviews only | high | medium |
| Third-party alternatives comparison for IMAT books | comparison | consideration | The current post lists only own books under a 'best books' title | Honest comparison table | medium | medium |
| IMAT free practice questions and past-paper guide | lead magnet | awareness | Demand served by IMAT Buddy, Medschool.it and others | Blog plus download | medium | medium |
| IMAT and CEnT-S study plans | guide | consideration | Bridges information queries to chapters and mocks | Week-by-week plan | medium | medium |

## Hub and spoke
Proposed from intent, not from SERP overlap scoring.
- Pillar `new: /imat-books`: spokes /blog/best-books-for-imat-2027, new: /blog/imat-2027-syllabus, new: /blog/imat-study-plan, new: /blog/imat-past-papers-guide; 6 IMAT pages
- Pillar `new: /cent-s-study-material`: spokes new: /cent-s-mock-tests, new: /blog/cent-s-vs-imat, new: /blog/cent-s-study-plan; theory books and mock packs
- Linking: Each spoke links to and from its pillar, to at least one sibling and to the matching product; CEnT-S vs IMAT links both pillars.
