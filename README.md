# CertForge

Free, independent certification practice for IT management, governance, cybersecurity, cloud and infrastructure professionals.

## V13 bulk recovery checkpoint

- 74 certification catalog entries, 74 internal question banks, 4,124 previously validated items plus 5,015 normalized licensed candidates, activated with exact-stem deduplication. Run `node tests/coverage-report.cjs` for the exact live bank totals. Every bank has at least 10 items.
- 38 certification entries link to provider-hosted preparation resources; some require purchase.
- Sixteen full-length-by-question-count sets: all six ITIL v5 tracks, PMP, CISM, CGEIT, CISA, CRISC, COBIT 7, PRINCE2 7 Foundation, AWS SAA-C03, AWS SCS-C03 and PSM I. The remaining tracks require profile verification, blueprint mapping or performance-based simulations; larger banks do not imply fixed-length fidelity.
- 21 self-assessed practical exercises across OSCP, CCIE, RHCE, RHCSA, CKA, CKS and CKAD. A separate authorized lab environment is required; no automated execution or grading.
- Responsive desktop/mobile UI, light/dark themes, exam and study modes, multi-select support, explanations, saved sessions, domain scores, attempt review, and mistake practice.
- Eight verified published domain-weight profiles (PMP, CISM, CGEIT, CISA, CRISC, COBIT 7, AWS SAA-C03 and SCS-C03); visible bank shortfalls and fallback-sampling disclosures.
- Local exposure tracking and domain-constrained form capacity. See [complete coverage register](docs/COVERAGE.md).
- PMP practice approximation: 12 case questions followed by two sections of 84 independent items, with locked completed sections and persistent break timing. PMI does not prescribe those exact practice section sizes. All items count toward raw practice accuracy; unscored pretest items, drag-and-drop and hands-on practicums are not reproduced.
- Static hosting: no account, backend, or API key. Progress is stored in the current browser.

The site does not claim to reproduce proprietary exam interfaces, actual examination items, computer-adaptive scoring, performance labs, or official pass results. Full-length does not imply calibrated difficulty.

## Source integrity

See [source register](docs/SOURCES.md) and [contribution rules](CONTRIBUTING.md). The bank combines CertForge-authored drafts with MIT- and CC BY 4.0-licensed third-party original practice drafts. External items retain attribution and are not independently reviewed. No historical confidential examination questions have been imported. Official provider samples are linked rather than copied without permission.

## Publish

Open repository Settings → Pages → Deploy from a branch → main / (root) → Save. Expected URL: https://logic-is-not-with-us.github.io/CertForge/

## Validate

```sh
node tests/validate.cjs
npm install --no-save playwright@1.57.0
npx playwright install chromium
node tests/browser.cjs
```

CI runs structural, exam-engine and Chromium smoke checks. These cannot substitute for independent subject-matter review or exam-blueprint validation.

## Current gaps

Expand licensed and verified original banks, map every item to version-specific objectives, add full-length forms across certifications, implement exam-specific section controls and practical labs, and perform expert and accessibility review. Do not present catalog-only entries or incomplete diagnostic banks as complete mock exams.
