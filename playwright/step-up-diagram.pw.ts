import { expect, test } from "./support/test";

const route = "/projects/step-up-authentication";
const alt =
  "Selected profile or banking action held for a six-digit challenge, followed by server checks before the business handler.";
const ordinaryAlt =
  "AutoDash bank-account page with account details and update controls.";
const caption =
  "The selected profile and banking flow holds the action during verification. The server checks route coverage, session proof and expiry before the business handler runs.";
const portrait = /\/[^/]*-step-up-selected-action\.svg$/;
const landscape = /\/[^/]*-step-up-selected-action-desktop\.svg$/;

test.use({ serviceWorkers: "block" });

test.beforeEach(async ({ page }) => {
  await page.route("**/*", (request) =>
    new URL(request.request().url()).origin === "http://127.0.0.1:4177"
      ? request.continue()
      : request.abort(),
  );
});

test.describe("Step-up diagram native fallback", () => {
  test.use({ javaScriptEnabled: false });

  for (const width of [320, 390, 1023, 1024, 1440]) {
    test(`should navigate from the caption to the matching diagram at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      const figure = page.locator("figure").filter({
        has: page.getByRole("img", { name: alt, exact: true }),
      });
      const image = figure.getByRole("img", { name: alt, exact: true });
      const imageLink = figure
        .locator("div")
        .first()
        .getByRole("link", {
          name: `Enlarge image: ${alt}`,
        });
      const captionLink = figure.locator("figcaption").getByRole("link", {
        name: `Enlarge image: ${alt}`,
      });
      const asset = width < 1024 ? portrait : landscape;
      await expect(imageLink).toHaveCount(1);
      await expect(captionLink).toHaveCount(1);
      await expect(imageLink).toHaveAttribute("href", asset);
      await expect(captionLink).toHaveAttribute("href", asset);
      await expect
        .poll(() => image.evaluate((img: HTMLImageElement) => img.currentSrc))
        .toMatch(asset);
      await expect(figure.locator("figcaption")).toContainText(caption);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      ).toBe(true);

      await image.scrollIntoViewIfNeeded();
      for (let tab = 0; tab < 100; tab++) {
        await page.keyboard.press("Tab");
        if (
          await imageLink.evaluate(
            (element) => element === document.activeElement,
          )
        ) {
          break;
        }
      }
      await expect(imageLink).toBeFocused();
      await page.keyboard.press("Tab");
      await expect(captionLink).toBeFocused();
      const focus = await captionLink.evaluate((element) => ({
        visible: element.matches(":focus-visible"),
        style: getComputedStyle(element).outlineStyle,
        width: parseFloat(getComputedStyle(element).outlineWidth),
      }));
      expect(focus.visible).toBe(true);
      expect(focus.style).toBe("solid");
      expect(focus.width).toBeGreaterThan(0);
      const [assetResponse] = await Promise.all([
        page.waitForResponse(
          (request) =>
            asset.test(request.url()) &&
            request.request().isNavigationRequest(),
        ),
        page.keyboard.press("Enter"),
      ]);
      expect(assetResponse.status()).toBe(200);
      await expect(page).toHaveURL(asset);
      await expect(page.locator("svg")).toHaveCount(1);
    });
  }

  for (const width of [390, 1024]) {
    test(`should retain native image-link navigation at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      const figure = page.locator("figure").filter({
        has: page.getByRole("img", { name: alt, exact: true }),
      });
      const link = figure
        .locator("div")
        .first()
        .getByRole("link", {
          name: `Enlarge image: ${alt}`,
        });
      await link.click();
      await expect(page).toHaveURL(width < 1024 ? portrait : landscape);
    });
  }

  test("should navigate from an ordinary image caption to its full-size asset", async ({
    page,
  }) => {
    await page.goto(route);
    const figure = page.locator("figure").filter({
      has: page.getByRole("img", { name: ordinaryAlt, exact: true }),
    });
    const imageLink = figure
      .locator("div")
      .first()
      .getByRole("link", {
        name: `Enlarge image: ${ordinaryAlt}`,
      });
    const captionLink = figure.locator("figcaption").getByRole("link", {
      name: `Enlarge image: ${ordinaryAlt}`,
    });
    const href = await imageLink.getAttribute("href");
    expect(href).toBeTruthy();
    await expect(captionLink).toHaveAttribute("href", href!);
    await imageLink.focus();
    await page.keyboard.press("Tab");
    await expect(captionLink).toBeFocused();
    const [response] = await Promise.all([
      page.waitForResponse(
        (request) =>
          request.url() === new URL(href!, page.url()).href &&
          request.request().isNavigationRequest(),
      ),
      page.keyboard.press("Enter"),
    ]);
    expect(response.status()).toBe(200);
    await expect(page).toHaveURL(new URL(href!, response.url()).href);
  });
});

test("should keep the image-link modal and restore focus across resize", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto(route);
  const figure = page.locator("figure").filter({
    has: page.getByRole("img", { name: alt, exact: true }),
  });
  const link = figure
    .locator("div")
    .first()
    .getByRole("link", {
      name: `Enlarge image: ${alt}`,
    });
  const dialog = page.getByRole("dialog");
  await link.click();
  await expect(page).toHaveURL(route);
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("img", { name: alt })).toHaveAttribute(
    "src",
    portrait,
  );
  await expect(dialog).toContainText(caption);
  await page.setViewportSize({ width: 1024, height: 900 });
  await expect(dialog.getByRole("img", { name: alt })).toHaveAttribute(
    "src",
    portrait,
  );
  await dialog.getByRole("button", { name: "Close image preview" }).click();
  await expect(link).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(dialog.getByRole("img", { name: alt })).toHaveAttribute(
    "src",
    landscape,
  );
  await page.keyboard.press("Escape");
  await expect(link).toBeFocused();
});

test("should open the caption modal and restore the visible caption link across resize", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto(route);
  const figure = page.locator("figure").filter({
    has: page.getByRole("img", { name: alt, exact: true }),
  });
  const link = figure.locator("figcaption").getByRole("link", {
    name: `Enlarge image: ${alt}`,
  });
  const dialog = page.getByRole("dialog");
  const viewer = dialog.getByRole("img", { name: alt });
  await link.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(route);
  await expect(dialog).toBeVisible();
  await expect(viewer).toHaveAttribute("src", portrait);
  await expect(dialog).toContainText(caption);
  await page.setViewportSize({ width: 1024, height: 900 });
  await expect(viewer).toHaveAttribute("src", portrait);
  await dialog.getByRole("button", { name: "Close image preview" }).click();
  await expect(link).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(viewer).toHaveAttribute("src", landscape);
  await page.setViewportSize({ width: 320, height: 900 });
  await expect(viewer).toHaveAttribute("src", landscape);
  await page.keyboard.press("Escape");
  await expect(link).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(viewer).toHaveAttribute("src", portrait);
  await page.keyboard.press("Escape");
  await expect(link).toBeFocused();
});

test("should retry a failed image opened from its caption and restore focus", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.route(portrait, (request) => request.abort());
  await page.goto(route);
  const figure = page.locator("figure").filter({
    has: page.getByRole("img", { name: alt, exact: true }),
  });
  const link = figure.locator("figcaption").getByRole("link", {
    name: `Enlarge image: ${alt}`,
  });
  await link.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("alert")).toContainText(
    "This image could not be loaded.",
  );
  await page.unroute(portrait);
  await dialog.getByRole("button", { name: "Try again" }).click();
  await expect
    .poll(() =>
      dialog
        .getByRole("img", { name: alt })
        .evaluate((img: HTMLImageElement) => img.naturalWidth),
    )
    .toBe(700);
  await page.keyboard.press("Escape");
  await expect(link).toBeFocused();
});

test("should retain the ordinary image caption modal and focus", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto(route);
  const figure = page.locator("figure").filter({
    has: page.getByRole("img", { name: ordinaryAlt, exact: true }),
  });
  const link = figure.locator("figcaption").getByRole("link", {
    name: `Enlarge image: ${ordinaryAlt}`,
  });
  const href = await link.getAttribute("href");
  expect(href).toBeTruthy();
  await link.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(page).toHaveURL(route);
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("img", { name: ordinaryAlt })).toHaveAttribute(
    "src",
    href!,
  );
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.keyboard.press("Escape");
  await expect(link).toBeFocused();
});
