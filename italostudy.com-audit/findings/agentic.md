# Agent readiness: italostudy.com (2026-12-21)

- Lighthouse Agentic Browsing: not obtained (PSI HTTP 429, mobile and desktop).
- Agent-UX heuristic: unavailable (no score).
- P0 failures measured: 2. The empty homepage limits agents most.

## Findings

### P0 (Critical): Homepage has no content without JavaScript
Evidence: GET https://italostudy.com/ returns 200 with 10 visible words, 0 links, 0 buttons, 0 landmarks, 0 headings; body is an empty #root plus an aria-hidden skeleton (#sk-shell). Fetch-only agents see nothing and cannot follow links from the entry page. llms.txt points to it for 'live mock test access'. store.italostudy.com (13 words) and app.italostudy.com (4 words) are also empty shells.

Fix: Prerender the homepage (hero, exam hubs, pricing and resource links as real <a href>) into the initial HTML of / (repo: /home/user/personalproject/index.html and its build). Then the store home. Confirm: curl / and check for h1, main and links; rerun agentic_check.py server-rendered.

### P0 (High): Icon-only buttons and links have no accessible name
Evidence: On /imat, /cent-s, /resources: 4 unnamed buttons (#mobile-menu-toggle, two .mobile-menu-close, a flags-only language dropdown). On /method: #mobile-menu-open. On all four: Instagram and WhatsApp links are unnamed. Static HTML analysis, not a rendered accessibility tree.

Fix: Add aria-label (e.g. 'Open menu', 'Close menu', 'Choose language', 'ItaloStudy on Instagram', 'Join WhatsApp group'), aria-expanded on toggles, aria-hidden on decorative SVGs. Confirm: rerun agent_ux_check.py / Lighthouse agent-accessibility-tree.

### P1 (High): Named AI-bot groups in robots.txt drop all private-path rules
Evidence: RFC 9309: a crawler with its own group ignores '*'. GPTBot, ChatGPT-User, Google-Extended, anthropic-ai, ClaudeBot, CCBot, PerplexityBot, Bytespider, cohere-ai, Mercury, Bingbot and others have only 'Allow: /', so /dashboard, /admin, /api/, /auth are allowed for them, while OAI-SearchBot and Claude-User (falling to *) are blocked. The Googlebot group omits /admin, /settings, /billing and more. Server-side auth on these paths was not tested.

Fix: Delete the Allow-only groups so they inherit '*' (or list those user-agents above the '*' rules in one group); give Googlebot the full disallow list. Protect private paths with authentication, since user-triggered agents may ignore robots.txt.

### P1 (Medium): Subdomain llms.txt and robots.txt contradict the main site
Evidence: app.italostudy.com/llms.txt describes the 2026 cycle, links /exams/cent-s and /exams/imat (both 404) and /syllabus (308 to /exams), and states unsubstantiated claims ('10% harder', '90%+ success rate', 'Full-tier prep available for free'). app robots.txt disallows GPTBot, CCBot, anthropic-ai, Google-Extended (ClaudeBot is not named, so it falls to *), unlike the main and store sites; its Googlebot and Bingbot groups drop the private disallows.

Fix: Rewrite or remove the app llms.txt, using only verifiable current facts. Decide one training policy per host on purpose and state it consistently.

### P1 (Low): Guide pages: heading order and unlabelled search field
Evidence: /imat, /cent-s, /resources put h3-h5 navigation headings before the h1. /resources #resource-search has a placeholder but no label.

Fix: Use non-heading elements for menu titles; add aria-label='Search resources'.

### P1 (Info): No Content-Signal
Evidence: Neither robots.txt nor response headers on / carry Content-Signal. Draft/proposal (checked 2026-09-23).

Fix: Optional. Owner decides ai-train=yes/no; then add to every relevant group. No effect on Google Search should be assumed.

### P1 (Info): No Markdown delivery
Evidence: 'Accept: text/markdown' on / returns text/html with Vary: accept-encoding; /index.md is 404; no rel=alternate markdown link.

Fix: Optional opportunity, not a defect. If added, send Vary: Accept.

### P2 (Info): No WebMCP tools
Evidence: No modelContext/registerTool or tool attributes in the five pages' HTML (homepage JS bundle not inspected). WebMCP is a draft (checked 2026-09-23).

Fix: Optional; consider read-only tools (find mock test, get pricing) only after the P0 items.

### P3 (Info): No ARD/ai-catalog or /.well-known discovery files
Evidence: 404 for ard.json, ai-catalog.json (root and well-known), api-catalog, agent-card.json, agent.json, ucp, oauth-*, mcp/server-card.json, security.txt, http-message-signatures-directory, llms-full.txt, .well-known/llms.txt. All are drafts/proposals or only needed if the service exists.

Fix: No action needed unless agent resources or APIs are offered.

## Passing
- llms.txt on italostudy.com: 200, passes the script's Lighthouse rules with no format notes; identical to public/llms.txt. Its listed URLs return 200.
- robots.txt 200, identical to public/robots.txt
- Unknown URL returns a real 404
- Static guide pages are server-rendered (/imat 2185 words, /cent-s 2143) with main, nav, footer, real anchors and buttons, no div onclick widgets
- All 28 sitemap-core URLs return 200; only / is near-empty (some pages are thin, e.g. /terms 29 words)

## Access policy
- training: Main and store: allowed (GPTBot, ClaudeBot, Google-Extended, CCBot). App: GPTBot, CCBot, anthropic-ai, Google-Extended disallowed; ClaudeBot allowed via *.
- search: Main: allowed on public paths (PerplexityBot named; OAI-SearchBot, Claude-SearchBot via *).
- user_triggered: Main: allowed on public paths (ChatGPT-User named; Claude-User, Perplexity-User via *). Perplexity-User and Google-Agent generally ignore robots.txt.

## Standards status
WebMCP, Content-Signal, ARD/ai-catalog, MCP Server Card and Web Bot Auth are drafts or proposals (checked 2026-09-23; ARD discovery rules 2026-12-12).

## Not tested
- Lighthouse Agentic Browsing not obtained: PSI HTTP 429 (no API key) mobile and desktop; no X/N, version or audit status. Local mode not run.
- Agent-UX heuristic unavailable: the scripts' DNS guard cannot resolve the host; static HTML checks on curl-fetched pages were used instead.
- CLS, WAF/agent user-agent behaviour, rendered accessibility tree, focus traps, hover menus and auth on private paths not tested.
- Vendor facts last checked 2026-09-23 (over 60 days old).
