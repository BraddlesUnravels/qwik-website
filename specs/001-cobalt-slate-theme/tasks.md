# Tasks — Cobalt Slate Gold (portfolio)

Check off only after implementation and verification against the actual candidate. Read plan and quickstart. Where shared files overlap, coordinate serially.

## Setup

- [x] T001 Confirm target, owner/local execution instruction, repo/branch/HEAD, worktree, full media, pinned tools, existing output ownership and reference hashes.
- [x] T002 Capture shared baseline: all routes/status, public copy/order/metadata, hrefs, font properties, controls/states, screenshots, actual media, baseline commands and test results.

## Foundation

- [x] T003 Map semantic theme tokens, reference surfaces and focus/contrast; preserve Fira Sans, success/error and type scale. Verify utilities actually apply.
- [x] T004 Implement exact document-relative radial background; remove fixed directional/competing root paint; check long page top/middle/end.
- [x] T005 Adapt root/content containers and mobile-first shell sizing, gutters and sticky layout. No runtime/cache logic changes.

## Home and detail (disjoint file groups)

- [x] T006 Restyle shell/navigation/footer: synchronous 960/961 breakpoint, accessible targets and contrast. Preserve link/download semantics and menu focus/dismissal.
- [x] T007 Restyle homepage/hero, selected and supporting cards, carousel and floating actions. Hero ice highlight, gold eyebrows, muted gold indices, slate cards, no standard lift/glow. Preserve exact copy/font styles and scroll logic; fix reduced-motion carousel reflow if confirmed necessary.
- [x] T008 Restyle detail/About/not-found, optional metrics, related links and existing media/modal chrome. Maintain 1024 metrics threshold, native actions, actual-size scroll; overflow caption keyboard reachable.
- [x] T009 Fix only four stale hrefs in plan; smoke the actual destination status and labels.

## Verify

- [x] T010 Extend targeted browser cases for nav boundary, menu keyboard/touch/resize, carousel reduced motion, scroll actions, image caption overflow/loading/disabled/retry. Maintain test-only demo redirect and safe unavailable-path evidence.
- [x] T011 Check all viewports/keyboard/focus/contrast/targets, actual image/video fallback and long content; compare screenshots to reference without imported content.
- [x] T012 Smoke every route, unknown project, About alias actual behavior, links/metadata/content/media. Run focused checks and record baseline vs new failures.
- [x] T013 Audit diff against preservation boundaries (font properties, package/runtime/deployment/analytics/SEO, content except four hrefs); resolve in-scope findings.
- [x] T014 Record phase status, screenshot/evidence paths, SC mapping and unresolved findings; hand to 002. Integrated CI passed and the exact final revision received independent approval.

Evidence and outstanding verification: `tmp/refresh-evidence/001/notes.md`. Unchecked tasks retain outstanding evidence or review.

T010, T012 and T013: route and preservation comparisons are recorded against
baseline `8cae397` and snapshot `cd67fcc`; the typography correction and
browser tests passed full CI on candidate `a39edc1`. Final carousel comparison,
mobile target spacing, caption Tab access, homepage clipping inspection and
actual-size image scrolling were checked on that candidate. Independent review
identified `001-R2`: the fixed back-to-top control obscures text at one
320px scroll position. The owner accepted this limitation on 2026-12-15.
The reviewer approved `a39edc1`; exact final-revision review and CI are
recorded separately in the evidence.
