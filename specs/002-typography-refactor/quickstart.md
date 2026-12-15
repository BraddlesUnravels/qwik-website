# Typography verification — pending

Read 001 quickstart for safe build/output isolation and baseline requirements. Verify 001 token roles, repo version, media and candidate. Run focused checks before and after the coordinated component/caller change.

```sh
bun run test.unit -- test/components/ui/typography.test.tsx
bun run build.types
bun run lint
bun run test.e2e -- playwright/typography.pw.ts
```

Inspect headings/inline semantics, computed theme color/size, caption and metric semantics, responsive custom sizes, focus and contrast using test-plan.md. Check all existing route families at 320, 768, 1280; no new horizontal overflow. Keep the same hero paragraph margins/size/leading (existing text-header CSS token) and document actual computed results. Check explicit left versus omitted inheritance. Search all callers/aliases for removed variants and tones; no accepted alias. Do not delete the text-header utility/token or its merge registration.

Record exact candidate, inspected caller ledger, tests and PASS/FAIL/NOT RUN, intentional color/semantic changes, exceptions and reviewer findings. Hand off to 003; final `bun run ci` and independent integrated review are still required.
