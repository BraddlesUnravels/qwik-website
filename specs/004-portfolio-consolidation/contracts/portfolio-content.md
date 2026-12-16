# Public rendering and content contracts

## Contract: metric summary

Given a ProjectMetric array, render each supplied label, value and optional description once in meaningful dl/dt/dd reading order. Nonempty metrics reachable in 320–1440 px; compact narrow-screen presentation; established desktop cards at lg. Empty array omits summary. No hidden focus, clipping or duplicate landmarks caused by viewport switch.

## Contract: media presentation

- The data model selects placement; no project slug, section heading, or current marketing sentence is a renderer key for deciding capability.
- Single existing images and videos preserve caption, alt, accessible name, valid source, controls, full-size viewer interaction and native fallback link. Existing additionalVideos disclosure remains operable and omitted when empty.
- Header image pair renders both meaningful images with captions/alternative text available and appropriate sizing, without nested controls or overlap that prevents inspecting either. Geometry may vary responsively; preserve both images and routes.
- Portrait media appears alongside related text where space permits, below content on narrow screens in keyboard-/touch-operable disclosure. No hidden video plays, no duplicate active tab stops. If media is playing while resized, ensure no parallel playback or inaccessible trapped focus; verify actual lifecycle.
- Ordered screenshot sequence maintains author-provided order, captions and access to every step, with no page-wide horizontal scroll. Do not require swiping only. Wide grid and local narrow overflow are allowed; accessible native scroll/focus. Single/empty case uses normal or empty rendering.
- Responsive diagram mobile and desktop assets both encode equivalent content; select mobile below lg, desktop at/above lg; full-size view opens the matching visible source. Prefer SSR-safe native responsive markup where appropriate; if CSS visibility variants are used, hidden controls are unreachable and no unnecessary asset loading. Preserve a native anchor fallback whose target matches the visible variant when JavaScript is unavailable, plus modal keyboard focus return and current viewer lifecycle.
- No mandatory media for a content story. Missing required verified source must be reported and held, never represented by invented path or broken image.

## Contract: project discovery and metadata

Each approved standard project has a unique catalog entry (slug, path, evidence, feature flag) and default-exported typed module at matching filename. Loader merges module then summary; overlapping metadata intentionally aligns. No third editable copy; retain author-specific sections/metrics. Existing project and about/approach paths remain usable, related links resolve, sitemap includes all approved canonical paths. Existing nav/contact/resume/repo links and demo routeAction stay intact. Supporting cards exclude approach and featured items, without losing a record inadvertently. No content published from draft-only files.

## Contract: evidence and security

Claims retain source context, contributor attribution, measurement limits, approximations, demonstration versus commercial distinction and actual support. Inconsistent claims use conservative approved wording or explicit owner disposition. Media sources and project identity must be verified and public use established before adoption; source data, access tokens and commercial credentials are not copied into new output. Live demo redirect remains server-side; test only fake environment. No unapproved tracking/release/infra changes.

Tests verify observable behaviour or explicit contract (e.g. accessible name for the full-size viewer), not incidental titles, class strings or DOM shape. See test-plan.md for matrix.
