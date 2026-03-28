import { HomeCta } from "./HomeCta";
import { HomeHero } from "./HomeHero";
import { HomeIntro } from "./HomeIntro";
import { HomeSpecializations } from "./HomeSpecializations";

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
