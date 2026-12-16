import { createDOM } from "@builder.io/qwik/testing";
import { renderToString } from "@builder.io/qwik/server";
import { describe, expect, it } from "vitest";
import { CardRow } from "~/components/ui/project-display/stat-card";
import type { ProjectMetric } from "~/content/types";

const longText = "LongUnbrokenMetricText".repeat(20);

describe("CardRow", () => {
  it("should omit the summary for an empty metrics array", async () => {
    const { screen, render } = await createDOM();
    await render(<CardRow metrics={[]} />);

    expect(screen.querySelector("dl")).toBeFalsy();
  });

  it.each<{ name: string; metrics: ProjectMetric[] }>([
    {
      name: "one metric without a description",
      metrics: [{ label: "Count", value: "0" }],
    },
    {
      name: "multiple metrics with optional and long text",
      metrics: [
        { label: "Duration", value: "1", description: "One unit" },
        { label: longText, value: longText, description: longText },
        { label: "Duration", value: "Many" },
        { label: "Empty description", value: "Available", description: "" },
      ],
    },
  ])(
    "should render $name once in definition-list order",
    async ({ metrics }) => {
      const { screen, render } = await createDOM();
      await render(<CardRow metrics={metrics} />);

      const lists = screen.querySelectorAll("dl");
      expect(lists).toHaveLength(1);
      const groups = Array.from(lists[0].children);
      expect(groups).toHaveLength(metrics.length);
      const terms = Array.from(lists[0].querySelectorAll("dt"));
      const definitions = Array.from(lists[0].querySelectorAll("dd"));
      expect(terms).toHaveLength(metrics.length);
      expect(definitions).toHaveLength(metrics.length);

      for (const [index, metric] of metrics.entries()) {
        const term = terms[index];
        const definition = definitions[index];
        expect(Array.from(groups[index].children)).toEqual([term, definition]);
        expect(term.textContent).toBe(metric.label);
        expect(term.parentElement).toBe(definition.parentElement);
        expect(definition.querySelector("span")?.textContent).toBe(
          metric.value,
        );
        const description = definition.querySelector("p");
        if (metric.description === undefined) {
          expect(description).toBeFalsy();
        } else {
          expect(description?.textContent ?? null).toBe(metric.description);
        }
      }
    },
  );

  it("should include the metric data in server-rendered markup", async () => {
    const { html } = await renderToString(
      <CardRow
        metrics={[
          { label: "Fixture label", value: "42", description: "Detail" },
        ]}
      />,
      { containerTagName: "div" },
    );

    expect(html).toContain("<dl");
    expect(html).toContain("Fixture label");
    expect(html).toContain("42");
    expect(html).toContain("Detail");
  });
});
