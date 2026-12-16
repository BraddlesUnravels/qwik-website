import type { Signal } from "@builder.io/qwik";
import { createDOM } from "@builder.io/qwik/testing";
import { describe, expect, it, vi } from "vitest";
import { ResponsiveDiagram } from "~/components/ui/project-display/responsive-diagram";
import type { ProjectImage } from "~/content/types";

// The headless dialog's focus trap needs a real browser. Stub only the viewer
// boundary to check which image is passed when the opener is activated.
vi.mock("~/components/ui/app-modal/image-viewer", async () => {
  const { componentQrl, inlinedQrl } = await import("@builder.io/qwik");
  return {
    ImageViewer: componentQrl(
      inlinedQrl(
        ({ show, image }: { show: Signal<boolean>; image: ProjectImage }) =>
          show.value ? (
            <img
              data-viewer
              src={image.fullSrc ?? image.src}
              width={image.w}
              height={image.h}
            />
          ) : null,
        "testImageViewer",
      ),
    ),
  };
});

describe("responsive diagram interaction", () => {
  it.each([
    [false, "image", "/portrait-full.png"],
    [true, "image", "/landscape-full.png"],
    [false, "caption", "/portrait-full.png"],
    [true, "caption", "/landscape-full.png"],
  ])(
    "should select the active diagram when wide=%s via %s",
    async (wide, opener, src) => {
      const { screen, render, userEvent } = await createDOM();
      await render(
        <ResponsiveDiagram
          diagram={{
            mobile: {
              src: "/portrait.png",
              fullSrc: "/portrait-full.png",
              w: 400,
              h: 800,
            },
            desktop: {
              src: "/landscape.png",
              fullSrc: "/landscape-full.png",
              w: 800,
              h: 400,
            },
            alt: "Equivalent diagram",
            caption: "Diagram caption",
          }}
        />,
      );
      vi.stubGlobal("window", { matchMedia: () => ({ matches: wide }) });
      try {
        const selector =
          opener === "image"
            ? `picture ~ a[href="${src}"]`
            : `figcaption a[href="${src}"]`;
        await userEvent(selector, "click");
        expect(
          screen.querySelector(`img[data-viewer][src="${src}"]`),
        ).toBeTruthy();
      } finally {
        vi.unstubAllGlobals();
      }
    },
  );
});
