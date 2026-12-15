import { component$, type HTMLAttributes } from "@builder.io/qwik";
import { twMerge } from "~/lib/tw-merge";
import { renderButtonContent, type ButtonContent } from "./button-content";

export type DemoSubmitButtonProps = Omit<
  HTMLAttributes<HTMLButtonElement>,
  "class" | "children" | "aria-label"
> & {
  running: boolean;
  class?: string;
  disabled?: boolean;
} & ButtonContent;

export const DemoSubmitButton = component$<DemoSubmitButtonProps>(
  ({
    running,
    class: className,
    text,
    "start-icons": startIcons,
    "end-icon": endIcon,
    "aria-label": ariaLabel,
    disabled,
    ...props
  }) => (
    <button
      {...props}
      type="submit"
      disabled={disabled}
      aria-busy={running}
      aria-label={ariaLabel}
      class={twMerge([
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg",
        "border-line-action bg-surface-card border px-5 py-3",
        "text-accent text-sm font-semibold",
        "hover:border-accent hover:bg-surface-action-hover transition-colors duration-200",
        "focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-4",
        "disabled:border-line disabled:cursor-wait disabled:opacity-60",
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
    </button>
  ),
);
