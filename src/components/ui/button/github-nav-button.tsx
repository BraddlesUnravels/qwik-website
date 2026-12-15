import { component$ } from "@builder.io/qwik";
import { LuGithub } from "@qwikest/icons/lucide";
import { renderButtonContent, type ButtonContent } from "./button-content";
import { twMerge } from "~/lib/tw-merge";

type GithubNavButtonProps = {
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

export const GitHubNavButton = component$<GithubNavButtonProps>(
  ({
    url,
    text,
    "start-icons": startIcons,
    "end-icon": endIcon,
    "aria-label": ariaLabel,
  }) =>
    url ? (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        class={twMerge([
          "border-line-action text-accent hover:border-accen",
          "hover:bg-surface-action-hover focus-visible:outline-accent",
          "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border",
          "px-4 text-sm font-medium transition-colors duration-200",
          "focus-visible:outline-2 focus-visible:outline-offset-2",
        ])}
      >
        {renderButtonContent(
          text === undefined &&
            startIcons === undefined &&
            endIcon === undefined &&
            ariaLabel === undefined
            ? { text: "GitHub", "end-icon": <LuGithub class="size-4" /> }
            : {
                text,
                "start-icons": startIcons,
                "end-icon": endIcon,
                "aria-label": ariaLabel,
              },
        )}
      </a>
    ) : null,
);
