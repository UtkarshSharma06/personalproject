# Visual and mobile audit: italostudy.com (2026-12-21)

## Method and limits
- Playwright + pre-installed Chromium, headless, **without Chromium's sandbox** (--no-sandbox, as the audit task directed). Emulated viewports, not real devices; Safari/WebKit not tested.
- Single test location (Cloudflare EWR edge).
- Blocked by this sandbox's network policy, so NOT site defects: Supabase (dynamic prices/courses), Cloudinary (avatars), YouTube (black video box), GTM/analytics, geo-IP APIs, cdn.tailwindcss.com.
- /cent-s was rendered with a locally compiled Tailwind v3 stylesheet substituted for the blocked CDN. Treat its layout numbers as close approximations; its CLS and load timing are not valid.
- `*_tailwind-blocked.png` = unstyled cent-s (environment artifact). `home_{desktop,desktop_full,desktop_t*}.png` = the one successful load of the cached homepage build. `*_freshbuild*` = homepage with a cache-busting query (`/?nocache=audit1`). `*_stale-failure.png`, `home_mobile_recheck.png` = plain `/`.

## Critical: the plain homepage URL is broken from the test edge
- `/` is served from cache (`cf-cache-status: HIT`, `age` 447,000-486,000 s, about 5.2-5.6 days, despite `max-age=14400`; `last-modified` 16 Dec) and references a previous deployment's bundles.
- At 2026-12-21T21:42Z, 3 of 3 fetches: `main-L2Ce_aua.js` and chunk-vendor/radix/utils/router/supabase/motion returned **404** (chunk-react and main CSS 200).
- Browser results on `/`: first desktop load worked; later mobile, tablet and desktop loads failed: blank/permanent header skeleton, or the "Something snapped. Failed to fetch dynamically imported module" error screen.
- `/?nocache=...` returns the current build (`main-iYBkJjp7.js`) and works at all viewports.
- Fix: purge the Cloudflare cache now; do not edge-cache HTML long-term (or purge on every deploy); keep previous hashed assets available after deploys. Confirm from other regions.

## Above the fold
| Page | Desktop 1280x720 | Mobile 375x812 |
|---|---|---|
| Home (fresh build) | Banner + headline; "Get Started Now" cut by the fold (y=695, h=48) | Banner, headline and CTA all visible. Good |
| /cent-s | H1, intro, quick nav. No content CTA | H1 and intro visible; only CTA is header Login |
| /pricing | H1 and exam pills; plan prices/buttons below fold | H1, pills, billing toggle; no plan price or CTA visible |

- Home H1 is a 1x1 px visually hidden element; the visible headline is an H2. Make the visible headline the H1.
- Home banner text is baked into an image and is very small on mobile.

## Layout defects
1. High: the floating "Doubtster" pill overlaps the Store/Contact nav links on home and pricing at 1280, 1366 and 1920 px (`home_desktop_freshbuild.png`, `pricing_1366.png`, `pricing_1920.png`).
2. High: /pricing at 1280 and 1366: the "Go Premium" column is too narrow; "Premium" runs under the Explorer card.
3. Medium: /cent-s at 375 px: language flag overlaps the logo (`cent-s_mobile.png`).
4. Medium: /cent-s throws `Identifier 'mobileMenu' has already been declared` (two inline scripts), so the whole second script never runs (including close-on-link-tap). Menu open and X-close still work.
5. Low: /cent-s uses a different header and mobile menu from the rest of the site.
6. Low: the home intro on mobile reads "exams.Join" (missing space/line break).

No horizontal page scroll on the three pages at 375 px. The pricing comparison table (640 px) is wider than the viewport inside its own area; check its scroll affordance.

## Touch targets (375 px)
| Page | Under 24 px in one dimension | Under 48 px | Total |
|---|---|---|---|
| Home | 33 | 53 | 126 |
| /cent-s | 30 | 45 | 47 |
| /pricing | 31 | 57 | 61 |

These are raw size counts; WCAG 2.5.8 has spacing and inline exceptions, so not all are failures.
- Carousel dots: 8x8 px, about 18 px apart (fails 2.5.8). Highest priority.
- Header "Log In": 53x18 px. Footer links: 16 px tall with many stacked.
- Much body text on home and pricing is 12-14 px.

## Hydration
- Home (fresh, mobile): header skeleton only at about 300 ms with a blank body; content fading in at about 900 ms; complete by 1.8 s. CLS 0. LCP about 1.0-1.1 s (unthrottled, datacenter network).
- The skeleton covers only the header, and it stays forever when the bundle fails. Add a load-failure fallback.
- /pricing: server-rendered intro, brief blank at about 800 ms on desktop, then React. CLS 0.046-0.069 on desktop, 0 on mobile.

## Images
- WebP is used for most images; the current home build requested no PNG/JPG. The cached old build loads a 1.1 MB PNG banner (WebP twin is 38 KB) and about 3 MB of card PNGs, another reason to purge.
- Payment icons: about 400 KB in total for icons displayed about 20 px tall (sources up to 1088 px wide). Resize or use SVG.
- Logo 1024x241 served for 170x40. pwtrust.webp is 139 KB, served the same to mobile.
- Missing width/height attribute: home 27/58, cent-s 12/13, pricing 12/14.
- Alt text: no image lacks the alt attribute on the three pages; one empty alt on pricing (doubtster preview).

## Fonts
- Home: body declares Outfit, but no Outfit (or any web font) face was loaded; headings declare Plus Jakarta Sans, which is not loaded, so text falls back.
- /pricing: Outfit loads (400/600/700/800); H1 declares Inter, which is not loaded.
- /cent-s uses Inter only. Standardize on one family and load what is declared.

## Dark mode
None. With prefers-color-scheme: dark all three pages stay light (Tailwind `darkMode: ["class"]`, no class applied). Not an SEO issue.

## Contrast and accessibility
Computed for text on solid backgrounds (gradient/image backgrounds skipped; some hits may be decorative mock-up text).
- /pricing: 76-77 elements below AA. Main pattern: #86868B on white, 3.62:1 at 12.5-13 px (plan descriptions and features). Purple #7664FF on white 4.17:1. Use a darker grey (about #6E6E73).
- Home: 46 of 334-346. Several are inside the product mock-up; real ones include Trustpilot "100+ REVIEWS" 2.5:1 and review dates 3.54:1.
- /cent-s: 13; breadcrumbs and meta labels 2.56:1 at 10 px.
- Unnamed controls: the language selector button (home, pricing); menu toggle/close on cent-s.
- Home has no `<main>` landmark.

## Not assessed
Real-device/WebKit rendering, throttled performance, dynamic pricing and course content, logged-in views.
