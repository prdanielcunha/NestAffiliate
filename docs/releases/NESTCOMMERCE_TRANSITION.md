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

## Follow-up 2026-12-18
The existing production deployment (90ed3de) passed Hosting, API proxy, App Check header and public legal smoke checks. Firebase Hosting recognized the new custom domain CNAME and reported certificate provisioning; HTTPS on the new host was not yet available. The old host remained connected. Real Google login on the old host succeeded after device verification; the owner workspace displayed the separate central and both operation menus, 17 saved affiliate campaigns, and persisted Meta evidence. No sales or external publications were initiated. The public root is now dedicated to the operation chooser, with the independent affiliate partner overview retained at /about. Login copy identifies both operations. WIF restrictions and new-host reCAPTCHA/App Check, login and integration callbacks must still be verified before a canonical domain or repository rename.

Later verification: both Hosting domains were connected and HTTPS worked on the new host. Real Google login succeeded on nestcommerce.millionsnest.com and both workspaces loaded actual data. Shopee showed Open API connected. Pinterest remained Trial/Sandbox with Standard approval still external. Legacy OAuth callback routes for Mercado Livre and Pinterest require same-origin sessionStorage. New-host connection actions navigate to the registered old-host Connections page before creating OAuth state/PKCE, retaining both domains and provider registrations. No OAuth secret or state crosses origins. The MillionsNest infrastructure bootstrap workflow explicitly gates WIF on the original repository name and uses repository-name IAM bindings for both web deployer and signal broker; do not rename before a coordinated, scoped infrastructure migration.

The old domain retains its public affiliate product overview for partner reviews, while its authenticated root remains the Commerce hub. The new domain is the public NestCommerce entry. Production legal and public-home checks run on both hosts.
