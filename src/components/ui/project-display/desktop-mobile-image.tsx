import { component$ } from "@builder.io/qwik";
import type { ProjectImagePair } from "~/content/types";
import { ImageWrapper } from "../image-wrapper";

export const DesktopMobileImage = component$<{ pair: ProjectImagePair }>(
  ({ pair }) => (
    <div class="mt-8 grid min-w-0 items-start gap-8 sm:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]">
      <ImageWrapper
        image={pair.desktop}
        sizes="(min-width: 1152px) 800px, (min-width: 640px) 70vw, 100vw"
      />
      <ImageWrapper
        image={pair.mobile}
        sizes="(min-width: 640px) 25vw, 100vw"
      />
    </div>
  ),
);
