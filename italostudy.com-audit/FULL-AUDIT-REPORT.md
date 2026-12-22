# italostudy.com — Full SEO Audit Report

**Date:** 2026-12-21  
**Audited URL:** https://italostudy.com  
**Business type:** SaaS / EdTech (Italian university entrance exam preparation)  
**SEO Health Score:** 38 / 100  

| Category | Weight | Score | Status |
|---|---|---|---|
| Technical SEO | 22% | 41 | Fail |
| Content Quality | 23% | 36 | Fail |
| On-Page SEO | 20% | 35 | Fail |
| Schema / Structured Data | 10% | 40 | Partial |
| Performance (CWV) | 10% | 25 | Fail |
| AI Search Readiness | 10% | 49 | At Risk |
| Images | 5% | 45 | At Risk |
| **Weighted Total** | **100%** | **38** | **Fail** |

**E-E-A-T Score:** 31 / 100 (Experience 35, Expertise 30, Authoritativeness 35, Trustworthiness 25)  
**AI Citation Readiness:** 35 / 100  
**GEO Score:** 49 / 100  

---

## Synthesis — PERCEIVE → ANALYZE → VALIDATE → ACT

### PERCEIVE (Observe + Listen)

**External signals:**
- italostudy.com returned in **0 of 7 search queries** tested (brand, category, use-case). The domain is not appearing in organic results, AI Overviews, or any tested assistant surface.
- Competitors (thisislocomotive.com, imatbuddy.com, entermedschool.com, leapscholar.com, medschool.it) dominate all tested SERPs.
- Trustpilot shows 4.1 / 49 reviews — the only confirmed third-party brand mention.
- **No December 2026 spam update exists** in the verified Google update ledger (last verified 2026-11-30). The most recent spam update completed October 8, 2026. The ledger could be stale for December.

**Internal signals:**
- **Homepage is broken.** Cloudflare serves stale HTML (5.2–5.6 days old) that references JS bundles with hashes from a previous build. Those bundles return 404. Users see a skeleton, an error screen, or an infinite reload loop.
- **30 of 164 sitemap URLs serve empty HTML shells** — including the homepage, 5 cluster pages with no PAGE_SEO entry, and 24 /resources/* pages.
- **Exam facts contradict across 10+ dimensions** (CEnT-S format: 50/55/60/65 questions; fee: €35/€55; IMAT biology: 23/18/15; student count: 5,000+/12,000+; refund: 7-day full vs non-refundable).
- **React `createRoot` replaces SSR content** instead of hydrating it. Server-rendered text and client-rendered text show different facts.
- **14 cannibalization groups** where 2–4 URLs compete for the same query.
- **24 blog posts have dual/conflicting canonical tags** (full HTML documents injected into post body content).
- **False claims on live pages:** CEnT-S "replaced IMAT" (it didn't), "unlimited free mocks" (pricing page says 1 free), hardcoded testimonials with fake "Just now" dates.

**User signal:**
- Signups dropped from 30–40/day to 14–20/day starting ~December 9, 2026.
- A pricing page redesign was committed December 7, one day before the drop.

### ANALYZE (Think + Connect)

**Root cause chain:**

1. **The December 7 deploy broke the homepage.** The new build generated JS bundles with new hashes. Cloudflare cached the old HTML with `s-maxage=3600` but served it for 5+ days (possibly Cloudflare's own cache override or a missing `Surrogate-Control` header). Result: every visitor to italostudy.com got a blank page or infinite reload.

2. **The site was already in poor SEO health before the break.** 30 empty pages, contradictory facts, thin content (76 of 165 URLs under 200 words), 14 cannibalization groups, no internal linking to blog posts, and no named authors — all predate December 7.

3. **Google likely cannot render the site correctly.** `createRoot` throws away SSR content and replaces it with potentially different facts. Google sees SSR on first crawl, then JS-rendered content on WRS pass. This content mismatch — while not intentional cloaking — may trigger quality signals.

4. **The site has no entity authority.** Zero search visibility, no Knowledge Panel, no Wikipedia mention, no academic citations, no press coverage. The only entity signal is a Trustpilot profile. AI assistants cannot cite what they cannot find.

**Lateral connections:**
- The fact contradictions are not just an SEO issue — they're a **trust issue**. A student checking CEnT-S format sees different answers on different pages of the same site. This directly harms conversion even when traffic exists.
- The empty /resources/* pages likely had Supabase-fetched content that stopped rendering when the SSR function's database query failed silently.
- The `vite:preloadError` infinite reload loop (unguarded `window.location.reload()` in main.tsx) could be burning through any real traffic that does arrive, inflating bounce rates.

**System dependencies:**
```
Fix homepage cache → Fix empty pages → Fix fact contradictions → Fix cannibalization
         ↓                    ↓                      ↓
   Users can visit    Google can crawl          Content is trustworthy
                                                       ↓
                                              Fix schema + sitemap
                                                       ↓
                                              Build entity authority
```

### VALIDATE (Feel + Accept)

**Signup drop causation: UNPROVEN.** Without GSC impression/click data and GA4 session data, we cannot confirm whether the drop is from:
- (a) Homepage broken → users can't load the page → can't sign up
- (b) Google quality demotion → fewer impressions → fewer clicks
- (c) Seasonal (exam cycle lull in mid-December)
- (d) Some combination

**Falsifiability checks for each recommendation:**

| Recommendation | "How would we know this failed?" |
|---|---|
| Purge Cloudflare cache | `curl -sI italostudy.com` still shows cf-cache-status HIT with age >3600s |
| Fix empty pages | `curl italostudy.com/resources/free-imat-mock-test` still returns <50 words |
| Fix fact contradictions | Automated grep across all files shows >1 value for same fact |
| Consolidate cannibalization | GSC shows same query ranking for 2+ URLs |
| Fix homepage rendering | PageSpeed Insights shows LCP >4s on mobile |
| Build entity authority | Brand search still returns 0 italostudy.com results after 90 days |

### ACT (Create + Grow)

See ACTION-PLAN.md for the full prioritized list.

---

## Critical Findings (Fix Immediately)

### C1. Homepage broken — stale Cloudflare cache serves 404 JS bundles
**Agent:** Technical, Performance, Visual  
**First principle:** OBSERVE-EXTERNAL — the entry point is non-functional  
**Evidence:** `cf-cache-status: HIT`, age 447,000–486,000s (5.2–5.6 days). `main-L2Ce_aua.js` returns 404. `/?nocache=1` serves the current build correctly.  
**Impact:** Every organic visitor, every ad click, every shared link hits a broken page. Signups cannot happen on a page that doesn't load.  
**Fix:** Purge Cloudflare cache immediately. Set `Cache-Control: no-cache` or `s-maxage=0` on HTML responses. Enable Vercel Skew Protection. Guard `vite:preloadError` reload with a sessionStorage counter (max 1 reload).  
**Verify:** `curl -sI https://italostudy.com | grep -i cf-cache` shows MISS or DYNAMIC. Page loads in <3s.  
**Leading indicator:** Real-time signups in Supabase should resume within hours of purge.

### C2. Homepage has no content without JavaScript
**Agent:** Technical, Agentic, Content  
**First principle:** OBSERVE-INTERNAL — Googlebot (and fetch-only agents) see 10 words and 0 links  
**Evidence:** `GET /` returns 200 with an empty `#root`, an `aria-hidden` skeleton, and no `<h1>`, `<main>`, or `<a>` tags. The SSR router has a homepage entry but Vercel serves `dist/index.html` before the rewrite applies.  
**Impact:** Google cannot discover any page from the homepage. AI assistants see nothing to cite.  
**Fix:** Route `/` through the SSR function (fix vercel.json rewrite priority) or prerender the homepage into `dist/index.html` at build time.  
**Verify:** `curl https://italostudy.com | grep '<h1>'` returns a heading.

### C3. Contradictory exam facts across 10+ dimensions
**Agent:** Content, SXO, Cluster, GEO  
**First principle:** THINK — a site that contradicts itself cannot be authoritative  
**Evidence:** See §Fact Contradictions below.  
**Impact:** Google's helpful content system penalizes unreliable information. Students making exam decisions see conflicting data. AI models will not cite contradictory sources.  
**Fix:** Create a single `facts.json` source-of-truth file, verified against CISIA and MUR official sources. Generate all page content from it.  
**Verify:** `grep -r "55 questions\|50 questions\|60 questions" public/ api/ src/` returns only the correct value.

### C4. False claim — "CEnT-S replaced IMAT"
**Agent:** SXO  
**Evidence:** `/cent-s-for-turkish-students` and `/tolc-med-vs-imat` state CEnT-S replaced or will replace IMAT. This is false — both exams coexist.  
**Impact:** Factually incorrect claims on a YMYL-adjacent topic (university admission decisions) are a severe trust signal.  
**Fix:** Rewrite to accurately describe the relationship between CEnT-S and IMAT.

### C5. 30 sitemap URLs serve empty HTML shells
**Agent:** Technical, Content, Sitemap, GEO  
**Evidence:** Homepage, 5 cluster pages (missing PAGE_SEO entries), 24 /resources/* pages.  
**Impact:** Google crawls these, finds nothing, and may classify the entire site as thin/doorway.  
**Fix:** Add PAGE_SEO entries for the 5 missing cluster pages. Server-render resource detail pages or return 404/redirect.

---

## High Findings (Fix Within 1 Week)

### H1. React createRoot replaces SSR content (not hydration)
**Evidence:** `src/main.tsx` uses `createRoot` instead of `hydrateRoot`. Server HTML is thrown away and re-rendered from React state, which may contain different facts.  
**Fix:** Switch to `hydrateRoot` and ensure React components render the same content as SSR.  
**Depends on:** C3 (facts must be consistent first).

### H2. 24 blog posts have dual/conflicting canonical tags
**Evidence:** Full HTML documents (with their own `<head>`, `<title>`, and `<link rel=canonical>`) are injected into blog post body content. 7 have conflicting canonical URLs.  
**Fix:** Strip `<head>` tags and `<h1>` from blog post content in the CMS or at render time.

### H3. 14 cannibalization groups (2–4 URLs per group)
**Evidence:** See §Cannibalization in cluster findings.  
**Fix:** 301-redirect duplicate URLs to the canonical version. Consolidate content.

### H4. 46 pages under 150 words of raw HTML
**Evidence:** 46 non-empty pages in the 1–149 word range including page chrome.  
**Fix:** Expand with substantive unique content or consolidate into hub pages.

### H5. Unverifiable social proof
**Evidence:** "5,000+ students" / "12,000+ students"; "4.5 stars / 100+ reviews" (Trustpilot shows 4.1 / 49); "98% pass rate / 98% satisfaction"; testimonials with hardcoded "Just now" dates.  
**Fix:** Remove or substantiate with dated, verifiable sources.

### H6. No named authors or reviewers
**Evidence:** Blogs signed "ItaloStudy Team". Hub pages have no byline. No author schema.  
**Fix:** Add named author with credentials, sources, and updated date to all YMYL content.

### H7. teaches invalid on EducationalOrganization schema
**Evidence:** `teaches` is not a valid property on EducationalOrganization (domain is CreativeWork/EducationEvent/LearningResource).  
**Fix:** Replace with `knowsAbout`. See `fixes/01-organization-schema.jsonld`.

### H8. Soft 404s on catch-all rewrite patterns
**Evidence:** Unknown paths like `/imat-anything-2027` return 200 with the homepage title and self-canonical.  
**Fix:** Return 404 for unknown paths.

### H9. Weak entity footprint — 0/7 search queries return the domain
**Agent:** GEO  
**Evidence:** Brand search returns only Trustpilot. No category or use-case queries cite italostudy.com.  
**Fix:** Build external signals — Trustpilot responses, LinkedIn company page, Quora/Reddit/YouTube presence, academic partnerships. Long-term effort.

### H10. Doubtster pill overlaps navigation at 1280–1920px
**Agent:** Visual  
**Evidence:** Screenshots show pill covering Store/Contact links on home and pricing.  
**Fix:** Give the pill its own flex space or conditionally position it.

### H11. Pricing columns overlap at 1280/1366px
**Agent:** Visual  
**Evidence:** "Go Premium" column runs under Explorer card.  
**Fix:** Widen columns or stack below 1440px.

---

## Medium Findings (Fix Within 1 Month)

| ID | Finding | Category |
|---|---|---|
| M1 | Mobile homepage LCP 5.1s (lab); no SSR content on / | Performance |
| M2 | CLS 0.486 on /imat-cutoff-trends-2027 mobile | Performance |
| M3 | 68 sitemap URLs orphaned in server HTML (no inbound links) | On-Page |
| M4 | 114 titles over 60 chars, 83 descriptions over 160 chars | On-Page |
| M5 | Homepage hreflang on all SPA pages (should be only /, /it, /tr) | Technical |
| M6 | Blog lastmod in sitemaps differs from JSON-LD dateModified on 23/23 posts | Sitemap |
| M7 | Redirect chain on /imat-dates-2026; internal links to redirects | Technical |
| M8 | Duplicate pages: best-books 2026/2027, /imat vs ultimate guide | On-Page |
| M9 | Product markup for ad products on blog posts, availability hardcoded InStock | Schema |
| M10 | Conflicting EducationalOrganization injected client-side (different description, 98% claim) | Schema |
| M11 | Blog posts serve no Article schema in raw HTML | Schema |
| M12 | BreadcrumbList links to /study-in-italy-complete-guide which soft-404s | Schema |
| M13 | Oversized images (~400KB payment icons, 286KB building, 139KB trust badge) | Images |
| M14 | Small touch targets: 8px carousel dots, 18px Log In, 16px footer links | Visual |
| M15 | No primary CTA in first mobile viewport on /pricing and /cent-s | Visual |
| M16 | Grey #86868B text fails WCAG AA contrast (3.62:1) on /pricing | Visual |
| M17 | /cent-s depends on Tailwind play CDN; duplicate const mobileMenu error | Visual |
| M18 | Named AI-bot groups in robots.txt drop all private-path Disallow rules | Agentic |
| M19 | app.italostudy.com llms.txt contains unsubstantiated claims | Agentic |
| M20 | Icon-only buttons have no accessible name (aria-label missing) | Agentic |
| M21 | Dynamic sitemap hides database errors (returns 200 with index URL only) | Sitemap |

---

## Low / Info Findings

| ID | Finding | Category |
|---|---|---|
| L1 | Cross-file sitemap duplicates (14) | Sitemap |
| L2 | Static lastmod bulk-set to 2026-12-12 | Sitemap |
| L3 | Empty orphan sitemap-qa.xml not in index but on disk | Sitemap |
| L4 | /it, /tr, /courses missing from sitemaps | Sitemap |
| L5 | CSP allows unsafe-inline and unsafe-eval | Security |
| L6 | Declared fonts not loaded or inconsistent | Visual |
| L7 | H1 visually hidden; visible headline is H2 | Visual |
| L8 | No BreadcrumbList on /imat-mock, /cent-s-mock, /resources | Schema |
| L9 | SearchAction target ignores q parameter; sitelinks search box retired Nov 2024 | Schema |
| L10 | FAQPage present site-wide; no Google rich result since May 2026 | Schema |
| L11 | HowTo on universitaly guide; rich result removed Sep 2023 | Schema |
| L12 | No Content-Signal, Markdown delivery, WebMCP, or ARD/ai-catalog (all optional) | Agentic |

---

## Fact Contradictions (Verified from Source Code)

| Fact | Values Found | Pages |
|---|---|---|
| CEnT-S question count | 50, 55, 60, 65 | /cent-s, pattern, ultimate guide, Turkish, blogs |
| CEnT-S duration | 100 min, 110 min, 90 min, 140 min | Various |
| CEnT-S fee | €35, €55, €30-50 | /cent-s, registration, blogs |
| CEnT-S biology/physics split | Bio 10 / Phys 5, Bio 5 / Phys 10, Bio 18 of 50 | blogs, SSR guide, pattern |
| IMAT biology count | 23, 18, ~15 | /imat, past-papers, calculator, blog |
| IMAT fee | €130, €156 | blogs, SSR fee tables |
| IMAT 2026 date | Sep 29, Sep 30, Sep 8-18 | blogs |
| TOLC fee | €30, €35 | guide, registration, blog |
| Student count | 5,000+, 12,000+, 15,000+ | Various |
| Refund policy | 7-day full refund, Non-refundable | SSR /refund vs React Refund |
| Support email | hello@, info@ | Contact vs legal pages |
| CEnT-S / IMAT relationship | "replaced", "will replace", coexist | Turkish, tolc-vs-imat, others |

---

## Signup Drop Analysis

**Timeline:**
- Dec 7: Pricing page redesign committed
- Dec 8-9: Signups drop from 30-40/day to 14-20/day
- Dec 21 (audit): Homepage still broken from stale cache

**Most likely causes (in order of probability):**

1. **Broken homepage** (HIGH confidence) — The deploy likely triggered a cache mismatch. If this happened Dec 7, every visitor since has hit a broken page. This alone explains the ~50% drop.

2. **Google quality signals** (MEDIUM confidence) — The pre-existing issues (30 empty pages, contradictory facts, thin content) may have triggered a gradual quality demotion. No confirmed December spam update, but a core ranking adjustment is always possible.

3. **Seasonal** (LOW confidence) — December is typically lower for exam prep signups, but a 50% overnight drop is too sharp for seasonality.

**To confirm:** Check GSC for impression/click changes. Check GA4 for traffic source breakdown. Check Cloudflare analytics for cache HIT rates over time.

---

## Backlinks

**Status:** INSUFFICIENT DATA. Common Crawl hosts blocked by network policy. Bing Webmaster Tools not configured. No DataForSEO credentials.

**Recommendation:** Check Google Search Console → Links report for domain authority baseline. Do NOT submit a disavow file without evidence.

---

## Keyword Opportunities (Top 20)

| Keyword | Cluster | Intent | Opportunity | Target URL |
|---|---|---|---|---|
| cent-s exam | CEnT-S | Info | High | /cent-s |
| cent-s exam pattern 2027 | CEnT-S | Info | High | /cent-s-exam-pattern-2027 |
| cent-s syllabus 2027 | CEnT-S | Info | High | /cent-s-syllabus-2027 |
| cent-s mock test free | CEnT-S | Transactional | High | /cent-s-mock |
| cent-s vs tolc | CEnT-S | Info | High | NEW comparison page |
| imat preparation course | IMAT | Commercial | Medium | NEW course landing page |
| imat past papers | IMAT | Transactional | Medium | /imat-past-papers |
| imat mock test free | IMAT | Transactional | Medium | /imat-mock |
| imat cut off by university | IMAT | Info | High | Cutoff blog → data table |
| imat 2027 dates | IMAT | Info | High | /imat |
| imat syllabus 2027 | IMAT | Info | High | /imat-syllabus-2027 |
| how long to prepare for imat | IMAT | Info | High | /imat-preparation-strategy-2027 |
| cent-s registration fee 2027 | CEnT-S | Info | Medium | /cent-s-registration-process-2027 |
| cent-s passing score | CEnT-S | Info | Medium | /cent-s-passing-score-explained |
| study medicine italy in english | Study Italy | Info | Medium | NEW bridge page |
| imat for indian students | Country | Info | High | /imat-from-india |
| english medicine universities italy | Study Italy | Info | High | NEW programmatic pages |
| tolc test english | TOLC | Info | Medium | /tolc-exam-ultimate-guide-2027 |
| universitaly pre-enrollment 2027 | Study Italy | Info | Medium | /universitaly-pre-enrollment-guide |
| politecnico torino admission 2027 | TIL/CEnT-S | Info | High | 301 to blog article |

---

## Limitations

- **No rendered DOM testing:** All content analysis is from raw HTML (curl) and source code. Client-rendered content was assessed from source, not from Googlebot's perspective.
- **No Google Search Console data:** Cannot confirm impressions, clicks, manual actions, or indexed page count.
- **No Google Analytics data:** Cannot confirm traffic sources or conversion funnels.
- **No field CWV data:** PSI rate-limited (no API key), CrUX requires API key.
- **Network restrictions:** Common Crawl, social media, Supabase, and many competitor sites blocked by session network policy.
- **Single edge location:** Cloudflare cache state observed from one PoP only.
- **WebSearch ≠ Google:** Search visibility tested via proxy, not live Google SERPs.
- **No Lighthouse Agentic Browsing score:** PSI returned 429.
