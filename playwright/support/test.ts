import { test as base } from "@playwright/test";
import { stubGtag, type AnalyticsTraffic } from "./stub-gtag";

// The production server is built with analytics enabled, so keep specs that
// are not about analytics off the real Google endpoints.
export const test = base.extend<{ analyticsStub: AnalyticsTraffic }>({
  analyticsStub: [
    async ({ context }, use) => {
      const traffic = await stubGtag(context);
      await use(traffic);
    },
    { auto: true },
  ],
});

export { expect } from "@playwright/test";
