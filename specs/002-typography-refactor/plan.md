# Implementation plan — Typography (portfolio)

**Implemented locally.** The 001 theme prerequisite is present. See [task evidence](tasks.md) for the candidate, verification, review and toolchain caveat. This does not authorize release. See [spec](spec.md), [contract](contracts/typography.md), [data model](data-model.md), [caller inventory](caller-inventory.md), [test plan](test-plan.md) and [quickstart](quickstart.md). The portfolio has its own caller set and baseline.

## Design

- Keep `src/components/ui/typography.tsx` as the single Qwik component with its seven supported identification/accessibility attributes and Slot. Use exhaustive variant/style/default-element and tone mappings, values per specification. Extend native element union h4–h6; remove header-text variant and legacy tones. Explicit align=left maps to text-left, omitted alignment no utility; custom classes last. No generic polymorphic runtime factory, extra wrapper or new API.
- `src/theme/fonts.css` remains unchanged. The existing `--text-header`/line-height token is still needed for the portfolio hero. In the same candidate migrate both live hero paragraphs to body with explicit `text-header leading-[1.4]` retaining all existing margins, min-height and widths; compare computed sizes/line height before/after. No compatibility variant. `src/lib/tw-merge.ts` already registers xxs, foot-note, caption and header; verify correctness with custom size/color coexistence rather than rewriting helper blindly.
- Use static theme utilities for all 9 tones, e.g. `text-brand-bright` not broken `brand-bright`. Phase 001 establishes missing roles (`brand-muted`, `ink-on-brand`); do not redesign tokens in 002.
- Re-scan all Typography uses (including aliased imports) after 001, record effective foreground and context. [Inventory](caller-inventory.md) is a source-derived starting ledger, not a claim of applied changes. Prefer equivalent standard tone/variant; preserve pre-existing computed type properties when replacing classes. Remove default-matching redundant `as`, preserve meaningful heading/inline semantics. Explicitly use muted media caption and soft bullets/steps; keep metric value span in dd and body paragraphs. Record intentional role color changes vs accidental color shifts, including context inheritance. No mass conversion of native text. Decorative gold labels already handled by 001; residual emerald→success and teal/brand-sec/brand-sec-bright→accent.
- Unit tests and compile fixture own contract, browser computed tests own CSS integration. No public fixture route or new dependency. Update docs/ui.md Typography guidance to state defaults, semantic tone/override and custom-class caveat.
- Review the complete coordinated change, including no legacy usages, type errors and unexpected color shifts; hand stable component + evidence to 003.

## Coverage

FR-001–006: T002–T005; FR-007: T001,T006–T007,T010; FR-008: T008–T010; FR-009: T011. SC-001–003/006: contract/type/browser evidence; SC-004–005: live computed/render/inventory evidence.
