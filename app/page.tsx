import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Introduction } from "@/components/home/Introduction";
import { Expertise } from "@/components/home/Expertise";
import { Approach } from "@/components/home/Approach";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { Impact } from "@/components/home/Impact";
import { Insights } from "@/components/home/Insights";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata: Metadata = {
  title: { absolute: "Veridian — Environmental Consultancy & Sustainability Strategy" },
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <Expertise />
      <Approach />
      <FeaturedProjects />
      <Impact />
      <Insights />
      <CtaSection />
    </>
  );
}
