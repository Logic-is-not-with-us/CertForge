# CertForge

Free, independent certification practice for IT management, governance, cybersecurity, cloud and infrastructure professionals.

## V7 checkpoint

- 74 certification catalog entries, 25 internal question banks, 1,093 original draft questions (including 10 multiple-response items).
- 37 certification entries link to provider-hosted preparation resources; some require purchase.
- Nine full-length-by-question-count sets: three ITIL tracks, CISM, CGEIT, CISA, CRISC, COBIT 7 Foundation and PMP. CISM, CGEIT, CISA and CRISC have 150 questions each. COBIT 7 has 75 questions, 120 minutes and a 65% threshold. PMP has 192 available questions and assembles a 180-question, 240-minute form with rounded domain weights, grouped case studies and two optional timed breaks. Other banks are diagnostic only.
- Responsive desktop/mobile UI, light/dark themes, exam and study modes, multi-select support, explanations, saved sessions, domain scores, attempt review, and mistake practice.
- Six verified published domain-weight profiles (PMP, CISM, CGEIT, CISA, CRISC, COBIT 7); visible bank shortfalls and fallback-sampling disclosures.
- Local exposure tracking and domain-constrained form capacity. See [complete coverage register](docs/COVERAGE.md).
- PMP practice approximation: 12 case questions followed by two sections of 84 independent items, with locked completed sections and persistent break timing. PMI does not prescribe those exact practice section sizes. All items count toward raw practice accuracy; unscored pretest items, drag-and-drop and hands-on practicums are not reproduced.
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
