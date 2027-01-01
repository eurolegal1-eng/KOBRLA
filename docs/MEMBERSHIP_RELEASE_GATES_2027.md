# KOBRLA membership release validation — 2027-01-01
This branch rebases only the staff portal onto the latest website, keeping the 2027 training, news, leadership and talent pages intact. No real credentials or member data are committed.

## Verified database checks (read-only / rolled-back simulation)
- Existing dedicated KOBRLA database is healthy; 6 private tables have RLS enabled, anonymous SELECT denied and restrictive AAL2 policy on every table.
- Public membership RPCs deny anonymous execution; simulated AAL1 administrator and AAL2 nonstaff could not read the RPC results, and unauthorised write attempts were denied. Simulated AAL2 administrator role recognised. Transaction rolled back. These were SQL claim simulations, not real HTTPS logins.
- Security advisor flags leaked-password protection disabled. Resolve or document provider plan constraints before release.
- Staff portal adds HTTPS guard, clears records on errors/sign-out, ignores superseded responses, inactivity logout, defaults renewal to current year, client-side payment ceiling. Server-side payment ceiling and duplicate-reference handling must be independently validated; UI limits alone are not sufficient.

## BLOCK production merge until
1. Dedicated staff account owner confirms preview/production recovery redirect allowlist and receives the reset email; no localhost, no public home redirect. Owner sets password and MFA personally.
2. Test actual sign-in, recovery, expired and invalid links, AAL2, session expiry, mobile and desktop, nonstaff / disabled staff / cross-role denial, using fictional data only. No authentication material in logs or screenshots.
3. Test duplicate approval, duplicate/partial payment, renewals, and audit attribution. Review data minimisation (RPC return columns), retention, privacy notice, processor terms, verified backup/restore. No real data import or public intake until approved.
4. Public membership currently routes to contact; no automatic ingestion or email delivery validation. Keep existing contact and website intact.
5. Remove preview notice only after gates are documented and Robert authorises production.

## Further schema findings
- Unique constraints exist on application-to-member, payment reference and member/year subscription; audit triggers exist for inserts, updates and deletes on applications, members, payments and subscriptions. Behaviour and actor attribution remain to be tested.
- The members category constraint only supports full, associate and student; institutional onboarding needs a separately approved fee and schema workflow before it can be automated.
- The payment RPC validates positivity and duplicate references but does not enforce a remaining-balance ceiling. Decide whether credits/overpayments should be accepted and record an explicit policy before server-side changes.
