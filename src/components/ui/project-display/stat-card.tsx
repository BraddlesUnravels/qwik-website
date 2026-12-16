import { component$ } from "@builder.io/qwik";
import { Typography } from "../typography";
import type { ProjectMetric } from "~/content/types";

export const StatCard = component$<{ metric: ProjectMetric }>(({ metric }) => (
  <div class="card-bg emerald-border flex min-w-0 gap-3 border-b p-4 last:border-b-0 lg:block lg:rounded-xl lg:border lg:p-5 lg:last:border-b">
    <dt class="emerald-text w-1/3 shrink-0 text-xs leading-relaxed font-semibold tracking-wider wrap-anywhere uppercase lg:w-auto">
      {metric.label}
    </dt>
    <dd class="min-w-0 flex-1 lg:mt-3">
      <Typography
        as="span"
        variant="body-large"
        class="block text-base leading-snug font-semibold tracking-tight wrap-anywhere lg:text-xl lg:leading-snug"
      >
        {metric.value}
      </Typography>
      {metric.description !== undefined && (
        <Typography
          variant="small"
          tone="accent"
          class="mt-1 wrap-anywhere lg:mt-2"
        >
          {metric.description}
        </Typography>
      )}
    </dd>
  </div>
));

export const CardRow = component$<{ metrics: ProjectMetric[] }>(
  ({ metrics }) =>
    metrics.length ? (
      <dl class="emerald-border mt-8 overflow-hidden rounded-xl border lg:grid lg:auto-rows-fr lg:grid-cols-4 lg:gap-3 lg:overflow-visible lg:rounded-none lg:border-0">
        {metrics.map((metric, index) => (
          <StatCard key={index} metric={metric} />
        ))}
      </dl>
    ) : undefined,
);
