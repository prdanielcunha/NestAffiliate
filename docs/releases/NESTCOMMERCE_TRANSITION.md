# NestCommerce — transition and release checklist

## Scope
NestCommerce is the public umbrella brand; NestAffiliate remains the affiliate operation. Radar Global is the separate own-product research operation (Cash-First v2.1). No new repository, project, Firestore collections, entitlement, payments, jobs, or paid services. Existing /api/v1/nestaffiliate, OAuth callbacks, product ID, workspace IDs, storage paths and legal URLs remain unchanged. Main is homologation, production is certified.

## Navigation
- / — operation chooser (authenticated), public operation entry links (anonymous)
- /affiliate — existing Today and commission workflow; /affiliate/radar, /affiliate/campaigns, /affiliate/review/:id, /affiliate/publish/:id, /affiliate/results, /affiliate/library, /affiliate/boards, /affiliate/prompt-studio, /affiliate/video-studio.
- /global — Cash-First entry; /global/research, /global/evidence (historical Europe pilot and Meta evidence), /global/calendar.
- shared administration and existing integration connections.
- Old paths redirect in the SPA preserving query and hash. Provider callbacks are untouched.
- New brand is warm Bordeaux/Ivory with champagne accents, light/dark, editorial landing; no change to product facts or scoring; the historical Portugal-specific score remains explicitly a pilot, not a newly certified world score.

## Infrastructure observed 2026-12-17
Firebase project millionsnest; Hosting site mn-nestaffiliate-555464791734; API rewrite targets millionsnest-api in us-central1. Old custom domain connected. New custom domain added to existing Hosting and Firebase Auth authorized domains. DNS and TLS are pending. No redirect from old host until both login and provider callbacks are verified.
DNS required by Firebase: CNAME nestcommerce.millionsnest.com -> mn-nestaffiliate-555464791734.web.app. Do not replace existing records unrelated to the new host.
Before switching canonical host: verify DNS/TLS, Google OAuth consent/client, reCAPTCHA/App Check allowed domains, Hub/CORS, links and external provider callbacks on old host. Validate production sign-in with real account and no new data creation. Keep old host configured for callbacks. Public Pinterest review page /about and existing verification token stay intact.
Repository rename deferred until WIF principal restrictions and Hub workflows are checked; production and preview use Google workload identity federation. Do not rename project or app ID.

## Source references
Six master specs (2026-09-30), Radar Europa v1, Global Revenue Radar v2, Cash-First v2.1 (2026-12-17). Cash-first requires free research first, evidence, independent gates, product quality, conservative margin, no automatic spend. This release reorganizes existing surfaces; does not implement or certify full own-product checkout, fulfillment or reconciliation.
