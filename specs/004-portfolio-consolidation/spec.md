# Feature Specification: Portfolio consolidation and employer-facing evidence

**Feature directory:** `specs/004-portfolio-consolidation`
**Proposed branch:** `feat/004-portfolio-consolidation`
**Created:** 2026-12-16
**Target:** Bradley Laskey's `qwik-website` employment portfolio, not `business-website`
**Status:** Owner-authorized for local implementation; work is in progress.
This does not grant merge, publication, release, or deployment authority.

## Input and outcome

Recover valuable components and content from older branches without reverting the completed cobalt/slate/gold theme (001), semantic typography (002), or dedicated action components (003). Make the strongest existing professional achievements discoverable, close important content gaps, and retain the credibility of all public claims. The current live main branch is the implementation baseline; historical branches supply evidence and ideas, not a merge target.

## User Scenarios & Testing

### US1 — See project evidence at a glance on any device (P1)

As a recruiter on a phone, I can understand a project's scope, outcomes and limits without needing to read its entire story.

**Independent test:** On any existing project with metrics, inspect the metric region on mobile, tablet and desktop.

1. Given a project with metrics, when rendered at 320, 390 and 768 px, then each metric label, value and supplied description is visible and readable in a compact summary; no horizontal page overflow or essential information hidden.
2. At the existing desktop breakpoint (1024 px), the established desktop metric cards remain usable and visually consistent with main.
3. Empty metrics produce no empty summary; optional descriptions and long labels wrap without clipping. Reading order and definition-list semantics remain meaningful.

### US2 — Inspect meaningful evidence within a case study (P1)

As a technical reviewer, I can compare responsive screenshots, inspect workflow steps and play relevant recordings without losing my place.

**Independent test:** Use fixture data and the AutoDash, site-rebuild and step-up project routes. This journey can be verified before editorial changes.

The owner-directed media and CRM acceptance decisions are recorded in the
root-level [owner note](../../SPEC-004-OWNER-NOTES.md). They do not authorize
publication, merge, release, or deployment.

1. Existing site-rebuild images and captions remain accessible; additional paired imagery is optional and may be left out pending the owner's later media selection.
2. Fixture data verifies that optional portrait media and ordered screenshot sequences render accessibly; no new project-specific media is required for local acceptance.
3. A section can show an opt-in portrait screenshot or recording beside its relevant explanation on wider screens and below it behind an accessible disclosure on narrow screens. Hidden alternatives do not autoplay or expose duplicate interactive controls.
4. A subsection can present an ordered screenshot sequence and associated recording; keyboard, touch and screen-reader users can reach every step without page overflow. The sequence is attached to content data, not a hardcoded heading string.
5. The existing step-up architecture diagram uses the appropriate portrait/landscape asset, has equivalent alternative text and caption, and opens the corresponding full-size diagram. Resizing and keyboard use preserve correct behaviour.
6. Existing sections, plain media, additional recordings, captions, native player controls, modal enlargement and no-JS navigation fallbacks continue to work; missing optional media omits its region gracefully. Multi-paragraph introductions retain paragraph boundaries.

### US3 — Understand the security and incident-response contributions (P1)

As an employer, I can understand why Bradley made engineering decisions, precisely what he owned, how the work was checked, and what resulted.

**Independent test:** Review the step-up and ransomware cards, direct pages, metadata and related links against the branch/evidence ledger. Text-only edits may be reviewed independently of optional asset availability.

1. Step-up explains the customer self-service goal, pending-action preservation, independent API enforcement, short session-bound approval, separate verification of new contact details and tested failure paths. Support reduction is qualitative unless quantified evidence is provided. The summary remains complete; do not inherit the historical donor's truncated draft.
2. Ransomware tells a concise chronological story and distinguishes personal recovery work, the IT manager's server/database restoration, and external specialist contributions. Preserve meaningful follow-up work from main, including staff training/reporting and authority to begin cloud modernisation (not a completed cloud migration).
3. Where evidence conflicts (incident entry, product names, precise outcome claims), use an approved or conservatively supported formulation, or hold that material claim for the owner. Avoid unsupported definitive attribution. Any newly adopted media must belong to the relevant project, be cleared for public use and correctly labelled.

### US4 — Find the most compelling commercial outcomes quickly (P1)

As a hiring manager, I see measurable business impact alongside technical capabilities before choosing which case study to read.

**Independent test:** Visit home and the financial SQL, CRM integration and site-rebuild pages; validate visible content and links against the evidence ledger.

1. The financial SQL project is promoted to featured selection (proposed order in plan), presenting its supported financial and performance outcomes without conflating amounts identified and recovered, or times for different operations.
2. The CRM/refinance outcome (a reported retention increase of nearly one-third) and integration scope are visible in its summary and case study with non-causal wording. The owner accepts the unsourced status as a non-blocking local caveat; it is not independently verified. The owner may choose featured status; default is supporting.
3. Site-rebuild lead capture discrepancy is resolved by owner/evidence before a numeric claim is published; in the interim use a truthful qualitative description. 100 Lighthouse scores retain the categories and testing qualification.
4. Professionally useful homepage/approach copy makes end-to-end ownership, requirements discovery, stakeholder communication and production support apparent without changing the portfolio's design, navigation, identity or contact destinations.
5. Catalog/module fields, project routes, internal related links, SEO metadata and sitemap stay coherent. Preserve direct module rendering and separate engineeringApproach SEO metadata on /about/approach. Proofreading fixes do not change facts.

## Requirements

### Functional

- **FR-001 Baseline:** Use current portfolio main; preserve the 001–003 design contracts and working behaviour. Do not merge obsolete branches or restore old global styles. Record actual live base; filtered review SHAs are not valid integration identifiers.
- **FR-002 Metric region:** Render useful project metrics at all supported widths, preserving desktop cards and metric semantics. Cover empty, few and long entries.
- **FR-003 Composable project sections:** Support subsection images and videos, ordered screenshot presentation, multi-paragraph intro, and meaningful reusable component extraction while keeping existing content shapes compatible.
- **FR-004 Responsive media:** Recover paired desktop/mobile imagery, optional portrait media alongside content with narrow-screen disclosure, and responsive architecture diagrams. Author media placement as typed project data; no route slug or editable prose matching in shared renderer. Preserve existing image/video/full-size behaviour.
- **FR-005 Media safety:** Preserve existing project-media paths and metadata, accessible alt/captions, and image/player contracts. No additional media adoption is required for local acceptance; optional media fields may remain absent until the owner selects assets. Do not add synthetic public placeholders, import unverified raw content, change shared assets, or bulk-delete assets. Any later media addition must follow the project-media workflow and public-use approval. Do not add dependencies.
- **FR-006 Editorial recovery:** Adapt step-up and ransomware stories and their matching catalog entries using branch inventory and ledger; retain stronger detail from main and limitations. No unsupported claims, incomplete copy or disclosure of proprietary/sensitive information.
- **FR-007 Commercial evidence:** Elevate financial SQL and CRM integration outcomes; improve existing homepage/approach positioning within the present component hierarchy. Keep the CRM retention statement qualified as reported and non-causal; the owner has directed that its unsourced status is a local-acceptance caveat, not a blocker (see the root owner note). Resolve other contradictions or hold disputed claims. Default feature selection adds financial SQL; retain other current featured projects.
- **FR-008 Content contract:** Keep catalog authoritative for overlapping fields on standard project routes and consistent with project modules; preserve the special About module and engineeringApproach metadata exception; preserve project URLs, links, demo access, resume/contact/nav. Keep about-approach excluded from supporting cards and last in catalog while existing positional convention remains.
- **FR-009:** Retired by owner direction; not an active requirement.
- **FR-010 Scope safety:** No changes to theme tokens/fonts, shared Typography/button contracts, unrelated server/actions, authentication, release, DNS, analytics, infrastructure, dependencies/toolchain or unrelated governance. Keep private editorial ledger/drafts, CV source notes and raw evidence out of tracked/public content; only owner-authorised public-safe artifacts may be committed. A narrowly scoped correction of stale portfolio identity/pin guidance is permitted only if confirmed by authoritative live constitution/manifest and owner execution authorisation; otherwise report the conflict and pause affected work.

The owner separately ratified constitution v2.0.0 on 2026-12-16. That
amendment is included in the candidate but does not expand Spec 004's feature
scope or change its media and editorial requirements.

### Non-functional and delivery

- **NFR-001 Accessibility/responsiveness:** Native semantic controls, meaningful headings, keyboard focus, active source and accurate names, no duplicate focus targets, no clipping or page overflow. Verify at 320, 390, 768, 960/961, 1023/1024 and 1440 where applicable.
- **NFR-002 Runtime/performance:** Preserve SSR/resumability and native fallbacks; no gratuitous client JS or network requests, duplicate playback, oversized downloads or layout shifts. Compare changed media against the live baseline; report observed behaviour rather than inventing a performance budget.
- **NFR-003 Correctness:** Maintain strict types; behavioural tests target contracts instead of mutable marketing copy, exact class strings, arbitrary snapshots or fragile DOM order.
- **NFR-004 Verification:** Focused checks per assignment, exact-candidate independent review, integrated canonical full CI using confirmed pin, report baseline failures/unavailable checks honestly. Content verified editorially with actual routes and media. Owner retains final merge/publication/release authority.

### Key entities

Existing typed Project, ProjectSummary, ProjectMetric, ProjectImage, ProjectMedia, ProjectSection, and ProjectSubsection; optional structured media presentation data. No persisted entity, external API or infrastructure changes. See [data model](data-model.md) and [contracts](contracts/portfolio-content.md).

### Edge cases

Empty/absent media/metrics; a single or several screenshot steps; long titles/captions; missing source or poster; orientation/resize while modal/disclosure/player is active; reduced motion; narrow viewport keyboard traversal; catalog/module mismatches; approach entry not listed as a project; old branch or asset no longer present; disputed metrics; pending owner editorial approval. Handle without hiding missing verification, adding broken links, using made-up data, or silently deleting current features.

## Success Criteria

- **SC-001:** US1 metrics visible at all required widths; desktop appearance and semantics preserved; empty/long cases tested.
- **SC-002:** US2 shared media presentation works with fixtures and the existing step-up route; current media/fallback regressions pass. Additional real-media selection/adoption is owner-deferred and is not required for local acceptance. Missing optional media remains absent rather than being represented by invented public placeholders.
- **SC-003:** Step-up and ransomware stories/catalog entries pass evidence/editorial review; no unresolved material claim is published. Links and rendering verified.
- **SC-004:** Financial SQL promoted; CRM commercial evidence, including the owner-noted reported retention statement, is discoverable in the summary and case study without causal wording; homepage and approach retain employment focus; all current routes and selected work navigation intact. The CRM source was not supplied or independently verified; this does not block local acceptance and is not publication approval.
- **SC-005:** Retired by owner direction; not an active success criterion.
- **SC-006:** Diff contains no unapproved changes to 001–003 design, existing demo/server behaviour, analytics, dependencies or release infrastructure. Responsive, accessibility, SSR and media regressions verified against current baseline.
- **SC-007:** All applicable task evidence maps to the exact reviewed local integrated candidate; required full CI passes; no unresolved blocking review finding unless explicitly owner-accepted under constitution. No push, merge or deployment performed.

## Assumptions and exclusions

- Owner intends local consolidation, not branch deletion, wholesale merge, theme redesign, media cleanup, analytics migration or new deployment.
- Existing source assets are expected in the real repository, not in the media-stripped review bundle. Validate before integrating.
- Prior design acceptance and reusable tests apply to the live baseline only; this feature needs new verification.
- Editorial decisions listed in [editorial evidence](editorial-evidence.md) are gated individually; unknown claims do not block independent component work. Draft authorisation is not publication authorisation.
