# Tasks — portfolio button system

All implementation tasks pending. Do not import the business website's already implemented files wholesale. Start after 001 and 002.

- [x] T001 Reconciled live controls in source; dedicated ownership is limited to the existing home mark, selected-work link, GitHub repo/nav, related/supporting links and floating/back-to-top utilities.
- [x] T002 Added fixed dedicated files/contracts for the reused types; separate repo/nav, home, selected-work and supporting owners; no generic variant component or absent controls.
- [x] T003 Added focused Vitest coverage for home mark, selected-work, repo/nav and supporting anchor native roots and attributes.
- [x] T004 Implemented B/L home anchor and dedicated borderless Selected work link with existing destinations and names.
- [x] T005 Restyled repo/nav/related/not-found supporting controls and preserved ordinary utility owners.
- [x] T006 Restyled and reconciled mobile floating View projects, back-to-top and supporting utility treatments; View projects and back-to-top are mobile-only with no desktop focus.
- [x] T007 Added browser coverage for mobile View projects, 1024 transition and the 960/961 navigation boundary; existing project/media/demo suites pass unchanged behavior.
- [x] T008 Reconciled live component occurrences and confirmed modal/tab implementations have no 003 diff.
- [x] T009 Verified overflow and navigation breakpoints at 320,375/390,768,960/961,1023/1024,1440 in Playwright. The owner reviewed and accepted the live visual result on 2026-12-16; no exact reference screenshot remains necessary for local acceptance.
- [x] T010 Canonical `bun run ci` passes on the candidate worktree; code-review found no actionable defects. Candidate based on HEAD `80ccbf701154c65d73daa32a9fcb27d01840d1d8` with the uncommitted feature candidate. No deployment or release performed.

## Verification and owner sign-off

- **Candidate:** `80ccbf701154c65d73daa32a9fcb27d01840d1d8` plus the local 003 worktree.
- **Focused unit evidence:** `bun run test.unit test/components/ui/action-ownership.test.tsx` passed with 5 tests.
- **Type evidence:** `bun run build.types` passed.
- **Browser evidence:** `bun run test.e2e playwright/home.pw.ts` passed with 6 tests, including mobile/desktop floating visibility, 320–1440px overflow, and 960/961 navigation.
- **Full CI:** `bun run ci` passed: formatting, lint, typecheck, build, 203 unit tests and 34 Playwright tests.
- **Code review:** exact candidate implementation reviewed with no actionable findings.
- **Owner acceptance:** on 2026-12-16 the owner reported the implementation was satisfactory and authorised owner-acceptable completion and sign-off of Spec 003.
- **Scope:** modal controls and diagram tabs remain unchanged; no business-only copy or absent controls were introduced.
- **Authority limits:** sign-off completes local implementation and acceptance; commit, push, merge, publication, release and deployment remain separately authorised.
