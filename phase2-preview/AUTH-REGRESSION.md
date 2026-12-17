# Authentication regression gates

Incident: recovery email redirected to localhost, then to public home without a recovery handler. Database check on 17 Dec 2026 confirmed one designated account, one confirmed email and one sign-in record. This does not establish password setup or administrator authorization.

Release must fail unless all cases pass on production-equivalent HTTPS staging:

| Case | Expected |
|---|---|
| Invite and recovery | Dedicated recovery route, never localhost or ordinary homepage |
| Valid recovery | Verify session, show password form, update password, clear token URL and sign out |
| Expired or reused link | Clear error and controlled resend; no redirect loop |
| Missing or malformed token | No password form or privileged access |
| Normal login | Verified user, enabled staff role and MFA before member data |
| Nonstaff or disabled staff | Denied server-side |
| Mobile and desktop | Complete flow in fresh browser sessions |
| Mail delay or throttling | Clear status, cooldown, no repeated automatic sends |
| Security | No tokens in logs, analytics, screenshots or referrers; no service key in browser |
| Rollback | Preserve main and backup branch; verify restore before live member data |

Use only synthetic membership records in testing. Do not grant administrator access until MFA and authorization checks are implemented. Do not change existing accounts or expose private schema. Record test evidence without credentials. All cases remain unverified until executed.
