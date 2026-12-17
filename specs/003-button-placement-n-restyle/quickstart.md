# Button verification — pending

Use the real checkout with completed 001/002 and safe isolated build output per 001 quickstart. Confirm inventory on live source. Use and record the locally available Bun version; do not install, downgrade or re-pin Bun. No new dependencies.

```sh
bun run build.types
bun run test.unit
bun run test.e2e -- playwright/home.pw.ts playwright/projects.pw.ts playwright/media.pw.ts
```

- Render/type tests: native root, consistent href/action and accessible names, fixed type or submit, required content or named icon-only, optional icon order, state attributes. Test local fixture content, not current public copy, string-literal marketing labels, full CSS class sets or arbitrary DOM positions.
- Desktop/mobile keyboard and pointer paths: B/L home anchor, desktop nav from 961px, open/close/mobile menu, résumé/download and existing external/mailto destinations, selected-work/related/repo/not-found links. No nested interactions.
- Float: at 1023 and below exercise actual scroll condition; visible anchor reachable, scroll target correct; at or above 1024 hidden with no tab/activation, desktop Projects nav still usable. Check both resize directions and back-to-top safe-area/reduced motion.
- Raw SSR/no-script hrefs and media fallback, native Form reloadDocument and configured fake demo 302, isolated unconfigured 503 (001 protocol), feedback under controlled request; actual modal image lifecycle unchanged from 002. Native video controls not restyled, gallery selectors absent in supplied archive. No live demo/analytics endpoints.
- Inspect 320, 375/390, 768, 960, 961, 1023, 1024, 1440; long/wrapped labels, contrast, applicable target sizes/spacing, focus, reduced motion. Compare role hierarchy with reference. Record actual values and screenshots.
- Run final `bun run ci` only with dist cleanup safe. Independent integrated candidate review, report PASS/FAIL/NOT RUN, current git SHA/diff and unresolved issues; do not deploy without separate owner approval.
