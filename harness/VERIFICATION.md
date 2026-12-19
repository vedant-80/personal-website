# Current verification evidence

## Production build

`npm run build` passed after the integrated shared content, owner toolbar, and stats origin fix. Prisma generation, compilation, TypeScript, and dynamic routes succeeded. Root layout explicitly uses dynamic rendering so signed-in owner controls are never cached as public HTML and build-time rendering does not query an unconfigured database.

## Isolated database upgrade

Started a temporary PostgreSQL 16 container on localhost port 55432, with no production database access. Applied the original migration, inserted a legacy published blog containing text and an image, then applied the new additive migration with Prisma Migrate.

Verified the record retained its ID, slug, mixed-media JSON, and default blog kind, with viewCount initially zero. `prisma migrate diff --from-config-datasource --to-schema prisma/schema.prisma --exit-code` reported no difference. Fixtures were used only in the isolated database.

## Real browser and server-action checks

Used installed headless Chrome with actual viewport emulation against the built application and the temporary database.

- 1440×900, 1280×720, 390×844, and 320×700: no horizontal overflow; all three photo figures initially visible; portrait/athlete/track order; no tilt; center frame widest/tallest.
- Desktop photo computed object-fit is contain for every photo; source images are not cropped. Mobile retains cover framing.
- Contour animation computes to 18 seconds; reduced-motion animation computes to none.
- Public pages contain an Admin sign in button. Public project detail embeds the validated YouTube ID using youtube-nocookie.com and omits owner controls.
- A valid signed JWT for a non-owner account is redirected away from admin. One valid signed owner session exposes global controls across home, projects, blog, and admin without page-specific authentication.
- Real browser form submissions created a published project containing text and video, updated its title while preserving the video, and deleted it with confirmation. A legacy blog edit retained its original image block and slug.
- Twenty-four concurrent repeated HTTP visits to the same project with one session cookie incremented the site and content counters once. Invalid/private/draft/missing/wrong-kind/cross-origin requests were excluded. The real test database persisted the counts.
- Browser testing caught and fixed a real request-origin regression caused by Next.js localhost normalization; new tests cover actual Host and HTTPS proxy protocol handling.

## Automated checks

The full test suite and TypeScript/build checks cover owner guards, safe login returns, authorization before database access, published/kind filtering, transaction/flair replacement, unsafe media rejection, project email exclusion, mixed-media editor preservation, failure/retry handling, counter deduplication, client request serialization, global stats, smooth scrolling, cursor preferences and cleanup, and navigation/filter behavior.

Final test totals are recorded in PROGRESS.md. `git diff --check` passes.

## Limits and production steps

Google itself was not contacted for OAuth in integration testing; signed test sessions exercised the actual application's session and authorization logic. The production Google callback registration and production database migration state remain unverified. No production database, commit, or deployment was changed. Apply the migration to the deployment's database before releasing this code; see DEPLOYMENT.md.

Headless Chrome reports no fine pointer, so desktop wheel easing and cursor tracking are verified with controlled media/rAF component tests. Native touch, zoom, editable fields, nested scrollers, keyboard interruption, and reduced motion are covered there.

## Matt Pocock skills setup verification

- Applied the reviewed configuration: `AGENTS.md`, `docs/agents/issue-tracker.md`, `docs/agents/triage-labels.md`, and `docs/agents/domain.md`.
- Updated harness progress, decisions, and the pending GitHub tooling issue (TOOLS-001).
- `npm run build`: passed, including Prisma generation, compilation, TypeScript, and route generation.
- `npm test -- --runInBand`: all 12 suites / 78 tests passed.
- Configuration files exist; the three relative `AGENTS.md` pointers resolve; five default triage role mappings are present; `git diff --check` passed.
- Initial GitHub verification was blocked by missing CLI/authentication. Follow-up verification succeeded after user setup: GitHub CLI 2.102.0 listed repository labels; four missing defaults were created; a fresh `gh label list --repo vedant-80/personal-website --limit 100 --json name,description,color` confirmed `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, and existing `wontfix`. TOOLS-001 is resolved.
- Follow-up changes only update setup documentation; the prior passing production build and 78-test result remain applicable. `git diff --check` passed after the documentation updates.

## Homepage cleanup and admin-only site visits (2026-12-17)

- `npm run build`: passed.
- `npx jest`: all 12 suites / 79 tests passed (SiteStats and stats API tests updated; new test for admin-only GET).
- Running dev server (signed out): homepage shows the new Interests/Looking for section; "Always curious", "Projects. Miles. Stories", "Website owner", and "Site visits" are absent; "Admin sign in" remains; `GET /api/stats` returns 401. The admin's signed-in view was not checked in a browser.
- Correction: the earlier note that hot reload worked was wrong. That check ran on a freshly restarted server, which compiles the current files on first load, so it never tested repeated edits. See DEV-001 below.

## DEV-001 hot reload reproduction (2026-12-17)

- Scratch copy of the repo, headless Chrome connected, three or four in-place edits to `app/page.tsx`, each checked with curl. Turbopack: only the first edit appeared. Turbopack without a browser: all edits appeared. Webpack (`next dev --webpack`) with a browser: all four edits appeared.

## Legacy cleanup

Production build passed. All 79 tests across 12 suites passed in band with generated .next files excluded from discovery.

- Homepage update passed production build and 79 tests with a 30s timeout after one editor test timed out at 5s. Isolated renders verified empty, invalid and valid share URLs.

- Homepage styling passed production build, 79 tests and isolated render checks for three captionless figures and optional centered iframe classes. Checked compiled hover and margin rules.

- Intro redesign passed production build and 79 tests. Inspected isolated intro in Chrome at 980px and opening text at 390px with compiled CSS and media omitted.

## PR verification (2026-12-18)

- Production build and TypeScript passed. The built routes manifest confirms 307 redirects from `/about` to `/` and `/professional` to `/projects`.
- All 79 Jest tests in 12 suites passed in band with a 30-second timeout and generated Next.js files excluded.
