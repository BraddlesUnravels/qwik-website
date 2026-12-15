import { createDOM } from "@builder.io/qwik/testing";
import { describe, expect, it } from "vitest";
import { Typography } from "~/components/ui/typography";

describe("Typography", () => {
  it.each([
    ["display", "h1", "text-7xl"],
    ["heading-1", "h1", "text-5xl"],
    ["heading-2", "h2", "text-4xl"],
    ["heading-3", "h3", "text-2xl"],
    ["body-large", "p", "text-xl"],
    ["body", "p", "text-base"],
    ["small", "p", "text-sm"],
    ["eyebrow", "span", "text-sm"],
    ["x-small", "span", "text-xs"],
    ["caption", "span", "text-caption"],
    ["foot-note", "span", "text-foot-note"],
  ] as const)(
    "should render %s with its default element and size",
    async (variant, tag, size) => {
      const { render, screen } = await createDOM();
      await render(
        <Typography variant={variant} id="probe">
          Child
        </Typography>,
      );
      const element = screen.querySelector("#probe")!;
      expect(element.tagName.toLowerCase()).toBe(tag);
      expect(element.classList.contains(size)).toBe(true);
      expect(element.textContent).toBe("Child");
    },
  );

  it("should default to a body paragraph and ink", async () => {
    const { render, screen } = await createDOM();
    await render(<Typography>Child</Typography>);
    const element = screen.querySelector("p")!;
    expect(element.classList.contains("text-base")).toBe(true);
    expect(element.classList.contains("text-ink")).toBe(true);
  });

  it.each(["h1", "h2", "h3", "h4", "h5", "h6", "p", "span", "div"] as const)(
    "should preserve presentation, attributes and content with as=%s",
    async (as) => {
      const { render, screen } = await createDOM();
      await render(
        <Typography
          as={as}
          variant="heading-3"
          tone="accent"
          id="probe"
          role="note"
          title="Title"
          aria-hidden="true"
          aria-label="Label"
          aria-labelledby="label"
          aria-describedby="description"
        >
          Child
        </Typography>,
      );
      const element = screen.querySelector("#probe")!;
      expect(element.tagName.toLowerCase()).toBe(as);
      expect(element.classList.contains("text-2xl")).toBe(true);
      expect(element.classList.contains("text-accent")).toBe(true);
      expect(element.textContent).toBe("Child");
      for (const [name, value] of Object.entries({
        role: "note",
        title: "Title",
        "aria-hidden": "true",
        "aria-label": "Label",
        "aria-labelledby": "label",
        "aria-describedby": "description",
      }))
        expect(element.getAttribute(name)).toBe(value);
    },
  );

  it.each([
    ["default", "text-ink"],
    ["soft", "text-ink-soft"],
    ["muted", "text-ink-muted"],
    ["accent", "text-accent"],
    ["brand", "text-brand"],
    ["brand-muted", "text-brand-muted"],
    ["brand-bright", "text-brand-bright"],
    ["success", "text-success"],
    ["on-brand", "text-ink-on-brand"],
  ] as const)("should map %s to its theme role", async (tone, color) => {
    const { render, screen } = await createDOM();
    await render(
      <Typography tone={tone} variant="caption" id="probe">
        Child
      </Typography>,
    );
    const classes = screen.querySelector("#probe")!.classList;
    expect(classes.contains(color)).toBe(true);
    expect(classes.contains("text-caption")).toBe(true);
  });

  it.each(["header", "caption", "foot-note"])(
    "should keep custom %s size and colour together",
    async (size) => {
      const { render, screen } = await createDOM();
      await render(
        <Typography
          tone="soft"
          class={`text-${size} text-accent leading-[1.4]`}
          id="probe"
        >
          Child
        </Typography>,
      );
      const classes = screen.querySelector("#probe")!.classList;
      expect(classes.contains(`text-${size}`)).toBe(true);
      expect(classes.contains("text-accent")).toBe(true);
      expect(classes.contains("text-ink-soft")).toBe(false);
      expect(classes.contains("leading-[1.4]")).toBe(true);
    },
  );

  it.each([
    ["caption", "text-caption"],
    ["foot-note", "text-foot-note"],
  ] as const)(
    "should retain the %s variant size when overriding its colour",
    async (variant, size) => {
      const { render, screen } = await createDOM();
      await render(
        <Typography
          variant={variant}
          tone="soft"
          class="text-accent"
          id="probe"
        >
          Child
        </Typography>,
      );
      const classes = screen.querySelector("#probe")!.classList;
      expect(classes.contains(size)).toBe(true);
      expect(classes.contains("text-accent")).toBe(true);
      expect(classes.contains("text-ink-soft")).toBe(false);
    },
  );

  it("should let caller alignment and scoped classes override their own scope", async () => {
    const { render, screen } = await createDOM();
    await render(
      <Typography
        id="probe"
        variant="heading-3"
        tone="brand"
        align="right"
        class="text-accent hover:text-brand-bright text-left text-xl leading-snug tracking-tight md:text-2xl"
      >
        Child
      </Typography>,
    );
    const classes = screen.querySelector("#probe")!.classList;
    for (const utility of [
      "text-xl",
      "text-accent",
      "text-left",
      "md:text-2xl",
      "hover:text-brand-bright",
      "leading-snug",
      "tracking-tight",
      "font-semibold",
    ])
      expect(classes.contains(utility)).toBe(true);
    for (const utility of [
      "text-2xl",
      "text-brand",
      "text-right",
      "leading-tight",
    ])
      expect(classes.contains(utility)).toBe(false);
  });

  it.each([
    ["left", "text-left"],
    ["center", "text-center"],
    ["right", "text-right"],
  ] as const)("should apply explicit %s alignment", async (align, utility) => {
    const { render, screen } = await createDOM();
    await render(
      <Typography align={align} id="probe">
        Child
      </Typography>,
    );
    expect(screen.querySelector("#probe")!.classList.contains(utility)).toBe(
      true,
    );
  });

  it("should leave omitted alignment inherited and resolve scoped caller overrides", async () => {
    const { render, screen } = await createDOM();
    await render(
      <div class="text-right">
        <Typography
          as="span"
          id="probe"
          class="text-accent hover:text-brand text-lg leading-snug md:text-xl"
        >
          Child
        </Typography>
      </div>,
    );
    const classes = screen.querySelector("#probe")!.classList;
    for (const utility of [
      "text-lg",
      "text-accent",
      "md:text-xl",
      "hover:text-brand",
      "leading-snug",
    ])
      expect(classes.contains(utility)).toBe(true);
    for (const utility of ["text-left", "text-right", "text-base", "text-ink"])
      expect(classes.contains(utility)).toBe(false);
    expect(screen.querySelector("div.text-right > span#probe")).toBeTruthy();
  });
});
