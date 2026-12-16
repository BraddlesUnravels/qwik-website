# Phase 0 research — branch inventory and recovery map

**Source:** uploaded media-stripped `qwik-website(1).bundle`, inspected 2026-12-16; 22 named branches. Filtered main tip `7bfd741` (review-copy identifier only), subject: `feat(spec:003): create and reuse dedicated button components (#73)`. Commit IDs were rewritten by the user's filter-repo operation and MUST NOT be used as cherry-pick/integration IDs in the original repository. Resolve live refs, merge bases and candidate SHAs afresh. Review direct tree diffs, not merely divergence counts/commit IDs; content may already be squash-merged.

## Inventory and disposition

| Branch                                      | Behind/ahead review main | Disposition / evidence                                                   |
| ------------------------------------------- | -----------------------: | ------------------------------------------------------------------------ |
| main                                        |                      0/0 | Authoritative new theme/typography/buttons                               |
| content/access-control-demo-copy            |                     12/1 | Target module identical to main; integrated PR #62                       |
| content/autodash-copy                       |                     11/1 | Target module identical; #63                                             |
| content/autodash-migration-copy             |                      6/0 | Ancestor, target module identical                                        |
| content/iac-project-copy                    |                     10/1 | Target azure-iac module identical; #64                                   |
| content/site-rebuild-copy                   |                      9/1 | Target module identical; #65                                             |
| content/ransomware-project-copy             |                      6/1 | Recover/adapt story, selective catalog entry; incomplete WIP             |
| content/step-up-auth-copy                   |                      5/3 | Recover/adapt story and subsection media, not entire branch              |
| refactor/section-component                  |                      5/4 | Recover media composition, meaningful extraction; ancestor of next two   |
| feat/adds-mobile-tldr                       |                      5/5 | Recover metric summary; ancestor of diagram branch                       |
| feat/adds-diagram-rotation                  |                      5/6 | Donor for all three component branches                                   |
| feat/001-theme-update                       |                      3/2 | Superseded/integrated #71; do not import                                 |
| feat/002-typography-refactor                |                      2/3 | Superseded/integrated #72                                                |
| feat/003-button-component-consistancy       |                      1/2 | src tree identical to main; #73                                          |
| feat/add-ga-analytics-with-partytown        |                     13/7 | Analytics + Playwright integrated #61; not scope                         |
| chore/crops-unused-media-for-implementation |                     14/3 | Media/crop branch; do not import wholesale, actual assets excluded       |
| feat/media-components-and-tests             |                     28/4 | Superseded by subsequent media PRs #41–45; preserve current media system |
| feat/adds-speckit                           |                      4/2 | Spec Kit present on main, #70; no wholesale governance imports           |
| fix/pg-json-version                         |                      7/1 | Patch equivalent to main; #67                                            |
| fix/redirect-to-aca-demo                    |                      5/1 | Patch equivalent; #69                                                    |
| fix/view-projects-button                    |                      8/1 | Patch equivalent; #66; preserve spec 003 subsequent changes              |
| refactor/agent-skills-and-repo-guidance     |                      6/1 | Patch equivalent; #68; no governance overhaul                            |

Behind/ahead values are **historical review snapshot** only; verify live. No GitHub lookup necessary for prior audit because bundle was usable. Old branch deletion is out of scope.

## Read-only donor workflow in real repo

Use the exact available names under local or remote refs; if missing locally, use the trusted existing remote-tracking refs or ask owner to fetch/restore missing donors. Do not fetch unrelated remote, reset or switch a dirty branch. Inspect branch via commands like:

```sh
git status --short --branch
git branch -a
git show main:src/components/ui/project-display/stat-card.tsx
git diff main...feat/adds-diagram-rotation -- src/components/ui src/content/types.ts
git diff main content/step-up-auth-copy -- src/content/projects/step-up-authentication.ts
git diff main content/ransomware-project-copy -- src/content/projects/ransomware-recovery.ts
git diff main content/autodash-copy -- src/content/projects/autodash.ts
```

Substitute actual resolved refs, e.g. `origin/feat/adds-diagram-rotation`, when appropriate. Three-dot diff shows historical branch change vs merge base; direct two-ref diff shows what differs from current tree; use both to avoid reintroducing obsolete work.

## Recoverable capability map

| Donor source (under src unless noted)                                                                                                                                        | What to recover                                                                             | Destination / rejection                                                                                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| feat/adds-mobile-tldr: `components/ui/project-display/stat-card.tsx` (also in diagram branch)                                                                                | Compact definition list rows below 1024, optional At a glance heading, desktop cards remain | Current stat-card; retain new typography/tokens. Main uses hidden lg:grid, so metrics are absent on mobile.                                                                                                    |
| feat/adds-diagram-rotation: `project-display/desktop-mobile-image.tsx`, `project-page/site-rebuild-hero.tsx`                                                                 | Composed overlapping desktop/mobile screenshots                                             | Reusable typed pair from project data, not site-rebuild-specific route condition; retain usable full-size action and captions. Use current image wrapper.                                                      |
| same: `project-display/mobile-media-layout.tsx`, `content/types.ts`, `content/projects/autodash.ts`                                                                          | Portrait media beside text, mobile disclosure, image/video union                            | Fit layout to current project grid. Guard duplicate controls/player/network; avoid importing old theme classes.                                                                                                |
| same: `project-page/step-up-diagram.tsx`, `project-page/project-page.tsx`, `content/projects/step-up-authentication.ts`                                                      | 2 responsive SVG variants, correct active viewer                                            | Generic responsive diagram at section data anchor. Reject slug + exact section title check and legacy radial gradient.                                                                                         |
| same: `project-display/section-{bullet,content,heading}.tsx`, `subsection.tsx`, `project-page/additional-videos.tsx`, `section.tsx`                                          | Meaningful section separation and slots when useful                                         | Main already renders ordered steps, paragraphs, bullets and collapsible additional videos. Preserve these; extract only to support new media/readability, reuse current global section heading if appropriate. |
| same: `components/ui/image-wrapper.tsx`, `media-list.tsx`, `media-player.tsx`                                                                                                | Width/layout options for paired/portrait presentations                                      | Add only necessary narrowly typed props; do not copy old controls, modal or playback implementation.                                                                                                           |
| step-up branch: `project-page/header.tsx`, `section.tsx`, `content/types.ts`                                                                                                 | Paragraph splitting, ordered screenshot strip, optional subsection images/videos            | Adapt current Typography/styling, semantic ordering and access. Sequence in data; no forced unrelated layout.                                                                                                  |
| step-up branch: `content/projects/step-up-authentication.ts`, `content/catalog.ts`, `content/project-media.ts`                                                               | Stronger copy, new step-by-step screenshot/recording                                        | Select copy; registry mappings verified live; title/summary edited by one writer. Preserve or correct main limitations.                                                                                        |
| step-up branch: `content/projects/lease-balance-calculation.ts` and legacy image removal                                                                                     | Unrelated removal of existing evidence                                                      | Reject. AutoDash main still imports legacy portal account home. Don't move/delete shared footage or images wholesale.                                                                                          |
| ransomware branch: `content/projects/ransomware-recovery.ts`, `content/catalog.ts`                                                                                           | Chronological narrative, team responsibilities, practical reflection                        | Adapt selectively; preserve main follow-up training, threat inbox and Azure authority. Do not copy uncertain confirmed incident details, typos, or unnecessary external links.                                 |
| diagram branch: `playwright/projects.pw.ts`, `test/components/ui/project-page/project-page.test.tsx`, new `test/components/ui/project-display/desktop-mobile-image.test.tsx` | geometry, breakpoints, active viewer, keyboard disclosure, empty metrics, fixture render    | Recover behaviours and edge cases; adapt to current assertions/styles. Remove brittle heading/copy/class dependencies. No old whole test file replacement.                                                     |
| all older branches                                                                                                                                                           | Changes to packages, old agent guidance, stale docs, styles, all other unrelated changes    | Reject for 004.                                                                                                                                                                                                |

## Live asset inventory required

Expected donor paths (not inspected assets; validate actual originals using repo and approved safety checks):

- Site rebuild: `src/media/site-rebuild/company-website-landing.png`, `company-website-lease-calculator-monthly.png` (confirm whether the calculator is actually a mobile screenshot).
- Diagram: `src/media/diagrams/step-up-selected-action.svg`, `step-up-selected-action-desktop.svg` (mobile branch dimensions 700×1732; desktop 1460×650; **verify actual viewBox/dimensions**).
- Step-up: `src/media/stepup/imgs/01-sensitive-change-mobile.png`, `02-step-up-mfa-mobile.png`, `03-step-up-approved-mobile.png`; optional existing `step-up-delete-phone-mobile` registry clip/poster. The donor moved clips from `src/media/mfa/` to new paths; preserve actual main references or migrate narrowly only after checking every consumer.
- AutoDash: existing `autodash-lease-workflow-desktop` and `autodash-lease-workflow-mobile` projectVideos entries. Do not duplicate clips across header and section. Verify actual paths, poster and dimensions.

If a needed file is not on main, inspect the exact trusted donor branch in isolation; restore only a specifically selected asset with established project identity and public-use approval (no mass import or original deletion). If unavailable or outside the approved public scope, omit/hold the affected display, record missing evidence and ask the owner; other work continues. Bundle contains no src/media; prior review did not build or view screenshots.

## Other source observations

- `loadProject()` requires catalog and module and spreads summary last; consistency directly affects visible header, SEO and featured state.
- `experience-list.tsx` removes last non-featured summary positionally; keep the approach entry last while this is the active convention. No need for broad filtering refactor; if changing ordering makes it unsafe, implement explicit approach exclusion narrowly with tests and update docs.
- `docs/content.md` explicitly documents catalog precedence and older public markdown copies; use typed sources for rendered pages.
- The special /about/approach route renders the module directly and uses the separate engineeringApproach export for head metadata; unlike standard projects it does not call loadProject. Preserve this exception and verify if copy changes.
- Existing media skill mentions gallery from another revision, but reviewed main ProjectSection lacks gallery. Confirm live; do not infer capability or create unrelated gallery selectors.
- Theme is already accepted; recovered branch JSX includes old dark classes and previous typography. Use only present design tokens.

**Verification limitation:** source inspection and Git history only. No claims of build, tests, asset existence in original repo, security verification of commercial systems, or current live site inspection.
