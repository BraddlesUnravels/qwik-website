import { afterEach, describe, expect, it, vi } from "vitest";
import { syncMediaDisclosure } from "~/components/ui/project-display/mobile-media-layout";
import { connectDisclosureAutoplay } from "~/components/ui/media-player";
import { connectMediaAutoplay } from "~/lib/media-autoplay";

vi.mock("~/lib/media-autoplay", () => ({
  connectMediaAutoplay: vi.fn(),
}));

afterEach(() => {
  vi.unstubAllGlobals();
  vi.resetAllMocks();
});

describe("portrait media disclosure", () => {
  it("should pause and close unfocused media on a compact resize", () => {
    const pause = vi.fn();
    const details = {
      open: true,
      contains: () => false,
      querySelector: (selector: string) =>
        selector === "video" ? { pause } : null,
    } as unknown as HTMLDetailsElement;
    vi.stubGlobal("document", { activeElement: {} });

    syncMediaDisclosure(details, false);

    expect(pause).toHaveBeenCalledOnce();
    expect(details.open).toBe(false);
  });

  it.each(["focused media", "open dialog"])(
    "should keep %s accessible on a compact resize",
    (active) => {
      const pause = vi.fn();
      const details = {
        open: true,
        contains: () => active === "focused media",
        querySelector: (selector: string) =>
          selector === "dialog[open]" && active === "open dialog"
            ? {}
            : selector === "video"
              ? { pause }
              : null,
      } as unknown as HTMLDetailsElement;
      vi.stubGlobal("document", { activeElement: {} });

      syncMediaDisclosure(details, false);

      expect(details.open).toBe(true);
      expect(pause).not.toHaveBeenCalled();
    },
  );

  it("should open media without moving focus from the summary when widening", () => {
    const summary = {};
    const details = {
      open: false,
    } as unknown as HTMLDetailsElement;
    vi.stubGlobal("document", { activeElement: summary });

    syncMediaDisclosure(details, true);

    expect(details.open).toBe(true);
    expect(document.activeElement).toBe(summary);
  });

  it("should disconnect autoplay on close and reconnect after reopening", () => {
    const disconnect = vi.fn();
    vi.mocked(connectMediaAutoplay).mockReturnValue(disconnect);
    const details = Object.assign(new EventTarget(), { open: false });
    const video = {
      closest: () => details,
      pause: vi.fn(),
    } as unknown as HTMLVideoElement;

    const cleanup = connectDisclosureAutoplay(video);
    expect(connectMediaAutoplay).not.toHaveBeenCalled();
    details.open = true;
    details.dispatchEvent(new Event("toggle"));
    expect(connectMediaAutoplay).toHaveBeenCalledTimes(1);
    details.open = false;
    details.dispatchEvent(new Event("toggle"));
    expect(disconnect).toHaveBeenCalledTimes(1);
    expect(video.pause).toHaveBeenCalled();
    details.open = true;
    details.dispatchEvent(new Event("toggle"));
    expect(connectMediaAutoplay).toHaveBeenCalledTimes(2);
    cleanup();
    expect(disconnect).toHaveBeenCalledTimes(2);
  });
});
