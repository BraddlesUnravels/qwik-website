# Feature Specification: Button placement and restyle — portfolio

**Target**: `qwik-website`
**Status**: Owner accepted and locally complete; implementation and verification signed off on 2026-12-16.
**Input**: The approved business-site button system, adapted to the actual portfolio controls. Its primary consultation/telephone and dual hero CTAs, gallery selector and exhibit tabs are absent from the supplied portfolio. Do not introduce these features or their copy.

## User scenarios

1. **Consistent control ownership (P1).** Each genuinely reused button/action-link type has a dedicated component file; compatible callers share it. One-off controls remain with their current owner. A visitor sees a consistent role-appropriate style.
2. **Clear hierarchy (P1).** Visitors can find existing work and contact/navigation actions. Preserve the portfolio's actual content and destinations. Use the reference's gold primary and icy-blue/slate supporting styles only where meaningful; utility actions stay compact and recognisable.
3. **Existing journeys remain functional (P1).** Mouse, touch, keyboard, SSR/no-script links, mobile menu, image enlargement, media, demo form and fallback links behave as in the baseline, except the explicit responsive floating-action change below.

## Functional requirements

- **FR-001:** Give each genuinely reused in-scope type its own dedicated file with typed props and fixed native root. Do not introduce a generic multi-variant Button or consolidate unrelated actions based on colour alone. No speculative components for absent controls.
- **FR-002:** Reuse 001's brand gold, dark on-brand ink, accent, secondary border/hover and existing focus tokens. Primary = solid gold; supporting = slate/outline/ice or text; utility = role-specific. No extra palette, new font, card lift or glow.
- **FR-003:** Re-inventory live controls against [control-inventory.md](control-inventory.md); record native semantics, role, caller, state owner, extraction or retention and exclusion. All repeated compatible uses must converge on the dedicated owner.
- **FR-004:** Preserve purpose, placement, visible labels, destinations and existing actions. Explicit exceptions: restyle the header home mark as B/L; make the floating View projects action mobile-only below 1024px. Keep the existing floating label `View projects`, because there is no separate hero work CTA; do not add a hero pair or change text to `View my work` as if that pair existed. The existing project header `Selected work` link remains borderless and becomes a dedicated text-link component.
- **FR-005:** Preserve native anchors/links, download/external behavior, button types and native form submit. No nested interactive elements or scripted replacement for ordinary navigation. Shared action components may accept optional leading/trailing icons and text or an icon alone; icon-only use requires an accessible name and empty content is invalid. Use Qwik-safe typed props/slots and retain existing ARIA, handlers and serialization boundaries. No generic polymorphic root.
- **FR-006:** Preserve keyboard operation, focus, accessible names/states, menu dismissal, selection, interaction handlers and actual disabled/pending/error feedback. Maintain reduced motion; no unnecessary transformations.
- **FR-007:** Verify 320, 375 or 390, 768, 1023/1024, 1440 widths plus the 960/961 nav boundary. Keep existing usable targets and spacing and visible focus/contrast; no obscured focus, clipped text or page-level overflow. Hidden floating actions must not remain focusable or hit-testable; back-to-top remains mobile-only, independently verified.
- **FR-008:** Use the actual portfolio role hierarchy: existing floating work exploration is an appropriate prominent gold action on mobile; project header Selected work is borderless text, repository and related-project links, not-found and demo-submit are supporting; header nav (including Contact mailto and résumé), social links, mobile menu, disclosure and media enlargement are navigation/utility. Do not add business consultation, phone or enquiry forms. Do not change card-link semantics or invent a desktop CTA to replace the floating action. Existing desktop Projects navigation remains available.
- **FR-009:** Preserve SSR/no-script fallback hrefs, native video controls, autoplay lifecycle, caption/ARIA and protected demo server behavior. No gallery selectors/active-player UI exist in the supplied archive; do not add them. If the live checkout differs, preserve its gallery geometry, 44x44 hit areas and playback/selection behavior, and report the discrepancy.
- **FR-010:** Display `B/L` in the existing home anchor as a softly rounded square using reference fill #1E222B, warm border #BFB078 and gold mark. Keep href and accessible home name (baseline may derive name from BL text; provide an explicit equivalent home name). No new subtitle or CTA.
- **FR-011:** Leave modal buttons and diagram tabs untouched by 003. 001's scoped modal theme/caption changes are outside this phase; compare against the post-002 baseline. Native video controls are not restyled; a commented-out playback toggle is not a real control.

## Acceptance

- **SC-001:** Every live in-scope control accounted for with native semantics, owner and treatment; exclusions verified.
- **SC-002:** One component file per genuinely shared type, including Selected work text link; no generic variant button or unexplained duplicates. Supporting and utility states are consistent with 001.
- **SC-003:** Existing native destinations, forms, states, keyboard paths and SSR fallback behavior verified; modal control code unchanged in 003. Fake demo 302 and isolated missing-config 503 remain supported.
- **SC-004:** No new clipping, obscured focus or unintended overflow at required widths; floating View projects visible only when baseline scroll condition holds below 1024, never keyboard-reachable at or above 1024; back-to-top behavior preserved.
- **SC-005:** Changed text/surface combinations and focus/target size assessed against applicable WCAG 2.2 AA criteria; no unsupported full audit claim.
- **SC-006:** Screenshots compare actual portfolio treatments with reference; no business-only content imported and deviations recorded. No deployment in this feature.

## Assumptions

The shared theme and Typography are completed first. This is a bounded component ownership and presentation refactor. Existing project order, content, routes, contact destinations, analytics, SEO and backend remain unchanged. No previous execution evidence applies to the portfolio.
