import { BlogPreview } from "@/components/sections/BlogPreview";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqPreview } from "@/components/sections/FaqPreview";
import { Hero } from "@/components/sections/Hero";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { Process } from "@/components/sections/Process";
import { Psychologist } from "@/components/sections/Psychologist";
import { SkillsOrbit } from "@/components/sections/SkillsOrbit";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { WhatIs } from "@/components/sections/WhatIs";
import { WhyUs } from "@/components/sections/WhyUs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Baran Psikoteknik",
  description:
    "Tarsus psikoteknik değerlendirme merkezi. Anlaşılır bilgilendirme, profesyonel yaklaşım ve kolay randevu ile Baran Psikoteknik.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <WhatIs />
      <ServicesPreview />
      <SkillsOrbit />
      <Process />
      <WhyUs />
      <Psychologist />
      <FaqPreview />
      <BlogPreview />
      <CtaBand />
    </>
  );
}
