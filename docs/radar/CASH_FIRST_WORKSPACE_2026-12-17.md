# Global Cash First — persistent research workspace
17 December 2026

This release extends the existing Europe Radar and Offer DNA, independently of
affiliate scoring. Organization-scoped `globalResearchDrafts` holds
OBSERVATION, CONCEPT and REVIEW records, all explicitly HUMAN_RESEARCH.
Authenticated viewers read; editors create; only author/admin may archive.
Create-only records, server timestamps, transaction-based duplicate prevention,
no hard delete or client modification of original research. Firestore Rules
are managed by MillionsNest Hub. Existing Meta observations remain server owned.

The home shows global deduplicated offer counts, independent concepts and dossiers
with minimum research inputs; these are research milestones, not sales forecasts.
Stored concepts and reviews survive changing market and sign-in/device. Research
can be imported/exported using the existing v1 JSON observation contract; dossier
exports include the latest assessment. An active query is limited to 1500 drafts
and flags partial results. Imports up to 1000 observations are idempotent by ID;
a partially interrupted import can be retried without overwriting prior records.
No background jobs or paid services added.

Manual score reviews require linked current (30-day) actual listing observations
and a justification. Ads, missing/archived observations, stale data, and
cross-destination data do not add coverage. Operational gates (verified positive
margin, tested product, eligibility and approved demo/budget) cannot be passed
by this client. No launch authorization, checkout, payment, ad creation or
provider approval is present. A human score is not a verified fact, probability
of a sale or substitute for temporal/saturation research.

The concept list stores immutable hypotheses. New concept revisions must be
registered as distinct drafts; full edit/revision workflow and product/commerce
gates remain separate future milestones. E2E mock mode deliberately maintains
session-local records; production uses Firestore and does not silently fall back
to local writes.
