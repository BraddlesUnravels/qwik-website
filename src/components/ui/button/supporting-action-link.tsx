import { component$, type HTMLAttributes } from "@builder.io/qwik";
import { twMerge } from "~/lib/tw-merge";
import { renderButtonContent, type ButtonContent } from "./button-content";

export type SupportingActionLinkProps = Omit<
  HTMLAttributes<HTMLAnchorElement>,
  "class" | "children" | "aria-label"
> & {
  href: string;
  class?: string;
  external?: boolean;
  "new-tab-label"?: string;
  target?: "_blank" | "_self" | "_parent" | "_top";
  rel?: string;
} & ButtonContent;

export const SupportingActionLink = component$<SupportingActionLinkProps>(
  ({
    href,
    class: className,
    external,
    "new-tab-label": newTabLabel,
    target,
    rel,
    text,
    "start-icons": startIcons,
    "end-icon": endIcon,
    "aria-label": ariaLabel,
    ...props
  }) => (
    <a
      {...props}
      href={href}
      target={external ? "_blank" : target}
      rel={external ? "noopener noreferrer" : rel}
      aria-label={
        external
          ? `${newTabLabel ?? ariaLabel ?? text} (opens in a new tab)`
          : ariaLabel
      }
      class={twMerge([
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg",
        "border-line-action bg-surface-card border px-5 py-3",
        "text-accent text-sm font-semibold",
        "hover:border-accent hover:bg-surface-action-hover transition-colors duration-200",
        "focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-4",
        "motion-reduce:transition-none",
        className,
      ])}
    >
      {renderButtonContent({
        text,
        "start-icons": startIcons,
        "end-icon": endIcon,
        "aria-label": ariaLabel,
      })}
    </a>
  ),
);
