import { component$ } from "@builder.io/qwik";
import type { ProjectResponsiveDiagram } from "~/content/types";
import { ImageWrapper } from "../image-wrapper";

export const ResponsiveDiagram = component$<{
  diagram: ProjectResponsiveDiagram;
}>(({ diagram }) => {
  const { mobile, desktop, alt, caption, tone } = diagram;
  return (
    <div class="mt-8">
      <ImageWrapper
        image={{ ...mobile, alt, caption, tone }}
        desktopImage={{ ...desktop, alt, caption, tone }}
      />
    </div>
  );
});
