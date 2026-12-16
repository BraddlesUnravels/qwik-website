import { expect, test } from "./support/test";

for (const width of [320, 1440]) {
  test(`should use intrinsic AutoDash recording dimensions at ${width}px`, async ({
    analyticsStub,
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/projects/autodash");

    await expect.poll(() => analyticsStub.collectContexts).toContain("worker");
    expect(analyticsStub.gtagResourceTypes.length).toBeGreaterThan(0);

    const videos = page.locator("video");
    await expect(videos).toHaveCount(2);
    for (const video of await videos.all()) {
      const dimensions = await video.evaluate(async (element) => {
        if (!(element instanceof HTMLVideoElement)) {
          throw new Error("Expected a video element");
        }
        element.preload = "metadata";
        if (element.readyState < 1) {
          await new Promise<void>((resolve, reject) => {
            element.addEventListener("loadedmetadata", () => resolve(), {
              once: true,
            });
            element.addEventListener(
              "error",
              () => reject(new Error("Video failed to load")),
              {
                once: true,
              },
            );
            element.load();
          });
        }
        return {
          declared: [element.width, element.height],
          actual: [element.videoWidth, element.videoHeight],
        };
      });
      expect(dimensions.declared).toEqual(dimensions.actual);
    }

    expect(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth <=
          document.documentElement.clientWidth,
      ),
    ).toBe(true);
  });
}
