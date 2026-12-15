import { component$ } from "@builder.io/qwik";
import { twMerge } from "~/lib/tw-merge";

export const HomeMark = component$(() => (
  <a
    href="/"
    aria-label="Bradley Laskey - Home"
    class={twMerge([
      "border-brand-muted bg-canvas text-brand",
      "hover:border-brand-hover hover:text-brand-hover",
      "focus-visible:outline-accent inline-flex size-11",
      "items-center justify-center rounded-[10px] border text-sm",
      "font-bold tracking-[0.08em] transition-colors",
      "focus-visible:outline-2 focus-visible:outline-offset-2",
    ])}
  >
    B/L
  </a>
));
