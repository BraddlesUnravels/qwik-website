# Implementation plan — Button placement and restyle (portfolio)

**Pending implementation.** Read [spec](spec.md), [control inventory](control-inventory.md), [tasks](tasks.md), and [quickstart](quickstart.md). Begin only after the live post-001/002 baseline is confirmed. The portfolio's palette and typography contracts are established; this feature owns control semantics and presentation. Qwik/City is 1.20.0. No dependency upgrades.

## Technical context

- **Language/framework:** strict TypeScript 5.9, Qwik and Qwik City 1.20.0, Tailwind CSS 4.
- **Rendering model:** SSR-first components and native HTML controls; Qwik resume boundaries and existing QRL handlers remain intact.
- **Component model:** fixed native roots, narrow typed props, optional icon/text slots, and dedicated files for genuinely reused action types. No polymorphic or generic variant `Button`.
- **State and routing:** preserve existing signals, anchors, Link prefetch, download attributes, form actions, dialog behavior and SSR fallbacks.
- **Toolchain:** at plan creation, the package manifest declared `packageManager: bun@1.3.12` while Bun 1.4.5 was installed; planning did not change the manifest or dependencies. The owner-approved refinement on 2026-12-17 removed that pin. Future runs should use and record the locally available Bun version; no pinned-toolchain check applies.
- **Verification:** Vitest for focused component/contracts, Playwright against the production build, TSC/lint/format/build, and responsive/keyboard/accessibility checks.

## Constitution check

| Principle                            | Gate                                                                                                                                               |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| I. Professional purpose and identity | Pass. Scope is limited to existing portfolio controls and destinations; absent business-only controls are excluded.                                |
| II. Evidential integrity             | Pass. The live inventory and baseline are prerequisites, and any discrepancy must be recorded rather than inferred.                                |
| III. Specification-driven work       | Pass with baseline prerequisite. The approved spec and task set govern this plan; implementation evidence and review remain separate launch gates. |
| IV. Simplicity and maintainability   | Pass. Reuse is limited to genuinely compatible action types; one-offs stay local and no generic variant API is introduced.                         |
| V. Architecture and contracts        | Pass. Fixed native roots and typed props preserve public semantics and existing Qwik boundaries.                                                   |
| VI. Accessibility and performance    | Pass. Native semantics, focus, target size, responsive visibility, reduced motion and 320–1440px behavior are acceptance requirements.             |
| VII. Security and isolation          | Pass. No route, server action, demo handler, modal code, analytics, DNS or release behavior is changed.                                            |

No constitution gate requires owner clarification. The live post-001/002 baseline remains an implementation prerequisite, not permission for scope expansion. The former Bun manifest discrepancy was resolved by the approved 2026-12-17 refinement; future runs use and record the locally available version.

## Phase 0 — resolved design decisions

- **Ownership:** inventory live controls first; create dedicated components only for genuinely shared compatible types. GitHub repository and GitHub navigation remain separate. Selected work gets a dedicated borderless text-link owner. Repeated project-card, media, disclosure and modal behavior stays with its existing owner unless the live inventory proves otherwise.
- **Presentation:** use existing 001 gold, `ink-on-brand`, accent, slate outline/hover and focus tokens. Primary gold is reserved for the existing mobile floating action; supporting actions use slate/outline/ice or borderless text; utility actions stay compact.
- **Breakpoints:** the desktop floating View projects action is absent at `lg >= 1024px` and must also be absent from the accessibility tree and hit-testing/tab sequence. The 960/961 navigation boundary and back-to-top behavior are independently preserved.
- **Data model:** no persisted data or entity model is introduced.
- **External contracts:** no API or external interface contract is introduced. Preserve existing href, download, target/rel, form and server-action behavior.

`research.md`, `data-model.md`, and `contracts/` are not required: the feature is a component ownership and presentation change with settled live artifacts. The existing [control inventory](control-inventory.md) and [quickstart](quickstart.md) are the canonical feature planning references.

## Phase 1 — implementation design

1. Reconcile [control-inventory.md](control-inventory.md) against the live post-002 source and baseline behavior. Capture routes, native semantics, caller ownership, states and screenshots before editing.
2. Introduce or split dedicated files for compatible reused types only. Use fixed anchor or button roots and narrow typed props. Reject empty icon/text controls and preserve Qwik-safe attributes and handlers.
3. Apply existing theme tokens to the in-scope role hierarchy. Restyle the existing home mark and floating action, plus supporting and utility controls, without adding absent controls or changing card/modal/demo semantics.
4. Update only focused tests and browser checks needed to prove native roots, names, destinations, state, responsive visibility and accessibility. Preserve no-script, media, demo 302/503, and modal behavior.
5. Reconcile every caller and exclusion, then run focused checks, integrated exact-candidate review and final `bun run ci` on the candidate SHA. Record evidence in tasks; do not launch or release.

## Sequence and scope

1. Inspect live controls, semantics, visual role and state owner against starting inventory. Capture post-002 snapshots and native/keyboard/SSR behavior. Identify compatible types and relevant actual states. Do not create missing hero actions, gallery controls or diagram tabs.
2. Design concrete files in `src/components/ui/` (or its focused buttons subdirectory if existing owner conventions warrant). Keep separate GithubRepoButton and GitHubNavButton files, selected-work text link, dedicated related-action link where compatible reuse exists. Preserve existing view-projects and back-to-top owners. If compatible repeated nav entries can share a native link component without losing per-menu props/event behavior, use it; otherwise document why distinct existing rendering is appropriate. One-offs remain local. No generic `Button variant=` API. Do not extract simple shared strings into an abstraction that prevents role-specific behavior. Optional leading/trailing icons or text alone; icon-only must have accessible name; disallow empty by authoring contract (narrow types and/or controlled rendering). Preserve Qwik resumability/SSR, native href and forms.
3. Apply reference gold + on-brand ink to mobile floating View projects. Supporting: secondary outlines/slate/ice using existing palette, borderless Selected work with leading arrow, repo/related/demo/not-found. Utility: compact menu/back-to-top/image disclosure; keep native action semantics. Use explicit focus, hover/active/disabled states with existing tokens; no lifts/glow, no new theme tokens. Keep actual portfolio label and placement.
4. Header home anchor B/L (reference mark background/border/radius; preserve existing accessible home operation). Floating view-projects becomes hidden at and above lg=1024 using responsive CSS plus existing conditional visibility; never focusable/hit-testable when hidden. Preserve signal update and existing mobile scrolling. Back-to-top remains mobile-only. Existing homepage browser check for visible View projects needs the mobile viewport and correct scroll condition rather than weakening it; add desktop absence and breakpoint checks. Desktop still has Projects nav.
5. Migrate live repeated callers, ensure proper attributes (Qwik Link prefetch, anchor download/target/rel, form submit, q:slot, ARIA, signals/ref). No changes to demo routeAction or loader; don't assert pending behavior not observed. Modal controls unchanged since 002; native video fallback and lifecycle preserved. Restyle image enlargement without removing fallback href or changing dialog behavior.
6. Verify all in-scope native controls, compare screenshots, focused tests then hand to independent exact-candidate review and integrated CI per root runbook.

## Requirement coverage

FR-001/003: T001–T003,T008; FR-002/008: T004–T006,T009; FR-004/005/006: T002–T007,T009; FR-007: T007,T009; FR-009/011: T001,T006–T010; FR-010: T004,T009. All acceptance criteria require direct evidence; separate release authority remains required.
