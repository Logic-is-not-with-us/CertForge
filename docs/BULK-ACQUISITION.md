# Bulk acquisition protocol

Target: approximately 10,000 accepted distinct practice items per major release, not manufactured variants. See `docs/EXAM-FIDELITY.md` for bank depth and simulator fidelity requirements. Keep the 74 existing tracks unless a separate catalog expansion is authorized.

1. Verify that the copyright owner explicitly permits redistribution of the QUESTION CONTENT, not just the software. Record source revision, author and exact license notice. MIT and CC BY 4.0 are supported. CC BY-SA 4.0 is supported only as separately identified content packs, with attribution, adaptation notices and same-license distribution; it does not relicense the rest of the application. Other licenses require compatibility review.
2. Normalize supported textual single- and multiple-answer items into the existing question schema. Do not execute upstream scripts. Unsupported graphics, ordering and case formats are excluded unless the simulator supports them. Do not import recalled live exam items.
3. Stage bounded JavaScript packs under `questions-licensed-vXX-N.js` using the existing runtime deduplication wrapper. Include stable source IDs, source URL, source revision, author, license notice URL, review status and version status. CC BY 4.0 and CC BY-SA 4.0 items must include sourceChanges.
4. Record exact staged count and pack paths in a batch manifest. Append the batch to BULK-REGISTRY.json and insert the pack script tags before labs.js. The CI validator automatically reconciles staged/accepted/duplicate counts, checks each license notice exists and verifies runtime activation. No per-batch validator edits are needed.
5. Run node tests/validate.cjs and node tests/coverage-report.cjs. Browser tests must pass; independent technical review is still needed. Update coverage using accepted, not staged counts.
6. Do not treat an unverified domain label as an official weighted mapping. Do not convert raw practice accuracy into a proprietary official scaled score.

## Supplemental study tier

Mechanically screened openly licensed material with unresolved version or repetition gaps may be published as explicitly unreviewed supplemental study drafts (`studyOnly:true`). Such items are available in untimed study/review modes only, never in timed practice, full-form counts or blueprint capacity. This is not independent technical approval; the major-release target for accepted mock-exam questions is unchanged. The original quarantine artifact remains unmodified. Source licenses and provenance still apply. Do not publish known wrong or template filler items.

## Noncommercial source license policy (2026-12-08)

Owner confirmed CertForge is free and noncommercial. CC BY-NC 4.0 content may be admitted with explicit content-level attribution, upstream terms, adaptation notice and license URL. Do not relicense such content as MIT or use it commercially without permission. License eligibility is separate from exam version and technical correctness. PassPup question pages are explicitly covered by its terms; source hashes, record counts and exclusions are reconciled. Current-version banks are draft timed-practice candidates, not official or independently validated items. Undated or insufficiently checked banks are study-only.

CC BY-NC-SA 4.0 is supported for separately licensed noncommercial content packs with full attribution and adaptation notices. ShareAlike applies to the adapted question content, not unrelated software.
