# Portfolio refresh — launch runbook

**Target:** Bradley Laskey portfolio, repository/package `qwik-website` (supplied source snapshot v0.8.6). Production domain reported by owner: `bradleylaskey.com.au`.
**Prepared:** 2026-12-15 (Melbourne). **Status:** NEW portfolio work; no implementation, checks, commits or deployment performed by the specification author.

## Install and run

1. Extract this package at the root of the actual portfolio checkout. Copy/merge the three `specs/` folders without overwriting unrelated work; keep this runbook beside them. These are adapted specifications, not a patch or a business-site checkout. The nested ZIP under 001 is a visual reference, not app source.
2. Run the repository-pinned formatter on only the imported Markdown before baseline formatting checks (for example, `bunx --no-install prettier --write START-HERE.md "specs/001-cobalt-slate-theme/**/*.md" "specs/002-typography-refactor/**/*.md" "specs/003-button-placement-n-restyle/**/*.md"` after frozen-lockfile install). Do not reformat unrelated source. Open the portfolio directory in VS Code. Ask the Copilot coordinator to execute the prompt below. Confirm the actual branch, HEAD, repo remote, full media and current instructions. Use one launch branch (chosen by owner/coordinator), not the old business-site branch names. Keep existing project work intact.
3. Execute in order **001 → 002 → 003**. Complete foundational theme first; Typography consumes its tokens; buttons use both. Do not run full builds in parallel against shared output.
4. Before each phase, validate the live inventory and dependencies. Run focused checks after each, then one integrated clean candidate review and full CI. No need to regenerate Spec Kit artifacts or research already-decided designs.
5. The owner reviews the actual site and separately authorizes release. No push/merge/deployment is authorized by this package.

## Copilot coordinator prompt

```text
We are implementing the portfolio refresh on qwik-website, not business-website.
Read AGENTS.md and .github/copilot-instructions.md, relevant standards only,
START-HERE.md, and the spec/plan/tasks for each stage as it becomes active.
Treat all three as fresh, pending work. Prior business-site execution records
and waivers are not evidence. Use the supplied nested reference ZIP for design.

Confirm repo, branch, HEAD, worktree, source/media availability, Bun version,
and safe output ownership. Capture one common baseline. Execute 001, then
002, then 003 in one coordinated candidate; select specialists by ownership
and use disjoint files in parallel only where safe. Do not wait for approval
of routine implementation decisions already described in the specs; surface
real scope conflicts or missing prerequisites. Do not import business-site
content or absent features. Preserve portfolio routes, content, analytics,
SEO, authentication, and the production configuration.

Maintain each task's unchecked/checked status based on actual evidence.
Avoid expanding scope or redoing historical research. Run focused tests per
phase and review changes; use the independent code reviewer for the final
integrated candidate and delta-review fixes. Run full CI once the candidate
is ready. Return concise route/viewport evidence, failures or NOT RUN,
screenshots, changed paths, release recommendation and unresolved blockers.
Stop before push, merge or deployment until I separately approve release.
```

## Critical path and specialist ownership

| Stage                            | Lead/owners (map to installed Copilot agents)                                                                                   | Finish gate                                                                                                    |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Baseline (shared once)           | Coordinator + test specialist; research only on unknown issues                                                                  | Full checkout, reliable routes/metadata/style/control baselines and test outcomes                              |
| 001 palette & shell              | UI/design specialist: theme/base/utilities/background/container; then shell/home and project template owners in disjoint groups | Color/background/nav/card/layout/reference checks; links corrected; focused regressions                        |
| 002 typography                   | UI/TypeScript specialist owns Typography, tw-merge and complete caller migration; test specialist owns focused contract tests   | Compile contract, computed token/precedence checks, every caller reconciled, hero sizes preserved              |
| 003 controls                     | UI specialist owns dedicated action components and integration; test specialist covers browser interaction                      | Actual control inventory reconciled, B/L mark, desktop-hidden floating action, keyboard/state/no-script checks |
| Integration and launch candidate | Coordinator + independent reviewer/test specialist                                                                              | Full CI result, responsive visual evidence, deployment preflight, known issues and owner decision              |

Avoid concurrent edits to shared theme, typography, shell or shared browser suites. Do not require a specific agent name/model: use current installed role equivalents. No architecture/API/SSR changes planned; seek relevant specialist only for a real issue. Capture concise evidence in one owner-selected local directory outside auto-cleared test outputs; do not generate per-agent bureaucracy.

## Portfolio-specific changes to prior specs

| Original business-site assumption                                         | Portfolio resolution                                                                                                                                                                                                                                          |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Business branch, Bun 1.4.5, Qwik 1.20.4                                   | Supplied `package.json` pins Bun 1.3.12, Qwik/City 1.20.0; verify actual checkout, keep lockfile                                                                                                                                                              |
| Cobalt theme is already implemented                                       | Target still has purple/emerald palette, fixed directional blue background, hover lifts; apply 001 from scratch                                                                                                                                               |
| header-text variant unused; hero proof-point paragraphs                   | Two active hero paragraphs use header-text. Migrate variant but retain text-header size token and 1.4 leading. No proof strip here; existing metric values are spans in definition lists                                                                      |
| Consultation/phone primary, equal hero actions, “View my work”            | These controls are absent. Preserve existing desktop Projects nav; give existing mobile View projects exploration action appropriate prominence. No added CTA pair or business identity                                                                       |
| Gallery selectors, active-player lifecycle, playback toggle, exhibit tabs | No corresponding active controls in supplied source. Preserve native video and image viewer; exclude modal buttons from 003; do not add missing features                                                                                                      |
| Header mark and navigation                                                | Replace BL with B/L (same anchor); keep accessible home name, actual navigation/destinations incl. résumé, contact, GitHub                                                                                                                                    |
| Four previously fixed related links                                       | All four stale hrefs are present in supplied source; fix exactly those in 001                                                                                                                                                                                 |
| Prior test proofs, checkmarks, branch hashes and waivers                  | Reset all tasks and repeat required verification on this candidate                                                                                                                                                                                            |
| Canonical domain                                                          | Do not alter hardcoded origin or DNS. Verify effective deployment PUBLIC_SITE_URL, canonical/OG/sitemap/robots/redirect behavior for the owner-reported new domain; stop on discrepancy and treat correction as separate owner-approved deployment/SEO change |

## Launch profile: do not skip the fundamentals

- Preserve production SEO and analytics: baseline canonical, title/description, OG, sitemap, robots, health, cache and analytics bootstrap; compare candidate and real production after release. No analytics/DNS changes or new tracking. The old and new domains' live behavior/traffic are not verified by this package.
- SSR production build with actual media (logos and imported screenshots/videos), existing stubs, test-only demo link. Never use live demo credentials or leak data. Source archive does not contain `src/media/`; missing-media build results on it would not be launch evidence.
- Use existing pinned tooling, no dependency upgrades. Follow [repo docs/testing.md](docs/testing.md) and existing release skill/docs. Baseline + focused checks, full integrated `bun run ci` after checking its removal of dist is safe. Report PASS/FAIL/NOT RUN; no claim of release readiness if required evidence is missing.
- Capture 320, 375/390, 768, 850, 959, 960, 961, 1023, 1024, 1100, 1280, 1440 on representative pages; all routes at representative widths. Review actual rendering, contrast, focus, mobile menu, selected work, résumé/links, project details and demo/media. Do not assert whole marketing sentences, DOM order, class strings or fragile pixels in new automated tests; use small local fixture contracts, accessible semantics, stable IDs, hrefs, states, computed properties. Existing broad content assertions may stay; adjust only those made obsolete by approved behavior.
- Do not modify `docs/`, code, content, package locks or deployment files outside these specs except necessary UI documentation and four explicit href fixes.

## Owner-controlled release checklist (all pending)

- [ ] All 3 feature tasks/evidence reconciled; no unresolved launch-critical regression.
- [ ] Independent integrated review and exact-candidate full CI pass; review responsive screenshots.
- [ ] Normal production Docker image/container smoke check, real media, /health, / and demo page; no live demo submission.
- [ ] Confirm intended release SHA, version/tag, rollback digest and production config; verify new domain is configured as canonical.
- [ ] Owner expressly approves publication/merge/release. Follow repo `docs/deployment.md` and `.github/skills/release/SKILL.md`: main + protected release tag or manual workflow, inspect image SHA/tag/digest, await separate IaC dispatch, review production plan/environment approval.
- [ ] Post-release check deployed digest, HTTPS, canonical and sitemap on bradleylaskey.com.au, homepage and each key journey, actual images/videos, mobile, analytics consent/config as currently implemented, health and redirect behavior. Use existing operational process to roll back if regression; do not change DNS or overwrite an image tag.

## Decisions to verify

The package assumes preserving the portfolio's employment-oriented copy and layout is more urgent than adopting business CTAs; 003 explicitly adapts hierarchy to the existing mobile work action. It also retains text-header utility for the two hero paragraphs instead of changing their size. The mark uses B/L; the exact visual result and mobile visibility need live review. No source changes or runtime verification were performed here.
