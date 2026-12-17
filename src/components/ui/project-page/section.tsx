import { component$ } from "@builder.io/qwik";
import type { ProjectSection as SectionData } from "~/content/types";
import { ProjectImages } from "../image-list";
import { ProjectMediaList } from "../media-list";
import { MobileMediaLayout } from "../project-display/mobile-media-layout";
import { ResponsiveDiagram } from "../project-display/responsive-diagram";
import { BulletPoint, Subsection } from "../project-display/subsection";

const SectionContent = component$<{ section: SectionData }>(({ section }) => (
  <>
    {section.paragraphs?.map((paragraph) => (
      <p
        key={paragraph}
        class="text-ink-soft mt-5 max-w-[70ch] text-base first:mt-0"
      >
        {paragraph}
      </p>
    ))}

    {section.bullets?.length ? (
      <ul class="mt-7 grid gap-3 sm:grid-cols-2">
        {section.bullets.map((item) => (
          <li
            key={item}
            class="text-ink-soft border-overlay-ink/8 bg-overlay-ink/3 max-w-[70ch] rounded-xl border p-4 text-sm"
          >
            <BulletPoint />
            {item}
          </li>
        ))}
      </ul>
    ) : null}

    {section.subsections?.length ? (
      <div class="mt-9 grid gap-10">
        {section.subsections.map((subsection) => (
          <Subsection key={subsection.title} subsection={subsection} />
        ))}
      </div>
    ) : null}
  </>
));

export const ProjectSection = component$<{
  section: SectionData;
  index: number;
}>(({ section, index }) => (
  <section class="border-overlay-ink/10 border-t py-12 first:border-t-0 first:pt-0 sm:py-16">
    <div class="mb-7 flex items-baseline gap-4">
      <span class="text-brand font-mono text-xs">
        {String(index + 1).padStart(2, "0")}
      </span>
      <h2 class="font-display text-ink text-2xl leading-tight font-semibold tracking-[-0.035em] sm:text-3xl">
        {section.title}
      </h2>
    </div>

    {section.mobileMedia ? (
      <MobileMediaLayout media={section.mobileMedia}>
        <SectionContent section={section} />
      </MobileMediaLayout>
    ) : (
      <SectionContent section={section} />
    )}

    {section.responsiveDiagram && (
      <ResponsiveDiagram diagram={section.responsiveDiagram} />
    )}
    <ProjectImages
      images={section.images}
      sizes="(min-width: 1648px) 1120px, (min-width: 1101px) calc(100vw - 416px), (min-width: 1024px) calc(100vw - 376px), (min-width: 771px) calc(100vw - 72px), calc(100vw - 36px)"
    />
    <ProjectMediaList videos={section.videos} />

    {section.additionalVideos?.length ? (
      <details class="border-overlay-ink/10 mt-8 min-w-0 rounded-xl border p-5">
        <summary class="text-ink cursor-pointer font-semibold">
          More recorded workflows ({section.additionalVideos.length})
        </summary>
        <ProjectMediaList videos={section.additionalVideos} />
      </details>
    ) : null}
  </section>
));
