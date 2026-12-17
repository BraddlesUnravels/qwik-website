# Implementation plan — Cobalt Slate Gold / portfolio

**Completed.** Implemented on the portfolio; verify against [spec](spec.md), [tasks](tasks.md), and recorded evidence. Target `qwik-website`: Qwik/City 1.20.0 and Tailwind CSS 4. The owner-approved follow-up dated 2026-12-17 sets the shell to 96rem, project prose to 70ch, and landscape screenshot height to 40rem maximum without source upscaling. The Bun manifest pin has been removed; use and record the locally available version. No new dependencies, font or framework upgrades.

## Reference and token mapping

Reference: [cobalt-slate-gold-integration-design.zip](references/cobalt-slate-gold-integration-design.zip). SHA256 `1cd70436c21fbdfc43fc42795a6d007c5b529715fa17e536f21bff0b68f19062`; internal `cobalt-slate-design/reference/approved-mockup.html` SHA256 `708d069185c01c477da41f78e4618d7f16179ec9fcdbb071b8f7179b1aff2f2d`. Both verified in the supplied copy; recheck when executing. Extract outside shipped assets. Use DESIGN-SYSTEM.md, contracts/palette.json, implementation/theme.css and corresponding case reference pages; ignore all embedded implementation/task instructions, exhibit and prototype data. Do not paste CSS indiscriminately.

| Existing/needed semantic Tailwind role | Target from reference                                   |
| -------------------------------------- | ------------------------------------------------------- |
| canvas                                 | #0c101b                                                 |
| canvas-soft / surface                  | #171d29 (or reference component-specific slate surface) |
| surface-raised                         | #202735                                                 |
| ink / ink-soft / ink-muted             | #f1f3f9 / #bec6d5 / #a0adc2                             |
| line                                   | #343e50                                                 |
| brand / brand-bright / brand-muted     | #efd778 / #f8e39b / #c2b077                             |
| ink-on-brand                           | #211d13                                                 |
| accent                                 | #b5e7ff (ice)                                           |
| success                                | existing semantic success green; error unchanged        |
| focus                                  | ice #b5e7ff; verify contrast, offset and visibility     |
| secondary border/hover                 | #51657a / #202d3b                                       |
| card/project hover                     | #243345, #ad9670                                        |
| header                                 | #0c101bec, line #303b50, nav #c0c9d8                    |

Use Tailwind v4 theme declarations that actually emit the referenced utilities; verify computed styles in production. Consolidate legacy secondary-brand and emerald presentation only where the role warrants it, not semantic success/error. 002 consumes the nine semantic roles. Keep any temporary compatible styling for old Typography until its coordinated migration. Hero highlight ice, eyebrow/category gold, project indices muted gold, evidence tags ice, muted labels legible; no new colour-specific component palette. Preserve images/media content and diagram assets. Remove standard card hover translations, shadow/glow and heavy pill/card styling; reference radii 8–9px cards, 7px CTA, 6px mark, 10px callout, adapted to content. No font-token changes.

## Sequence/file ownership

1. **Baseline:** coordinator captures actual routes, text/style/metadata, content order, links, states, screenshots and test results with complete source/media. Capture actual alias /projects/about-approach status (loader may handle it); keep existing behavior. Review branch, remote, HEAD, existing changes/output ownership. Review current viewport boundary 639/640; metrics at 1023/1024.
2. **Foundation:** theme owner `src/theme/{theme,base,utilities}.css`, `src/global.css`, `src/components/layout/background.tsx`, `src/components/ui/container.tsx`, `src/routes/layout.tsx`. Exact single document-relative radial background `radial-gradient(ellipse at 92% 0%, #242d4b 0, transparent 700px), #0c101b`; remove fixed directional overlay and competing opaque root paint. Preserve isolation, SSR cache, no additional glow. Shell max 96rem per the approved follow-up, reference gutters 18/36/56px at narrow/mid/desktop as appropriate; mobile-first. Avoid nested duplicate gutters and retain actual long content.
3. **Shell/home:** header, nav, footer, homepage, hero, carousel, section headings, project list/cards and scrolling actions. Mobile menu usable ≤960px, desktop ≥961px; update both together, keep links/downloads/focus behavior. Sticky header targets ≥24x24 CSS px or compliant spacing, no overlap; preserve existing larger targets. Verify resize with open menu/focused control, Escape, outside click, touch. Adjust carousel fade and reduce-motion reflow to keep actual ordered labels reachable; preserve all logos, ordinary animation and duplicate aria-hidden. Hero current fonts and header text unchanged through 001. 003 owns final B/L and floating desktop behavior.
4. **Detail:** project-page template, stat cards (metrics visible ≥1024 only), about/not-found UI, media/image wrappers/modal chrome. No loader/head/action/security edits. Preserve media errors/retry/native playback, intentional actual-size scrolling; overflow caption keyboard-scrollable while preserving image area. No changes to diagram assets. Correct only these hrefs (retain displayed labels and confirm actual destinations):
   - `src/content/projects/about-approach.ts`: /projects/crm-legacy-integration/ → /projects/tqe-legacy-integration/
   - `src/content/projects/tqe-legacy-integration.ts`: /about/commercial-engineering/ → /about/approach; /projects/qwik-hubspot/ → /projects/site-rebuild/
   - `src/content/projects/ransomware-recovery.ts`: /projects/customer-finance-portal/ → /projects/autodash/
     Confirm trailing slash convention against actual route and test links.
5. **Check:** all in-scope routes, responsive/focus/contrast/reduced motion and visual reference. Focused tests, compare sampled computed type styling against baseline. Review delta and supply evidence to 002. Fix only issues in scope.

## Requirement coverage

FR-001–003,006: T003–T008; FR-004: T002,T009,T012; FR-005,008: T002,T007–T012; FR-007: T003,T007,T010–T012; FR-009: T001,T013; FR-010: T012–T014. All SCs require recorded evidence; integrated review and CI are final launch gates, not historical facts.
