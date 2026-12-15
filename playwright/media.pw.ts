import type { Page } from "@playwright/test";
import { expect, test } from "./support/test";

const leadVideo = "header video";

const scrollToBottom = (page: Page) =>
  page.evaluate(() =>
    window.scrollTo({ top: document.documentElement.scrollHeight }),
  );

test.describe("Project media smoke checks", () => {
  test("should play the project video muted at 2x and pause it offscreen", async ({
    page,
  }) => {
    await page.goto("/projects/autodash");
    const video = page.locator(leadVideo);
    await video.scrollIntoViewIfNeeded();

    await expect
      .poll(
        () =>
          video.evaluate((element: HTMLVideoElement) => ({
            paused: element.paused,
            hasProgressed: element.currentTime > 0,
            muted: element.muted,
            playbackRate: element.playbackRate,
            defaultPlaybackRate: element.defaultPlaybackRate,
          })),
        { timeout: 10_000 },
      )
      .toEqual({
        paused: false,
        hasProgressed: true,
        muted: true,
        playbackRate: 2,
        defaultPlaybackRate: 2,
      });

    await scrollToBottom(page);

    await expect
      .poll(() => video.evaluate((element: HTMLVideoElement) => element.paused))
      .toBe(true);
  });

  test("should keep the video, poster and caption usable on mobile", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/projects/autodash");
    const video = page.locator(leadVideo);
    await video.scrollIntoViewIfNeeded();

    await expect(video).toHaveAttribute("poster", /.+/);
    await expect
      .poll(() =>
        video.evaluate((element) => {
          const bounds = element.getBoundingClientRect();
          return {
            hasWidth: bounds.width > 0,
            insideLeft: bounds.left >= 0,
            insideRight: bounds.right <= 390,
          };
        }),
      )
      .toEqual({ hasWidth: true, insideLeft: true, insideRight: true });

    const caption = video
      .locator("xpath=ancestor::figure")
      .locator("figcaption");
    await expect(caption).toBeVisible();
    await expect(caption).toContainText("Compare lease balances");
  });

  test("should show a direct link when the video cannot load", async ({
    page,
  }) => {
    await page.goto("/projects/autodash");
    const video = page.locator(leadVideo);
    await video.scrollIntoViewIfNeeded();
    const status = video
      .locator("xpath=ancestor::figure")
      .locator('[role="status"]');

    await expect(status).toHaveCount(0);

    const source = await video.getAttribute("src");
    expect(source).toBeTruthy();

    await video.dispatchEvent("error", { bubbles: false, cancelable: false });

    await expect(status).toBeVisible();
    await expect(status).toContainText("This video could not be loaded");
    await expect(status.locator("a")).toHaveAttribute("href", source!);
  });
});

test.describe("Project image viewer", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/projects/autodash");
  });

  test("should keep actual size disabled while loading and expose the ready state", async ({
    page,
  }) => {
    const fullSizeLink = page
      .getByRole("link", { name: /^Enlarge image:/ })
      .first();
    const fullSrc = await fullSizeLink.getAttribute("href");
    expect(fullSrc).toBeTruthy();
    const imageUrl = new URL(fullSrc!, page.url()).href;
    let requestStarted = false;
    let releaseRequest: (() => void) | undefined;
    const heldResponse = new Promise<void>((resolve) => {
      releaseRequest = resolve;
    });

    await page.route(
      (url) => url.href === imageUrl,
      async (route) => {
        requestStarted = true;
        await heldResponse;
        await route.continue();
      },
    );

    try {
      await page
        .getByRole("button", { name: /^Enlarge image:/ })
        .first()
        .click();
      const dialog = page.getByRole("dialog");
      const actualSize = dialog.getByRole("button", {
        name: /^(Actual size|Fit)$/,
      });

      await expect.poll(() => requestStarted).toBe(true);
      await expect(dialog.getByRole("status")).toHaveText("Loading image…");
      await expect(actualSize).toBeDisabled();

      releaseRequest?.();
      await expect(dialog.getByRole("status")).toHaveCount(0);
      await expect(actualSize).toBeEnabled();
      await actualSize.click();
      await expect(actualSize).toHaveAttribute("aria-pressed", "true");
      await expect(actualSize).toHaveText("Fit");

      const imageArea = dialog.getByRole("region", {
        name: "Image area. At actual size, scroll to explore the image.",
      });
      const overflow = await imageArea.evaluate((element) => ({
        clientWidth: element.clientWidth,
        scrollWidth: element.scrollWidth,
      }));
      expect(overflow.scrollWidth).toBeGreaterThan(overflow.clientWidth);
    } finally {
      releaseRequest?.();
    }
  });

  test("should show an image error and retry successfully", async ({
    page,
  }) => {
    const fullSizeLink = page
      .getByRole("link", { name: /^Enlarge image:/ })
      .first();
    const fullSrc = await fullSizeLink.getAttribute("href");
    expect(fullSrc).toBeTruthy();
    const imageUrl = new URL(fullSrc!, page.url()).href;
    let attempts = 0;

    await page.route(
      (url) => url.href === imageUrl,
      async (route) => {
        attempts += 1;
        if (attempts === 1) {
          await route.abort();
          return;
        }

        await route.continue();
      },
    );

    await page
      .getByRole("button", { name: /^Enlarge image:/ })
      .first()
      .click();
    const dialog = page.getByRole("dialog");
    await expect(dialog.getByRole("alert")).toBeVisible();
    await expect(
      dialog.getByRole("button", { name: "Try again" }),
    ).toBeEnabled();
    await expect(
      dialog.getByRole("button", { name: "Actual size" }),
    ).toBeDisabled();

    await dialog.getByRole("button", { name: "Try again" }).click();
    await expect.poll(() => attempts).toBe(2);
    await expect(
      dialog.getByRole("button", { name: "Actual size" }),
    ).toBeEnabled();
    await expect(dialog.getByRole("alert")).toHaveCount(0);
  });

  test("should let keyboard users scroll an overflowing image caption", async ({
    page,
  }) => {
    await page
      .getByRole("button", { name: /^Enlarge image:/ })
      .first()
      .click();
    const dialog = page.getByRole("dialog");
    const caption = dialog.locator('footer[aria-label="Image caption"]');

    await caption.evaluate((element) => {
      element.textContent = "Extended caption text. ".repeat(120);
    });
    await expect
      .poll(() =>
        caption.evaluate(
          (element) => element.scrollHeight > element.clientHeight,
        ),
      )
      .toBe(true);

    await caption.focus();
    await page.keyboard.press("PageDown");
    await expect
      .poll(() => caption.evaluate((element) => element.scrollTop))
      .toBeGreaterThan(0);
  });
});
