# Online portfolio editor

Use /admin on https://mbzolfaghari.ir. The production project requires a private Blob store (BLOB_READ_WRITE_TOKEN) and MBZ_ADMIN_HASH (SHA-256 hex of a randomly generated 192-bit access key). Keep the key outside Git. Sessions last eight hours. To revoke all sessions delete the sessions/ blobs. Rotate the hash and redeploy if the key is lost.

Run npm ci and node scripts/stage-cms.cjs ../cms-public from the repository root with a clean staging directory named cms-public. Then run node scripts/test-editor.cjs. Deploy only the staged directory to the linked Vercel project. A raw repository deployment would serve static pages ahead of rewrites. The offline editor and build scripts must remain private.

Online changes live in portfolio.json in private Blob storage, separate from Git. Back it up and check saved field mappings before changing the order of translated elements in the templates. New projects and articles use entry-*.html. Existing case studies are edited under Pages. PDF/Word exports still use the offline workflow. Uploaded images remain stored after replacement. Page counts use one Blob per document navigation, with a 30-day expiry and a 10,000 record query cap. Monitor operation quotas. Use a separate store for future staging tests.
