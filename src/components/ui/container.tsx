import { component$, Slot } from "@builder.io/qwik";

export default component$(() => (
  <div
    id="root-container"
    class="text-ink relative isolate min-h-screen w-full overflow-clip antialiased"
  >
    <Slot />
  </div>
));

export const ContentContainer = component$<{ id?: string; className?: string }>(
  ({ id, className }) => (
    <div
      id={id}
      class={[
        "mx-auto w-full max-w-384 min-w-0 px-4.5 min-[771px]:px-9 min-[1101px]:px-14",
        className,
      ]}
    >
      <Slot />
    </div>
  ),
);
