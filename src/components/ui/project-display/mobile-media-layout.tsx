import { Slot, component$, useSignal, useVisibleTask$ } from "@builder.io/qwik";
import type { ProjectMobileMedia } from "~/content/types";
import { ImageWrapper } from "../image-wrapper";
import { MediaPlayer } from "../media-player";

// Keep an active dialog or focused media reachable when changing to compact.
export function syncMediaDisclosure(
  details: HTMLDetailsElement,
  wide: boolean,
) {
  if (wide) {
    details.open = true;
  } else if (
    !details.contains(document.activeElement) &&
    !details.querySelector("dialog[open]")
  ) {
    details.querySelector("video")?.pause();
    details.open = false;
  }
}

export const MobileMediaLayout = component$<{ media: ProjectMobileMedia }>(
  ({ media }) => {
    const disclosure = useSignal<HTMLDetailsElement>();

    // The single disclosure must follow viewport changes without duplicating
    // the player. Its closed SSR state remains usable without JavaScript.
    // eslint-disable-next-line qwik/no-use-visible-task
    useVisibleTask$(({ cleanup }) => {
      const details = disclosure.value;
      if (!details || typeof window === "undefined") return;
      const wide = window.matchMedia("(min-width: 1024px)");
      const update = () => syncMediaDisclosure(details, wide.matches);
      update();
      wide.addEventListener("change", update);
      cleanup(() => wide.removeEventListener("change", update));
    });

    return (
      <div class="min-w-0 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,15rem)] lg:items-start lg:gap-8">
        <div class="min-w-0">
          <Slot />
        </div>
        <details
          ref={disclosure}
          class="mt-8 min-w-0 lg:mt-0"
          onToggle$={(_, element) => {
            if (!element.open) element.querySelector("video")?.pause();
          }}
        >
          <summary class="text-ink cursor-pointer font-semibold focus-visible:outline-2 focus-visible:outline-offset-2">
            {media.type === "image"
              ? `View image: ${media.image.alt}`
              : `View recording: ${media.video.title}`}
          </summary>
          <div class="mt-4 lg:mt-0">
            {media.type === "image" ? (
              <ImageWrapper
                image={media.image}
                sizes="(min-width: 1024px) 240px, 100vw"
              />
            ) : (
              <>
                <h3 class="text-ink font-semibold">
                  {media.video.title}{" "}
                  <span class="text-ink-muted text-sm font-normal">
                    ({media.video.label})
                  </span>
                </h3>
                <MediaPlayer {...media.video} inDisclosure />
              </>
            )}
          </div>
        </details>
      </div>
    );
  },
);
