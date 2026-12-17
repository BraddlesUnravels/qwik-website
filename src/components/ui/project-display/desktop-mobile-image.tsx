import { component$ } from "@builder.io/qwik";
import type { ProjectImagePair } from "~/content/types";
import { ImageWrapper } from "../image-wrapper";

export const DesktopMobileImage = component$<{ pair: ProjectImagePair }>(
  ({ pair }) => (
    <div class="mt-8 grid min-w-0 items-start gap-8 sm:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]">
      <ImageWrapper
        image={pair.desktop}
        sizes="(min-width: 1648px) 1044px, (min-width: 1101px) calc((100vw - 144px) * 0.75), (min-width: 771px) calc((100vw - 104px) * 0.75), (min-width: 640px) calc((100vw - 68px) * 0.75), 100vw"
      />
      <ImageWrapper
        image={pair.mobile}
        sizes="(min-width: 1648px) 348px, (min-width: 1101px) calc((100vw - 144px) / 4), (min-width: 771px) calc((100vw - 104px) / 4), (min-width: 640px) calc((100vw - 68px) / 4), 100vw"
      />
    </div>
  ),
);
