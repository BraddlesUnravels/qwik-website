import { component$ } from "@builder.io/qwik";
import type { ProjectSubsection } from "~/content/types";
import { ImageWrapper } from "../image-wrapper";
import { ProjectImages } from "../image-list";
import { ProjectMediaList } from "../media-list";
import { Typography } from "../typography";

export const BulletPoint = () => (
  <span
    aria-hidden="true"
    class="bg-brand mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full"
  />
);

export const Subsection = component$<{ subsection: ProjectSubsection }>(
  ({ subsection }) => (
    <section class="border-brand/35 border-l pl-5 sm:pl-7">
      <Typography
        as="h3"
        class="font-display text-xl font-semibold tracking-[-0.02em]"
      >
        {subsection.title}
      </Typography>

      {subsection.paragraphs?.map((paragraph) => (
        <p key={paragraph} class="text-ink-soft mt-4 max-w-[70ch] text-base">
          {paragraph}
        </p>
      ))}

      {subsection.bullets?.length ? (
        <ul class="mt-5 grid gap-3">
          {subsection.bullets.map((item) => (
            <li
              key={item}
              class="text-ink-soft flex max-w-[70ch] gap-3 text-base"
            >
              <BulletPoint />
              <Typography as="span" tone="soft">
                {item}
              </Typography>
            </li>
          ))}
        </ul>
      ) : null}

      {subsection.steps?.length ? (
        <ol class="mt-6 grid gap-4">
          {subsection.steps.map((item, index) => (
            <li
              key={item}
              class="text-ink-soft flex max-w-[70ch] gap-4 text-base"
            >
              <span class="border-brand/35 bg-brand/10 text-brand-bright flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-semibold">
                {index + 1}
              </span>
              <Typography as="span" tone="soft">
                {item}
              </Typography>
            </li>
          ))}
        </ol>
      ) : null}

      {subsection.imageLayout === "steps" &&
      (subsection.images?.length ?? 0) > 1 ? (
        <ol class="mt-8 grid min-w-0 gap-8 sm:grid-cols-2">
          {subsection.images?.map((image) => (
            <li key={image.src} class="min-w-0">
              <ImageWrapper
                image={image}
                sizes="(min-width: 1648px) 544px, (min-width: 1101px) calc((100vw - 448px) / 2), (min-width: 1024px) calc((100vw - 408px) / 2), (min-width: 771px) calc((100vw - 104px) / 2), (min-width: 640px) calc((100vw - 68px) / 2), calc(100vw - 36px)"
              />
            </li>
          ))}
        </ol>
      ) : (
        <ProjectImages images={subsection.images} />
      )}
      {subsection.videos?.length ? (
        <ProjectMediaList videos={subsection.videos} />
      ) : null}
    </section>
  ),
);
