# Backlink profile: italostudy.com (2026-12-21)

**Backlink Health Score: INSUFFICIENT DATA** (0 of 7 scoring factors have data). Tier 0.
No backlink data was retrieved. This says nothing about whether the profile is good or bad.

## Source coverage

| Source | Result |
|---|---|
| Common Crawl web graph | FAIL: blocked by session network policy (HTTP 403 on data.commoncrawl.org, index.commoncrawl.org), for the target and all 6 competitors |
| Verification crawler | FAIL: 6 of 6 candidate pages returned DNS resolution errors |
| Bing Webmaster | Not configured (no API key) |
| DataForSEO | Not provided |

## Assessment

| Area | Status |
|---|---|
| Domain authority (PageRank, harmonic centrality) | Not assessed |
| Referring domain count and quality | Not assessed |
| Anchor text distribution | Not assessed |
| Toxic or spammy links | Not assessed |
| Follow/nofollow ratio, geography | Not assessed |
| Link velocity | Not assessed |
| Competitors (thisislocomotive.com, medschool.it, imatbuddy.com, entermedschool.com, leapscholar.com, testbusters.it) | Not assessed |

## Verification candidates (presence of a link is unknown)

These were chosen from the site's own references; they are not known backlinks.
doubtster.com, and the italostudy profiles on facebook.com, instagram.com, linkedin.com, youtube.com and x.com.
All returned `error` (could not check), which is not `lost` or `link_removed`.

## Traffic drop (Dec 8-9, as reported by the site owner)

Whether backlinks contributed is **undetermined**. The drop and the update were not independently verified here.

- A repository search for backlink, disavow, guest post and link-building terms found no link-building or disavow records. This does not rule out off-repo activity.
- Commit 863f6de (2026-12-12), "resolve Google spam update issues", postdates the reported drop. It is a remediation attempt, not evidence of cause.
- General guidance (not observed for this site): Google's systems largely discount spam links, and disavow is mainly for manual actions or a known history of paid or manipulative links. Do not submit a disavow file based on this audit.

## Actions

| Priority | Action |
|---|---|
| Critical | Search Console > Security & Manual Actions > Manual actions: check for "Unnatural links to your site" or any other action |
| High | Search Console > Links: export Top linking sites, Top linking text, and Latest links; re-run the analysis on the export |
| High | Do not attribute the drop to backlinks without that evidence; check on-site causes (`/seo content`, `/seo technical`) |
| Medium | Allow the two Common Crawl hosts (or run locally), add a Bing Webmaster API key, use DataForSEO for competitor data |

When reviewing the export, look for: bursts of new domains in the weeks before Dec 8, repeated exact-match exam keywords from unrelated sites, casino or pharma domains, sitewide footer links, and purchased or exchanged links.
