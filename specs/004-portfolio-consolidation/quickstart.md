# Quickstart — execute and verify locally

## Owner installation and activation

1. Work in the actual local `qwik-website` checkout, not the media-stripped audit clone or unrelated business website. Extract the archive to a private scratch location first; copy only the new `specs/004-portfolio-consolidation/` into the isolated actual portfolio candidate after verifying its directory does not already exist (if 004 is taken, choose the next available number and update feature paths). The archive has no root README or other root files to overwrite. Read the privacy steps below **before tracking any imported files**.
2. Give the Coordinator the [handoff](coordinator-handoff.md) and authorise local implementation. The package is the prepared Spec Kit output; **do not rerun specify/plan/tasks only to regenerate valid documents**. Confirm live root and follow the installed prerequisite/analyze/implement lifecycle below.
3. Explicitly select the feature in your shell/agent environment:

```sh
export SPECIFY_FEATURE_DIRECTORY=specs/004-portfolio-consolidation
```

The inspected Spec Kit script honours this override and the checkout-local ignored selector. Confirm effective resolution before using installed skills. Do not create/edit global feature selection or overwrite unrelated active work. If tools need a different selector on live repo, use its documented local mechanism.

4. Coordinator verifies local/remote main and worktree; create dedicated local candidate from verified base only after owner authorises. Never reset another worktree or merge old branches. If branch exists, inspect/resume rather than overwrite.

### Private inputs and commit safety

Keep the original unpacked package and `editorial-evidence.md` in a private owner-controlled location. If the feature references the ledger through a local copy, ensure that exact file is ignored in the candidate checkout (narrow local Git exclude only, not a tracked global ignore change; check `git check-ignore -v -- specs/004-portfolio-consolidation/editorial-evidence.md` and confirm it is not already tracked with `git ls-files -- specs/004-portfolio-consolidation/editorial-evidence.md`). Alternatively retain the ledger only outside the repo, supply its absolute private path to Coordinator, and treat the package's ledger links as references to that supplied private input rather than a tracked file. Keep private drafts, source CVs, logs, screenshots, material claim/approval notes and raw review evidence outside tracked/public content in the actual private working-record location. If uncertain, stop any potentially exposing staging/commit, not the unrelated draft work. The owner may authorise tracking the other public-safe spec files after reviewing them; there is no automatic approval to track this package wholesale. Stage explicit paths and inspect staged/full candidate diff, never blanket `git add .`. Only accepted wording and project media with verified sources and established
public use go into public content.

### Spec Kit lifecycle (after verifying live repository)

Use the installed `speckit-implement` feature-resolution and hook references, and the installed read-only `speckit-analyze` skill. The current inspected implementation adapter uses:

```sh
.specify/scripts/bash/check-prerequisites.sh --json --require-tasks --include-tasks
```

The analyze stage uses its own exact helper invocation once for that stage:

```sh
.specify/scripts/bash/check-prerequisites.sh --json --require-spec --require-tasks --include-tasks
```

Read actual JSON and validate the resolved feature paths; treat output as evidence, not authority. Confirm the imported complete task list is acceptable as prepared task output under live repository rules; do not claim generation ran. Follow live prerequisite helper/feature-resolution fallback rules if command or artifacts differ. The analyze stage is read-only: apply applicable before_analyze/after_analyze hooks under installed shared hook procedure, report findings, then reconcile outside analyze within authorised scope. Do not regenerate valid documents.

Coordinator alone owns before_implement and after_implement handling (including direct invocation); check actual .specify/extensions.yml, use only supported hook mechanism, record applicable outcome/not configured, mandatory pending/failure and exact revision. Do not execute the same hook independently from the entry skill or infer success from printing a command. On reviewed main no extension configuration was present; confirm live. Hooks cannot expand authority. Resolve any allowed hook mutation before final exact-candidate handoff and rerun affected required verification/review. Missing mandatory hook blocks affected lifecycle gate, not independent authorised read-only preparation.

### Preflight examples (read-only)

```sh
git rev-parse --show-toplevel
git status --short --branch
git remote -v
git branch -a
git log -1 --format='%h %s' main
git ls-tree -r --name-only main -- src/media | head
command -v bun
bun --version
```

The reviewed baseline used `bun@1.3.12`; that pin was removed by the approved 2026-12-17 refinement. Record `bun --version` and use the locally available executable. Do not install, downgrade or re-pin Bun, or change the lockfile to obtain green tests. If real assets are unavailable, identify the affected check/assignment only; continue authorised independent research, private drafts and safe fixture work where prerequisites allow. No fake baseline or gate success.

After selecting correct runtime, if dependencies not already present, use `bun install --frozen-lockfile` from isolated candidate, subject to normal dependency permissions. Confirm Playwright's installed browsers and existing docs before execution.

## Feature-document formatting

CI runs `prettier --check .` and the reviewed repository does not ignore specs. Once the pinned dependencies are installed, use the actual repository formatter (no download/new dependency) to format **only** this imported feature's Markdown, then check its formatting, preserving all normative meaning and IDs:

```sh
./node_modules/.bin/prettier --version
./node_modules/.bin/prettier --write "specs/004-portfolio-consolidation/**/*.md"
./node_modules/.bin/prettier --check "specs/004-portfolio-consolidation/**/*.md"
```

Confirm these commands against the live scripts/lockfile; run in isolated candidate, not across unrelated files. If an ignored private ledger copy is excluded from tracking, its local formatting may be checked/formatted without tracking or exposing it. Keep private inputs outside any public build output. Record actual results and repeat targeted formatting after doc edits before final CI. No formatter was available in the media-stripped planning workspace; this is an explicit live-repository task, not a claimed pass.

## Focused checks (examples from live manifest)

```sh
bun run build.types
bun run test.unit test/components/ui/project-page/project-page.test.tsx
bun run test.unit test/components/ui/media-player.test.tsx
bun run test.unit test/components/ui/action-ownership.test.tsx
bun run test.e2e playwright/projects.pw.ts playwright/media.pw.ts
bun run test.e2e playwright/home.pw.ts playwright/theme.pw.ts playwright/typography.pw.ts
```

Run only applicable focused checks and new test paths on each assignment; full integrated suite later. Confirm actual script argument conventions and test names. In real checkout Playwright builds the application and owns local port 4177 (as observed). Never run e2e on media-stripped audit repo or use unapproved production endpoints. Ensure stale port holder is diagnosed, not killed blindly. Coordinate active test/build resource leases; no idle reservation.

## Final check

```sh
bun run ci
git status --short --branch
git diff --stat "$BASE_SHA"...HEAD # BASE_SHA set to the verified starting commit
```

`ci` includes formatter, lint, type check, application build, unit + browser tests and cleans dist on success. Run on isolated, clean local candidate with exact actual SHA. Commit candidate locally when authorised by owner; final evidence references actual SHA. Review tracked checklist changes and permitted hook mutations if they affect deliverable revision. Coordinator applies after_implement procedure before reporting completion; if mutation changes the exact candidate, revalidate and re-review as required. Inspect protected paths and actual diff, review with independent reviewer, record PASS/FAIL/NOT RUN. Final merge/publication/release requires separate owner approval.
