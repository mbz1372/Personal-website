# Online portfolio editor

Use /admin on https://mbzolfaghari.ir. The production project requires a private Blob store (BLOB_READ_WRITE_TOKEN) and MBZ_ADMIN_HASH (SHA-256 hex of a randomly generated 192-bit access key). Keep the key outside Git. Sessions last eight hours. To revoke all sessions delete the sessions/ blobs. Rotate the hash and redeploy if the key is lost.

Run npm ci and node scripts/stage-cms.cjs ../cms-public from the repository root with a clean staging directory named cms-public. Then run node scripts/test-editor.cjs. Deploy only the staged directory to the linked Vercel project. A raw repository deployment would serve static pages ahead of rewrites. The offline editor and build scripts must remain private.

Online changes live in portfolio.json in private Blob storage, separate from Git. Back it up and check saved field mappings before changing the order of translated elements in the templates. New projects and articles use entry-*.html. Existing case studies are edited under Pages. The résumé page downloads PDF and DOCX files from /api/resume generated from the published version. Legacy static assets remain available separately. Uploaded images remain stored after replacement. Page counts use one Blob per document navigation, with a 30-day expiry and a 10,000 record query cap. Monitor operation quotas. Use a separate store for future staging tests.


Use the Security tab to enroll an authenticator, store the recovery secret separately, and revoke other sessions. MFA is inactive until a valid code is confirmed. If locked out, the project owner can rotate the login hash, revoke sessions and reset mfa.json in the private store. No secrets belong in Git.

The Connections tab configures optional Google identifiers, approved quotations, an external booking URL and available half-hour slots for the next 85 days. Deleting a booked message reopens its slot if still published. Requests are private for 90 days. The editor stores a 90-day content snapshot on publication. It does not separately back up media. Reports use UTC and count browser navigations and clicks, including tests. Google Analytics loads only after opt-in when configured.

Run node scripts/test-editor.cjs, node scripts/check-security.cjs and node scripts/check-upgrade.cjs before release. Build the staging directory using the script above on Node 24 with esbuild installed. Always test a protected deployment before updating the live alias. Browser smoke tests require Playwright and Chrome. The admin test uses a local key and should be adapted after MFA enrollment.
