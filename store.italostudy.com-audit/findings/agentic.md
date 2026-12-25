# Agent readiness: store.italostudy.com (checked 2026-12-25)

## Scores
- Lighthouse Agentic Browsing: unavailable, mobile and desktop. PSI returned HTTP 429 (daily quota; no Google API key). No fraction is estimated. CLS was not measured.
- Agent-UX heuristic (local, 0-100, not Lighthouse): PARTIAL. Raw tool output: home 100, /products 93, product 100, /checkout 100. This sandbox blocked the browser's connection to Supabase, so product data never loaded and these scores mostly describe header, footer and loading states. Do not quote them as page scores.
- Rendered without the Chromium sandbox (process runs as root), so a browser exploit would have run as root.

## P0
1. Homepage has no content without JavaScript. `/` returns the static app shell (6,728 bytes, 0 visible words in body, no h1, no links; only meta tags and site JSON-LD). `/products` returns about 900 words.
   - Cause (inferred from headers and vercel.json): the built `dist/index.html` is served from the filesystem before the `/` -> `/api/store-ssr` rewrite applies. The homepage ItemList, FAQ and product links in `api/store-ssr.js` never reach visitors.
   - Fix: emit the template under another name (for example `dist/app.html` after build) and update `getTemplateHtml()`, the SPA rewrites and the PWA navigation fallback; or rewrite `/` in `middleware.ts`, which runs before the filesystem (check on a preview that `req.url` still reads `/`).

## P1
2. The live `/llms.txt` is the old static `public/llms.txt`, not the Supabase catalog. 733 bytes, byte-identical to the repo file; no Markdown links, so it fails the Lighthouse llms.txt rules. It lists no products or prices. `/api/llms` returns the intended 7,688-byte catalog with linked products and prices, but robots.txt disallows `/api/` for the `*` group.
   - Fix: delete `public/llms.txt` so the existing rewrite takes effect.
3. Refund terms contradict each other. Product JSON-LD: 14-day window, ReturnByMail, FreeReturn (including digital PDFs). `/api/llms`: 7-day window. Product page UI source (ProductDetail.tsx, about line 1516): digital products are non-refundable once accessed or downloaded. The policy page italostudy.com/refund is client-rendered, so its text was not read.
   - Fix: confirm the real policy and state it the same way in all three places; emit return markup per product type. Fix before publishing the dynamic llms.txt.
4. No purchase path in server HTML. Product pages give name, price, stock, format, description and FAQ, but no buy or cart link and no statement that checkout needs an account.
   - Fix: add a short "How to buy" line (add to cart, sign in, pay; where files are delivered) to the SSR shell and llms.txt.

## P2
5. Named robots.txt groups drop the private-path rules. A crawler with its own group (Googlebot, Bingbot, GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, CCBot and others) ignores the `*` group (RFC 9309), and those groups contain only `Allow: /`. So /checkout, /orders, /auth, /wishlist, /payment/ and /api/ are open to them. Fix: list them in one group together with the `*` agent and repeat the Disallow lines. Sign-in, not robots.txt, must protect private data.
6. `/products` controls (source): the sort `<select>`, the price range sliders and the icon-only clear-search chip button have no accessible name. Fix with `aria-label`. The tool reported 1 unlabelled input and 1 unnamed control.
7. While product data loads or fails, the rendered product page replaces the server content with a logo only (observed with Supabase blocked here; no error text appeared within the wait). Keep server content visible until data arrives and show an error state.
8. WebMCP (draft, checked 2026-09-23): none found (0 registerTool call sites). Optional opportunity: search_products, get_product, add_to_cart bound to existing handlers; keep payment user-confirmed.

## P3 / optional
- Markdown delivery: none (`Accept: text/markdown` returns HTML, `/index.md` 404). Opportunity only.
- Content-Signal (Cloudflare policy; IETF draft expired 2026-04-04): absent. Optional.
- ARD / ai-catalog.json (draft), ai-plugin.json, UCP, A2A card, api-catalog, OAuth metadata: all 404. No defect; publish only if you run such a service. UCP depth belongs to the e-commerce audit.
- `/products?q=` is advertised by SearchAction and read by the client code, but the server HTML returns the unfiltered list.
- `/api/products` answers 200 with the app shell. Unknown page URLs correctly return 404.

## Product discovery, pricing, purchase
| Step | Without JavaScript | With JavaScript |
|---|---|---|
| Discover | Fails at `/`; works at `/products`, sitemap (product URLs), merchant feed (19 items) | Header and nav are well named; product data not testable here |
| Price | Works on `/products` and product pages; JSON-LD Offer in EUR, InStock | Not testable here |
| Buy | No path described | "Add to Cart" and "Buy Now" are text buttons (source); checkout requires sign-in (source). Not run end to end |

## Access policy
- Training: GPTBot, ClaudeBot, Google-Extended, CCBot allowed.
- Search: OAI-SearchBot, PerplexityBot, Googlebot, Bingbot allowed; Claude-SearchBot falls under `*` (public pages allowed).
- User-triggered: ChatGPT-User allowed; Claude-User falls under `*`; Perplexity-User and Google-Agent generally ignore robots.txt.
- WAF treatment of agent user-agents was not tested (no authorization for the UA matrix).

## Not verified
Lighthouse result, CLS, client-rendered product content, cart and checkout flow, confirmation states, focus traps, WAF behaviour.
