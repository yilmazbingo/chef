import type { Metadata } from "next";

import LabHero from "@/components/flavor-lab/LabHero";
import LabCategories from "@/components/flavor-lab/LabCategories";
import FeaturedExperiment from "@/components/flavor-lab/FeaturedExperiment";
import LabJournal from "@/components/flavor-lab/LabJournal";
import LabCTA from "@/components/flavor-lab/LabCTA";

export const metadata: Metadata = {
  title: "The Flavor Lab | Xena's Flavor Lab",

  description:
    "Explore the chemistry, physics and artistry behind cooking. Discover culinary science, professional techniques and the knowledge behind extraordinary flavors.",

  alternates: {
    canonical: "https://www.xenasflavorlab.com/flavor-lab",
  },

  openGraph: {
    title: "Beyond the Recipe | Xena's Flavor Lab",

    description:
      "Discover the science behind flavor, texture, aroma and culinary craftsmanship.",

    url: "https://www.xenasflavorlab.com/flavor-lab",

    images: [
      {
        url: "https://www.xenasflavorlab.com/images/flavor-lab/hero.jpg",
        alt: "Inside Xena's Flavor Lab",
      },
    ],
  },
};

export default function FlavorLabPage() {
  return (
    <main>
      <LabHero />

      <LabCategories />

      <FeaturedExperiment />

      <LabJournal />

      <LabCTA />
    </main>
  );
}
