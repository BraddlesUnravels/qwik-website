import type { BrowserContext, Page } from "@playwright/test";
import { expect, test } from "./test";
import { stubGtag } from "./stub-gtag";

const route = "/projects/autodash";
const diagramName = "Synthetic equivalent diagram";
const imageName = "Synthetic portrait image";

async function interceptImages(context: BrowserContext) {
  await context.route("**/__media-fixture/*.svg", async (request) => {
    const landscape = request.request().url().includes("landscape");
    const [width, height] = landscape ? [480, 240] : [240, 480];
    await request.fulfill({
      contentType: "image/svg+xml",
      body: `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="${landscape ? "#376b96" : "#b98e42"}"/></svg>`,
    });
  });
}

// Generate a real, local-only recording without checking in or copying assets.
async function createRecording(page: Page) {
  const bytes = await page.evaluate(async () => {
    const canvas = document.createElement("canvas");
    canvas.width = 120;
    canvas.height = 240;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas is unavailable");
    const stream = canvas.captureStream(15);
    const recorder = new MediaRecorder(stream, {
      mimeType: "video/webm;codecs=vp8",
    });
    const chunks: Blob[] = [];
    recorder.ondataavailable = (event) => chunks.push(event.data);
    const stopped = new Promise<void>((resolve, reject) => {
      recorder.onstop = () => resolve();
      recorder.onerror = () => reject(new Error("Recording failed"));
    });
    recorder.start();
    await new Promise<void>((resolve) => {
      let frame = 0;
      const draw = () => {
        context.fillStyle = frame % 2 ? "#376b96" : "#b98e42";
        context.fillRect(0, 0, canvas.width, canvas.height);
        if (++frame < 60) requestAnimationFrame(draw);
        else resolve();
      };
      requestAnimationFrame(draw);
    });
    recorder.stop();
    await stopped;
    stream.getTracks().forEach((track) => track.stop());
    return Array.from(new Uint8Array(await new Blob(chunks).arrayBuffer()));
  });

  return Buffer.from(bytes);
}

async function provideRecording(target: Page | BrowserContext, bytes: Buffer) {
  await target.route("**/__media-fixture/generated.webm", (request) =>
    request.fulfill({
      contentType: "video/webm",
      body: bytes,
    }),
  );
}

const section = (page: Page, title: string) =>
  page.locator("section").filter({
    has: page.getByRole("heading", { name: title, exact: true }),
  });

test.describe("Synthetic media presentation", () => {
  test.beforeEach(async ({ context }) => {
    await interceptImages(context);
  });

  test("should keep paired screenshots and their full-size links responsive", async ({
    page,
  }) => {
    for (const width of [390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      const desktop = page.locator("figure").filter({
        has: page.getByRole("img", {
          name: "Synthetic desktop screenshot",
          exact: true,
        }),
      });
      const mobile = page.locator("figure").filter({
        has: page.getByRole("img", {
          name: "Synthetic mobile screenshot",
          exact: true,
        }),
      });
      const desktopImage = desktop.getByRole("img", {
        name: "Synthetic desktop screenshot",
      });
      const mobileImage = mobile.getByRole("img", {
        name: "Synthetic mobile screenshot",
      });
      const desktopOpener = desktopImage.locator("xpath=ancestor::a[1]");
      const mobileOpener = mobileImage.locator("xpath=ancestor::a[1]");
      await expect(desktopImage).toBeVisible();
      await expect(mobileImage).toBeVisible();
      await expect(desktopOpener).toHaveRole("link");
      await expect(desktopOpener).toHaveAccessibleName(
        "Enlarge image: Synthetic desktop screenshot",
      );
      await expect(mobileOpener).toHaveRole("link");
      await expect(mobileOpener).toHaveAccessibleName(
        "Enlarge image: Synthetic mobile screenshot",
      );
      await desktopImage.scrollIntoViewIfNeeded();
      await mobileImage.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          Promise.all(
            [desktopImage, mobileImage].map((image) =>
              image.evaluate(
                (element: HTMLImageElement) =>
                  element.complete && element.naturalWidth > 0,
              ),
            ),
          ),
        )
        .toEqual([true, true]);
      await expect(desktopOpener).toHaveAttribute(
        "href",
        "/__media-fixture/pair-landscape-full.svg",
      );
      await expect(mobileOpener).toHaveAttribute(
        "href",
        "/__media-fixture/pair-portrait-full.svg",
      );
      await expect(
        desktop.locator("figcaption").getByRole("link"),
      ).toHaveAttribute("href", "/__media-fixture/pair-landscape-full.svg");
      await expect(
        mobile.locator("figcaption").getByRole("link"),
      ).toHaveAttribute("href", "/__media-fixture/pair-portrait-full.svg");

      const bounds = await Promise.all(
        [desktop, mobile].map((figure) =>
          figure.evaluate((element) => {
            const { x, y, right, bottom } = element.getBoundingClientRect();
            return { x, y, right, bottom };
          }),
        ),
      );
      if (width < 640) {
        expect(bounds[0]!.bottom).toBeLessThanOrEqual(bounds[1]!.y);
      } else {
        expect(bounds[0]!.right).toBeLessThanOrEqual(bounds[1]!.x);
      }
      await expect
        .poll(() =>
          page.evaluate(
            () => document.documentElement.scrollWidth <= window.innerWidth,
          ),
        )
        .toBe(true);
    }
  });

  test("should open a paired screenshot through its native link without JavaScript", async ({
    browser,
    baseURL,
  }) => {
    const context = await browser.newContext({
      baseURL,
      javaScriptEnabled: false,
      viewport: { width: 390, height: 900 },
    });
    try {
      await stubGtag(context);
      await interceptImages(context);
      const page = await context.newPage();
      await page.goto(route);
      const image = page.getByRole("img", {
        name: "Synthetic mobile screenshot",
      });
      const opener = image.locator("xpath=ancestor::a[1]");
      await expect(opener).toHaveRole("link");
      await opener.focus();
      const navigation = page.waitForNavigation();
      await opener.press("Enter");
      const response = await navigation;
      expect(response?.status()).toBe(200);
      await expect(page).toHaveURL(/pair-portrait-full\.svg$/);
      await expect(page.locator("svg")).toBeVisible();
    } finally {
      await context.close();
    }
  });

  test("should keep ordered screenshot steps in order without page overflow", async ({
    page,
  }) => {
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      const heading = page.getByRole("heading", {
        name: "Synthetic screenshot sequence",
        exact: true,
      });
      const subsection = heading.locator("xpath=ancestor::section[1]");
      const sequence = subsection.locator("ol").filter({
        has: page.getByRole("img", {
          name: "First synthetic screenshot",
          exact: true,
        }),
      });
      const items = sequence.locator("li");
      await expect(items).toHaveCount(2);
      await expect(items.nth(0).getByRole("img")).toHaveAttribute(
        "alt",
        "First synthetic screenshot",
      );
      await expect(items.nth(1).getByRole("img")).toHaveAttribute(
        "alt",
        "Second synthetic screenshot",
      );
      const stepImages = [
        items.nth(0).getByRole("img"),
        items.nth(1).getByRole("img"),
      ];
      await Promise.all(
        stepImages.map((image) => image.scrollIntoViewIfNeeded()),
      );
      await expect
        .poll(() =>
          Promise.all(
            stepImages.map((image) =>
              image.evaluate(
                (element: HTMLImageElement) =>
                  element.complete && element.naturalWidth > 0,
              ),
            ),
          ),
        )
        .toEqual([true, true]);
      await expect(items.nth(0).getByRole("link").first()).toHaveAttribute(
        "href",
        "/__media-fixture/step-one-landscape-full.svg",
      );
      await expect(items.nth(1).getByRole("link").first()).toHaveAttribute(
        "href",
        "/__media-fixture/step-two-landscape-full.svg",
      );
      const bounds = await Promise.all(
        [items.nth(0), items.nth(1)].map((item) =>
          item.evaluate((element) => {
            const { x, y, right, bottom } = element.getBoundingClientRect();
            return { x, y, right, bottom };
          }),
        ),
      );
      if (width < 640) {
        expect(bounds[0]!.bottom).toBeLessThanOrEqual(bounds[1]!.y);
      } else {
        expect(bounds[0]!.right).toBeLessThanOrEqual(bounds[1]!.x);
      }
      await expect
        .poll(() =>
          page.evaluate(
            () => document.documentElement.scrollWidth <= window.innerWidth,
          ),
        )
        .toBe(true);
    }
  });

  test("should switch the active diagram and restore the opener across resize", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 900 });
    await page.goto(route);
    const figure = section(page, "Synthetic responsive diagram");
    const opener = figure
      .getByRole("link", { name: `Enlarge image: ${diagramName}` })
      .filter({ hasNotText: "View full size" });
    const caption = figure
      .locator("figcaption")
      .getByRole("link", { name: `Enlarge image: ${diagramName}` });
    const image = figure.getByRole("img", { name: diagramName });
    await opener.scrollIntoViewIfNeeded();

    for (const width of [320, 390, 768, 1023, 1024, 1440, 1023]) {
      await page.setViewportSize({ width, height: 900 });
      const asset =
        width < 1024
          ? /-step-up-selected-action\.svg$/
          : /-step-up-selected-action-desktop\.svg$/;
      await expect(opener).toHaveCount(1);
      await expect(caption).toHaveCount(1);
      await expect(opener).toHaveAttribute("href", asset);
      await expect(caption).toHaveAttribute("href", asset);
      await expect
        .poll(() =>
          image.evaluate((img: HTMLImageElement) => ({
            path: new URL(img.currentSrc, document.baseURI).pathname,
            width: img.naturalWidth,
            height: img.naturalHeight,
          })),
        )
        .toEqual(
          width < 1024
            ? expect.objectContaining({ width: 700, height: 1732 })
            : {
                path: expect.stringMatching(
                  /step-up-selected-action-desktop.*\.svg$/,
                ),
                width: 1460,
                height: 650,
              },
        );
      await expect
        .poll(() =>
          page.evaluate(
            () => document.documentElement.scrollWidth <= window.innerWidth,
          ),
        )
        .toBe(true);
    }

    await opener.focus();
    await opener.press("Enter");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(
      dialog.getByRole("img", { name: diagramName }),
    ).toHaveAttribute("src", /-step-up-selected-action\.svg$/);
    await page.setViewportSize({ width: 1024, height: 900 });
    await expect(
      dialog.getByRole("img", { name: diagramName }),
    ).toHaveAttribute("src", /-step-up-selected-action\.svg$/);
    await dialog.getByRole("button", { name: "Close image preview" }).click();
    await expect(opener).toBeFocused();
    await opener.press("Enter");
    await expect(
      dialog.getByRole("img", { name: diagramName }),
    ).toHaveAttribute("src", /-step-up-selected-action-desktop\.svg$/);
    await page.setViewportSize({ width: 390, height: 900 });
    await dialog.getByRole("button", { name: "Close image preview" }).click();
    await expect(opener).toBeFocused();

    await caption.focus();
    await caption.press("Enter");
    await expect(page).toHaveURL(/\/projects\/autodash\/?$/);
    await expect(dialog).toBeVisible();
    await expect(
      dialog.getByRole("img", { name: diagramName }),
    ).toHaveAttribute("src", /-step-up-selected-action\.svg$/);
    await page.setViewportSize({ width: 1024, height: 900 });
    await expect(
      dialog.getByRole("img", { name: diagramName }),
    ).toHaveAttribute("src", /-step-up-selected-action\.svg$/);
    await dialog.getByRole("button", { name: "Close image preview" }).click();
    await expect(caption).toBeFocused();
    await caption.press("Enter");
    await expect(
      dialog.getByRole("img", { name: diagramName }),
    ).toHaveAttribute("src", /-step-up-selected-action-desktop\.svg$/);
    await dialog.getByRole("button", { name: "Close image preview" }).click();
    await expect(caption).toBeFocused();
  });

  test("should retain the image dialog and return focus when compacting", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1024, height: 900 });
    await page.goto(route);
    const portrait = section(page, "Synthetic portrait image");
    const details = portrait.locator("details");
    await portrait.locator("summary").scrollIntoViewIfNeeded();
    await expect(details).toHaveAttribute("open", "");
    await expect
      .poll(() =>
        portrait.evaluate((element) => {
          const text = element.querySelector("p")!.getBoundingClientRect();
          const media = element
            .querySelector("details")!
            .getBoundingClientRect();
          return text.right <= media.left;
        }),
      )
      .toBe(true);
    const opener = portrait
      .getByRole("link", { name: `Enlarge image: ${imageName}` })
      .filter({ has: page.getByRole("img", { name: imageName }) });
    const caption = portrait
      .locator("figcaption")
      .getByRole("link", { name: `Enlarge image: ${imageName}` });
    await expect(opener).toHaveAttribute(
      "href",
      "/__media-fixture/portrait-full.svg",
    );
    await expect(caption).toHaveAttribute(
      "href",
      "/__media-fixture/portrait-full.svg",
    );
    await opener.focus();
    await opener.press("Enter");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await page.setViewportSize({ width: 390, height: 900 });
    await expect(details).toHaveAttribute("open", "");
    await expect(dialog).toBeVisible();
    await dialog.getByRole("button", { name: "Close image preview" }).click();
    await expect(opener).toBeFocused();
    await expect
      .poll(() =>
        portrait.evaluate((element) => {
          const text = element.querySelector("p")!.getBoundingClientRect();
          const media = element
            .querySelector("details")!
            .getBoundingClientRect();
          return text.bottom <= media.top;
        }),
      )
      .toBe(true);
  });

  test("should pause manual playback when closed or hidden by resize", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 900 });
    await page.goto(route);
    await provideRecording(page, await createRecording(page));
    const recording = section(page, "Synthetic manual recording");
    const details = recording.locator("details");
    const summary = recording.locator("summary");
    const video = recording.locator("video");
    await expect(video).toHaveCount(1);
    await expect(video).not.toBeVisible();
    await summary.focus();
    await summary.press("Enter");
    await expect(video).toBeVisible();
    await video.evaluate(async (element: HTMLVideoElement) => {
      element.muted = true;
      await element.play();
    });
    await expect
      .poll(() =>
        video.evaluate(
          (element: HTMLVideoElement) =>
            !element.paused && element.currentTime > 0,
        ),
      )
      .toBe(true);
    await summary.press("Space");
    await expect(video).not.toBeVisible();
    await expect
      .poll(() => video.evaluate((v: HTMLVideoElement) => v.paused))
      .toBe(true);

    await page.setViewportSize({ width: 1024, height: 900 });
    await expect(details).toHaveAttribute("open", "");
    await video.evaluate((element: HTMLVideoElement) => element.play());
    await expect
      .poll(() => video.evaluate((v: HTMLVideoElement) => v.paused))
      .toBe(false);
    await section(page, "Synthetic responsive diagram")
      .getByRole("link", { name: `Enlarge image: ${diagramName}` })
      .filter({ hasNotText: "View full size" })
      .focus();
    await page.setViewportSize({ width: 390, height: 900 });
    await expect(details).not.toHaveAttribute("open", "");
    await expect(video).not.toBeVisible();
    await expect
      .poll(() => video.evaluate((v: HTMLVideoElement) => v.paused))
      .toBe(true);
  });

  test("should pause and resume automatic playback after disclosure changes", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 900 });
    await page.goto(route);
    await provideRecording(page, await createRecording(page));
    const recording = section(page, "Synthetic automatic recording");
    const summary = recording.locator("summary");
    const video = recording.locator("video");
    await expect(video).toHaveCount(1);
    await expect(video).not.toBeVisible();
    await expect
      .poll(() => video.evaluate((v: HTMLVideoElement) => v.paused))
      .toBe(true);
    await summary.focus();
    await summary.press("Enter");
    await video.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        video.evaluate((v: HTMLVideoElement) => ({
          playing: !v.paused,
          progressed: v.currentTime > 0,
          muted: v.muted,
          error: v.error?.code ?? 0,
        })),
      )
      .toEqual({ playing: true, progressed: true, muted: true, error: 0 });
    await expect(video).toHaveAttribute("controls", "");
    await expect(
      recording.locator("[data-disclosure-fallback]"),
    ).not.toBeVisible();
    await video.focus();
    await page.keyboard.press("Space");
    await expect
      .poll(() => video.evaluate((v: HTMLVideoElement) => v.paused))
      .toBe(true);
    await page.keyboard.press("Space");
    await expect
      .poll(() => video.evaluate((v: HTMLVideoElement) => v.paused))
      .toBe(false);
    await summary.focus();
    await summary.press("Enter");
    await expect(video).not.toBeVisible();
    await expect
      .poll(() => video.evaluate((v: HTMLVideoElement) => v.paused))
      .toBe(true);
    await summary.press("Enter");
    await video.scrollIntoViewIfNeeded();
    await expect
      .poll(() => video.evaluate((v: HTMLVideoElement) => v.paused))
      .toBe(false);
    await page.setViewportSize({ width: 1024, height: 900 });
    await video.scrollIntoViewIfNeeded();
    await expect
      .poll(() => video.evaluate((v: HTMLVideoElement) => v.paused))
      .toBe(false);
    await recording
      .getByRole("heading", { name: "Synthetic automatic recording", level: 2 })
      .evaluate((heading: HTMLElement) => {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      });
    await expect
      .poll(() => video.evaluate((v: HTMLVideoElement) => v.paused))
      .toBe(false);
    await page.setViewportSize({ width: 390, height: 900 });
    await expect(recording.locator("details")).not.toHaveAttribute("open", "");
    await expect(video).not.toBeVisible();
    await expect
      .poll(() => video.evaluate((v: HTMLVideoElement) => v.paused))
      .toBe(true);
    await page.setViewportSize({ width: 1024, height: 900 });
    await video.scrollIntoViewIfNeeded();
    await expect
      .poll(() => video.evaluate((v: HTMLVideoElement) => v.paused))
      .toBe(false);
  });

  test("should keep complete diagram links and disclosure usable without JavaScript", async ({
    browser,
    baseURL,
  }) => {
    const context = await browser.newContext({
      baseURL,
      javaScriptEnabled: false,
      viewport: { width: 390, height: 900 },
    });
    try {
      await stubGtag(context);
      await interceptImages(context);
      const page = await context.newPage();
      for (const width of [390, 1023, 1024, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(route);
        const portrait = section(page, "Synthetic portrait image");
        const summary = portrait.locator("summary");
        const portraitLink = portrait
          .getByRole("link", { name: `Enlarge image: ${imageName}` })
          .filter({ has: page.getByRole("img", { name: imageName }) });
        const portraitCaption = portrait
          .locator("figcaption")
          .getByRole("link", { name: `Enlarge image: ${imageName}` });
        await summary.focus();
        await summary.press("Enter");
        await expect(portraitLink).toBeVisible();
        await expect(portraitCaption).toBeVisible();
        await expect(portraitLink).toHaveAttribute(
          "href",
          "/__media-fixture/portrait-full.svg",
        );
        await expect(portraitCaption).toHaveAttribute(
          "href",
          "/__media-fixture/portrait-full.svg",
        );
        await summary.press("Enter");
        await expect(portraitLink).not.toBeVisible();
        await expect(portraitCaption).not.toBeVisible();
        const figure = section(page, "Synthetic responsive diagram");
        const diagram = figure
          .getByRole("link", { name: `Enlarge image: ${diagramName}` })
          .filter({ hasNotText: "View full size" });
        const caption = figure
          .locator("figcaption")
          .getByRole("link", { name: `Enlarge image: ${diagramName}` });
        const name =
          width < 1024
            ? "step-up-selected-action"
            : "step-up-selected-action-desktop";
        const asset = new RegExp(`-${name}\\.svg$`);
        await expect(diagram).toHaveCount(1);
        await expect(caption).toHaveCount(1);
        await expect(diagram).toHaveAttribute("href", asset);
        await expect(caption).toHaveAttribute("href", asset);
        const image = figure.getByRole("img", { name: diagramName });
        await expect
          .poll(() => image.evaluate((img: HTMLImageElement) => img.currentSrc))
          .toMatch(asset);
        await diagram.focus();
        await expect(diagram).toBeFocused();
        await page.keyboard.press("Tab");
        await expect(caption).toBeFocused();
        await caption.press("Enter");
        await expect(page).toHaveURL(asset);
        await page.goto(route);
        await diagram.focus();
        await diagram.press("Enter");
        await expect(page).toHaveURL(asset);
      }
    } finally {
      await context.close();
    }
  });

  for (const title of [
    "Synthetic automatic recording",
    "Synthetic manual recording",
  ]) {
    test(`should allow native playback of ${title} without JavaScript`, async ({
      page,
      browser,
      baseURL,
    }) => {
      await page.goto(route);
      const bytes = await createRecording(page);
      const context = await browser.newContext({
        baseURL,
        javaScriptEnabled: false,
        viewport: { width: 390, height: 900 },
      });
      try {
        await interceptImages(context);
        await provideRecording(context, bytes);
        const noJsPage = await context.newPage();
        await noJsPage.goto(route);
        const recording = section(noJsPage, title);
        await recording.locator("summary").press("Enter");
        const video = recording.locator("video");
        await expect(video).toHaveCount(1);
        await expect(video).not.toBeVisible();
        const fallback = recording.getByRole("link", {
          name: "Open recording to play",
        });
        await expect(fallback).toBeVisible();
        await recording.locator("summary").press("Enter");
        await expect(fallback).not.toBeVisible();
        await expect
          .poll(() =>
            video.evaluate((element: HTMLVideoElement) => element.paused),
          )
          .toBe(true);
        await recording.locator("summary").press("Enter");
        await fallback.press("Enter");
        await expect(noJsPage).toHaveURL(/\/__media-fixture\/generated\.webm$/);
        const nativeVideo = noJsPage.locator("video");
        await expect(nativeVideo).toHaveAttribute("controls", "");
        await nativeVideo.focus();
        if (
          !(await nativeVideo.evaluate(
            (element: HTMLVideoElement) => element.paused,
          ))
        ) {
          await noJsPage.keyboard.press("Space");
        }
        await noJsPage.keyboard.press("Space");
        await expect
          .poll(() =>
            nativeVideo.evaluate(
              (element: HTMLVideoElement) =>
                !element.paused && element.currentTime > 0,
            ),
          )
          .toBe(true);
      } finally {
        await context.close();
      }
    });
  }

  test("should allow native playback when reduced motion suppresses autoplay", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 390, height: 900 });
    await page.goto(route);
    await provideRecording(page, await createRecording(page));
    const recording = section(page, "Synthetic automatic recording");
    const summary = recording.locator("summary");
    await summary.press("Enter");
    const video = recording.locator("video");
    await expect(video).toHaveCount(1);
    await expect(video).toHaveAttribute("controls", "");
    await video.scrollIntoViewIfNeeded();
    await expect
      .poll(() => video.evaluate((element: HTMLVideoElement) => element.paused))
      .toBe(true);
    await video.focus();
    await page.keyboard.press("Space");
    await expect
      .poll(() =>
        video.evaluate(
          (element: HTMLVideoElement) =>
            !element.paused && element.currentTime > 0,
        ),
      )
      .toBe(true);
    await summary.focus();
    await summary.press("Enter");
    await expect(video).not.toBeVisible();
    await expect
      .poll(() => video.evaluate((element: HTMLVideoElement) => element.paused))
      .toBe(true);
  });
});
