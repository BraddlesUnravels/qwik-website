import { defineConfig } from "@playwright/test";
import { fileURLToPath } from "node:url";
import portfolioConfig from "../../playwright.config";

const webServer = portfolioConfig.webServer;
if (!webServer || Array.isArray(webServer)) {
  throw new Error("Expected the portfolio's single test server");
}

// Opt-in only; this fixture suite is not part of canonical CI.
// In an isolated checkout containing the candidate and these support files:
// 1. Temporarily import `mediaFixtureImagePair` and `mediaFixtureSections`
//    from "../../../playwright/support/media-fixture-data" in autodash.ts.
// 2. Set `imagePair: mediaFixtureImagePair` and append
//    `...mediaFixtureSections` to the end of its `sections` array.
// 3. With Bun 1.3.12 on PATH and port 4177 free, run from the checkout root:
//    bun run test.e2e -- --config=playwright/support/media-fixture.config.ts
// The command builds and starts the isolated server. Never commit or publish
// the temporary project-content insertion.
export default defineConfig({
  ...portfolioConfig,
  testDir: ".",
  testMatch: "media-fixture.browser.ts",
  outputDir: "../../playwright-results/media-fixture",
  reporter: [["list"]],
  webServer: {
    ...webServer,
    cwd: fileURLToPath(new URL("../..", import.meta.url)),
  },
});
