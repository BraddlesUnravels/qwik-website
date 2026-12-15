import { component$ } from "@builder.io/qwik";
import { LuGithub } from "@qwikest/icons/lucide";
import { twMerge } from "~/lib/tw-merge";
import { renderButtonContent, type ButtonContent } from "./button-content";

type GithubRepoButtonProps = {
  url?: string;
} & (
  | ButtonContent
  | {
      text?: never;
      "start-icons"?: never;
      "end-icon"?: never;
      "aria-label"?: never;
    }
);

const twAnchor = twMerge([
  "inline-flex min-h-11 items-center gap-2 rounded-lg",
  "border border-line-action bg-surface-card px-4 py-2",
  "text-sm font-semibold text-accent",
  "transition-colors hover:border-accent hover:bg-surface-action-hover",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
]);

export const GithubRepoButton = component$<GithubRepoButtonProps>(
  ({
    url,
    text,
    "start-icons": startIcons,
    "end-icon": endIcon,
    "aria-label": ariaLabel,
  }) =>
    url && (
      <a
        class={twAnchor}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
      >
        {renderButtonContent(
          text === undefined &&
            startIcons === undefined &&
            endIcon === undefined &&
            ariaLabel === undefined
            ? {
                text: "GitHub Repo",
                "start-icons": <LuGithub class="h-4 w-4" />,
              }
            : {
                text,
                "start-icons": startIcons,
                "end-icon": endIcon,
                "aria-label": ariaLabel,
              },
        )}
      </a>
    ),
);
