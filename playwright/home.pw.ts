import { expect, test } from "./support/test";

test.describe("Home page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("should render the main landmark and intro", async ({ page }) => {
    await expect(page.locator("#main-page-content")).toBeAttached();
    await expect(page.locator("#header-intro")).toBeAttached();
    await expect(
      page.getByText("I think in business problems.").first(),
    ).toBeAttached();
    await expect(page.getByText("I build in code").first()).toBeAttached();
  });

  test("should show the technical toolkit carousel", async ({ page }) => {
    await expect(page.getByText("Technical toolkit").first()).toBeAttached();
    const carousel = page.locator('[aria-label="Technologies used"]');
    await expect(carousel).toBeAttached();
    await expect(carousel.getByText("TypeScript").first()).toBeAttached();
  });

  test("should show the approach section", async ({ page }) => {
    await expect(page.locator("#approach")).toBeAttached();
    await expect(page.getByText("How I work").first()).toBeAttached();
    await expect(
      page.getByText("Start with the real workflow.").first(),
    ).toBeAttached();
  });

  test("should link from the banner to selected projects", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const link = page.getByRole("link", { name: "View projects" }).first();
    await expect(link).toHaveAttribute("href", "#selected-projects");

    await link.click();

    await expect(page.locator("#selected-projects")).toBeVisible();
  });

  test("should show the mobile floating work action and hide it above 1024", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const action = page.locator("#view-projects-button");
    await expect(action).toBeVisible();
    await expect(action).toBeEnabled();
    await expect(action).toHaveAttribute("href", "#selected-projects");

    await page.setViewportSize({ width: 1024, height: 844 });
    await expect(action).toBeHidden();
    await expect(action).toHaveAttribute("aria-hidden", "true");
    await expect(action).toHaveAttribute("tabindex", "-1");
  });

  test("should keep page overflow and the navigation breakpoint usable", async ({
    page,
  }) => {
    for (const width of [320, 375, 390, 768, 960, 961, 1023, 1024, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto("/");
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, `page overflow at ${width}px`).toBeLessThanOrEqual(0);

      if (width >= 961) {
        await expect(page.locator("#desktop-navigation")).toBeVisible();
        await expect(page.locator("#mobile-navigation")).toBeHidden();
      } else {
        await expect(page.locator("#mobile-navigation")).toBeVisible();
        await expect(page.locator("#desktop-navigation")).toBeHidden();
      }
    }
  });
});
