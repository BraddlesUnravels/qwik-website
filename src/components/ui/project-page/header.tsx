import { Slot, component$ } from "@builder.io/qwik";
import type { Project } from "~/content/types";
import { GithubRepoButton } from "../button/github-repo-button";
import { CardRow } from "../project-display/stat-card";
import { ProjectImages } from "../image-list";
import { OptionalMedia } from "../media-player";
import { Typography } from "../typography";
import { SelectedWorkLink } from "../button/selected-work-link";
import { DesktopMobileImage } from "../project-display/desktop-mobile-image";

type HeaderProps = {
  project: Pick<
    Project,
    | "category"
    | "title"
    | "introduction"
    | "repoUrl"
    | "metrics"
    | "images"
    | "imagePair"
    | "videos"
  >;
};

export const ProjectHeader = component$<HeaderProps>(({ project }) => {
  return (
    <header class="w-full pt-10 pb-12 sm:pt-16 sm:pb-16">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <SelectedWorkLink />
        <GithubRepoButton url={project.repoUrl} />
      </div>

      <div class="mt-10 max-w-5xl sm:mt-12">
        <Typography variant="eyebrow" tone="brand">
          {project.category}
        </Typography>
        <h1 class="font-display text-ink mt-5 text-[clamp(2.25rem,5vw,4rem)] leading-[1.08] font-semibold tracking-[-0.045em] text-balance">
          {project.title}
        </h1>
        {project.introduction
          .split(/\r?\n[ \t]*\r?\n+/)
          .map((paragraph) => paragraph.trim())
          .filter(Boolean)
          .map((paragraph, index) => (
            <p
              key={index}
              class="text-ink-soft mt-6 max-w-[70ch] text-lg leading-relaxed"
            >
              {paragraph}
            </p>
          ))}
        <Slot name="actions" />
      </div>

      <CardRow metrics={project.metrics} />

      <OptionalMedia video={project.videos} />

      {project.imagePair ? (
        <DesktopMobileImage pair={project.imagePair} />
      ) : (
        <ProjectImages
          images={project.images}
          sizes="(min-width: 1648px) 1424px, (min-width: 1101px) calc(100vw - 112px), (min-width: 771px) calc(100vw - 72px), calc(100vw - 36px)"
        />
      )}
    </header>
  );
});
