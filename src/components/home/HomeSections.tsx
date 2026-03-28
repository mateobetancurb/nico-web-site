import { HomeCta } from "@/components/home/HomeCta";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeIntro } from "@/components/home/HomeIntro";
import { HomeSpecializations } from "@/components/home/HomeSpecializations";

export function HomeSections() {
  return (
    <div id="home" className="scroll-mt-28">
      <HomeHero />
      <HomeIntro />
      <HomeSpecializations />
      <HomeCta />
    </div>
  );
}
