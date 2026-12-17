# Radar Europa — foundation (2026-12-17)

Reference: Millionsnest_NestAffiliate_Radar_Europa_Manual_v1.pdf, 20 pages, 17 Dec 2026. Discovery ES/FR/IT; PT validation; original products, not affiliate listings. No commercial winner certified.

## Verified repository audit
- NestAffiliate main is React 19 / TypeScript / Vite / pnpm / Firebase. Existing packages/radar is for Brazilian affiliate products and uses verified marketplace sales; do not change its score. The new Europe domain is exported independently.
- Firebase Hosting rewrites /api/** to millionsnest-api, us-central1. Hub is canonical commercial authority (ECOSYSTEM_COMMERCIAL_CATALOG_STANDARD.md). No new checkout/catalog authority created.
- Existing AuthProvider resolves Firebase identity, organization membership, entitlement and role; Europe route sits inside authenticated shell.
- Existing Firestore tenant path: organizations/{org}/products/nestaffiliate. Rules owned by Hub; companion branch feature/radar-europa-backend adds append-only manual evidence and server-only query/Meta observation writes. No blind rules replacement.
- Connect has its own WhatsApp provider and tests; it is not changed. millionsnest-backend README delegates commercial authority to Hub. Existing GCP runtime/secrets/IAM/billing not inspected directly.

## Changes in this foundation
- /radar-europa: manual query links, language/category dictionary, evidence entry, grouped list, review notes, score coverage, financial simulation, JSON export, official API test/search.
- packages/radar/src/europe.ts: manual evidence, conservative grouping, score weights 20/15/10/20/15/10/10, weighted coverage, null handling, financial estimates.
- API: same-origin /api/v1/nestaffiliate/radar/integration/status (GET organizationId), /integration/test and /search (POST organizationId, country, term, status). Hub requires global operator plus allowlisted org. Never expose tokens to client.
- Browser test success means a provider query completed; commercial result validity requires human inspection. No automatic qualification while risk/local demand/conservative margin gates remain incomplete.

## Meta setup
Official: https://www.facebook.com/id ; https://www.facebook.com/ads/library/api ; https://developers.facebook.com/apps/ ; https://developers.facebook.com/docs/graph-api/reference/ads_archive/ ; https://developers.facebook.com/tools/debug/
1. Verify identity and location; request access; create separate authorized developer app. Never reuse WhatsApp token or change production app.
2. In existing Cloud Run service, bind dedicated Secret Manager secret as META_AD_LIBRARY_TOKEN only after IAM/permission and cost review. Set META_GRAPH_VERSION to verified supported version (official docs v27.0 at audit), META_AD_LIBRARY_ORGANIZATION_ID to authorized org, META_AD_LIBRARY_MAX_QUERIES_PER_DAY (default 20 page calls, max 100), META_AD_LIBRARY_MAX_PAGES_PER_QUERY (default 2, max 3). META_AD_LIBRARY_ENABLED must remain false until approved config. Do not paste secrets in chats or logs.
3. Test in staging with ES and PT commercial terms. Verify ad IDs, reach semantics, payload sanitation, permission errors. Bearer authentication implemented; verify actual provider acceptance before release. Operator verified a real Spanish commercial query (`ES`, `recetas`, ACTIVE, ad_type ALL, Graph v27.0) on 17 December 2026 using Graph API Explorer: 10 rows and cursor pagination, 637 ms reported. No token, cursor or raw paging URL retained. Backend bearer request, full fields, PT, IAM and Cloud Run remain unverified. Rotate the credential exposed in the copied Explorer response before storing it.

## Test / release
Run pnpm lint, typecheck, test, build and e2e using repository workflow. Unit file tests/unit/radarEurope.test.ts is synthetic; no live proof. Hub companion script scripts/test-nestaffiliate-europe-radar.ts and Rules emulator tests required. Do not merge/deploy without both PRs checked, staging, rules validation and smoke. No ad activation, new service or billing changes authorized here.

## Unfinished / explicit limitations
- Manual evidence cloud persistence requires companion Hub rules deployment; session-only fallback is explicitly labeled, export JSON before exiting.
- Human score edits and simulation currently session-only; JSON exports capture them. No automatic linkage of translated offers or PT competitor matching; exact conservative group keys only.
- API normalized observations stored separately; frontend lists latest API response, not yet unified with manual grouping/ranking. No automatic field discovery or complete demography/targeting, no cache, no explicit server-side job cancellation endpoint, no retention job. No automatic monitoring.
- Missing: full validation dossiers, score revision storage, configurable weights UI, competitor graph, PDF, persisted product selection/lab/campaign planning, complete i18n, audit and E2E, accessible browser validation, production deployment, and commercial research. No 50/10/3 results invented. No paid API used.
- Budget alert and hard runtime limits still need infrastructure verification. No claim of zero cloud cost.

## Continuation — 17 December 2026
- First NestAffiliate CI: lint, TypeScript, 61 unit/integration files including nine Europe tests passed; audit failed on 18 known dependency advisories. Registry-generated package/lock repair candidate passed pnpm audit with no known vulnerabilities; exact candidate package/lock applied. Final build/E2E and CI of committed revision still required.
- Hub: fixed TypeScript import extension and rebuilt Firestore rules as an exact additive insertion over the original baseline. Added emulator tests for manual evidence, source forgery, secrets, viewer and tenant boundary. No existing shared rules intentionally modified.
- Added bounded response reader, quota-per-attempt retry and Retry-After, API history, CSV with spreadsheet formula protection, original product briefing Markdown and production checklist draft. These are source changes pending final CI. Lab/assessment state is still session-only, not certified selection.
- Temporary dependency repair workflow was only used to generate the registry lock candidate; removed after application. No security gate bypassed.
- PRs: NestAffiliate #118, Hub #542. Keep production unchanged until tests and staging pass.

- 17 December continuation: previous heads passed both frontend CI jobs and all 18 Hub workflows. Preserve latest main Cash First / seasonal / manual global research functionality and main dependency lockfile in branch integration; rerun CI at merged branch revision. The real Explorer sample is access proof only, not proof of sales, profitability, country-specific EU reach or production readiness.

## Continuation — verified official credential and Cash First bridge
- Existing authorized deployment WIF validated secret metadata/version, queried v27.0 commercial ads with the exact backend fields in ES (recetas) and PT (receitas): ten valid IDs and numerical EU reach per market, pagination present; no raw provider data or token logged. Exact Hub runtime secret permission verified in workflow 50151850465. This is not a production API route smoke.
- Global Radar PR #121 Offer DNA and conservative margin integrated. Global Mining can import tenant-scoped Meta ad signals on demand: separate AD_SIGNAL outcome, explicitly excluded from distinct-offer/independent-offer-source counts; target country remains a hypothesis. Global rows are session state; export to preserve them. No launch authorization, paid media or profitability claim.
- Hub release candidate #544 is based on the live production baseline (not all pending main commits); wait for release gates and exact runtime configuration before public rollout.
