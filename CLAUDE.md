# taiwan-legal-institutions

Data and lookup functions for Taiwan's courts, prosecutors' offices, arbitration institutions, mediation committees, prisons and detention centres. No runtime dependencies, no framework, runs on servers and in browsers. Open work is in `TODO.md`, the terms of each source in `DATA_SOURCES.md`.

## Commands

pnpm, Node >= 22.

```bash
pnpm install
pnpm run lint
pnpm run type-check
pnpm test
pnpm run build   # tsup, then scripts/check-tree-shaking.mjs
```

## Structure

- `src/data/` — the data, one literal entry each. `mediation.ts` derives the committees from `townships.ts`.
- `src/institutions.ts` — `institutions`, the data files joined.
- `src/lookup.ts` — `foldTai`, `institutionKey`, `findInstitutions`, `findInstitution`.
- `src/types.ts`, `src/index.ts` — the types and the public API.

## Rules

- Change a name, short name, address, telephone, source or date only after reading the official page. See `CONTRIBUTING.md`. Never fill one in from memory.
- The git history is the record of the data: cite the official page and the date read in the commit message, and never rewrite `main`.
- Data is written with 臺, never 台.
- Prisons and detention centres stay a list apart from `institutions`: they hold people and do not hear or handle matters.
- An importer of one list must not get the others: keep `sideEffects: false`, do no work at module load except behind `/* @__PURE__ */`, and do not minify.
- No Node or DOM APIs in library code (`tsconfig.json` has no `types`).
- No release or publish setup, and `"private": true` stays, until the owner decides (`TODO.md`, e).
- Conventional commits, in English.
