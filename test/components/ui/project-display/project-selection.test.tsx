import { createDOM } from "@builder.io/qwik/testing";
import { describe, expect, it, vi } from "vitest";
import ExperienceList from "~/components/ui/project-display/experience-list";
import FeatureList from "~/components/ui/project-display/feature-list";

vi.mock("@builder.io/qwik-city", () => ({
  Link: ({ href }: { href: string }) => <a href={href} />,
}));

describe("project selection", () => {
  it("should show financial SQL after AutoDash without losing featured projects", async () => {
    const { screen, render } = await createDOM();
    await render(<FeatureList />);

    expect(
      Array.from(screen.querySelectorAll("a"), (link) =>
        link.getAttribute("href"),
      ),
    ).toEqual([
      "/projects/autodash",
      "/projects/lease-balance-calculation",
      "/projects/access-control-demo",
      "/projects/azure-iac",
      "/projects/site-rebuild",
    ]);
  });

  it("should keep every supporting project and omit the approach page", async () => {
    const { screen, render } = await createDOM();
    await render(<ExperienceList />);

    expect(
      Array.from(screen.querySelectorAll("a"), (link) =>
        link.getAttribute("href"),
      ),
    ).toEqual([
      "/projects/azure-access-and-secrets",
      "/projects/tqe-legacy-integration",
      "/projects/autodash-migration",
      "/projects/step-up-authentication",
      "/projects/ransomware-recovery",
    ]);
  });
});
