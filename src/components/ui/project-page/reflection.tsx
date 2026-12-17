import { component$ } from "@builder.io/qwik";
import { Typography } from "../typography";

export const ProjectReflection = component$<{ lesson?: string }>(
  ({ lesson }) =>
    lesson && (
      <aside class="rounded-card border-brand/25 bg-brand/8 shadow-glow border p-7 sm:p-9">
        <Typography
          tone="brand-bright"
          class="font-mono text-xs font-semibold tracking-[0.16em] uppercase"
        >
          Key reflection
        </Typography>
        <Typography class="font-display mt-4 max-w-[70ch] text-2xl font-medium tracking-tight">
          {lesson}
        </Typography>
      </aside>
    ),
);
