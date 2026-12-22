# italostudy.com — SEO Action Plan

**Date:** 2026-12-21  
**SEO Health Score:** 38 / 100  
**Goal:** Restore signups to 30+/day, then grow to 50+/day  

---

## Quick Wins (Do This Week — Hours, Not Days)

### 1. PURGE CLOUDFLARE CACHE & FIX HTML CACHING
**Surface:** Infrastructure  
**Effort:** 30 minutes  
**Unblocks:** Everything — the site doesn't work right now  
**Depends on:** Nothing  

**Steps:**
1. Purge everything in Cloudflare dashboard (or API: `cf.purge_cache(purge_everything=True)`)
2. In vercel.json, change the homepage `s-maxage=3600` to `s-maxage=0, must-revalidate` for all HTML responses
3. Enable Vercel Skew Protection (Settings → Deployment Protection → Skew Protection)
4. Configure Cloudflare Page Rule: `italostudy.com/*.html` → Cache Level: Bypass
5. After next deploy, verify: `curl -sI https://italostudy.com | grep cf-cache` shows MISS or DYNAMIC

**Verify:** Page loads in browser. `/?nocache` and `/` show the same content.  
**Leading indicator:** Real-time Supabase signups resume within hours.  
**30-day recheck:** Cloudflare cache hit rate on HTML stays at 0%.

### 2. GUARD THE INFINITE RELOAD LOOP
**Surface:** Codebase (`src/main.tsx`)  
**Effort:** 15 minutes  
**Unblocks:** Users who hit stale cache can still browse after 1 reload  

**Steps:**
Add a sessionStorage guard around the `vite:preloadError` handler:
```js
window.addEventListener('vite:preloadError', () => {
  const key = 'vite-reload-count';
  const count = Number(sessionStorage.getItem(key) || 0);
  if (count < 1) {
    sessionStorage.setItem(key, String(count + 1));
    window.location.reload();
  }
});
```

**Verify:** Trigger a preload error; page reloads once, not infinitely.

### 3. FIX HOMEPAGE SSR — ROUTE / THROUGH THE SSR FUNCTION
**Surface:** Vercel config (`vercel.json`)  
**Effort:** 1 hour  
**Unblocks:** Google can crawl the homepage; AI agents see content  
**Depends on:** #1  

**Steps:**
1. In vercel.json, ensure the `/` → `/api/static-seo-router` rewrite has higher priority than the catch-all
2. OR: prerender the homepage hero, exam hubs, pricing CTA, and resource links into `dist/index.html` at build time
3. The SSR router already has a homepage entry — make sure it's served

**Verify:** `curl https://italostudy.com | grep '<h1>'` returns a heading. Word count >200.  
**Leading indicator:** GSC "Pages" report shows / as indexed with content.

### 4. ADD PAGE_SEO ENTRIES FOR 5 MISSING CLUSTER PAGES
**Surface:** Codebase (`api/static-seo-router.js`)  
**Effort:** 1 hour  
**Unblocks:** 5 sitemap URLs stop being empty shells  

**Missing entries:**
- `/imat-biology-syllabus-2027`
- `/imat-logical-reasoning-guide-2027`
- `/tolc-exam-pattern-2027`
- `/tolc-eligibility-criteria-2027`
- `/imat-exam-for-indian-students` (or 301 → `/imat-from-india`)

**Verify:** `curl <url> | wc -w` returns >150 for each.

### 5. FIX THE REFUND POLICY CONTRADICTION
**Surface:** Codebase  
**Effort:** 30 minutes  

**The problem:** SSR `/refund` promises "7-day full refund". React `Refund.tsx` says "purchases are final and non-refundable."  
**Fix:** Decide the real policy. Update both to match.

---

## Strategic Investments (1–4 Weeks)

### 6. CREATE A SINGLE FACTS SOURCE-OF-TRUTH
**Surface:** Codebase  
**Effort:** 1 day  
**Unblocks:** #7, #8, #10 — every content fix depends on knowing the correct facts  

**Steps:**
1. Create `src/data/exam-facts.json` with verified data from CISIA and MUR official sources
2. Fields: exam name, full name, question count, duration, sections with question counts, fee (EUR), dates, administrator, scoring
3. All SSR templates, React components, and blog generators read from this file
4. CI test: compare rendered pages against facts.json; fail on mismatch

**TO CONFIRM against official sources:**
- CEnT-S 2027: 65 questions / 140 min (from CISIA announcement — verify)
- CEnT-S fee: €35 or €55 (check cisiaonline.it)
- CEnT-S sections: needs Reading and Comprehension section
- IMAT 2027: section breakdown from MUR decree (not yet published?)
- TOLC fee: €30 or €35

**Verify:** `grep -r "55 questions\|50 questions\|60 questions" public/ api/ src/` returns 0 results.  
**Leading indicator:** New blog posts automatically use correct facts.

### 7. FIX CONTENT CONTRADICTIONS ACROSS ALL PAGES
**Surface:** Codebase (api/static-seo-router.js, public/*.html, src/pages/*)  
**Effort:** 2–3 days  
**Depends on:** #6  

Apply the verified facts from facts.json to every page. See §Fact Contradictions in FULL-AUDIT-REPORT.md for the complete list.

### 8. CONSOLIDATE CANNIBALIZATION (14 GROUPS)
**Surface:** Codebase + vercel.json (301 redirects)  
**Effort:** 2 days  
**Depends on:** #6, #7  

For each group, keep the strongest URL and 301-redirect the rest:

| Keep | Redirect |
|---|---|
| /cent-s | /cent-s-exam-ultimate-guide, /blog/cent-s-exam-2027-complete-guide |
| /imat | /imat-exam-ultimate-guide-2027, /blog/imat-2027-the-complete-guide |
| /cent-s-mock | /cent-s-mock-test-free-2027, /cent-s-free-practice-test |
| /imat-mock | /imat-mock-test-free-2027, /imat-free-practice-test, /resources/free-imat-mock-test |
| /imat-past-papers | /imat-previous-year-papers-pdf |
| /imat-vs-neet | /imat-vs-neet-2027, /blog/imat-vs-neet... |
| /imat-preparation-books | /imat-best-books-2027 |
| /best-books-for-cent-s-2027 | /best-books-for-cent-s-2026 |
| /imat-vs-cents-2027 | /blog/imat-vs-cent-s, /tolc-vs-imat-2027 |
| /imat-from-india | /imat-exam-for-indian-students |
| /universitaly-pre-enrollment-guide | /study-in-italy/how-to-apply, /blog/Universitaly-pre-enrollment... |
| /study-in-italy-guide-2027 | /blog/study-in-italy-2026..., /blog/how-to-study-in-italy... |
| One IMAT date blog | /blog/imat-2026-exam-date, /blog/IMAT-2026-exam-date |
| /blog/politecnico-di-torino-admission-test-2027 | /til-i-exam-guide-2027 (301 since TIL is retired) |

**Verify:** Each redirected URL returns 301. GSC shows consolidated impressions.

### 9. REMOVE FALSE CLAIMS
**Surface:** Codebase  
**Effort:** 1 day  

- Remove "CEnT-S replaced IMAT" from `/cent-s-for-turkish-students` and `/tolc-med-vs-imat`
- Remove or date-stamp hardcoded testimonials with "Just now"
- Remove "unlimited free mocks" or align with pricing page (1 free)
- Remove/substantiate "98% pass rate" / "98% satisfaction"
- Reconcile student counts (pick one verifiable number or remove)
- Remove "4.5 stars / 100+ reviews" (Trustpilot shows 4.1 / 49)

### 10. EXPAND THIN CONTENT (46 PAGES)
**Surface:** Codebase  
**Effort:** 1–2 weeks  
**Depends on:** #6, #8 (some thin pages will be redirected)  

After consolidation, expand remaining pages to 300+ words of unique, substantive content. Priority:
1. CEnT-S and IMAT spoke pages (exam pattern, syllabus, strategy)
2. Country-specific pages
3. TOLC pages (if Italian-language TOLC is in scope)

### 11. SWITCH TO hydrateRoot
**Surface:** Codebase (`src/main.tsx`)  
**Effort:** 2–3 days (requires SSR content to match React output)  
**Depends on:** #6, #7  

Replace `createRoot` with `hydrateRoot` so React preserves SSR content instead of replacing it. This requires SSR and React to output identical HTML — which requires the fact contradictions to be resolved first.

### 12. FIX BLOG DUAL CANONICALS
**Surface:** CMS or render pipeline  
**Effort:** 1 day  

Strip `<head>`, `<title>`, and `<link rel=canonical>` tags from blog post body content. Ensure the SSR function's canonical is the only one.

### 13. ADD NAMED AUTHORS TO YMYL CONTENT
**Surface:** Codebase + CMS  
**Effort:** 1 week  

Add real author names with credentials, links to profiles, and "medically reviewed by" or "fact-checked by" attribution on exam guides and medical education content.

### 14. FIX SCHEMA MARKUP
**Surface:** Codebase  
**Effort:** 1 day  
**Fix files ready:** `fixes/01-05` in audit output  

- Replace `teaches` with `knowsAbout` on EducationalOrganization
- Remove duplicate client-side EducationalOrganization
- Fix Course list markup on /courses
- Add BreadcrumbList to /imat-mock, /cent-s-mock, /resources
- Remove SearchAction (sitelinks search box retired Nov 2024)

### 15. CLEAN UP SITEMAPS
**Surface:** `public/sitemap-*.xml`  
**Effort:** 2 hours  

- Remove 14 cross-file duplicates
- Remove sitemap-qa.xml from disk
- Add /it, /tr, /courses
- Align blog lastmod with JSON-LD dateModified
- Remove redirecting URL /blog/imat-2026-complete-preparation-guide

### 16. FIX ROBOTS.TXT BOT GROUPS
**Surface:** `public/robots.txt`  
**Effort:** 30 minutes  

Delete the Allow-only named bot groups (GPTBot, ClaudeBot, etc.) so they inherit the `*` group's Disallow rules. OR repeat the Disallow rules in each named group.

---

## Long-Term (1–3 Months)

### 17. BUILD ENTITY AUTHORITY
- Respond to all Trustpilot reviews
- Complete LinkedIn company page with consistent facts
- Create YouTube content (exam tips, study vlogs)
- Seek mentions on education forums, Quora, Reddit
- Guest posts on education blogs
- Academic partnerships with Italian universities

### 18. NEW CONTENT — FILL GAPS
- CEnT-S vs TOLC comparison page
- IMAT course/product landing page with student proof
- University-specific pages (seats, cutoffs, fees) — programmatic
- Multi-year IMAT cutoff archive (EU/non-EU sortable table)
- Scholarships and visa evergreen guides
- Medicine-in-Italy bridge page linking IMAT, fees, visa, country pages

### 19. PERFORMANCE OPTIMIZATION
- Mobile homepage LCP target: <2.5s
- Fix CLS on /imat-cutoff-trends-2027 (0.486 → <0.1)
- Resize payment icons (~400KB → <20KB as SVG)
- Self-host fonts (Outfit)
- Split and lazy-load below-fold JS

### 20. CONNECT ANALYTICS
- Set up Google Search Console property verification
- Export GSC Links, Performance, and Pages reports
- Configure GA4 conversion tracking for signups
- Set up CrUX API key for field CWV data
- Consider DataForSEO for competitive intelligence

---

## Dependency Map

```
#1 Purge cache ──────────────────────┐
#2 Guard reload loop ────────────────┤
                                     ├──→ Site works → Signups resume
#3 Fix homepage SSR ─────────────────┤
#4 Add missing PAGE_SEO ─────────────┘
                                     
#6 Create facts.json ────────────────┐
                                     ├──→ #7 Fix contradictions
                                     ├──→ #8 Consolidate cannibalization
                                     ├──→ #9 Remove false claims
                                     ├──→ #10 Expand thin content
                                     └──→ #11 Switch to hydrateRoot

#12 Fix blog canonicals ─────────────┐
#13 Add named authors ───────────────┤
#14 Fix schema ──────────────────────┼──→ Content quality signals
#15 Clean sitemaps ──────────────────┤
#16 Fix robots.txt ──────────────────┘
```

---

## 30-Day Recheck Checklist

- [ ] Homepage loads correctly from all major regions
- [ ] `curl italostudy.com | wc -w` returns >200
- [ ] 0 fact contradictions (automated grep test passes)
- [ ] 0 empty sitemap URLs (all return >50 words)
- [ ] GSC shows impressions recovering
- [ ] Signups back to 30+/day
- [ ] No manual actions in GSC
- [ ] Schema passes Google Rich Results Test
- [ ] Mobile LCP <2.5s in PageSpeed Insights
- [ ] Brand search returns italostudy.com in top 10
