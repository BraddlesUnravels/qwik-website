import { createDOM } from "@builder.io/qwik/testing";
import { describe, expect, it } from "vitest";
import { GithubRepoButton } from "~/components/ui/button/github-repo-button";
import { GitHubNavButton } from "~/components/ui/button/github-nav-button";
import { HomeMark } from "~/components/ui/button/home-mark";
import { SelectedWorkLink } from "~/components/ui/button/selected-work-link";
import { SupportingActionLink } from "~/components/ui/button/supporting-action-link";
import { DemoSubmitButton } from "~/components/ui/button/demo-submit-button";

describe("dedicated action components", () => {
  it("should render the home mark as a fixed root with an explicit home name", async () => {
    const { screen, render } = await createDOM();
    await render(<HomeMark />);
    const link = screen.querySelector("a");
    expect(link?.getAttribute("href")).toBe("/");
    expect(link?.getAttribute("aria-label")).toBe("Bradley Laskey - Home");
    expect(link?.textContent).toBe("B/L");
  });

  it("should render selected work as a borderless anchor to the existing destination", async () => {
    const { screen, render } = await createDOM();
    await render(<SelectedWorkLink />);
    const link = screen.querySelector("a");
    expect(link?.tagName).toBe("A");
    expect(link?.getAttribute("href")).toBe("/#selected-projects");
    expect(link?.textContent).toContain("Selected work");
  });

  it("should keep repository and navigation controls on separate fixed anchors", async () => {
    const { screen, render } = await createDOM();
    await render(
      <div>
        <GithubRepoButton url="https://example.test/repo" />
        <GitHubNavButton url="https://example.test/profile" />
      </div>,
    );
    const links = screen.querySelectorAll("a");
    expect(links).toHaveLength(2);
    expect(links[0]?.getAttribute("href")).toBe("https://example.test/repo");
    expect(links[1]?.getAttribute("href")).toBe("https://example.test/profile");
    expect(links[0]?.getAttribute("rel")).toBe("noopener noreferrer");
    expect(links[1]?.getAttribute("target")).toBe("_blank");
  });

  it("should render supporting actions as native anchors with safe external names", async () => {
    const { screen, render } = await createDOM();
    await render(
      <SupportingActionLink
        href="/projects/fixture/"
        text="Continue"
        external
        new-tab-label="Continue"
      />,
    );
    const link = screen.querySelector("a");
    expect(link?.getAttribute("href")).toBe("/projects/fixture/");
    expect(link?.getAttribute("target")).toBe("_blank");
    expect(link?.getAttribute("rel")).toBe("noopener noreferrer");
    expect(link?.getAttribute("aria-label")).toContain("opens in a new tab");
  });

  it("should render the demo submit command with native submit and pending semantics", async () => {
    const { screen, render } = await createDOM();
    await render(
      <DemoSubmitButton
        running
        disabled
        aria-label="Try demo"
        text="Opening demo…"
      />,
    );
    const button = screen.querySelector("button");
    expect(button?.getAttribute("type")).toBe("submit");
    expect(button?.getAttribute("aria-label")).toBe("Try demo");
    expect(button?.getAttribute("aria-busy")).toBe("true");
    expect(button?.hasAttribute("disabled")).toBe(true);
  });
});
