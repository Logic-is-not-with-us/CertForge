# Structured practice questions

Ordering and matching are independent practice interfaces, not replicas of a provider's proprietary examination UI. They use all-or-nothing grading; no official partial-credit policy is implied.

## Ordering

Use the existing item fields (id, domain, question, explanation, origin and provenance where applicable), plus:

```json
{
  "kind": "ordering",
  "options": ["Second", "First", "Third"],
  "answer": ["First", "Second", "Third"]
}
```

Provide 2–12 distinct nonempty options and at least two distinct answer values, all drawn from options. The answer array is in the exact correct order; optional distractors may be included. Candidates build a sequence and can move or remove steps without dragging.

## Matching

```json
{
  "kind": "matching",
  "options": ["One", "Two", "Three"],
  "pairs": {
    "Alpha": "One",
    "Beta": "Two",
    "Gamma": "Two"
  }
}
```

Provide 2–12 distinct options and 2–12 unique nonempty prompt labels. Every pair value must be in options. Repeated answer choices are allowed; no separate answer field is required. Reserved object keys are rejected.

## Integration

The engine validates responses and grades exact sequences or matching maps. An incomplete response is not counted as fully answered. Study feedback, attempt review, local sessions, backup and restore use the same model. Existing multiple-choice, multiple-response and true/false formats remain supported.

Use independently authored or properly licensed content and preserve source attribution. The examples above are synthetic engineering fixtures only; they are not published certification questions. The library owner should add reviewed content and adjust the inventory count and blueprint expectations as part of its own content release.

Run `node tests/validate.cjs` and `node tests/ui-ux.cjs` before release.
