# Jellycut Studios — Implementation Plan

**Goal:** implement the findings from the analysis in priority order — close the security and compliance exposure, put leads through email and a deposit instead of WhatsApp, measure the funnel, fix the SEO/social plumbing, label concept work, repolish two UI defects, and reprice the ladder. No new npm packages. Each phase ships and is checkable on its own.

## Decisions taken (nothing left open)

- **Auth:** one shared admin secret (`ADMIN_SECRET_KEY`), required everywhere, no default. The admin UI asks for it once per session.
- **PII:** `data/outreach-store.json` and `outreach-log.json` stop being tracked; they stay local-only.
- **Email:** one transport helper — Resend over `fetch` when `RESEND_API_KEY` is set, Gmail SMTP otherwise. Compliance headers and an unsubscribe page always.
- **Intake:** email-first; WhatsApp becomes a secondary choice. Deposit/booking links live in one config file and degrade to "we'll send you a link" when absent.
- **Analytics:** GA4 only, injected from `VITE_GA_ID`, no-op when unset.
- **SEO:** one metadata helper per route, a real 404, sitemap generated from data.
- **Concepts:** explicit `kind` per project, badge + disclaimer rendered from data.
- **Watermark removal:** removed from the editor's product, copy and FAQ. Upscaling and format conversion stay.
- **Deliberately deferred:** case-study component refactor, client portal, Stripe API integration, prerendering/SSG. None is needed for the above; Stripe links are config, not code.

Sizes: **S** ≈ half a day, **M** ≈ 1–2 days, **L** ≈ 2–3 days, one person.

---

## Phase 0 — Baseline (S)

Create a working branch, run `npm run dev` (port 5174, since 5173 belongs to another project) and `npm run dev:api`. Record current behaviour of `/admin/outreach`, the inquiry modal, the estimator and the chat. This is the reference for the final checks.

---

## Phase 1 — Trust boundary (L, P0)

1. **`api/adminAuth.js` (new).** `requireAdmin(req, res)` compares `Authorization: Bearer …` / `x-admin-token` against `process.env.ADMIN_SECRET_KEY` using `crypto.timingSafeEqual` over SHA-256 digests, sends 401 and returns `false` on mismatch. If the env var is missing, log once and refuse every request.
2. **`server.js`.** Call it at the top of every outreach handler: `/api/outreach/analyze` (:283), `/api/outreach/prospects` (:340), `/api/outreach/batch-generate` (:354), `/api/outreach/batch-send` (:419 — replacing the inline check), `/api/outreach/leads` (:511), `/api/outreach/suppress` (:524), `/api/send-outreach` + `/api/outreach/send` (:256). Keep `/api/chat` and `/api/send-lead` public but add an in-memory per-IP limit (20 requests / 10 min → 429).
3. **`api/send-outreach.js`.** Delete the the hardcoded fallback secret (:14) and use `requireAdmin`.
4. **`src/lib/adminClient.js` (new).** `getAdminToken` / `setAdminToken` / `clearAdminToken` on `sessionStorage` key `jellycut_admin_token`; `adminFetch(path, options)` adds the Authorization header and clears the token on 401.
5. **`src/pages/AdminOutreach.jsx`.** Replace all nine bare `fetch('/api/outreach/…')` calls with `adminFetch`. Add a token gate at the top of the page — password field, "Unlock console", a Lock button, and the console only when unlocked. Keep the route in `App.jsx`; unauthenticated visits see the gate.
6. **Untrack PII.** Add `data/outreach-store.json` and `outreach-log.json` to `.gitignore`, `git rm --cached` both, add `data/outreach-store.example.json` with the empty `DEFAULT_STATE` shape, and an empty state in the console ("no leads yet").
7. **User task, noted in README + `PROJECT_MANIFEST.md`:** rotate the Gmail app password and the Groq key, and set a 32+ character `ADMIN_SECRET_KEY`. Rotate before deploying.

**Check:** every guarded endpoint returns 401 without a token and the expected result with it; `grep -r "outreach_secret" dist src api scripts server.js` is empty; `git status` shows no PII.

---

## Phase 2 — Outreach compliance (M, P0)

1. **`api/emailTransport.js` (new).** `sendMail({to, subject, text, html, replyTo})`, plus `from`, `postalAddress`, `unsubscribeUrl(email)`. Uses Resend over `fetch` when `RESEND_API_KEY` is present, else the existing nodemailer Gmail transport. `scripts/send-outreach.mjs` and the batch-send path both go through it, so there is one sender.
2. **`scripts/send-outreach.mjs`.** Send through the helper; add `List-Unsubscribe: <https://jellycutstudio.com/unsubscribe?e=…>, <mailto:team@jellycutstudio.com?subject=unsubscribe>` and `List-Unsubscribe-Post: List-Unsubscribe=One-Click`. In `formatOutreachHTML`, add a footer with the unsubscribe link, "Jellycut Studios, Kerala, India" plus the full postal address from config, and the "you received this because…" line. Keep the plain-text alternative.
3. **`src/pages/Unsubscribe.jsx` (new) + route `/unsubscribe` in `App.jsx`.** Reads `?e=`, one button posts to `/api/outreach/suppress`, then a confirmation. Keep `/api/outreach/suppress` public but rate-limited and generic in its response; store `unsubscribedAt` and `consentSource` via `outreachStore.js`.
4. **`scripts/dispatch-50.mjs`** and admin batch-send use the same transport and skip `opted_out` addresses (the store already does this).
5. Add UTM parameters to links inside the pitch templates so replies and site visits can be attributed.

**Check:** `node scripts/send-outreach.mjs --test` still authenticates; a rendered email contains the unsubscribe link and address; suppressing an address blocks a second send and marks the lead `opted_out`.

---

## Phase 3 — Email-first intake and deposits (M, P0)

1. **`src/data/studio.js` (new).** `contact` (email, WhatsApp, postal address), `bookingUrl`, `pricing` tiers, `wholesale` rates, `paymentLinks` per tier, `depositUrl(service)` returning a link or `null`.
2. **`src/lib/inquiry.js` (new).** `getUtm()` (captured on first load into `sessionStorage`), `buildInquirySummary({service, package, budget, rush, utm})`, `submitInquiry(payload)` posting to `/api/send-lead` with name, email, phone, service, budget, summary, source and UTM; returns `{ok, mock}`.
3. **`src/components/ProjectModal.jsx`.** Keep step 1; add an optional phone field in step 2; submit through `submitInquiry` instead of `wa.me`; disable the button while sending; inline error with a mailto fallback; step 3 confirms the email plus a primary "Book a 15-min slot" (`studio.bookingUrl`) and a secondary "Prefer WhatsApp" button.
4. **`src/pages/Contact.jsx`.** Same submit; keep the WhatsApp button as a secondary action with the prefilled message; success state shows the same next steps.
5. **`src/components/PriceEstimator.jsx`.** Read prices from `studio.pricing`; on "Start with this budget", store the selection in `sessionStorage` and open the modal pre-filled with service and budget; show "50% deposit: $X" when `depositUrl` exists.
6. **`api/send-lead.js`.** Extend both emails with service, budget, UTM and source. Transport unchanged.

**Check:** submitting the modal writes to the API (visible in the local server log) and produces the admin email; no WhatsApp window opens unless chosen; with the API down the user sees an error and a mailto link, not a dead end.

---

## Phase 4 — Measurement (S)

1. **`src/lib/analytics.js` (new).** `initAnalytics()` injects the gtag script when `import.meta.env.VITE_GA_ID` is set; `track(event, params)`; `trackPageview(path)`; all no-op silently when unset. Call `initAnalytics()` in `main.jsx` and `trackPageview` from the existing route effect in `App.jsx`.
2. **Events** at existing handlers only: `inquiry_open`, `inquiry_service_selected`, `inquiry_submitted`, `whatsapp_click`, `estimator_selection`, `estimator_cta`, `quiz_completed`, `chat_lead_submitted`, `case_study_view`, `blog_post_view`, `outreach_cta`. No new UI.
3. Document `VITE_GA_ID` in the README and leave it blank in `.env.local`.

**Check:** with an ID set, GA4 Realtime shows a page view and a test submission; with no ID, the page issues no analytics request and logs nothing.

---

## Phase 5 — SEO and social plumbing (M)

1. **`src/lib/seo.js` (new).** `seoForRoute(route, projects, posts)` → `{title, description, canonicalPath, image, type, noindex}`; `applySeo(meta)` sets title, description, absolute canonical URL and OG/Twitter title, description, url and image (project `image` or post `image`, else `hero_poster.webp`).
2. **`src/App.jsx`.** Replace the inline title/description effect with `applySeo(seoForRoute(...))`; articles get `og:type=article`; `/unsubscribe`, `/admin/outreach` and 404 get `noindex`.
3. **`src/pages/NotFound.jsx` (new)** with a "back to work" link; return it for unknown routes and unknown `works`/`blog` slugs instead of falling back to Home.
4. **`scripts/generate-sitemap.mjs` (new, no dependency)** writes `public/sitemap.xml` from `projects` and `posts`: `/`, `/works`, every `/works/:slug`, `/blog`, every `/blog/:slug`, `/about`, `/agencies`, `/contact`, `/editor`. Add `"sitemap"` and `"prebuild": "node scripts/generate-sitemap.mjs"` to `package.json`.
5. **`index.html`.** Keep the home canonical/OG as the fallback, add `og:image:alt`, leave JSON-LD as is; `robots.txt` keeps pointing at the sitemap.

**Check:** the built sitemap has 30 URLs and no missing case study; the browser inspector's eval on `/works/filbey-neural-crunch` and one blog post shows the right canonical, `og:url` and `og:image`; an unknown slug renders the 404 with `noindex`.

---

## Phase 6 — Proof and concept labelling (M)

1. **`src/data/projects.js`.** Add `kind: 'concept' | 'client'` and a `disclaimer` string. Concepts: `crimson-silver-heritage`, `dior-chessboard-concept`, `dr-pepper-concept-ad`, `elf-skin-concept-ad`, `froot-concept-commercial`, `starbucks-summer-ai-ad` (the ones whose copy says concept/spec/unofficial). Everything else is `client`. Disclaimers follow the existing Dior wording.
2. **`src/components/CaseStudySummaryCard.jsx`.** Replace the fixed badge with `kind === 'concept' ? 'Concept Study — Unaffiliated' : 'Client Case Study'` (amber vs green), and render `disclaimer` under the badge when present.
3. **Pass it through.** `ProjectDetail.jsx` → all eight `*CaseStudyDetails.jsx` → the summary card, plus the disclaimer under the project title.
4. **`src/pages/Works.jsx`.** Add a "Concept Lab" filter chip (only `kind === 'concept'`) and an amber concept badge on cards in the existing grid. `Home.jsx` recent-work cards get the same small badge.
5. **No fabricated metrics.** Leave outcome copy as is; add no numbers that are not real.

**Check:** every concept page shows the amber badge and disclaimer, every client page the green badge; the Concept Lab filter excludes client work; no card implies a client relationship it does not have.

---

## Phase 7 — Interface fixes (S)

1. **`src/components/VibeCheck.jsx` (:52).** The prompt pill stops covering cards: render it only until 8 seconds pass or the first 80px of scroll, make it dismissible, keep `pointer-events-none` on the wrapper and auto only on the chip, and move it to `bottom-24 md:bottom-7` so it clears the chat launcher.
2. **`src/pages/Home.jsx`** (:68–87 and :147–157). Add `poster="/hero_poster.webp"` to both hero videos, `preload="metadata"`, and set `video.currentTime = 1.2` once on `loadedmetadata` so the hero never opens on white sky.
3. **`src/components/AIChatWidget.jsx`** (:251). Launcher to `z-[60]`, panel to `z-[70]`, so the inquiry modal (`z-50`) stays on top.

**Check:** at 1280×800 and 390×844 the estimator price and the four "What We Make" cards are never covered; the hero shows landscape imagery on first paint; the modal is not hidden by the chat.

---

## Phase 8 — Pricing and positioning (M)

1. **`src/data/studio.js` is the single source:** video $299 / 3-pack $749; brand $899 / $1,900; website $1,500 / $3,200; web app "from $2,500, quoted"; rush +40%.
2. **Update the copy.** `PriceEstimator.jsx` reads the config; then grep `$149`, `$349`, `$449`, `$799`, `$1,099`, `$1,999`, `48 hours`, `48–72` and update `Home.jsx`, `Agencies.jsx`, `Contact.jsx`, `Footer.jsx`, `Header.jsx`, `PROJECT_MANIFEST.md` and the six posts in `src/data/posts.js`, keeping the 48–72h promise for the video lane only.
3. **`/agencies`.** Render the wholesale rate card (55–65% of list) from `studio.wholesale`; replace the dead capabilities modal with `public/jellycut-capabilities.pdf` (one-page deck); make the pilot/partner CTA a mailto to `team@jellycutstudio.com` with a partner subject.

**Check:** no stale price in the built site or manifest; estimator total matches the copy; the deck downloads; the partner CTA opens a draft email.

---

## Phase 9 — Verification and rollout (S)

1. `npm run lint`, `npm run sitemap`, `npm run build`.
2. API guard matrix: each outreach endpoint with no token (401), a bad token (401), the real token (200); `/api/chat` and `/api/send-lead` with no token (200).
3. Submit the modal and the contact form in the browser; check the server log and admin inbox; run the unsubscribe flow end to end; confirm a suppressed address cannot be sent again.
4. Check pages at 1280, 768 and 390; run the browser inspector on home, one case study, one blog post and the 404; grep `dist/` for the old secret and old prices.
5. Deploy a preview with `ADMIN_SECRET_KEY`, `VITE_GA_ID` and optionally `RESEND_API_KEY` set in Vercel. Rotate the leaked Gmail app password and Groq key before the preview goes live. No commits or pushes without your say-so.

---

## Assumptions

- You supply the GA4 measurement ID, booking URL, payment links and full postal address; until then the config falls back to the "we'll send a link" path and a placeholder address, and nothing breaks.
- The outreach console is used locally or behind the token; serverless functions for it are not added in this plan.
- Deployment stays on Vercel with the existing rewrites, and the case-study URLs keep working.
