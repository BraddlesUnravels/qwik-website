import { $, component$, useSignal, useVisibleTask$ } from "@builder.io/qwik";
import type { ProjectImage } from "~/content/types";
import { ImageViewer } from "./app-modal/image-viewer";

type ImageWrapperProps = {
  image: ProjectImage;
  sizes?: string;
  desktopImage?: ProjectImage;
};

const captionLinkClass =
  "text-ink-soft decoration-line-action hover:text-accent hover:decoration-accent focus-visible:outline-accent min-h-11 cursor-pointer whitespace-nowrap underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2";

export const ImageWrapper = component$<ImageWrapperProps>(
  ({ image, desktopImage, sizes = "(min-width: 1152px) 768px, 100vw" }) => {
    const show = useSignal(false);
    const viewerImage = useSignal(image);
    const activeTrigger = useSignal<HTMLElement>();
    const fullSrc = image.fullSrc ?? image.src;

    const openImage = $((_: Event, element: HTMLElement) => {
      const wide =
        desktopImage && window.matchMedia("(min-width: 1024px)").matches;
      viewerImage.value = desktopImage && wide ? desktopImage : image;
      activeTrigger.value = element;
      show.value = true;
    });

    // A disclosure can close while its image modal is open on viewport resize.
    // eslint-disable-next-line qwik/no-use-visible-task
    useVisibleTask$(({ track, cleanup }) => {
      track(() => show.value);
      if (show.value || !activeTrigger.value) return;
      const dialog = activeTrigger.value
        .closest("figure")
        ?.querySelector("dialog");
      const restoreFocus = () => {
        if (show.value) return;
        const trigger = activeTrigger.value;
        const closedDetails = trigger?.closest("details:not([open])");
        if (closedDetails) closedDetails.querySelector("summary")?.focus();
        else if (trigger?.hasAttribute("data-diagram-link")) {
          const visibleLink = Array.from(
            trigger.parentElement?.querySelectorAll<HTMLElement>(
              "[data-diagram-link]",
            ) ?? [],
          ).find((link) => link.getClientRects().length > 0);
          visibleLink?.focus();
        } else trigger?.focus();
      };
      if (dialog?.open) {
        dialog.addEventListener("close", restoreFocus, { once: true });
        cleanup(() => dialog.removeEventListener("close", restoreFocus));
      } else {
        queueMicrotask(restoreFocus);
      }
    });

    return (
      <figure class="min-w-0">
        <div class="flex justify-center">
          {desktopImage ? (
            <div class="relative w-full max-w-full">
              <picture>
                <source
                  media="(min-width: 1024px)"
                  srcset={desktopImage.srcset ?? desktopImage.src}
                  sizes={sizes}
                  width={desktopImage.w}
                  height={desktopImage.h}
                />
                <img
                  src={image.src}
                  srcset={image.srcset}
                  width={image.w}
                  height={image.h}
                  alt={image.alt}
                  sizes={sizes}
                  loading="lazy"
                  decoding="async"
                  data-tone={image.tone}
                  class="project-image bg-canvas-soft border-overlay-ink/10 block h-auto w-full max-w-full rounded-xl border"
                />
              </picture>
              {/* One picture avoids duplicate image requests; CSS selects
                  the matching native link without JavaScript. */}
              <a
                href={fullSrc}
                aria-haspopup="dialog"
                aria-label={`Enlarge image: ${image.alt}`}
                data-diagram-link
                preventdefault:click
                onClick$={openImage}
                class="focus-visible:outline-accent absolute inset-0 block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 lg:hidden"
              />
              <a
                href={desktopImage.fullSrc ?? desktopImage.src}
                aria-haspopup="dialog"
                aria-label={`Enlarge image: ${image.alt}`}
                data-diagram-link
                preventdefault:click
                onClick$={openImage}
                class="focus-visible:outline-accent absolute inset-0 hidden rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 lg:block"
              />
            </div>
          ) : (
            <a
              href={fullSrc}
              aria-haspopup="dialog"
              aria-label={`Enlarge image: ${image.alt}`}
              preventdefault:click
              onClick$={openImage}
              style={{
                width: `min(100%, ${(image.w / image.h) * 32}rem)`,
              }}
              class="block max-w-full rounded-xl"
            >
              <img
                src={image.src}
                srcset={image.srcset}
                width={image.w}
                height={image.h}
                alt={image.alt}
                sizes={sizes}
                loading="lazy"
                decoding="async"
                data-tone={image.tone}
                style={{ aspectRatio: `${image.w} / ${image.h}` }}
                class="project-image bg-canvas-soft border-overlay-ink/10 block h-auto w-full max-w-full rounded-xl border"
              />
            </a>
          )}
        </div>

        <ImageViewer show={show} image={viewerImage.value} />

        <figcaption class="text-ink-muted mt-3 max-w-prose text-sm leading-tight">
          {image.caption}{" "}
          <a
            href={fullSrc}
            aria-haspopup="dialog"
            aria-label={`Enlarge image: ${image.alt}`}
            data-diagram-link={desktopImage ? "" : undefined}
            preventdefault:click
            onClick$={openImage}
            class={[
              captionLinkClass,
              "inline-block",
              desktopImage && "lg:hidden",
            ]}
          >
            View full size
          </a>
          {desktopImage && (
            <a
              href={desktopImage.fullSrc ?? desktopImage.src}
              aria-haspopup="dialog"
              aria-label={`Enlarge image: ${image.alt}`}
              data-diagram-link
              preventdefault:click
              onClick$={openImage}
              class={[captionLinkClass, "hidden lg:inline-block"]}
            >
              View full size
            </a>
          )}
        </figcaption>
      </figure>
    );
  },
);

/*
export const ImageWrapper = component$<ImageWrapperProps>(
  ({ image, sizes = "(min-width: 1152px) 768px, 100vw" }) => (
    <figure class="min-w-0">
      <div class="flex justify-center">
        <img
          src={image.src}
          srcset={image.srcset}
          width={image.w}
          height={image.h}
          alt={image.alt}
          sizes={sizes}
          loading="lazy"
          decoding="async"
          data-tone={image.tone}
          style={{
            aspectRatio: `${image.w} / ${image.h}`,
            width: `min(100%, ${(image.w / image.h) * 32}rem)`,
          }}
          class="project-image bg-canvas-soft block h-auto max-w-full rounded-xl border border-overlay-ink/10"
        />
      </div>

      <figcaption class="text-ink-muted mt-3 max-w-prose text-sm leading-tight">
        {image.caption}{" "}
        <a
          href={image.src}
          target="_blank"
          rel="noreferrer"
          class="text-ink-soft whitespace-nowrap underline decoration-overlay-ink/25 underline-offset-4 hover:decoration-current"
          aria-label={`View full-size image: ${image.alt} (opens in a new tab)`}
        >
          View full size <span>↗</span>
        </a>
      </figcaption>
    </figure>
  ),
);
*/
