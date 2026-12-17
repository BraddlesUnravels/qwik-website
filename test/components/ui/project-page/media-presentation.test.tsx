import { createDOM } from "@builder.io/qwik/testing";
import { renderToString } from "@builder.io/qwik/server";
import { describe, expect, it, vi } from "vitest";
import { ProjectHeader } from "~/components/ui/project-page/header";
import { ProjectSection } from "~/components/ui/project-page/section";
import type {
  ProjectImage,
  ProjectMedia,
  ProjectSection as SectionData,
} from "~/content/types";

const image = (name: string): ProjectImage => ({
  src: `/${name}.webp`,
  srcset: `/${name}-small.webp 400w, /${name}.webp 800w`,
  fullSrc: `/${name}-full.png`,
  w: 800,
  h: 600,
  alt: `${name} alt`,
  caption: `${name} caption`,
});

const video: ProjectMedia = {
  id: "workflow",
  title: "Workflow",
  label: "Phone",
  src: "/workflow.mp4",
  poster: "/workflow.webp",
  width: 400,
  height: 800,
  seconds: 15,
  caption: "Workflow caption",
};

const header = {
  category: "Fixture",
  title: "Fixture title",
  introduction: "First line\ncontinues.\n \nSecond paragraph.\n\n",
  metrics: [],
};

describe("project media presentation", () => {
  it("should cap landscape images by source width and 40rem height", async () => {
    const landscape = { ...image("wide"), w: 1600, h: 900 };
    const { screen, render } = await createDOM();
    await render(
      <ProjectSection
        index={0}
        section={{ title: "Landscape", images: [landscape] }}
      />,
    );

    const frame = screen.querySelector(".project-image-frame");
    expect(frame?.getAttribute("style")).toContain(
      "--image-max-width:min(1600px, 71.11111111111111rem)",
    );
    expect(frame?.querySelector("img")?.getAttribute("width")).toBe("1600");
    expect(frame?.querySelector("img")?.getAttribute("height")).toBe("900");
  });

  it("should split intentional introduction paragraphs and let a pair replace header images", async () => {
    const { screen, render } = await createDOM();
    await render(
      <ProjectHeader
        project={{
          ...header,
          images: [image("ordinary")],
          imagePair: { desktop: image("desktop"), mobile: image("mobile") },
        }}
      />,
    );
    const introduction = screen.querySelector("h1")!.parentElement!;
    const paragraphs = Array.from(introduction.querySelectorAll("p")).map(
      (paragraph) => paragraph.textContent,
    );
    expect(paragraphs).toEqual(["First line\ncontinues.", "Second paragraph."]);
    expect(
      Array.from(screen.querySelectorAll("header figure img")).map((img) =>
        img.getAttribute("alt"),
      ),
    ).toEqual(["desktop alt", "mobile alt"]);
    expect(
      Array.from(screen.querySelectorAll("header figure > div a")).map((link) =>
        link.getAttribute("href"),
      ),
    ).toEqual(["/desktop-full.png", "/mobile-full.png"]);
    expect(
      Array.from(screen.querySelectorAll("header figcaption a")).map((link) =>
        link.getAttribute("href"),
      ),
    ).toEqual(["/desktop-full.png", "/mobile-full.png"]);
  });

  it("should render ordered subsection images, ordinary media and additional recordings independently", async () => {
    const section: SectionData = {
      title: "Section",
      paragraphs: ["Explanation"],
      mobileMedia: { type: "video", video },
      responsiveDiagram: {
        mobile: image("portrait"),
        desktop: image("landscape"),
        alt: "Diagram alt",
        caption: "Diagram caption",
        tone: "diagram",
      },
      images: [image("plain")],
      videos: [{ ...video, id: "ordinary", title: "Ordinary recording" }],
      additionalVideos: [{ ...video, id: "extra", title: "Extra recording" }],
      subsections: [
        {
          title: "Sequence",
          steps: ["Text step"],
          images: [image("first"), image("second")],
          imageLayout: "steps",
          videos: [{ ...video, id: "step", title: "Step recording" }],
        },
      ],
    };
    expect(JSON.parse(JSON.stringify(section))).toEqual(section);
    const { screen, render } = await createDOM();
    await render(<ProjectSection section={section} index={0} />);
    const lists = Array.from(screen.querySelectorAll("ol"));
    expect(lists).toHaveLength(2);
    expect(lists[0]?.textContent).toContain("Text step");
    expect(
      Array.from(lists[1]!.querySelectorAll("img")).map((img) =>
        img.getAttribute("alt"),
      ),
    ).toEqual(["first alt", "second alt"]);
    expect(lists[1]!.querySelector("img")?.getAttribute("sizes")).toContain(
      "(min-width: 640px) calc((100vw - 68px) / 2), calc(100vw - 36px)",
    );
    expect(screen.querySelectorAll("video")).toHaveLength(4);
    expect(screen.querySelector("details summary")?.textContent).toContain(
      "View recording",
    );
    expect(screen.textContent).toContain("More recorded workflows (1)");
    const diagram = screen.querySelector("picture")!.closest("figure")!;
    const diagramLinks = Array.from(diagram.querySelectorAll("picture ~ a"));
    expect(diagramLinks.map((link) => link.getAttribute("href"))).toEqual([
      "/portrait-full.png",
      "/landscape-full.png",
    ]);
    expect(
      Array.from(diagram.querySelectorAll("figcaption a")).map((link) =>
        link.getAttribute("href"),
      ),
    ).toEqual(["/portrait-full.png", "/landscape-full.png"]);
    const picture = screen.querySelector("picture")!;
    const frame = picture.closest(".project-image-frame");
    expect(frame?.getAttribute("style")).toContain(
      "--image-max-width:min(800px, 53.33333333333333rem)",
    );
    expect(frame?.getAttribute("style")).toContain(
      "--desktop-image-max-width:min(800px, 53.33333333333333rem)",
    );
    expect(picture.querySelector("source")?.getAttribute("media")).toBe(
      "(min-width: 1024px)",
    );
    expect(picture.querySelector("source")?.getAttribute("srcset")).toBe(
      image("landscape").srcset,
    );
    expect(picture.querySelector("img")?.getAttribute("src")).toBe(
      "/portrait.webp",
    );
    expect(screen.querySelector('img[alt="plain alt"]')).toBeTruthy();
  });

  it("should use ordinary presentation for a single step and omit empty optional media", async () => {
    const { screen, render } = await createDOM();
    await render(
      <ProjectSection
        index={0}
        section={{
          title: "Section",
          subsections: [
            { title: "Empty", images: [], videos: [], imageLayout: "steps" },
            { title: "Single", images: [image("only")], imageLayout: "steps" },
          ],
          additionalVideos: [],
        }}
      />,
    );
    expect(screen.querySelectorAll("ol")).toHaveLength(0);
    expect(screen.querySelectorAll("figure")).toHaveLength(1);
    expect(screen.querySelectorAll("details")).toHaveLength(0);
    expect(screen.querySelectorAll("video")).toHaveLength(0);
  });

  it("should server-render one closed portrait image disclosure with a fallback link", async () => {
    const { html } = await renderToString(
      <ProjectSection
        index={0}
        section={{
          title: "Section",
          mobileMedia: { type: "image", image: image("portrait") },
        }}
      />,
      {
        containerTagName: "div",
        symbolMapper: (name) => [name, "/test-qrl.js"],
      },
    );
    expect(html.match(/<details\b/g)).toHaveLength(1);
    expect(html).not.toMatch(/<details\b[^>]*\sopen(?:[=>\s])/);
    expect(html).toContain('href="/portrait-full.png"');
    expect(html).toContain("View image");
  });

  it("should server-render one closed autoplay recording without native autoplay", async () => {
    const { html } = await renderToString(
      <ProjectSection
        index={0}
        section={{
          title: "Section",
          mobileMedia: { type: "video", video: { ...video, autoPlay: true } },
        }}
      />,
      {
        containerTagName: "div",
        symbolMapper: (name) => [name, "/test-qrl.js"],
      },
    );
    expect(html.match(/<details\b/g)).toHaveLength(1);
    expect(html).not.toMatch(/<details\b[^>]*\sopen(?:[=>\s])/);
    const videos = html.match(/<video\b[^>]*>/g) ?? [];
    expect(videos).toHaveLength(1);
    expect(videos[0]!.toLowerCase()).not.toMatch(/\sautoplay(?:[\s=>]|$)/);
    expect(videos[0]).toContain('preload="none"');
  });

  it("should pause a recording when its disclosure closes", async () => {
    const { screen, render, userEvent } = await createDOM();
    await render(
      <ProjectSection
        index={0}
        section={{
          title: "Section",
          mobileMedia: { type: "video", video },
        }}
      />,
    );
    const pause = vi.fn();
    Object.defineProperty(screen.querySelector("video")!, "pause", {
      value: pause,
    });

    await userEvent("details", "toggle");
    expect(pause).toHaveBeenCalledOnce();
  });

  it("should server-render one responsive diagram with both fallback links", async () => {
    const { html } = await renderToString(
      <ProjectSection
        index={0}
        section={{
          title: "Section",
          responsiveDiagram: {
            mobile: image("portrait"),
            desktop: image("landscape"),
            alt: "Equivalent diagram",
            caption: "Diagram caption",
          },
        }}
      />,
      {
        containerTagName: "div",
        symbolMapper: (name) => [name, "/test-qrl.js"],
      },
    );
    expect(html.match(/<picture\b/g)).toHaveLength(1);
    expect(html).toContain('href="/portrait-full.png"');
    expect(html).toContain('href="/landscape-full.png"');
    expect(html).toContain('media="(min-width: 1024px)"');
    expect(html).toContain('src="/portrait.webp"');
  });

  it("should use diagram sources when full-size URLs are absent", async () => {
    const { screen, render } = await createDOM();
    await render(
      <ProjectSection
        index={0}
        section={{
          title: "Section",
          responsiveDiagram: {
            mobile: { ...image("portrait"), fullSrc: undefined },
            desktop: { ...image("landscape"), fullSrc: undefined },
            alt: "Equivalent diagram",
            caption: "Diagram caption",
          },
        }}
      />,
    );
    expect(
      Array.from(screen.querySelectorAll('a[aria-haspopup="dialog"]')).map(
        (link) => link.getAttribute("href"),
      ),
    ).toEqual([
      "/portrait.webp",
      "/landscape.webp",
      "/portrait.webp",
      "/landscape.webp",
    ]);
  });

  it("should use the ordinary image source for both links when full size is absent", async () => {
    const { screen, render } = await createDOM();
    await render(
      <ProjectSection
        index={0}
        section={{
          title: "Section",
          images: [{ ...image("plain"), fullSrc: undefined }],
        }}
      />,
    );
    const figure = screen.querySelector("figure")!;
    expect(
      Array.from(figure.querySelectorAll('a[aria-haspopup="dialog"]')).map(
        (link) => link.getAttribute("href"),
      ),
    ).toEqual(["/plain.webp", "/plain.webp"]);
    expect(figure.querySelector("figcaption")?.textContent).toContain(
      "plain caption",
    );
  });
});
