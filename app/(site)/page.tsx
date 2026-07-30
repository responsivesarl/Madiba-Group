import type { Metadata } from "next";
import { HeroSlider } from "@/components/sections/HeroSlider";
import { StatsSection } from "@/components/sections/StatsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProjectsCarousel } from "@/components/sections/ProjectsCarousel";
import { WhyMadibaSection } from "@/components/sections/WhyMadibaSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { PartnersSection } from "@/components/sections/PartnersSection";
import { CTASection } from "@/components/sections/CTASection";
import { createServerClient } from "@/lib/supabase";
import type { Project, Testimonial } from "@/lib/types";

export const metadata: Metadata = {
  title: "Madiba Group SARL — Promotion Immobilière à Douala",
  description:
    "Madiba Group SARL, votre partenaire immobilier à Douala. Projets résidentiels, terrains viabilisés, génie civil et accompagnement personnalisé.",
};

export default async function HomePage() {
  let projects: Project[] = [];
  let testimonials: Testimonial[] = [];

  try {
    const supabase = await createServerClient();
    const [{ data: p }, { data: t }] = await Promise.all([
      supabase
        .from("projects")
        .select("*")
        .eq("featured", true)
        .order("order_index", { ascending: true })
        .limit(6),
      supabase
        .from("testimonials")
        .select("*")
        .eq("active", true)
        .limit(6),
    ]);
    projects = p ?? [];
    testimonials = t ?? [];
  } catch {
    // Supabase tables not yet created — components render with fallback data
  }

  return (
    <>
      <HeroSlider />
      <StatsSection />
      <ServicesSection />
      <ProjectsCarousel projects={projects} />
      <WhyMadibaSection />
      <TestimonialsSection testimonials={testimonials} />
      <PartnersSection />
      <CTASection />
    </>
  );
}
