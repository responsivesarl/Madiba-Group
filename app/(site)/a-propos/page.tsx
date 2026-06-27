import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { AboutTimeline, VMVSection, PartnersSection } from "./_components/AboutSections";
import { TeamGrid } from "./_components/TeamGrid";
import { createServerClient } from "@/lib/supabase";
import type { TeamMember } from "@/lib/types";

export const metadata: Metadata = {
  title: "À Propos",
  description:
    "Découvrez l'histoire, la vision et l'équipe de Madiba Group SARL, entreprise camerounaise de promotion immobilière basée à Douala depuis 2023.",
};

const BREADCRUMBS = [
  { label: "Accueil", href: "/" },
  { label: "À Propos" },
];

export default async function AboutPage() {
  let team: TeamMember[] = [];

  try {
    const supabase = await createServerClient();
    const { data } = await supabase
      .from("team_members")
      .select("*")
      .order("order_index", { ascending: true });
    team = data ?? [];
  } catch {
    // table not yet created — TeamGrid renders with fallback data
  }

  return (
    <>
      <PageHero
        title="À Propos de Madiba Group"
        subtitle="Une entreprise née d'une ambition : construire un Cameroun meilleur, un projet à la fois."
        breadcrumbs={BREADCRUMBS}
        image="/images/hero-2.jpg"
      />
      <AboutTimeline />
      <VMVSection />
      <TeamGrid members={team} />
      <PartnersSection />
    </>
  );
}
