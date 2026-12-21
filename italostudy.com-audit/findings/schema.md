# Schema audit: italostudy.com

Method: raw HTML fetched with curl (18 pages) plus source review. No browser rendering, so client-side schema is judged from source. No Google or Schema.org validator was run.

## Detected (live raw HTML)
No Microdata or RDFa on the sampled pages.

| Page | JSON-LD |
|---|---|
| / | WebSite, EducationalOrganization+OnlineBusiness |
| /about, /blog, /courses, /exams, /it, /best-books-for-cent-s-2026, /cent-s-exam-ultimate-guide, /pricing | the two above + BreadcrumbList (FAQPage on guide and pricing) |
| /blog/cent-s-exam-2026-complete-guide | the two above + FAQPage |
| /imat-scoring-system, /imat-past-papers, /study-medicine-italy-from-pakistan | Article, FAQPage, BreadcrumbList |
| /method | Article |
| /imat-mock, /cent-s-mock | FAQPage |
| /resources | none |

## Validation
| Block | Result |
|---|---|
| WebSite (index.html) | Pass (syntax, context, absolute URLs); SearchAction non-functional (S10) |
| Organization (index.html) | Fail on `teaches` (S1); otherwise pass. No rating markup present |
| Router BreadcrumbList | Pass. Names are long H1 strings; short labels preferred |
| Router FAQPage | Pass, Info only |
| Static Article | Pass with missing recommended fields (S9) |

## static-seo-router.js
Yes, it adds per-page schema: a two-level BreadcrumbList for every PAGE_SEO key (and `/courses/:slug`), plus FAQPage when the entry has `faqs`. It adds no Course, Article or Product. Unmatched routes get none. Live `/` shows no router breadcrumb, which is fine for a homepage. Deeper paths get two levels only.

## Recommendations on types
- BreadcrumbList: already widespread; fill the gaps (S7).
- Course: exists on the four exam guides via getCourseSchema (client-side only). Those nodes describe guide pages, price 0, instructor is an Organization (schema.org expects a Person for `instructor`; drop it) and courseWorkload is missing. Put Course markup on real `/courses/:slug` pages from database values, server-rendered. Course info rich results were retired in June 2025; only the Course list feature is relevant (check current Google docs). No Course .jsonld was generated because course facts could not be verified.
- FAQPage: no new additions for SERP benefit; do not remove existing.
- AggregateRating/Review: do not add. None present in api, src, public or index.html.

## Findings
| ID | Severity | Finding | Location | Fix |
|---|---|---|---|---|
| S1 | High | teaches is not a valid property on EducationalOrganization/OnlineBusiness (domain is CreativeWork, EducationEvent, LearningResource) | index.html block 2; src/utils/seo-schemas.ts | Use knowsAbout (fixes/01) |
| S2 | High | Course list markup on /courses is malformed: offers is not a ListItem property and there is no Course item | src/pages/Courses.tsx (source; client-rendered) | ListItem > item: Course with name, description, provider (and Offer). Course list needs at least 3 courses |
| S3 | Medium | Second, conflicting EducationalOrganization injected client-side (different description and url, no @id, 98% pass rate claim). The static router says 98% satisfaction | src/utils/seo-schemas.ts used by Index, IndexItaly, IndexTurkey | Remove the client copy or share one @id and verified text; substantiate or remove the 98% claim |
| S4 | Medium | BreadcrumbList on static guides links to /study-in-italy-complete-guide, which returns 200 with the homepage title (no route found) | public/study-medicine-italy-from-pakistan.html and others | Point to https://italostudy.com/study-in-italy-guide-2027 |
| S5 | Medium | Product markup for ad products on blog posts, availability hardcoded InStock | src/pages/BlogPost.tsx | Remove; keep Product markup on the store product pages |
| S6 | Medium | Blog posts serve no Article or BreadcrumbList in raw HTML (FAQPage only) | api/blog-post-dynamic.js; tested /blog/cent-s-exam-2026-complete-guide | Server-render the same Article and BreadcrumbList as BlogPost.tsx, and de-duplicate on hydration |
| S7 | Low | No BreadcrumbList on /imat-mock, /cent-s-mock, /resources | live raw HTML | fixes/03-05 |
| S8 | Low | Expected CollectionPage/ItemList missing from live /resources, /imat-mock, /cent-s-mock raw HTML although the SSR code adds it when rows exist. Cause unverified | api/resources-ssr.js, api/imat-mock-ssr.js, api/cent-s-mock-ssr.js | Check Vercel function logs and the Supabase query results |
| S9 | Low | Article on 11 static pages lacks image; method.html lacks datePublished and dateModified | public/*.html | Add a real page image and real dates |
| S10 | Info | SearchAction target returns 200 but ignores q; /resources?q=imat is the same size as /resources and resources.html never reads the URL query. Google retired the sitelinks search box in November 2024 | index.html block 1 | Remove potentialAction (fixes/02), or make resources.html read ?q= if wanted for other consumers |
| S11 | Info | FAQPage present (static router, 19 static pages, blog, React pages). No Google rich result since May 7, 2026 | site-wide | Keep; add no new FAQPage for SERP purposes |
| S12 | Info | HowTo on universitaly-pre-enrollment-guide; rich result removed September 2023 | public/universitaly-pre-enrollment-guide.html | No SERP effect; optional cleanup |
| S13 | Info | Pricing Product/AggregateOffer is client-only, geo-priced with hardcoded fallbacks, no image, and can mix currencies in one AggregateOffer | src/pages/Pricing.tsx | Verify the rendered output in the Rich Results Test; use one currency |

## TO CONFIRM
- Legal entity name: seo-schemas.ts says ITALOSTUDY PRIVATE LIMITED
- Registered address: index.html declares addressCountry IT; omitted from fix until confirmed
- 98% pass rate / 98% satisfaction and 5,000+ students
- 100+ mocks and 50,000+ questions (carried from existing markup, not independently verified)
- sameAs profile ownership (external hosts not fetched)
- Founding date, founder names, phone
- Course titles, descriptions, prices and workload for Course markup (database unreachable from this environment)

## Implementation
- fixes/01 and 02 replace the two blocks in index.html. 01 also drops the WhatsApp invite from sameAs (not an identity profile) and addressCountry (unconfirmed).
- fixes/03-05 go in public/imat-mock.html, public/cent-s-mock.html, public/resources.html.
- Paste each file inside `<script type="application/ld+json">`.
