# V17A CompTIA profile alignment (2026-12-08)

Checkpoint before work: e9b6bbf2722324c2f571866f8fd27be99a6379f0. Main was 72fef75c5d6a6114d3f7c6ab77b26540497cba3a; acquisition was seven commits ahead and six behind. No merge into main. V16B and V16C job steps confirmed successful via GitHub Actions. Artifacts 16144258161 and 16145502874 listed as unexpired; ZIP contents not inspected.

## Profile changes
Catalog commit c44d9376c8c0379ab2869af5569c07f112d9a20b sets maximum-length simulation convention, published domain weights, duration, code and verification dates for CySA+ CS0-004 (85/165), PenTest+ PT0-003 (90/165), Linux+ XK0-006 (90/90). Official objectives documents 2.0, 3.0 and 5.0 respectively, page 3 visually inspected. Sources in catalog. PBQ mix and scaled scoring not implemented. No question eligibility changes, no new questions.

## Existing source alignment and practical candidates
Pinned author READMEs expressly describe original material, not exam dumps, under dual code/content licensing as documented by V16B. They target current exam codes. Preserve license notices and independently inspect per-task rights before any PBQ or lab extraction.

| Track | Source repo / pinned revision | Study-only accepted | Advertised PBQ | Advertised labs |
| --- | --- | ---: | ---: | ---: |
| cysa | prof-rizwan/cysa-plus @ e3c22929f3e05fa9950e725d597e4b0908fbac6d | 379 | 30 | 20 |
| pentest | prof-rizwan/pentest-plus @ a7439bca9f08e3b3231251bf945904af947395d5 | 493 | 150 | 20 |
| linuxplus | prof-rizwan/linux-plus @ 8a7fc7dcc82cf6d07a70bf3093574bdd1a819c03 | 495 | 30 | 20 |

CySA+ all four normalized packs parsed as JSON (no upstream execution); 379 unique IDs; 379 answer strings found in options; all had nonempty explanation, source objective and study-only flag. Source domain totals: Security Operations 98, Vulnerability Management 89, Incident Response and Management 93, Reporting and Communication 99. Difficulty labels: 89 easy, 171 medium, 119 hard (source labels, not independently calibrated). All 15 objective identifiers present. The nominal maximum-length rounded quotas are 29/22/20/14 (largest remainder); source-only theoretical ceiling three distinct MCQ forms, not verified mixed forms. Review objective 1.6 especially (only six source items). No promotions: semantics, answer quality, near-duplicates, mapping and difficulty remain to review. Connector truncation prevented complete parsing of PenTest+ and Linux+ packs; do not report their domain distribution as verified.

## Next execution
Run node tests/validate.cjs and node tests/coverage-report.cjs in a full checkout; re-run dual depth report, preserve 5x/10x stretch goals. Perform full safe literal parsing of all 14 V16B packs, review objective and difficulty mapping, inspect source PBQ data and author/content terms, add only supported reviewed structured items under separate manifest; no executing upstream JS. Keep simulations clearly distinct from real runnable labs. Do not import flashcards as mock questions. 210 PBQ and 60 lab counts are advertised, not accepted. Whole bank remains at 23,820 pending revalidation. No production readiness claimed.
