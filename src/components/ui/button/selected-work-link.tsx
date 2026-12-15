import { component$ } from "@builder.io/qwik";
import { TextButton } from "./text-button";

export const SelectedWorkLink = component$(() => (
  <TextButton
    href="/#selected-projects"
    text="Selected work"
    start-icons={
      <span class="inline-block transition-transform motion-safe:group-hover:-translate-x-1">
        ←
      </span>
    }
  />
));
