# CertForge

Free, independent certification practice for IT management, governance, cybersecurity, cloud and infrastructure professionals.

## V5 checkpoint

- 74 certification catalog entries, 25 internal question banks, 598 original draft questions (including 10 multiple-response items).
- 36 certification entries link to provider-hosted preparation resources; some require purchase.
- Five full-length-by-question-count sets: three ITIL tracks, CISM and CGEIT. CISM and CGEIT each have 150 questions, 240 minutes and one complete draft form matching rounded published domain weights. Other banks are diagnostic only.
- Responsive desktop/mobile UI, light/dark themes, exam and study modes, multi-select support, explanations, saved sessions, domain scores, attempt review, and mistake practice.
- Five verified published domain-weight profiles (PMP, CISM, CGEIT, CISA, CRISC); visible bank shortfalls and fallback-sampling disclosures.
- Local question-exposure tracking and explicit warnings when there are fewer than two disjoint full-length forms.
- Static hosting: no account, backend, or API key. Progress is stored in the current browser.

The site does not claim to reproduce proprietary exam interfaces, actual examination items, computer-adaptive scoring, performance labs, or official pass results. Full-length does not imply calibrated difficulty.

## Source integrity

See [source register](docs/SOURCES.md) and [contribution rules](CONTRIBUTING.md). The existing internal questions are independently authored draft items. No historical confidential examination questions have been imported. Official provider samples are linked rather than copied without permission.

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
