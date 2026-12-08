# V16 performance candidate

The source deployment remains unchanged: index.html continues to enumerate all active question scripts and the existing validator and acquisition pipeline remain authoritative. Run `node scripts/build-lazy.cjs` to generate an isolated static preview in `.build/lazy/`. Serve that directory with an HTTP server. Do not overwrite the source index or deploy this build until validation and release approval.

The generated catalog includes IDs, domains and study-only flags for counts, coverage, progress and filtering. Full question text, answers, explanations and source metadata are loaded from a content-addressed JSON bank only when starting a session. Existing session and result storage formats remain unchanged. Backup validation loads only banks referenced by item-level history. Offline download includes all manifest-listed packs. The loader validates identity, order, count, domain and tier before replacing the metadata bank; this is not an independent content authenticity check.

The dedicated browser test records eager versus lazy startup request counts, decoded resource bytes and elapsed time on fresh local browser contexts; local timing is not a mobile network benchmark. It checks no full-bank requests at startup, retry after a failed bank fetch, saved attempt resume, backup restoration and offline session start. Existing eager browser suites remain required. Production Pages still serves the original source unless explicitly migrated to an artifact-based deployment. The output must be regenerated for each content release.

Known follow-up: test all 74 lazy routes, verify under throttled networks and real devices, review deployment permissions and rollback, and audit storage quota behavior with large banks.

## Verification hardening

The generated manifest is content-versioned. Full bank responses are checked against the hash in their filenames on secure origins using Web Crypto, and then checked against index metadata. Distribution includes source and license notices. Offline cache names are scoped to the deployment path; existing legacy snapshots are recognized until replaced or removed. Exact all-bank content parity and altered-content rejection are covered by the expanded browser suite.

## Production cutover

The workflow `Publish optimized CertForge` builds from the authoritative source at each main commit, validates the library, generates the per-certification packs, runs lazy and UI regressions, and publishes only after they succeed. Deployment is restricted to main and uses the GitHub Pages environment with minimal deployment permissions.

One-time repository configuration: open Settings > Pages > Build and deployment > Source and select GitHub Actions. If the source is already GitHub Actions, no change is necessary. Run the publishing workflow on main after the change, or push a validated main commit. Verify the public HTML references bank-index.js and bank-loader.js and contains no eager question script tags. Test a fresh browser session and start an exam; check for the selected bank request. Do not report the speed improvement as live before verifying the actual site.

Rollback: select Deploy from a branch, main / (root), to restore the unchanged source-index deployment. Existing local learning storage uses the same keys in both modes. Old offline copies may require refreshing while connected.
