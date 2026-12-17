# Verification — Cobalt Slate Gold (pending)

Use the real portfolio checkout and actual assets. Check branch/HEAD, reference archive+HTML SHA256 from plan, existing output directories (`dist/`, `server/`, `tsconfig.tsbuildinfo`, `playwright-results/`, `playwright-report/`, `test-results/`) before taking ownership. Save evidence outside cleared outputs. Do not start concurrent builds. Use the locally available Bun version and record `bun --version`; do not install, downgrade or re-pin Bun. Install the frozen lockfile only when required.

## Shared baseline and candidate checks

```sh
bun --version
bun run fmt.check
bun run lint
bun run build.types
bun run test.unit
bun run test.e2e
```

Existing Playwright production build uses port 4177 and test-only demo values/stub analytics. Preserve all existing tests. Focused: `bun run test.e2e -- playwright/home.pw.ts playwright/projects.pw.ts playwright/media.pw.ts playwright/technology-carousel.pw.ts`; verify command/filter on actual scripts. Integrated candidate: `bun run ci` after verifying dist deletion is safe.

- Route set: /, ten catalog /projects/ slugs (autodash, access-control-demo, azure-iac, azure-access-and-secrets, tqe-legacy-integration, lease-balance-calculation, site-rebuild, autodash-migration, step-up-authentication, ransomware-recovery), /about/approach, /projects/about-approach (record actual status), an unknown project (404), /health, /sitemap.xml and robots.txt. Compare headings, copy/order, metadata, canonical/social fields, hrefs, asset requests and content selection; fix only four known paths.
- Capture actual screenshots at 320, 375/390, 768, 850, 959, 960, 961, 1023, 1024, 1100, 1280, 1440 CSS px across home/details/About and representative unknown. At 320/768/1280 smoke all affected routes. Compare exact background at top/middle/end of a long document and body/root layering. Reflow must not hide new content; preserve metric visibility. Check sampled font family, weight, size, tracking, leading, case before vs after.
- Pre-change open/focused nav resize 639/640; after 960/961 both directions. Tab and activate links, Escape, outside touch, focus return, sticky header overlap. Check visible text/focus contrast (4.5:1 normal, 3:1 large and applicable non-text indicators), pointer target 24x24 or compliant spacing; retain larger targets. No full audit claim. Verify 320 reduced-motion toolkit labels and accessible tree; named AT not claimed from tree.
- Fake demo 302 under existing config; intercept external redirect, no live visits. Test unconfigured 503 and visible dialog separately using an isolated production server/test fixture, no effective ACA_DEMO_ACCESS_LINK, ACA_DEMO_DOMAIN or ACA_GENERAL_ACCESS_CODE including inherited/file-loaded values; block non-loopback network and redirects. Fail closed if cannot prove isolation. Use dedicated config/case matching only its case, separate port/output (e.g. 4178), ensure default .pw.ts selection and lint/typecheck inclusion. Do not print values. Observe held local native reloadDocument submission for actual disabled/pending feedback; do not invent new state. If isolated test cannot run, report NOT RUN and block unconditional acceptance until owner disposition. Existing unit coverage is not equivalent to browser transport.
- For image viewer, verify open by mouse/keyboard, fit/actual-size scroll, focus restoration, long caption keyboard scroll at narrow widths, loading/error/retry/disabled and controlled fixtures. Native playback/fallback/ARIA unchanged.
- Evidence: exact candidate, commands, PASS/FAIL/NOT RUN with reasons, viewport screenshots, contrast ratios and target sizes, route/status/metadata/links, deviations from visual reference, known blockers. Mark nothing passed without execution.
