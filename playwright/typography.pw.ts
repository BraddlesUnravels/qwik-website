import { expect, test } from "./support/test";

test("should follow a changed theme token in a real caller", async ({
  page,
}) => {
  await page.goto("/");
  const paragraph = page.locator("#approach p").first();
  await expect(paragraph).toHaveCSS("color", "rgb(190, 198, 213)");
  const result = await paragraph.evaluate((element) => {
    const root = document.documentElement;
    const previous = root.style.getPropertyValue("--color-ink-soft");
    try {
      root.style.setProperty("--color-ink-soft", "rgb(12, 34, 56)");
      const probe = document.createElement("span");
      probe.style.color = "var(--color-ink-soft)";
      document.body.append(probe);
      const expected = getComputedStyle(probe).color;
      probe.remove();
      return { actual: getComputedStyle(element).color, expected };
    } finally {
      if (previous) root.style.setProperty("--color-ink-soft", previous);
      else root.style.removeProperty("--color-ink-soft");
    }
  });
  expect(result.actual).toBe(result.expected);
  expect(result.actual).toBe("rgb(12, 34, 56)");
});

test("should retain hero token sizing and leading at three widths", async ({
  page,
}) => {
  for (const [width, size, leading] of [
    [320, 15.36, 21.504],
    [768, 19.9678, 27.9549],
    [1280, 25.2341, 35.3278],
  ]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const paragraphs = page.locator("#main-page-content > header > p");
    await expect(paragraphs).toHaveCount(2);
    for (const actual of await paragraphs.evaluateAll((elements) =>
      elements.map((element) => {
        const style = getComputedStyle(element);
        return {
          size: parseFloat(style.fontSize),
          leading: parseFloat(style.lineHeight),
          color: style.color,
        };
      }),
    )) {
      expect(actual.size).toBeCloseTo(size, 2);
      expect(actual.leading).toBeCloseTo(leading, 2);
      expect(actual.color).toBe("rgb(241, 243, 249)");
    }
  }
});

test("should render muted media captions and semantic metrics on a project", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/projects/autodash");
  const caption = page.locator("figcaption:has(span.text-ink-muted)").first();
  const captionId = await caption.getAttribute("id");
  expect(captionId).toBeTruthy();
  await expect(
    page.locator(`video[aria-describedby="${captionId}"]`),
  ).toHaveCount(1);
  await expect(caption.locator("span")).toHaveCSS(
    "color",
    "rgb(160, 173, 194)",
  );
  const metric = page.locator("dl dd > span").first();
  await expect(metric).toBeVisible();
  await expect(metric).toHaveCSS("color", "rgb(241, 243, 249)");
  await expect(page.locator("dl dd > p").first()).toHaveCSS(
    "color",
    "rgb(181, 231, 255)",
  );
});

test("should apply generated size, colour, alignment and scoped utilities independently", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto("/");
  await page.evaluate(() => {
    const container = document.createElement("div");
    container.id = "typography-css-probes";
    container.className = "text-right";
    container.innerHTML = `
      <span id="inherited" class="text-caption text-accent">a</span>
      <span id="left" class="text-header text-ink-soft text-left">b</span>
      <span id="scoped" class="text-foot-note text-ink-soft md:text-xl hover:text-brand">c</span>`;
    document.body.append(container);
  });
  const inherited = page.locator("#inherited");
  const left = page.locator("#left");
  const scoped = page.locator("#scoped");
  await expect(inherited).toHaveCSS("text-align", "right");
  await expect(inherited).toHaveCSS("color", "rgb(181, 231, 255)");
  await expect(left).toHaveCSS("text-align", "left");
  await expect(left).toHaveCSS("color", "rgb(190, 198, 213)");
  await expect(left).toHaveCSS("font-size", "15.36px");
  await expect(inherited).toHaveCSS("font-size", "11.0006px");
  await expect(scoped).toHaveCSS("color", "rgb(190, 198, 213)");
  const small = await scoped.evaluate((e) =>
    parseFloat(getComputedStyle(e).fontSize),
  );
  await scoped.hover();
  await expect(scoped).toHaveCSS("color", "rgb(239, 215, 120)");
  await page.setViewportSize({ width: 768, height: 900 });
  const wide = await scoped.evaluate((e) =>
    parseFloat(getComputedStyle(e).fontSize),
  );
  expect(small).toBeLessThan(12);
  expect(wide).toBeGreaterThan(19);
});

test("should retain usable reflow across affected routes", async ({ page }) => {
  const routes = [
    "/",
    "/about/approach",
    "/projects/autodash",
    "/projects/access-control-demo",
    "/projects/azure-iac",
    "/projects/azure-access-and-secrets",
    "/projects/tqe-legacy-integration",
    "/projects/lease-balance-calculation",
    "/projects/site-rebuild",
    "/projects/autodash-migration",
    "/projects/step-up-authentication",
    "/projects/ransomware-recovery",
    "/projects/about-approach",
    "/projects/not-a-project",
  ];
  for (const width of [320, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(route);
      await expect(page.locator("h1").first()).toBeVisible();
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        document: document.documentElement.scrollWidth,
      }));
      expect(dimensions.document, `${route} at ${width}px`).toBeLessThanOrEqual(
        dimensions.viewport,
      );
    }
  }
});
