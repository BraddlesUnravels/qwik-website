import type { Page } from "@playwright/test";
import { expect, test } from "./support/test";

const leadVideo = "header video";
const imageName =
  "Legacy customer portal home screen with its original navigation and vehicle banner.";

const projectImage = (page: Page) =>
  page.locator("figure").filter({
    has: page.getByRole("img", { name: imageName, exact: true }),
  });

const captionLink = (page: Page) =>
  projectImage(page)
    .locator("figcaption")
    .getByRole("link", { name: `Enlarge image: ${imageName}`, exact: true });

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

  test("should render the AutoDash mobile sign-in and reimbursement screenshots in order", async ({
    page,
  }) => {
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/projects/autodash");
      const firstImage = page.getByRole("img", {
        name: "AutoDash mobile sign-in screen with email and password fields and multi-factor authentication steps.",
        exact: true,
      });
      const sequence = firstImage.locator("xpath=ancestor::ol[1]");
      const images = sequence.getByRole("img");

      await expect(images).toHaveCount(2);
      await expect(images.nth(0)).toHaveAttribute(
        "alt",
        "AutoDash mobile sign-in screen with email and password fields and multi-factor authentication steps.",
      );
      await expect(images.nth(1)).toHaveAttribute(
        "alt",
        "AutoDash mobile reimbursement history showing submitted expenses.",
      );
      await images.first().scrollIntoViewIfNeeded();
      await images.last().scrollIntoViewIfNeeded();
      for (const image of [images.nth(0), images.nth(1)]) {
        const opener = image.locator("xpath=ancestor::a[1]");
        const captionLink = image
          .locator("xpath=ancestor::figure[1]")
          .locator("figcaption")
          .getByRole("link");
        await expect(opener).toHaveRole("link");
        await expect(opener).toHaveAttribute("href", /.+/);
        const fullSrc = await opener.getAttribute("href");
        if (!fullSrc) throw new Error("Expected a full-size image URL");
        await expect(captionLink).toHaveAttribute("href", fullSrc);
      }
      await expect
        .poll(() =>
          images.evaluateAll((elements) =>
            elements.every((element) => {
              const image = element as HTMLImageElement;
              return image.complete && image.naturalWidth > 0;
            }),
          ),
        )
        .toBe(true);

      const bounds = await Promise.all(
        [images.nth(0), images.nth(1)].map((image) =>
          image.evaluate((element) => {
            const { x, y, right, bottom } = element.getBoundingClientRect();
            return { x, y, right, bottom };
          }),
        ),
      );
      expect(
        bounds[0]!.bottom <= bounds[1]!.y || bounds[0]!.right <= bounds[1]!.x,
      ).toBe(true);
      await expect
        .poll(() =>
          page.evaluate(
            () =>
              document.documentElement.scrollWidth <=
              document.documentElement.clientWidth,
          ),
        )
        .toBe(true);
    }
  });

  test("should keep actual size disabled while loading and expose the ready state", async ({
    page,
  }) => {
    const figure = projectImage(page);
    const imageLink = figure
      .getByRole("link", { name: `Enlarge image: ${imageName}`, exact: true })
      .filter({
        has: page.getByRole("img", { name: imageName, exact: true }),
      });
    const opener = captionLink(page);
    await expect(imageLink).toBeVisible();
    await expect(opener).toBeVisible();
    const fullSrc = await imageLink.getAttribute("href");
    expect(fullSrc).toBeTruthy();
    await expect(opener).toHaveAttribute("href", fullSrc!);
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
      await opener.click();
      const dialog = page.getByRole("dialog");
      await expect(page).toHaveURL(/\/projects\/autodash\/?$/);
      await expect(dialog).toBeVisible();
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
    const opener = captionLink(page);
    const fullSrc = await opener.getAttribute("href");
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

    await opener.click();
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

  test("should restore image opener focus after resize and close", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/projects/autodash");

    const opener = captionLink(page);
    await opener.focus();
    await opener.press("Enter");

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await page.setViewportSize({ width: 1280, height: 844 });
    await dialog.getByRole("button", { name: "Close image preview" }).click();

    await expect(dialog).not.toBeVisible();
    await expect(opener).toBeFocused();
  });

  test("should let keyboard users scroll an overflowing image caption", async ({
    page,
  }) => {
    await captionLink(page).click();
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
