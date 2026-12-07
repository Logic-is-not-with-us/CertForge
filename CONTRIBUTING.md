# Contributing to CertForge

## Content policy
- Author original scenarios and original distractors. Never submit actual or recalled live exam items, leaked exam dumps, paid question-bank copies or material you have no right to redistribute.
- Use official public examination objectives, published standards and vendor documentation as topic references; link to official sample assessments rather than copying them.
- Include a stable question ID, certification version, domain, four distinct options, one correct answer and an explanation. Current questions are tagged original draft.
- Prefer plausible alternatives that are partially correct but inferior in the stated context. Avoid clues from answer length, obvious absurd distractors, repeated stems or undisclosed assumptions.
- A second subject-matter reviewer should verify technical correctness, domain alignment, distractor quality and ambiguity before an item is treated as reviewed.
- Report a question by ID in an issue. Explain the issue and cite supporting official documentation without reproducing protected material.

## Roadmap
1. Expand the initial banks to at least one original full-length set per fixed-length certification.
2. Implement exam blueprints, proportional domain sampling, multi-select and case-based items.
3. Add independent review, source dates, per-item objective IDs and a versioned item lifecycle.
4. Add multiple genuinely distinct exam forms and exposure tracking to reduce memorization bias.
5. Add hands-on lab tracks separately. Do not claim that fixed MCQs reproduce adaptive, practical, case-based or scaled-scoring exams.

## Validation
Run `node tests/validate.cjs` from the repository root. Structural checks do not establish factual correctness, real examination difficulty, readiness or a guaranteed pass.
