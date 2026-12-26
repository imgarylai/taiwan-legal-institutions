# Contributing

## Correct an entry

1. Find the entry in `src/data/`: `courts.ts`, `prosecutors.ts`, `arbitration.ts`, `correctionalFacilities.ts`, or `townships.ts` for mediation committees.
2. Change it. Copy names and addresses as the official page writes them, but with 臺 instead of 台. A `phone` is the main number only (no fax or extension), written `(area)number` with the page's digits and hyphens.
3. Cite the official page: set `source` to it, and put the link in the commit message, where git keeps it (a pull request text is not part of the history). Use the authority's own page, not a third-party list. A new host needs a row in `DATA_SOURCES.md`.
4. Move `checkedOn` of that entry, and of no other, to the day you read the page (`YYYY-MM-DD`).
5. If the page was read from an Internet Archive copy, say so in a comment above the entry with the date of the copy. Remove such a comment once the live page has been read.

Mediation committees are not written by hand. Correct the county's row in `townships.ts` and move the date in that row: it becomes the `checkedOn` of the county's committees.

If you rename a court that others name in `appealsTo`, change those too; the tests will tell you.

## Check

```bash
pnpm install
pnpm run lint
pnpm run type-check
pnpm test
pnpm run build
```

The tests hold the number of entries of each kind. If an institution was really opened or closed, change the count in `src/institutions.test.ts` and in both READMEs, and cite the official notice.

## Commits

The git history is the record of the data, so make one correction per commit and never rewrite what is on `main`. Messages follow [Conventional Commits](https://www.conventionalcommits.org/):

```text
fix(courts): correct the address of 臺灣臺北地方法院

Read 2026-12-26: https://www.judicial.gov.tw/tw/np-1889-1.html
```
