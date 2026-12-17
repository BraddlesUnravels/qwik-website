# Implementation Plan: Portfolio consolidation and employer-facing evidence

**Branch:** `feat/004-portfolio-consolidation` | **Date:** 2026-12-16 | **Spec:** [spec.md](spec.md)
**Authority:** Owner-authorized for local implementation; work is in progress.
Merge, publication, release and deployment remain unauthorised.

## Summary

Use `main` as the sole implementation baseline. Implement a small backward-compatible content/presentation extension and recover useful older components with current styling. Recover two unfinished stories and elevate already supported commercial results. Keep the new theme, typography, actions, routes and runtime intact. Use [research.md](research.md) as historical inventory; use [editorial-evidence.md](editorial-evidence.md) as the editorial source map; reconcile against live source before editing.

## Technical context

| Subject            | Observed bundle baseline / constraint                                                                                                            |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Project            | Qwik/Qwik City portfolio; package name `qwik-website`, version 0.9.0 at reviewed main                                                            |
| Language/framework | strict TypeScript 5.9, Qwik/City 1.20.0, Tailwind 4                                                                                              |
| Toolchain          | Historical Bun 1.3.12 pin removed 2026-12-17. Use and record local Bun; do not install, downgrade or re-pin.                                     |
| Rendering          | SSR-first Qwik, static typed content through route loader, native anchor/forms/actions, existing image modal and video lifecycle                 |
| Storage            | source TypeScript modules and checked-in media; no database/service change                                                                       |
| Testing            | Vitest, Playwright Chromium against built Bun server, existing scripts; review actual `package.json`, `docs/testing.md`, Playwright config       |
| Scope              | existing project page components, targeted typed media fields, 2 story rewrites and selected commercial summaries/home copy                      |
| Non-goals          | redesign, generic button system, new dependencies, server/deployment/security/analytics changes, speculative CMS, replacing unrelated components |
| Performance        | no unnecessary fetch/playback or client state; compare observable changed behaviour, not unmeasured target scores                                |

## Constitution Check

Authority: the plan was originally checked against the owner-ratified portfolio constitution v1.0.0, 2026-12-15. The owner separately ratified constitution v2.0.0 on 2026-12-16; that amendment is included in the candidate without changing Spec 004's media or editorial requirements.

| Principle          | Conformance and gate                                                                                                                                                                                                                                           |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| I Identity         | Portfolio employment purpose preserved; verify repository name and remote; no business-service copy.                                                                                                                                                           |
| II Evidence        | Keep claims accurately qualified. The owner accepts the existing CRM retention statement as reported for local completion despite no source being supplied; it is not independently verified. No invented claims, confidential data or unapproved disclosures. |
| III Spec-driven    | This spec, plan, tasks, acceptance matrix and minimal records; reconcile only impacted contradictions. Architect reviews live baseline and plan before material execution.                                                                                     |
| IV Maintainability | Recover capability rather than wholesale historic files; extract meaningful responsibilities, avoid generic render schema or speculative dependency.                                                                                                           |
| V Contracts        | Existing types remain compatible; explicit optional media fields, existing loader precedence and one writer for shared files. No new persistence/API.                                                                                                          |
| VI UX              | Small-screen evidence, responsive media, accessible controls/reading order, SSR and measured performance checks; 001–003 design held fixed.                                                                                                                    |
| VII Isolation      | Work in a dedicated local candidate from verified main. Read-only old refs; no push, merge, release or destructive operation. Use test demo config and verified project media.                                                                                 |
| VIII Verification  | Behavioural tests, focused checks, independent exact-SHA review, full integrated `bun run ci`, actual owner sign-off and limitations.                                                                                                                          |

**Preflight discrepancy (historical; resolved 2026-12-17):** the reviewed
bundle's `AGENTS.md` and `.github/copilot-instructions.md` incorrectly
described the business website, referenced nonexistent business governance and
cited Bun 1.4.5 despite the then-current 1.3.12 manifest pin. The constitution
and package/README established the portfolio identity. The approved refinement
has since removed the Bun pin; record and use the locally available version,
and do not restore a pin. Continue to reconcile only confirmed stale portfolio
identity and authoritative documentation paths under constitution III/V/VII.
If live authoritative information differs or scope is unclear, ask the owner
before affected work. Do not overwrite agent definitions, constitution,
standards, feature 001–003 artifacts or Spec Kit tooling wholesale. This is a
prerequisite for safe dispatch, not a separate systems redesign.

No constitutional exception is proposed. The owner-directed CRM caveat is local acceptance only; publication remains separately controlled. Additional media selection/adoption is owner-deferred, while existing media and optional renderer behavior remain unchanged.

## Project structure

Package and planning evidence remain private local inputs until the owner explicitly reviews/authorises public-safe files for tracking. The editorial ledger, private drafts, CV/source briefs, unresolved claim notes and raw review evidence are **not tracked or published**; Coordinator supplies their actual private paths to assigned agents. See quickstart for safe installation/staging and file formatting.

```text
specs/004-portfolio-consolidation/
├── spec.md
├── plan.md
├── tasks.md
├── research.md
├── data-model.md
├── contracts/portfolio-content.md
├── editorial-evidence.md
├── quickstart.md
├── test-plan.md
├── checklists/requirements.md
└── coordinator-handoff.md
```

Primary source owners (actual paths from reviewed main; new files proposed, subject to live architect validation):

```text
src/
  content/
    types.ts                              # optional presentation contracts
    catalog.ts                            # single canonical summary writer
    project-media.ts                      # verified entries only
    projects/
      autodash.ts
      site-rebuild.ts
      step-up-authentication.ts
      ransomware-recovery.ts
      lease-balance-calculation.ts
      tqe-legacy-integration.ts
      about-approach.ts
  components/ui/
    home-page-header.tsx
    image-wrapper.tsx                     # narrow additive compatibility
    image-list.tsx
    media-list.tsx
    media-player.tsx
    project-display/
      stat-card.tsx
      desktop-mobile-image.tsx            # proposed extraction
      mobile-media-layout.tsx             # proposed extraction
      responsive-diagram.tsx              # proposed extraction
      subsection.tsx                      # proposed extraction
      section-content.tsx                 # proposed only if useful
      experience-list.tsx                 # only if necessary; preserve order
    project-page/
      header.tsx
      section.tsx
      project-page.tsx
  routes/index.tsx                        # scoped copy only
  routes/projects/[slug]/index.tsx         # preserve loader/action/SEO; test
test/components/ui/project-page/project-page.test.tsx
test/components/ui/project-display/      # new focused component tests if useful
playwright/projects.pw.ts
playwright/media.pw.ts
playwright/home.pw.ts
docs/content.md
docs/media.md
docs/ui.md
```

Use the current source style and layout, existing Typography component, theme tokens, dedicated action components and native controls. No broad rewrites of shared buttons or fonts/colors. Do not rename existing public route. No generic page builder, new dependency, custom playback, unnecessary route changes or replacement image modal.

## Design decisions: Phase 0

1. Historical branch dependencies are linear: `refactor/section-component` -> `feat/adds-mobile-tldr` -> `feat/adds-diagram-rotation`. Use the last as donor for shared media behaviour plus the separate `content/step-up-auth-copy` for subsection capabilities. Never merge/cherry-pick broad historical paths. Reimplement narrow behaviour against current contracts. Branch inventory includes exact locations and confirmed equivalence/supersession.
2. Metric summary uses one meaningful definition list, responsive presentation of the same data, optional heading on narrow layout, desktop cards unchanged. No duplicate metric sets or mobile-only content omission.
3. Data-driven presentation fields, not matching `project.slug` or mutable `section.title`. Pair images, responsive diagram and subsection images/video are scoped opt-ins; see data model. Keep existing ProjectImages, MediaPlayer and modal behaviour. Prefer one media instance and native HTML; if alternate responsive DOM is unavoidable, only one active/focusable/playable instance and no hidden playback/fetch regression. Avoid old `border-white/10`, retired tone names, copied gradient and arbitrary padding/style overrides.
4. Step-up: select narrative and tested claims from branch, preserve main's security boundaries, retain or improve main's complete catalog description; do not inherit the unfinished donor summary. Confirm actual demo media names/assets; avoid branch deletion of the legacy portal image still referenced by AutoDash. Ransomware: merge wording, retain follow-up achievements and responsibility separation. Do not make disputed incident assertions definitive.
5. Content: loader spreads summary over project module; catalog controls page title/category/description/featured, not only home cards. Maintain alignment rather than changing precedence or introducing a second parallel source. Exception: `src/routes/about/approach/index.tsx` renders its project module directly and reads SEO from the existing `engineeringApproach` export in `src/content/catalog.ts`; preserve this route, align relevant changed fields in its module, special summary and engineeringApproach metadata where needed. Do not send it through ordinary project loader. Maintain catalog order and keep approach last/non-featured. Add financial SQL among featured without dropping current featured projects; proposed place after AutoDash in catalog so the two strongest production examples appear early. Keep CRM supporting by default and repeat the existing reported, non-causal retention wording in the catalog and case study. The owner accepts its unsourced status for local completion; record that it is not independently verified. Do not promote all projects.
6. The image-stripped bundle cannot establish visual quality/test passes or live Git SHAs. Capture live baseline and conduct tests using actual assets. Reconcile live checkout differences (e.g. project-media skill describes gallery support not present in reviewed types) rather than creating speculative gallery functionality. If a real gallery exists, preserve and reuse its compatible capability.
7. Preserve currently working external links, SEO, analytics and all server-side demo semantics. Do not test against live demo/GA. Review `public/markdown/` for directly conflicting public historical copies; do not treat those as current content or silently rewrite unrelated archives. Follow approved handling for actual conflict.

## Phase 1: design and implementation sequence

- **A — Readiness:** verify target, remote, branch/clean status, base, constitution, scope and authority before edit; reconcile stale identity instructions and obtain Architect readiness review. Check pin, media inventory, donor refs and baseline to establish actual outcome-specific prerequisites. Missing browser/runtime evidence blocks relevant checks; additional media selection/adoption is owner-deferred and does not block current acceptance. Use explicit feature selector, exact prerequisite helper, installed read-only analyze and applicable lifecycle hooks per quickstart; targeted formatting of imported safe docs using live pinned formatter.
- **B — Mobile metric MVP:** independent frontend assignment on stat-card + newly scoped tests. Verify all widths, semantics and empty/long cases. This can deliver independently.
- **C — Shared media contracts and rendering:** one Frontend owner for schema, headers/sections, helper components and media compatibility; Architect reviews shared shape if live baseline differs materially. Implement fixtures and focused rendering checks before applying stories; optional no-op on existing project data. Review contract producer before dependent content changes.
- **D — Project adoption:** preserve existing site-rebuild/AutoDash/step-up presentation and optional-media contracts. T020 covers the existing step-up diagram and route; T019's additional site-rebuild/AutoDash adoption is owner-deferred and does not gate local acceptance. Do not add placeholder assets or alter existing media. Any later owner-selected media uses the current project-media contract and media workflow.
- **E — Editorial/commercial:** one catalog writer integrates reviewed step-up/ransomware/financial/CRM corrections and homepage/approach changes. Review claims against available sources and use conservative wording. Keep the CRM retention statement reported and non-causal under the owner's local-acceptance direction; the source remains absent and unverified. Do not treat owner-deferred media revisions as a dependency for content acceptance.
- **F — Candidate:** focused verification per task, exact isolated integrated review, canonical CI on actual reviewed SHA; record all results and limitations, present owner with local branch and exact SHAs. No release/push/merge.

## Coordinator assignment design

See [tasks.md](tasks.md) for executable dependencies and [coordinator-handoff.md](coordinator-handoff.md) for dispatch/acceptance. Coordinator is sole implementation orchestrator; specialists do not dispatch each other. Assign one brief per independently reviewable outcome; existing assignment register is the scheduling authority. Prefer this small set:

| Assignment                | Role                                                                                      | Ownership                                                                                                        | Prerequisite / release                                                                                                                                                                   |
| ------------------------- | ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A0 readiness              | Coordinator; Architect independently assesses material plan                               | preflight and any explicitly authorised narrow identity correction record                                        | owner authorises local work; verified base and verdict                                                                                                                                   |
| A1 metrics                | Frontend Specialist                                                                       | stat-card and separate focused metric test file; coordinate shared Playwright tests                              | preflight ready; focused evidence and review                                                                                                                                             |
| A2 media presentation     | Frontend Specialist                                                                       | types, project-page components, image/media helpers, fixture-based tests                                         | outcome-specific identity/authority, architecture/hook readiness, source baseline sufficient for risk; A1 can run in disjoint paths; verified contract and focused review release result |
| A3 project adoption       | Frontend Specialist                                                                       | Existing media contracts and step-up route; additional site-rebuild/AutoDash assets remain an optional follow-up | A2 reviewed for existing renderer behavior; T019 is owner-deferred, not a prerequisite                                                                                                   |
| A4 editorial              | Frontend Specialist with portfolio-content skill, or Coordinator-authorised content owner | private draft first, then step-up/ransomware modules; financial, CRM, home/approach; catalog writer              | use available sources and conservative wording; retain the CRM claim as reported/non-causal per owner direction, document its unsourced status, and verify catalog/module alignment      |
| A6 integration and review | Coordinator + Independent Reviewer                                                        | exact integrated candidate; shared browser suite edits assigned serially to one frontend writer                  | real producer revisions, checks, independent review, final CI                                                                                                                            |

Separate worktrees for concurrent writers. One editor for `types.ts`, `catalog.ts`, `project-media.ts`, step-up module and shared Playwright file at a time; do not have agents cherry-pick overlapping branches. Use tested fixture data until producer revisions arrive; integration depends on true output, not sample stubs. Data/SSR/security specialists only if live discovered risk justifies them. No database/API work on present scope.

## Verification and release boundary

[Test plan](test-plan.md) and [quickstart](quickstart.md) define acceptance. Existing `bun run ci` checks fmt, lint, type, build, unit and E2E and removes dist; only run in isolated candidate with known cleanup owner. Plan exact independent approval after obtaining evidence on real candidate (not requiring approval before build). Integrated candidate may be provisionally assembled for review. Distinguish work prerequisites from actual build/server resource leases; release resources once holder stops. Run focused test(s) while iterating; reserve full CI for integrated candidate unless shared risk warrants earlier. Coordinator handles before_implement/after_implement once through installed hook procedure; applicable mandatory hook outcomes are gates, no configuration live means not configured. Analyze runs read-only with its own before/after hooks. Any authorised tracked mutation from after_implement or checklist updates changes candidate SHA and requires affected re-review and final verification as required before handoff; never silently re-use stale approval. No release workflow or production verification without explicit separate authority.

## Complexity tracking

No constitution deviation or extra dependency justified. This plan defines new optional fields only for real requested use cases; prefer existing suitable live fields if found. Record material deviations within the live Spec Kit workflow; owner resolves changes to approved intent.
