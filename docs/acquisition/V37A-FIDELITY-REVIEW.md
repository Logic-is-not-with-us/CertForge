# V37A fidelity audit: initial review, 2026-12-09

## Evidence and limitations

- V34A and V35A passed their full acquisition and browser checks; merged PR 13. V36A independently passed but was generated against V33A, so re-import its pinned source records against the combined baseline.
- ISC2 official current CISSP outline: https://www.isc2.org/certifications/cissp/cissp-certification-exam-outline (100–150 items, 180 minutes, 8 weighted domains; new outline effective 2027-04-15).
- ISC2 CAT: https://www.isc2.org/certifications/computerized-adaptive-testing (adaptive item selection, 25 pretest items, no answer review, confidence-based stopping).
- ISC2 scoring: https://www.isc2.org/register-for-exam/exam-scoring-faqs (statistical item calibration and equating). No vendor calibration data or confidential questions used.
- CompTIA SY0-801 objective document v2.0: https://assets.ctfassets.net/82ripq7fjls2/6TYWUym0Nudqa8nGEnegjG/efe4d00ab0b7980a594b83edf67db802/CompTIA_Security__SY0-801_Exam_Objectives__2.0_.pdf
- CompTIA source inventories V35A include 54 multiple-response items and 96 text exhibits, which are not evidence of actual performance-based scoring.
- Engine select() fills an unmet domain quota from any remaining item. This is acceptable for an explicitly identified diagnostic, not a blueprint-compliant form. V37A reports violations using actual selector behavior, not the intended algorithm. Do not silently count such a form as faithful.

## Exploratory content review

20 items examined (four each from the first Security+ and Network+ source packs and CISSP domains 1, 3, 7). Selection is deterministic by pack position, not a representative random sample. This is assistant review, not independent SME approval.

| Item ID | Finding | Disposition |
|---|---|---|
| secplus-ext-v35a-examforge-1c7e24c311661a93e7 | Recognizes nonrepudiation; key valid in ordinary private-key-control assumptions, weak distractors. | Retain study-only |
| secplus-ext-v35a-examforge-991aae55364814abbd | Stolen laptop encryption; assumes powered-off or locked device and protected key. | Clarify operating state in future revision |
| secplus-ext-v35a-examforge-0e3700af092d41b9b2 | Cookie reuse vector; alternatives mostly unrelated. | Retain study-only |
| secplus-ext-v35a-examforge-2425462946c9a38d91 | Indirect prompt injection recognition; good current topic, not deep analysis. | Retain study-only |
| network-ext-v35a-examforge-d3cb253b754449c0ed | RFC1918 range recognition; plausible address distractors. | Retain study-only |
| network-ext-v35a-examforge-18c6756bd1c77e1dd8 | Change control recognition; plausible governance choices in part. | Retain study-only |
| network-ext-v35a-examforge-dcf724af78ecd1641c | NAS versus SAN; two plainly implausible distractors. | Strengthen distractors |
| network-ext-v35a-examforge-53a0de832c6f9a288f | Git conflict recognition; scenario straightforward. | Retain study-only |
| cissp-ext-v36a-rizwan-d1-001 | Ethics recognition; correct high-level principle but weak alternatives. | Retain study-only |
| cissp-ext-v36a-rizwan-d1-029 | HIPAA identification, not medium-demand reasoning. | Reclassify cognitive demand as recall |
| cissp-ext-v36a-rizwan-d1-063 | Screening recognition. | Retain study-only |
| cissp-ext-v36a-rizwan-d1-092 | Source hard label; single obviously reasonable supplier-risk action, no substantial trade-off. | Reclassify cognitive demand; improve distractors |
| cissp-ext-v36a-rizwan-d3-001 | Zero trust recognition. | Retain study-only |
| cissp-ext-v36a-rizwan-d3-027 | RMF stage identification; moderate recall/application. | Retain study-only |
| cissp-ext-v36a-rizwan-d3-054 | EMI grounding and shielding; distractors unrelated and correct option much longer. | Improve distractors |
| cissp-ext-v36a-rizwan-d3-080 | Source hard label; side-channel recognition with direct cue. | Reclassify cognitive demand |
| cissp-ext-v36a-rizwan-d7-001 | Order-of-volatility concept; CPU register/cache capture may not be feasible in actual response. | Qualify theoretical vs operational context |
| cissp-ext-v36a-rizwan-d7-027 | Hardening obvious answer; implausible alternatives. | Improve distractors |
| cissp-ext-v36a-rizwan-d7-055 | Source hard label; natural surveillance recognition, unrelated alternatives. | Reclassify cognitive demand |
| cissp-ext-v36a-rizwan-d7-082 | Source hard label; obvious offboarding answer with three unrealistic alternatives; immediate revocation on notice is context-dependent. | Require SME review and context revision |

Do not equate source difficulty labels, question length, keyword heuristics, or raw quantity with exam difficulty. No item is promoted based on this review. Proposed next step: independent technical review by item, revised plausible distractors, scenario-family deduplication, then anonymized pilot attempts with consent, item facility, discrimination and timing. No pass prediction until independently validated against actual outcomes; no proprietary exam items needed.
