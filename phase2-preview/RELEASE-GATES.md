# Phase 2 release gates
This is a staging-only UI. Do not publish or accept credentials until authentication is connected.
- Create a designated staff account through the identity provider's invitation flow; verify identity and role separately. Require MFA before production.
- Keep the private schema unexposed. Use a narrowly scoped server interface that validates the user's token and role; never embed service credentials in browser code.
- Test anonymous, ordinary authenticated, disabled staff, secretariat, treasurer and administrator access, including cross-role denial.
- Test approval, duplicate approval, partial payment, duplicate payment, renewal idempotency and audit attribution with fictional data.
- Export schema and encrypted data to restricted storage; verify restoration in an isolated environment. Do not store member data in Git.
- Verify privacy notice, processor agreement, retention and incident procedure before importing member records.
- Keep production main and backup branch unchanged until release gates pass. Roll back website using known-good commit; database rollback requires separately verified restore or forward repair.
