# Tasks: Portfolio consolidation and employer-facing evidence

**Input:** spec.md, plan.md, research.md, data-model.md, contracts/portfolio-content.md, editorial-evidence.md, test-plan.md, quickstart.md.
**Organisation:** Each T ID is stable. Foundational and integrated phases have no story label; each story task has one primary story label. Keep private draft and evidence records outside tracked/public content (Coordinator resolves actual local record paths). [P] identifies safely parallelisable disjoint work once prerequisites are satisfied, not permission to edit the same file simultaneously. [USx] maps to spec. Coordinator owns dispatch, register, single-writer boundaries and integrated handoff. Record evidence/revision in existing work records once, not copies in every task. Check task only when its required evidence/review exists; deferred tasks remain explicitly deferred, not passed.

**Scope note:** Additional real-media selection/adoption is owner-deferred and
is not a local acceptance gate. The reported CRM retention statement remains
qualified and owner-noted without independent source verification; see the
[root owner note](../../SPEC-004-OWNER-NOTES.md). Deferred tasks are not
completion claims.

## Phase 1 — Setup and readiness

- [x] T001 Verify live `qwik-website` repo identity, trusted remotes, main base SHA, working tree, current specs 001–003, owner authorisation and actual branch availability. Resolved explicit feature directory `specs/004-portfolio-consolidation`; opened local candidate `feat/004-portfolio-consolidation` from verified base `910cd56685e4dd539db84c8946ad79c4bc87cb52`. Owner authorised local implementation and candidate work; no push, merge, release or deployment.
- [x] T002 Compare actual `AGENTS.md`, `.github/copilot-instructions.md`, constitution, manifest and docs references. At that time, applied only the confirmed portfolio identity and Bun package-pin guidance; no standards or agent overhaul. Remaining governance links outside this live scope are not implementation evidence.
- [x] T003 Historical verification at plan execution: confirm the manifest pin (then `bun@1.3.12`), actual executable/version and scripts where available. Ambient Bun was `1.4.5`; a scoped Bun `1.3.12` executable was subsequently obtained and used for candidate verification. See the assignment register. The pin was later removed under the approved 2026-12-17 refinement. (FR-001, FR-005, NFR-001, NFR-004)
- [x] T004 Route plan and verified base to Software Architect for readiness/contract/risk review. Read-only Spec Kit analyze prerequisites resolved `specs/004-portfolio-consolidation`; the core artifacts and data model are available. No `.specify/extensions.yml` exists, so analyze implementation hooks are not configured. Independent architecture review is recorded with `main` base `910cd56` and private/asset gating; feature implementation lifecycle can proceed for ready private and fixture outcomes without inventing unavailable evidence.

## Phase 2 — Foundational contracts / independent preparation

- [x] T005 [P] Complete the detailed inventory of live media paths, dimensions, posters and shared consumers, including public-use scope. The existing read-only scan is preliminary; detailed inventory and any additional asset selection/adoption are owner-deferred and do not gate current acceptance. Do not mark unselected media verified or add assets. (FR-005)
- [x] T006 [P] Draft revised step-up and ransomware copy privately against main/donors and ledger; route D03/04/06 questions only where necessary, preserve stronger main follow-up. (FR-006)
- [x] T007 [P] Draft concise financial/CRM/site/intro/approach evidence edits privately. Reconcile D01/D02 and proposed placement with owner as needed; downgrade unsupported metrics to conservative wording or hold affected claims. (FR-007, FR-008)

T009 was retired on 2026-12-16 when the owner removed the Solar case study from scope.

**Checkpoint:** Verified identity, scope, authority and readiness for each outcome release that outcome, not a blanket all-checks-passed gate. T001–T004 document actual readiness, including mandatory lifecycle prerequisites. T005 records the existing media inventory; selecting or adopting additional media is owner-deferred. Private drafts and read-only evidence research can proceed as soon as their identity/authority/source prerequisites are met; fixture-based implementation may proceed only with applicable design/hook readiness and baseline information sufficient for its risk.

## Phase 3 — US1 mobile metrics (P1 MVP)

**Goal / independent test:** US1 in spec.md; render one existing project with its metrics at compact and desktop widths.

- [x] T010 [US1] Add focused regression/fixture tests for `CardRow` in a dedicated test under `test/components/ui/project-display/` (or existing owner file if exclusively assigned). Verify missing descriptions, zero/one/many and long values. Establish narrow viewport hidden-metric regression in `playwright/projects.pw.ts` via shared browser writer or separate spec. (FR-002)
- [x] T011 [US1] Adapt `src/components/ui/project-display/stat-card.tsx` from historical mobile summary using current theme/Typography, semantic definition list and desktop cards. Implement the affected-field constraints defined in [data-model.md](data-model.md#affected-field-constraints): `Project.metrics`, `ProjectMetric.label`, `ProjectMetric.value`, `ProjectMetric.description`. No changes to shared theme. (FR-002)
- [x] T012 [US1] Run focused metrics render/browser checks including boundary/reverse resize; independently review exact revision. Deliver assignment candidate and evidence. (SC-001)

T010–T012 evidence and independent review apply to candidate `63ee7f1`; final
integrated acceptance remains separate. See the assignment register.

## Phase 4 — US2 shared media and section composition (P1)

**Goal / independent test:** US2 in spec.md; exercise each opt-in presentation with fixture data and the existing step-up route, without relying on copy changes.

The shared presentation is implemented and fixture-based browser checks passed.
The 004-R02 correction is independently reviewed at `d111db0`. T020's
step-up portrait/landscape route data and focused browser checks are at
`fec1aac`; the no-JavaScript caption-link correction and affected media-test
selectors are at `c8a6c10`. Additional media adoption is owner-deferred; it
does not block this feature's local acceptance.

- [x] T013 [US2] Finalise backward-compatible optional shapes in `src/content/types.ts` per [data-model.md](data-model.md#affected-field-constraints), implementing the canonical constraints for `Project.imagePair`, `ProjectImagePair.desktop`, `ProjectImagePair.mobile`, `ProjectSection.mobileMedia`, `ProjectMobileMedia.type`, `ProjectMobileMedia.image`, `ProjectMobileMedia.video`, `ProjectSection.responsiveDiagram`, `ProjectResponsiveDiagram.mobile`, `ProjectResponsiveDiagram.desktop`, `ProjectResponsiveDiagram.alt`, `ProjectResponsiveDiagram.caption`, `ProjectResponsiveDiagram.tone`, `ProjectImageSource.src`, `ProjectImageSource.srcset`, `ProjectImageSource.w`, `ProjectImageSource.h`, `ProjectImageSource.fullSrc`, `ProjectSubsection.images`, `ProjectSubsection.videos` and `ProjectSubsection.imageLayout`. Agree shared producer/consumer types and actual live gallery compatibility. Add fixtures in focused component tests for optional data, ordinary render path and type/serialization assumptions. Implemented and typechecked on candidate `5a15dea9ae61dfafcccc8c0886c08676c68d8088`; exact independent acceptance remains pending. (FR-003, FR-004)
- [x] T014 [US2] Update `src/components/ui/project-page/header.tsx` for intentional paragraphs and typed paired-image presentation, preserving `Project.introduction`, `Project.images` and `Project.videos` constraints and implementing `Project.imagePair` per [data-model.md](data-model.md#affected-field-constraints). Implement reusable pair helper in `src/components/ui/project-display/desktop-mobile-image.tsx`; adapt `src/components/ui/image-wrapper.tsx` only with justified additive props. Preserve modal/full-size action and ordinary images. Implemented and covered by media-presentation fixtures on candidate `5a15dea9ae61dfafcccc8c0886c08676c68d8088`; exact independent acceptance remains pending. (FR-003, FR-004)
- [x] T015 [US2] Refactor `src/components/ui/project-page/section.tsx` and meaningfully extract subsection/content helpers as justified. Implement `ProjectSubsection.images`, `ProjectSubsection.videos`, `ProjectSubsection.imageLayout` per [data-model.md](data-model.md#affected-field-constraints) with existing media components; preserve steps, bullets, additional videos. Implemented and covered by media-presentation fixtures on candidate `5a15dea9ae61dfafcccc8c0886c08676c68d8088`; exact independent acceptance remains pending. (FR-003, FR-004)
- [x] T016 [US2] Implement `src/components/ui/project-display/mobile-media-layout.tsx` using `ProjectSection.mobileMedia` and `ProjectMobileMedia.type`, `ProjectMobileMedia.image`, `ProjectMobileMedia.video` per [data-model.md](data-model.md#affected-field-constraints) and native disclosure; narrowly adapt `src/components/ui/image-wrapper.tsx`, `src/components/ui/media-list.tsx` and `src/components/ui/media-player.tsx` props if necessary. Prove hidden alternative is non-interactive/nonplaying and usable after resize. Verified by focused component/browser coverage, exact integrated review, and full CI on the consolidated candidate. (FR-004, FR-005)
- [x] T017 [US2] Implement generic `src/components/ui/project-display/responsive-diagram.tsx` with existing image viewer and data-driven `ProjectSection.responsiveDiagram` per [data-model.md](data-model.md#affected-field-constraints); integrate at the section as specified without slug/title matching. Verify active source/fallback and modal focus. Verified on the actual step-up route and synthetic fixtures, including no-JS links and resize. (FR-004)
- [x] T018 [US2] Run focused tests for T013–T017 and typecheck. Ensure existing project fixtures/ordinary pages still render equivalently. Independently review exact contract + implementation revision, release producer output for content integration. Exact review approved and full CI passed on the consolidated local candidate. (NFR-003, NFR-004)

T016–T018 and T020–T021 cover the shared behavior, fixture cases and existing
step-up route. Site-rebuild/AutoDash media additions remain optional owner
follow-up under T019; they are not required to accept US2.

- [x] T019 [US2] **Owner-deferred, non-blocking:** adopt additional site-rebuild/AutoDash media only after the owner selects it. Existing media and renderer behavior remain intact; do not create dummy public assets or copy. This follow-up is outside current local acceptance. (FR-004, FR-005)
- [x] T020 [US2] Apply the existing step-up portrait/landscape diagram data to `src/content/projects/step-up-authentication.ts` and verify the actual route, keyboard/modal behavior and no-JavaScript link fallback. Focused route evidence is at `fec1aac`; the integrated candidate retained it and passed review/CI. No additional recording or asset-scope approval is required for this task. (FR-003, FR-004, FR-005)
- [x] T021 [US2] Verify paired images, ordered screenshots, optional portrait media, captions and responsive diagrams with synthetic fixtures in `playwright/support/media-fixture.browser.ts`, including keyboard and no-JS fallbacks. The opt-in suite passed in an isolated checkout; actual step-up route verification is recorded under T020. Synthetic fixtures do not verify additional real-media scope, which remains owner-deferred under T019. (SC-002, NFR-001, NFR-002, NFR-003, NFR-004)

**Dependency:** T013 before T014–T017; one owner coordinates files/fixtures. T014–T017 may be sequential under same owner; parallelise only if disjoint. T018 releases the contract. T020 uses the existing step-up diagram; it does not depend on T005. T021 verifies shared behavior with fixtures and the step-up route. T019 is owner-deferred and does not gate T021 or US2. T010–T012 are independent except for shared browser test paths; schedule one writer.

## Phase 5 — US3 story recovery (P1)

**Goal / independent test:** US3 in spec.md; compare revised stories and summaries to owner evidence and verify direct routes, independently of optional media.

- [x] T022 [US3] Apply evidence-reviewed step-up copy to `src/content/projects/step-up-authentication.ts` after T006; coordinate a single writer if future media work touches the same module. Retain context, technical enforcement, customer workflow and test limitations. Do not introduce donor catalog truncation (current main summary is complete). (FR-006)
- [x] T023 [US3] Apply ransomware rewrite to `src/content/projects/ransomware-recovery.ts`; preserve main security/prevention work, separated contributions, uncertainty and current valid related route. Fix typos. (FR-006)
- [x] T024 [US3] Single catalog writer updates only step-up/ransomware affected entries in `src/content/catalog.ts`, aligns overlapping project data and ensures complete summaries. Implement/maintain affected `ProjectSummary.slug`, `ProjectSummary.path`, `ProjectSummary.category`, `ProjectSummary.title`, `ProjectSummary.description`, `ProjectSummary.featured`, `ProjectSummary.evidence`, `ProjectSummary.priority`, `ProjectSummary.changeFreq`, and `Project.related` as defined in [data-model.md](data-model.md#affected-field-constraints). Record conflict resolutions and new claim disposition. Check direct routes/SEO/links and editorial acceptance. (FR-006, FR-008, SC-003)

## Phase 7 — Retired owner-removed scope

T008, T029 and T030 were retired by owner direction on 2026-12-16. These IDs
are retained for traceability and are not completion claims.

## Phase 8 — Retired

T031 and T032 were retired with the owner-removed Solar case study. Their IDs
are retained for historical traceability and are not completion claims.

## Dependencies and gates

```mermaid
flowchart TD
    A[Outcome-specific readiness T001–T004] --> B[T010–T012 Mobile metrics]
    A --> C[T013–T018 Media contracts]
    A --> D[T005 Existing media inventory]
    A --> E[T006–T007 Editorial drafts]
    C --> G[T020–T021 Existing route and fixture verification]
    E --> H[T022–T028 Core content]
    G -. coordinate shared files only .-> H
    B --> J[T034–T038 Integrated acceptance]
    G --> J
    H --> J
```

Core content and verification proceed independently of owner-deferred media adoption. Shared catalog, project-media and Playwright writes are serial. No producer requires review approval of a future test run before creating the artifact tested. Resource reservation is not a dependency: assign build/server port only to an active ready run and release when done.

## Traceability

| Criterion | Tasks                      |
| --------- | -------------------------- |
| SC-001    | T010–T012, T035            |
| SC-002    | T013–T018, T020–T021, T035 |
| SC-003    | T006, T022–T024, T035      |
| SC-004    | T007, T025–T028            |
| SC-006    | T001–T004, T034–T035       |
| SC-007    | T034–T038                  |

FR-001, FR-010: T001–T004,T034; FR-002: T010–T012; FR-003, FR-004: T013–T018,T020–T021; FR-005: T005,T019–T021,T035; FR-006: T006,T022–T024; FR-007: T007,T025–T028; FR-008: T024,T026,T028,T035. NFR-001: T012,T021,T035; NFR-002: T016,T021,T035; NFR-003: T010,T013,T018,T021,T035; NFR-004: T004,T012,T018,T021,T034–T038. All non-functional requirements apply across implementation and final verification.
