# Hand-over list

Do b before the package or the repository goes public.

## b. Read each address and telephone again at its live official source

On 2026-12-26 the addresses and telephones matched the pages listed in `DATA_SOURCES.md`, but most were read from Internet Archive copies, because the sites did not answer from that network. Start with the oldest: 中華不動產仲裁協會 (copy of 2024-04-15) and 明德外役監獄 (2025).

**Done when:** every entry with an address has a new `checkedOn` after a read of the live official page, or is listed in the pull request as unreachable with what was tried; comments about old copies are removed for the entries that were read live; the READMEs' note about Internet Archive copies still says what is true; and `pnpm test` passes.

## c. Update check

A script that compares the data with the official pages, and a scheduled workflow that opens an issue about the differences. It never changes data and never opens a pull request with data changes. Only this workflow gets `issues: write`; the test workflow stays `contents: read`. A page that does not answer is reported as not checked, not as unchanged. The township list takes a county code (`ListTown1/A`); without one it answers with an empty list.

**Done when:** the script has tests on saved page samples for a changed address, a new entry, a missing entry and an unreachable page; a manual run of the workflow opens one issue for a planted difference, and a second run does not open a duplicate; and the run leaves `git status` clean.

## d. Second version, not now: case words and case numbers

Common case words (字別) and parsing of case numbers, only from official texts.

**Done when:** every case word cites the official text it comes from, with `source` and `checkedOn`; parsing has tests for accepted and rejected inputs; and an importer of the institutions alone does not get the case words (`scripts/check-tree-shaking.mjs`).

## e. Release — the owner's decision, do not set up before it

semantic-release as in the owner's other packages, and npm trusted publishing. Until then `"private": true` in `package.json` keeps the package from being published by accident.

**Done when:** the owner has decided to publish; b is done; `"private": true` is removed; the release workflow publishes through trusted publishing with no npm token in the repository; the "not published yet" line is gone from both READMEs; and `npm view taiwan-legal-institutions` shows the released version.
