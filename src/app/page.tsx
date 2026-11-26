import { Hero } from "@/components/sections/hero";
import { Services, Stats } from "@/components/sections/stats-services";
import { Teardown } from "@/components/sections/teardown";
import { BentoCategories } from "@/components/sections/bento-categories";
import { Featured } from "@/components/sections/featured";
import { About, Reviews } from "@/components/sections/about-reviews";
import { FinalCta } from "@/components/sections/final-cta";

/** Orden de secciones: reordena o comenta para adaptar la landing. */
export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <Teardown />
      <BentoCategories />
      <Featured />
      <Reviews />
      <About />
      <FinalCta />
    </>
  );
}
