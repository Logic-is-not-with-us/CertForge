# UI release 1

Integrated with library checkpoint 3d2f5bd158994220c63591f39b78aa83514ac023.

Features: responsive catalog, favorites, search, exam and study modes, bookmarks, scheduled review, personalized targets, local analytics, export/import, accessible ordering/matching controls, offline snapshots and installable PWA.

Independent practice, not official exams. New structured formats require reviewed library content. Browser storage is local and can be cleared by the browser. Use backups. Native installation behavior varies by platform. Offline snapshots must be refreshed manually after updates.

Validation: `node tests/validate.cjs`; UI regression and screenshots: `.github/workflows/ui-ux.yml`.

Pre-release UI baseline: b230eaa6d2375685242c328d17af73144b05d426. Production rollback baseline: 3d2f5bd158994220c63591f39b78aa83514ac023. Roll back UI changes through a reviewed revert, retaining subsequently added library content.
