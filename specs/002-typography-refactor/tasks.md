# Tasks — Semantic Typography (portfolio)

All tasks complete for the local implementation. No former branch, completed record or caller count is authoritative.

- [x] T001 Confirm phase 001 tokens/implementation, capture post-theme baseline computed text properties and inventory every Typography use including aliases, parent color and semantics; reconcile source inventory. Note the two live header-text paragraphs.
- [x] T002 Extend focused Vitest rendered component tests and compile-only TS fixture per test plan; document pre-fix failures for h4–h6, explicit left, legacy names, token mapping/precedence as applicable.
- [x] T003 Implement exhaustive 11 variants/9 elements and defaults, remove header-text variant, preserve projected content/attributes and type styling.
- [x] T004 Implement nine semantic tones and remove legacy tones without aliases; explicit left/center/right versus omitted; ensure static color utilities and unchanged theme values.
- [x] T005 Verify tailwind merge coexistence (header/caption/foot-note plus semantic color), responsive/state/custom override specificity and leading. Keep existing custom size registrations; adjust only if tests demonstrate a defect.
- [x] T006 Migrate both homepage hero paragraphs simultaneously, retaining existing size token and leading, then all live caller props (semantic overrides, equivalent tones, deliberate size/leading/tracking).
- [x] T007 Reconcile remaining legacy tones and hardcoded/context colors; actual muted video caption, soft project bullets/steps, intended hero approach text and stat semantics. Record color changes and justification for retained custom classes/overrides. No business proof-strip migration.
- [x] T008 Add targeted consumer tests for actual project bullets/caption/metric and two hero paragraphs; add compact production-browser computed-style/precedence/token probes; no test dependent on marketing copy.
- [x] T009 Run focused Vitest/typecheck/Playwright checks and smoke all affected routes at 320/768/1280. Inspect heading hierarchy, computed font/color, contrast, reflow and interactions.
- [x] T010 Re-scan whole repository, confirm all active caller uses migrated, deleted variant/tone names rejected at type level, no unintended changes. Update docs/ui.md.
- [x] T011 Record commands, PASS/FAIL/NOT RUN and SC-to-evidence; review phase delta and hand to 003. Final integrated review and CI are recorded below.

## Verification and handoff

- Base: `5fe7e061969e258ff5da7f3c0bcc57d709da6c4c`. The implementation candidate tree `94c739a20660571cda7a2daa372e8520f616ff6f` passed `bun run ci` and independent review R-002-94c739a2 (Approved, zero findings).
- Focused evidence: `bun run test.unit -- test/components/ui/typography.test.tsx` (56 passed); `bun run build.types` (pass); `bun run lint` (pass); `bun run test.e2e -- playwright/typography.pw.ts playwright/theme.pw.ts` (11 passed).
- Integrated evidence: `bun run ci` (pass: format, lint, typecheck, build, 198 unit tests and 34 Playwright tests). The Typography route probe covered 14 routes at 320, 768 and 1280 CSS pixels for visible h1 and horizontal overflow. Representative full-page home/project captures at all three widths are in `tmp/002-typography-visual/`.
- Contrast evidence: changed soft text against canvas/glow 11.06:1/7.88:1; muted text 8.37:1/5.96:1. Ratios were independently recalculated from theme tokens; accent/ink on metric card are 12.46:1/14.89:1. The inventory identifies the intentional ink-to-muted/soft changes.
- SC mapping: SC-001 D1/type fixture and source scan; SC-002 D2; SC-003 D3 and browser token mutation; SC-004 route/viewport probe, representative captures and contrast calculations; SC-005 caller inventory and semantic consumer tests; SC-006 D1–D4 and browser computed-style/precedence probes.
- Historical toolchain note: at the time of this earlier implementation, the environment ran Bun 1.4.5 and `package.json` declared Bun 1.3.12. The implementation did not change dependencies or the lockfile. The manifest pin was subsequently removed by the approved 2026-12-17 refinement.
- Owner review: on 2026-12-16 the owner reported reviewing the changes. Their subsequent commit `85c919d9b57d26f8d8a65b9fa1de30fcae854279` also updates dependencies and the lockfile and adjusts the alignment implementation. `bun run ci` passed on that commit with Bun 1.4.5 (198 unit and 34 Playwright tests); the earlier independent review applies to the prior candidate, not these additional changes.
- The Typography component and evidence are ready for a separately authorized Spec 003 assignment. This handoff does not start Spec 003 or authorize commit, push, merge, release or deployment.
