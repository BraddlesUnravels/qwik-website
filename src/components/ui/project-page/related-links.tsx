import { component$ } from "@builder.io/qwik";
import { Typography } from "../typography";
import { LuArrowUpRight } from "@qwikest/icons/lucide";
import type { Project } from "~/content/types";

const fallback = [{ label: "View all projects", href: "/#selected-projects" }];

export const ProjectRelatedLinks = component$<{
  links: Project["related"];
}>(({ links }) => (
  <footer class="bg-canvas-soft/70 border-overlay-ink/8 border-t">
    <div class="mx-auto w-full px-5 py-16 sm:px-8 lg:px-10">
      <Typography
        as="p"
        class="text-brand-bright font-mono text-xs font-semibold tracking-[0.16em] uppercase"
      >
        Continue exploring
      </Typography>

      <div class="mt-6 flex flex-wrap gap-3">
        {(links.length ? links : fallback).map((link) => (
          <a
            key={link.href}
            href={link.href}
            class="text-ink hover:border-brand/50 hover:bg-brand/10 border-overlay-ink/10 bg-overlay-ink/4 flex flex-row items-center rounded-full border px-5 py-3 text-sm font-semibold transition"
          >
            {link.label} <LuArrowUpRight class="ml-2" />
          </a>
        ))}
      </div>
    </div>
  </footer>
));
