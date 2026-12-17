import { expect, test } from "./support/test";

test("should switch navigation at 961px and dismiss the mobile menu", async ({
  page,
}) => {
  await page.setViewportSize({ width: 960, height: 900 });
  await page.goto("/");
  const mobile = page.locator("#mobile-navigation");
  const desktop = page.getByRole("navigation", { name: "Primary navigation" });
  const button = page.getByRole("button", { name: "Open menu" });
  await expect(mobile).toBeVisible();
  await expect(desktop).toBeHidden();
  await button.focus();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("button", { name: "Close menu" }),
  ).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(button).toBeFocused();
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await button.click();
  await page.setViewportSize({ width: 961, height: 900 });
  await expect(mobile).toBeHidden();
  await expect(desktop).toBeVisible();
  await expect(mobile.locator("button")).toHaveAttribute(
    "aria-expanded",
    "false",
  );
  await expect(desktop.locator("a").first()).toBeFocused();
  await page.setViewportSize({ width: 960, height: 900 });
  await expect(button).toHaveAttribute("aria-expanded", "false");
});

test("should dismiss the mobile menu after an outside touch", async ({
  browser,
}) => {
  const context = await browser.newContext({
    baseURL: "http://127.0.0.1:4177",
    hasTouch: true,
    viewport: { width: 390, height: 844 },
  });
  await context.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.origin === "http://127.0.0.1:4177") {
      await route.continue();
      return;
    }

    await route.abort();
  });

  try {
    const page = await context.newPage();
    await page.goto("/");
    const openButton = page.getByRole("button", { name: "Open menu" });
    const buttonBounds = await openButton.boundingBox();
    expect(buttonBounds).not.toBeNull();
    await page.touchscreen.tap(
      buttonBounds!.x + buttonBounds!.width / 2,
      buttonBounds!.y + buttonBounds!.height / 2,
    );
    await expect(
      page.getByRole("button", { name: "Close menu" }),
    ).toHaveAttribute("aria-expanded", "true");

    const outsideBounds = await page.locator("#header-intro").boundingBox();
    expect(outsideBounds).not.toBeNull();
    await page.touchscreen.tap(
      outsideBounds!.x + outsideBounds!.width / 2,
      outsideBounds!.y + outsideBounds!.height / 2,
    );

    await expect(page.locator("#mobile-navigation-links")).toBeHidden();
    await expect(openButton).toHaveAttribute("aria-expanded", "false");
  } finally {
    await context.close();
  }
});

test("should expose every technology visually with reduced motion at 320px", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto("/");
  const carousel = page.getByLabel("Technologies used");
  const original = carousel.locator(".carousel-list").first();
  const bounds = await original.boundingBox();
  expect(bounds).not.toBeNull();
  for (const label of await original.locator(".technology-card span").all()) {
    const box = await label.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(320);
  }
  await expect(original.getByText("Infrastructure as Code")).toBeVisible();
});

test("should preserve both hero paragraphs' baseline typography", async ({
  page,
}) => {
  const baseline = [
    { width: 320, fontSize: 15.36, lineHeight: 21.504 },
    { width: 1280, fontSize: 25.2341, lineHeight: 35.3278 },
  ];

  for (const expected of baseline) {
    await page.setViewportSize({ width: expected.width, height: 900 });
    await page.goto("/");

    const paragraphs = page.locator("p.text-header");
    await expect(paragraphs).toHaveCount(2);
    const typography = await paragraphs.evaluateAll((elements) =>
      elements.map((element) => {
        const styles = getComputedStyle(element);
        return {
          fontSize: Number.parseFloat(styles.fontSize),
          lineHeight: Number.parseFloat(styles.lineHeight),
        };
      }),
    );

    for (const actual of typography) {
      expect(actual.fontSize).toBeCloseTo(expected.fontSize, 2);
      expect(actual.lineHeight).toBeCloseTo(expected.lineHeight, 2);
    }
  }
});

test("should retain mobile gutters and the desktop content width", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto("/");
  const content = page.locator("#content-container");
  await expect(content).toHaveCSS("padding-left", "18px");
  await expect(content).toHaveCSS("padding-right", "18px");

  await page.setViewportSize({ width: 1600, height: 900 });
  await expect(content).toHaveCSS("max-width", "1536px");
  await expect(content).toHaveCSS("width", "1536px");
});

test("should navigate to selected projects and return to the top", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const viewProjects = page.locator("#view-projects-button");
  const backToTop = page.getByRole("button", { name: "Back to top" });
  await expect(viewProjects).toBeVisible();
  await expect(backToTop).toBeHidden();

  await viewProjects.click();
  await expect(page).toHaveURL(/#selected-projects$/);
  await expect(page.locator("#selected-projects")).toBeInViewport();
  await expect(backToTop).toBeVisible();

  const scrollBeforeReturn = await page.evaluate(() => window.scrollY);
  expect(scrollBeforeReturn).toBeGreaterThan(100);
  await backToTop.click();
  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeLessThan(100);
  await expect(viewProjects).toBeVisible();
});
