# TASK-002 Implementation Plan

## Approach
1. Cut task branch `docs/every-screen` from `main`.
2. Read every page beside the app's code, its amendments and its changelog, and list what is no longer true.
3. Write the new pages in files of their own, `other-screens.ts` and `beyond-android.ts`, and place them in the parts they belong to.
4. Correct the other pages, the module diagram, the code reference and the site's description.
5. Run the tests, the build and the sitemap tool, and look at the pages at the width of a phone and of a desk.

## Files Touched
- `src/app/content/`
- `src/app/api/`
- `src/app/core/structured-data.ts`, `src/app/core/seo.service.ts`, `src/app/pages/home.ts`, `src/index.html`
- `README.md`

## Risks & Rollback
- Risk: a fact written from memory. Mitigation: each was read in the code, and what nobody has tried is said to be untried.
- Risk: a link that dies with its section. Mitigation: `release-notes#alpha` was the only one with a link to it, and the tests check every internal link.
- Rollback: Revert the merge.
