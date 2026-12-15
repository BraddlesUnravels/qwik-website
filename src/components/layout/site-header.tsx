import { component$ } from "@builder.io/qwik";
import { HomeMark } from "../ui/button/home-mark";
import { ContentContainer } from "../ui/container";
import DesktopNavMenu from "./desktop-nav-menu";
import MobileNavMenu from "./mobile-nav-menu";

export default component$(() => {
  return (
    <header
      id="site-header"
      class="border-line-header bg-site-header sticky top-0 z-50 w-full border-b backdrop-blur-[20px]"
    >
      <ContentContainer>
        <div class="flex min-h-20 items-center justify-between gap-6">
          <HomeMark />

          <DesktopNavMenu />

          <MobileNavMenu />
        </div>
      </ContentContainer>
    </header>
  );
});
