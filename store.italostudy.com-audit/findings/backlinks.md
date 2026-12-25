# Backlink findings: store.italostudy.com (2026-12-25)

## Summary
- Tier 0. No Bing or DataForSEO data.
- **Backlink Health Score: Not assessed (INSUFFICIENT DATA).** 0 of 7 scoring factors have data.
- **Common Crawl: not assessed.** The session network policy rejected data.commoncrawl.org and index.commoncrawl.org (HTTP 403). This says nothing about whether the domain is in Common Crawl or has backlinks.

## Source coverage
| Source | Result |
|--------|--------|
| Common Crawl (store, parent, app) | Failed: host blocked |
| Bing Webmaster | No API key |
| DataForSEO | Not provided |
| Link verifier | Failed: SSRF guard refuses the session's local proxy (1 URL tried) |
| Raw HTML parse, italostudy.com sitemap | 88 of 88 URLs returned 200 |
| Raw HTML parse, store (orchestrator cache) | Products, one product, blog page |
| Local repository source | Searched for store links |

## Requested metrics
| Metric | Status |
|--------|--------|
| Referring domains (store) | Not assessed |
| External anchor text distribution | Not assessed |
| External link quality / toxicity | Not assessed |
| Comparison with italostudy.com backlinks | Not assessed |
| Cross-domain linking italostudy.com to store | Assessed (below) |

No disavow action can be recommended without link data.

## italostudy.com to store (Parsed raw HTML, 0.95)
| Metric | Value | Rating |
|--------|-------|--------|
| Sitemap URLs with a store link in raw HTML | 31 of 88 (24 distinct canonicals) | Warn |
| Links | 91 (85 on 29 indexable pages) | Pass |
| Links to the store homepage | 91 of 91 | Fail |
| Links to a product page | 0 | Fail |
| Anchor "Store" | 60 (66%) | Warn |
| Anchor "Marketplace" | 31 (34%) | Warn |
| rel nofollow/sponsored | 0 (57 no rel, 34 noopener) | Pass |

This is the distribution of links from the parent only, not the backlink profile.

**JavaScript limitation.** 56 URLs return the same-sized (15,574 bytes) app shell; the homepage copy inspected has no `<a>` tags. These include /, /blog, /pricing and /best-books-for-cent-s-2027. Their rendered links were not observed. The repository source has store links in the navbar and footer components, and product deep links in components such as `src/pages/exams/cents-authority/CentsBooks.tsx`, `src/pages/BlogPost.tsx` and `src/components/pricing/PricingHubEmbed.tsx`. So rendered pages probably link more, including to products (inference from source, not verified live).

### Linking pages
| Path | Links | Robots |
|------|-------|--------|
| /cent-s | 3 |  |
| /cent-s-exam-fees | 3 |  |
| /cent-s-exam-preparation-book-pdf-free-download | 3 |  |
| /cent-s-exam-ultimate-guide | 3 |  |
| /cent-s-for-turkish-students | 3 |  |
| /cent-s-free-practice-test | 3 |  |
| /cent-s-mock | 3 |  |
| /imat | 3 |  |
| /imat-best-books-2027 | 3 |  |
| /imat-cutoff-estimator | 3 |  |
| /imat-exam-ultimate-guide-2027 | 3 |  |
| /imat-free-practice-test | 3 |  |
| /imat-from-india | 3 |  |
| /imat-mock | 3 |  |
| /imat-past-papers | 3 |  |
| /imat-preparation-books | 3 |  |
| /imat-previous-year-papers-pdf | 3 |  |
| /imat-question-bank | 3 |  |
| /imat-score-calculator | 3 |  |
| /imat-scoring-system | 3 |  |
| /imat-vs-neet | 3 |  |
| /imat-vs-neet-2027 | 3 |  |
| /method | 1 |  |
| /resources | 3 |  |
| /roadmap | 3 | noindex |
| /status | 3 |  |
| /study-medicine-italy-from-bangladesh | 3 |  |
| /study-medicine-italy-from-pakistan | 3 |  |
| /tolc-med-vs-imat | 3 |  |
| /universitaly-pre-enrollment-guide | 3 |  |
| /updates | 3 | noindex |

## Store to italostudy.com (Parsed cached raw HTML, 0.95; 3 pages only)
| Store page | Links to parent |
|------------|-----------------|
| Products | 6: homepage (anchor "ItaloStudy Free Mock Simulator"), /best-books-for-cent-s-2027, refund, privacy, terms, contact |
| IMAT bundle product | 4: refund, privacy, terms, contact |
| Blog page (blog-imat-books) | 4: refund, privacy, terms, contact |

- The store homepage raw HTML is an empty app root with no `<a>` tags. Its JSON-LD declares italostudy.com as `parentOrganization` and in `sameAs`.
- None of these three pages links to app.italostudy.com. app.italostudy.com was not otherwise assessed.

## Recommendations
| Priority | Action |
|----------|--------|
| High | Get external link data: allow data.commoncrawl.org and index.commoncrawl.org and rerun, or export the Links report from Google Search Console. Common Crawl gives domain-level rank and presence signals only, not anchors or toxicity. |
| High | Add contextual product links with descriptive anchors: /imat-preparation-books and /imat to /imat-2027-complete-book-bundle; /cent-s-exam-preparation-book-pdf-free-download to /cent-s-2027-complete-theory-book-bundle; /cent-s-mock to /cent-s-ultimate-20-mock-test-bundle-2027. |
| Medium | Put navigation and product links into the raw HTML of the shell pages, for crawlers that do not run JavaScript. |
| Medium | On store product and blog pages, link to the matching parent guide. |
| Low | Check that the anchor "ItaloStudy Free Mock Simulator" should point to the parent homepage. |

Links between your own subdomains help discovery but are not independent endorsements; they do not replace third-party backlinks.
