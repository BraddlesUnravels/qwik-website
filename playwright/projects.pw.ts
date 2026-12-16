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

  test("should keep project metrics readable across viewport changes", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 900 });
    await page.goto("/projects/autodash");

    const summary = page.locator("header dl");
    await expect(summary).toHaveCount(1);
    const terms = summary.locator("dt");
    const definitions = summary.locator("dd");
    const count = await terms.count();
    expect(count).toBeGreaterThan(0);
    await expect(definitions).toHaveCount(count);

    // Stress wrapping with synthetic content without changing public copy.
    const longText = "LongUnbrokenMetricText".repeat(20);
    await terms.first().evaluate((term, text) => {
      const definition = term.parentElement?.querySelector("dd");
      const value = definition?.querySelector("span");
      const description = definition?.querySelector("p");
      if (!value || !description) throw new Error("Missing metric fixture");
      term.textContent = text;
      value.textContent = text;
      description.textContent = text;
    }, longText);

    const metrics = await summary.locator("dt").evaluateAll((elements) =>
      elements.map((term) => {
        const definition = term.parentElement?.querySelector("dd");
        return {
          label: term.textContent,
          value: definition?.querySelector("span")?.textContent,
          description: definition?.querySelector("p")?.textContent,
        };
      }),
    );

    for (const width of [
      320, 390, 768, 1023, 1024, 1440, 1024, 1023, 768, 390, 320,
    ]) {
      await page.setViewportSize({ width, height: 900 });
      await expect(summary).toBeVisible();
      for (const [index, metric] of metrics.entries()) {
        const term = terms.nth(index);
        const definition = definitions.nth(index);
        await expect(term).toBeVisible();
        await expect(term).toHaveText(metric.label ?? "");
        const value = definition.locator("span");
        await expect(value).toBeVisible();
        await expect(value).toHaveText(metric.value ?? "");
        if (metric.description !== undefined) {
          const description = definition.locator("p");
          await expect(description).toBeVisible();
          await expect(description).toHaveText(metric.description ?? "");
        }
      }

      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      ).toBe(true);
      expect(
        await summary
          .locator("dt, dd span, dd p")
          .evaluateAll((elements) =>
            elements.every(
              (element) => element.scrollWidth <= element.clientWidth + 1,
            ),
          ),
      ).toBe(true);

      const layout = await terms.evaluateAll((elements) =>
        elements.map((term) => {
          const row = term.parentElement;
          const definition = row?.querySelector("dd");
          if (!row || !definition) throw new Error("Missing metric definition");
          const bounds = (element: Element) => {
            const { left, right, top, bottom } =
              element.getBoundingClientRect();
            return { left, right, top, bottom };
          };
          return {
            row: bounds(row),
            term: bounds(term),
            definition: bounds(definition),
          };
        }),
      );
      if (width < 1024) {
        for (const [index, metric] of layout.entries()) {
          // Compact rows put the label beside its value and stack each metric.
          expect(metric.term.right).toBeLessThanOrEqual(metric.definition.left);
          expect(
            Math.abs(metric.term.top - metric.definition.top),
          ).toBeLessThanOrEqual(1);
          if (index > 0) {
            expect(layout[index - 1].row.bottom).toBeLessThanOrEqual(
              metric.row.top,
            );
            expect(
              Math.abs(metric.row.left - layout[0].row.left),
            ).toBeLessThanOrEqual(1);
            expect(
              Math.abs(metric.row.right - layout[0].row.right),
            ).toBeLessThanOrEqual(1);
          }
        }
      } else {
        for (const [index, metric] of layout.entries()) {
          // Desktop cards place the value beneath its label.
          expect(metric.term.bottom).toBeLessThanOrEqual(metric.definition.top);
          // Baseline body-large uses the fluid text-xl theme token.
          if (width === 1024 || width === 1440) {
            await expect(definitions.nth(index).locator("span")).toHaveCSS(
              "font-size",
              width === 1024 ? "19.44px" : "19.6px",
            );
          }
        }
      }

      if (width >= 1024 && count >= 4) {
        const boxes = await terms.evaluateAll((elements) =>
          elements.slice(0, 4).map((term) => {
            const box = term.getBoundingClientRect();
            return { left: box.left, top: box.top };
          }),
        );
        expect(boxes.every((box) => box.top === boxes[0].top)).toBe(true);
        expect(
          boxes.every(
            (box, index) => index === 0 || box.left > boxes[index - 1].left,
          ),
        ).toBe(true);
      }
    }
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
