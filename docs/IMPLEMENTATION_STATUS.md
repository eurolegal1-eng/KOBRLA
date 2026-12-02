# KOBRLA implementation status — 2 December 2026

## Verified source
Netlify overview supplied by Robert identifies papaya-druid-6d031f, kobrla.org and production main@fef3520. GitHub eurolegal1-eng/KOBRLA has the same full commit. After reconnection the eurolegal1-eng account has pull=true and push=true. No production deployment has been performed.

## Source changes in this review branch
- upgrade-review.html: reviewed KO/EN membership, leadership/committee, programme and member workspace preview; noindex; no real application, legal acceptance or payment.
- integration-draft: disabled Netlify/Supabase intake and review API scaffold, private table migration and seven unit tests. NOT production ready. Email sending, effective acceptance, payment collection, immutable audit log, profile uploads and Notion synchronisation remain unimplemented.
- source-register.json: persistent source/deployment identifiers so they need not be requested again.

## Existing production features to preserve
contact.html already contains a Netlify form named contact with membership category, optional committee preference, privacy acknowledgement and marketing choice. The screenshot shows past form submissions; do not delete or replace them. These are enquiries, not evidence of a completed member-admission contract.

## Remaining deployment dependencies
1. Write access is verified. Keep work in a review branch; do not merge to production without the release approval.
2. Confirm adopted Constitution, fee schedule, cancellation terms and legal contracting capacity; record board resolutions rather than treating an admin button as a Board decision.
3. Configure a dedicated private database, server-only credentials, verified mail delivery and anti-abuse controls. No additional paid service has been provisioned.
4. Connect the form to the API in staging, implement idempotency replay, immutable audit and durable notice dispatch; complete real DB, mail, permission and mobile tests before launch.
5. Notion block limit prevents creation. CSV import structure exists separately; no automated sync is claimed.

## Approval boundary
Continue reversible source preparation and tests autonomously. Obtain Robert's approval for the concrete production release and for payments or legally binding acceptance. Never publish private member data or server secrets to this public repository.
