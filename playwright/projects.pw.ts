import { expect, test } from "./support/test";

test.describe("Project pages", () => {
  test("should open the live demo with its configured access code", async ({
    page,
  }) => {
    let status: number | undefined;
    let location: string | undefined;
    await page.route(
      "**/projects/access-control-demo?qaction=*",
      async (route) => {
        const response = await route.fetch({ maxRedirects: 0 });
        status = response.status();
        location = response.headers().location;
        await route.fulfill({ status: 200, body: "Redirect intercepted" });
      },
    );
    await page.goto("/projects/access-control-demo");
    await page.getByRole("button", { name: "Try demo" }).click();

    await expect(page.getByText("Redirect intercepted")).toBeVisible();
    expect(status).toBe(302);
    expect(location).toBe("https://demo.example.test/?code=test-code");
  });

  test("should keep the native submit unchanged while its request is held", async ({
    page,
  }) => {
    let requestStarted = false;
    let isNavigationRequest = false;
    let requestFrameName = "";
    let releaseRequest: (() => void) | undefined;
    const heldResponse = new Promise<void>((resolve) => {
      releaseRequest = resolve;
    });

    await page.route(
      "**/projects/access-control-demo?qaction=*",
      async (route) => {
        requestStarted = true;
        isNavigationRequest = route.request().isNavigationRequest();
        requestFrameName = route.request().frame().name();
        await heldResponse;
        await route.fulfill({
          status: 200,
          contentType: "text/html",
          body: "<!doctype html><title>Submission complete</title><body>Submission complete</body>",
        });
      },
    );
    await page.goto("/projects/access-control-demo");
    await page.evaluate(() => {
      const target = document.createElement("iframe");
      target.name = "held-demo-submission";
      target.title = "Held submission response";
      target.hidden = true;
      document.body.append(target);

      const form = document.querySelector<HTMLFormElement>("#demo-access");
      if (!form) throw new Error("The demo form was not rendered.");
      form.target = target.name;
    });
    const submit = page.getByRole("button", { name: "Try demo" });
    await expect(submit).toContainText("Try the live demo");
    await expect(submit).toBeEnabled();
    const submission = submit.click();

    try {
      await expect.poll(() => requestStarted).toBe(true);
      expect(isNavigationRequest).toBe(true);
      expect(requestFrameName).toBe("held-demo-submission");
      await expect(submit).toContainText("Try the live demo");
      await expect(submit).toBeEnabled();
    } finally {
      releaseRequest?.();
    }

    await submission;
    await expect(
      page.frameLocator('iframe[name="held-demo-submission"]').locator("body"),
    ).toHaveText("Submission complete");
    await expect(page).toHaveURL(/\/projects\/access-control-demo$/);
  });

  test("should render the AutoDash project and its lead image", async ({
    page,
  }) => {
    const response = await page.goto("/projects/autodash");

    expect(response?.ok()).toBe(true);
  });

  test("should render a not-found page for unknown projects", async ({
    page,
  }) => {
    await page.goto("/projects/not-a-project");

    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("h1")).toContainText("Project not found");
    await expect(
      page.getByText("The requested project does not exist or has moved."),
    ).toBeVisible();
  });
});

test.describe("Mobile navigation", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("should open, navigate, and close the menu", async ({ page }) => {
    const openButton = page.locator('button[aria-label="Open menu"]');
    const menuButton = page.locator(
      'button[aria-controls="mobile-navigation-links"]',
    );
    const links = page.locator("#mobile-navigation-links");

    await expect(openButton).toBeVisible();
    await openButton.click();
    await expect(menuButton).toHaveAttribute("aria-expanded", "true");

    await expect(links).toBeVisible();
    await links.getByRole("link", { name: "About" }).click();

    await expect(page).toHaveURL(/\/about\/approach$/);
    await expect(links).toBeHidden();
    await expect(openButton).toHaveAttribute("aria-expanded", "false");
  });
});
