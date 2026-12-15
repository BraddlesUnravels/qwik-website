import { createDOM } from "@builder.io/qwik/testing";
import { expect, it } from "vitest";
import PageHeader from "~/components/ui/home-page-header";

it("should keep both hero paragraphs at the header size and leading", async () => {
  const { render, screen } = await createDOM();
  await render(<PageHeader />);
  const paragraphs = screen.querySelectorAll("header > p");
  expect(paragraphs).toHaveLength(2);
  for (const paragraph of paragraphs) {
    expect(paragraph.classList.contains("text-header")).toBe(true);
    expect(paragraph.classList.contains("leading-[1.4]")).toBe(true);
  }
});
