import type { Metadata } from "next";
import type { ReactNode } from "react";

import Image from "next/image";
import Link from "next/link";

import {
  Flame,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  Clock,
  Droplets,
  Thermometer,
  FlaskConical,
  Microscope,
  ChefHat,
  AlertTriangle,
  Leaf,
  Wind,
} from "lucide-react";
import BoilingPointCalculator from "@/components/flavor-lab/BoilingPointCalculator";

import { serif, script } from "@/lib/fonts";

import LabCTA from "@/components/flavor-lab/LabCTA";

import {
  VaporizationDiagram,
  PanTemperatureDiagram,
  MoistureTemperatureDiagram,
  FattyAcidCompositionDiagram,
} from "@/components/flavor-lab/OliveOilScienceDiagrams";

export const metadata: Metadata = {
  title: "Beyond the Smoke Point | Xena's Flavor Lab",

  description:
    "Discover the thermodynamics of cooking with olive oil, including evaporation, boiling point elevation, heat transfer, fatty acid composition and oxidative stability.",

  alternates: {
    canonical:
      "https://www.xenasflavorlab.com/flavor-lab/beyond-the-smoke-point",
  },

  openGraph: {
    title: "Beyond the Smoke Point — The Science of Cooking with Olive Oil",

    description:
      "Why smoke point alone cannot explain the science of cooking with olive oil.",

    type: "article",

    url: "https://www.xenasflavorlab.com/flavor-lab/beyond-the-smoke-point",

    images: [
      {
        url: "https://www.xenasflavorlab.com/images/flavor-lab/olive-oil.jpg",

        alt: "Extra virgin olive oil being poured into a cooking pan",
      },
    ],
  },
};

const contents = [
  ["question", "Have we misunderstood olive oil?"],
  ["phases", "The formation of two phases"],
  ["boiling", "Boiling point elevation"],
  ["evaporation", "The energy of evaporation"],
  ["thermodynamics", "One pan, multiple temperatures"],
  ["transition", "From evaporation to browning"],
  ["smoke-point", "Understanding the smoke point"],
  ["chemistry", "The molecular stability of olive oil"],
  ["evidence", "What scientific research tells us"],
  ["technique", "The chef's approach"],
  ["misconceptions", "Common culinary misconceptions"],
];

const boilingPoints = [
  {
    solution: "Pure Water",
    concentration: "0 g/kg",
    temperature: "212.0°F",
  },
  {
    solution: "Light Salt Solution",
    concentration: "10 g/kg",
    temperature: "212.3°F",
  },
  {
    solution: "Salt Solution",
    concentration: "30 g/kg",
    temperature: "212.9°F",
  },
  {
    solution: "Concentrated Salt Solution",
    concentration: "100 g/kg",
    temperature: "215.2°F",
  },
];

const oilProperties = [
  {
    icon: Thermometer,
    title: "Boiling Point",
    description:
      "The temperature at which a liquid's vapor pressure equals the surrounding pressure. Cooking oils are complex mixtures that undergo degradation before behaving like a simple boiling liquid.",
  },
  {
    icon: Wind,
    title: "Smoke Point",
    description:
      "The temperature at which an oil begins producing continuous visible smoke under specified testing conditions.",
  },
  {
    icon: Microscope,
    title: "Oxidative Stability",
    description:
      "The resistance of an oil to chemical oxidation during exposure to oxygen, heat and other environmental conditions.",
  },
  {
    icon: Flame,
    title: "Flash Point",
    description:
      "The temperature at which released vapors can ignite briefly when exposed to an ignition source. It is distinct from the smoke point.",
  },
];

const stabilityFactors = [
  {
    icon: Thermometer,
    title: "Temperature",
    description:
      "Increasing temperature generally accelerates chemical reactions involved in oil degradation.",
  },
  {
    icon: Clock,
    title: "Heating Duration",
    description:
      "Prolonged and repeated heating can increase the accumulation of degradation products, even without visible smoking.",
  },
  {
    icon: Wind,
    title: "Oxygen Exposure",
    description:
      "Contact with oxygen contributes to lipid oxidation. Surface area, agitation and equipment influence exposure.",
  },
  {
    icon: FlaskConical,
    title: "Molecular Composition",
    description:
      "Fatty acid composition, free fatty acids, antioxidants and other minor constituents influence heating performance.",
  },
  {
    icon: Droplets,
    title: "Water and Food Composition",
    description:
      "Water released from food influences local heat transfer and may contribute to hydrolysis during frying. Other food components can modify oxidation.",
  },
  {
    icon: Leaf,
    title: "Initial Oil Quality",
    description:
      "Freshness, processing, storage conditions and previous heating affect the condition of the oil before cooking begins.",
  },
];

const cookingMethods = [
  {
    title: "Gentle Sautéing",
    image: "/images/flavor-lab/olive-oil-saute.jpg",
    recommendation: "Extra Virgin Olive Oil",
    description:
      "Well suited to controlled cooking of vegetables, aromatics and other ingredients where olive oil contributes desirable flavor.",
  },
  {
    title: "Braising and Stewing",
    image: "/images/flavor-lab/olive-oil-braising.jpg",
    recommendation: "Extra Virgin Olive Oil",
    description:
      "Once sufficient aqueous cooking liquid is added, much of the cooking environment remains near its simmering temperature. Initial searing still requires separate heat control.",
  },
  {
    title: "Roasting",
    image: "/images/flavor-lab/olive-oil-roasting.jpg",
    recommendation: "Extra Virgin or Refined Olive Oil",
    description:
      "Suitable for many controlled roasting applications. Oven temperature does not necessarily equal food surface or oil temperature.",
  },
  {
    title: "High-Temperature Searing",
    image: "/images/flavor-lab/olive-oil-searing.jpg",
    recommendation: "Refined Olive Oil or Suitable High-Heat Oil",
    description:
      "Aggressive searing may exceed the smoke point of some extra virgin olive oils. Oil selection should reflect the actual cooking temperature and technique.",
  },
];

const techniques = [
  {
    title: "Choose the oil for the cooking method",
    description:
      "Consider flavor, oil quality, heating duration and expected temperature rather than relying exclusively on smoke point.",
  },
  {
    title: "Control the initial heat",
    description:
      "Avoid leaving oil unattended in an empty, excessively hot pan. Without food or sufficient liquid, its temperature may rise rapidly.",
  },
  {
    title: "Understand ingredient moisture",
    description:
      "Mushrooms, onions and many other vegetables release considerable water. Their moisture changes the thermal environment as cooking progresses.",
  },
  {
    title: "Recognize the transition to browning",
    description:
      "As surface moisture decreases, evaporative cooling becomes less effective. Adjust heat according to the desired degree of browning.",
  },
  {
    title: "Avoid unnecessary prolonged heating",
    description:
      "An oil can undergo chemical degradation below its smoke point. Minimize unnecessary exposure to heat and oxygen.",
  },
  {
    title: "Respond to visible smoking",
    description:
      "Reduce or remove the heat if the oil begins smoking. Avoid using heavily overheated or visibly degraded oil.",
  },
  {
    title: "Layer the flavor",
    description:
      "When appropriate, use olive oil during cooking and finish with a small amount of fresh extra virgin olive oil to introduce its more delicate aromatic characteristics.",
  },
];

const misconceptions = [
  {
    myth: "Olive oil should never be heated.",
    truth:
      "Extra virgin olive oil is suitable for many ordinary cooking methods when temperature and heating duration are appropriately controlled.",
  },
  {
    myth: "Water keeps the entire pan below 212°F.",
    truth:
      "Evaporative cooling occurs locally. Surrounding oil and exposed metal surfaces can become considerably hotter while water remains inside the food.",
  },
  {
    myth: "Seasoning increases the boiling point of food juices to 250°F.",
    truth:
      "Dissolved nonvolatile substances elevate the boiling point, but the increase during ordinary cooking is generally much smaller.",
  },
  {
    myth: "Dissolved food components always raise the smoke point of oil.",
    truth:
      "Smoke point is not governed by the simple colligative equation for boiling point elevation. Food residues and degradation products can contribute to earlier smoking.",
  },
  {
    myth: "An oil with a higher smoke point is always more stable.",
    truth:
      "Chemical stability also depends on fatty acid composition, antioxidants, oxygen exposure, initial quality and heating duration.",
  },
  {
    myth: "Oil only degrades when it starts smoking.",
    truth:
      "Oxidation, hydrolysis and other chemical transformations can occur before visible smoke appears.",
  },
  {
    myth: "Food must lose all its water before browning begins.",
    truth:
      "Browning can occur on sufficiently dry surfaces while a substantial amount of moisture remains inside the food.",
  },
  {
    myth: "Olive oil cannot reach its smoke point before food burns.",
    truth:
      "Oil in exposed regions of a pan can reach its smoke point while nearby food remains moist or incompletely cooked.",
  },
];

const references = [
  {
    author: "Lozano-Castellón, J., et al. (2022)",

    title:
      "Cooking with extra-virgin olive oil: A mixture of food components to prevent oxidation and degradation",

    journal: "Trends in Food Science & Technology",

    description:
      "A review of the interaction between extra virgin olive oil, food components and chemical transformations during cooking.",

    url: "https://doi.org/10.1016/j.tifs.2022.02.022",
  },
  {
    author: "Casal, S., et al. (2010)",

    title: "Olive oil stability under deep-frying conditions",

    journal: "Food and Chemical Toxicology",

    description:
      "An experimental comparison of different olive oil categories and their resistance to degradation during frying.",

    url: "https://doi.org/10.1016/j.fct.2010.07.036",
  },
  {
    author: "Ambra, R., Lucchetti, S., & Pastore, G. (2022)",

    title: "A Review of the Effects of Olive Oil-Cooking on Phenolic Compounds",

    journal: "Molecules, 27(3), 661",

    description:
      "A review of how culinary techniques influence phenolic compounds in olive oil and their interaction with foods.",

    url: "https://doi.org/10.3390/molecules27030661",
  },
  {
    author: "Lozano-Castellón et al. — Further Reading",

    title:
      "Thermal-Induced Alterations in Phenolic and Volatile Profiles of Monovarietal Extra Virgin Olive Oils",

    journal: "Published research, 2024",

    description:
      "Experimental investigation of changes in olive oil phenolic compounds, aroma and oxidative indicators at different heating temperatures.",

    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11545581/",
  },
  {
    author: "Published Research (2025)",

    title:
      "Deciphering the Complexity of Smoke Point in Virgin Olive Oils to Develop Simple Predictive Models",

    journal: "Full-text research article",

    description:
      "An investigation of the relationship between free fatty acids, oxidative stability, fatty acid composition and smoke point.",

    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12692607/",
  },
];

const relatedArticles = [
  {
    title: "The Maillard Reaction",
    category: "Culinary Chemistry",
    image: "/images/flavor-lab/maillard.jpg",
    slug: "maillard-reaction",
    description:
      "Discover the chemical reactions that transform heat into aroma, color and complex flavor.",
  },
  {
    title: "The Art of Emulsion",
    category: "Texture & Structure",
    image: "/images/flavor-lab/emulsion.jpg",
    slug: "art-of-emulsion",
    description:
      "Explore the physical relationship between oil, water and the ingredients that bring them together.",
  },
];

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="mb-5 text-xs uppercase tracking-[0.25em] text-[#A77B35]">
      {children}
    </p>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2
      className={`${serif.className} mb-7 text-4xl font-medium leading-tight text-[#2B2622] md:text-5xl`}
    >
      {children}
    </h2>
  );
}

function Subheading({ children }: { children: ReactNode }) {
  return (
    <h3 className={`${serif.className} mb-5 mt-10 text-3xl text-[#2B2622]`}>
      {children}
    </h3>
  );
}

function ChefInsight({
  title,
  quote,
  children,
}: {
  title: string;
  quote?: string;
  children: ReactNode;
}) {
  return (
    <aside className="my-12 bg-[#181916] p-8 md:p-12">
      <ChefHat size={36} strokeWidth={1.3} className="mb-5 text-[#C5A36B]" />

      <p className="mb-5 text-xs uppercase tracking-[0.2em] text-[#C5A36B]">
        The Chef&apos;s Insight
      </p>

      <h3 className={`${serif.className} mb-6 text-4xl text-[#F4EFE5]`}>
        {title}
      </h3>

      <div className="space-y-5 text-base leading-relaxed text-[#BEBAB1]">
        {children}
      </div>

      {quote && (
        <p
          className={`${serif.className} mt-8 text-3xl italic leading-snug text-[#C5A36B]`}
        >
          {quote}
        </p>
      )}
    </aside>
  );
}

export default function BeyondTheSmokePointPage() {
  return (
    <main className="bg-[#F4EFE5]">
      {/* ===================================== */}
      {/* HERO                                  */}
      {/* ===================================== */}

      <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden bg-[#181916] px-6 py-28">
        <Image
          src="/images/flavor-lab/olive-oil.jpg"
          alt="Extra virgin olive oil in a professional kitchen"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/70" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#181916] via-transparent to-black/20" />

        <Link
          href="/flavor-lab"
          className="absolute left-6 top-10 z-10 inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-white/75 transition-colors hover:text-[#C5A36B] md:left-12"
        >
          <ArrowLeft size={16} />
          Back to the Flavor Lab
        </Link>

        <div className="relative z-10 mx-auto max-w-6xl text-center">
          <div className="mb-8 flex items-center justify-center gap-5">
            <span className="h-px w-16 bg-[#C5A36B]" />

            <Flame size={36} strokeWidth={1.2} className="text-[#C5A36B]" />

            <span className="h-px w-16 bg-[#C5A36B]" />
          </div>

          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-[#C5A36B]">
            Heat &amp; Temperature / 007
          </p>

          <h1
            className={`${serif.className} text-5xl font-medium leading-tight text-[#F4EFE5] md:text-8xl`}
          >
            Beyond the Smoke Point.
          </h1>

          <p
            className={`${script.className} mt-4 text-4xl text-[#C5A36B] md:text-6xl`}
          >
            The science of cooking with olive oil.
          </p>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
            An exploration of heat, evaporation, molecular stability and the
            misunderstood relationship between olive oil and cooking.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-xs uppercase tracking-wider text-white/60">
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-[#C5A36B]" />
              10 min read
            </div>

            <span className="text-[#C5A36B]">•</span>

            <span>Xena&apos;s Flavor Lab</span>
          </div>

          <a
            href="#article"
            aria-label="Start reading"
            className="mt-12 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#C5A36B]/50 text-[#C5A36B] transition-colors hover:bg-[#C5A36B] hover:text-[#181916]"
          >
            <ArrowDown size={20} />
          </a>
        </div>
      </section>

      {/* ===================================== */}
      {/* ARTICLE                               */}
      {/* ===================================== */}

      <article
        id="article"
        className="mx-auto max-w-4xl scroll-mt-20 px-6 py-20 text-base leading-[1.9] text-[#625C54] md:px-12 md:py-28 md:text-lg"
      >
        {/* TABLE OF CONTENTS */}

        <nav
          aria-label="Article contents"
          className="mb-20 border-y border-[#A77B35]/25 py-8"
        >
          <SectionLabel>Inside This Article</SectionLabel>

          <div className="grid gap-3 text-sm sm:grid-cols-2">
            {contents.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className="flex items-center gap-2 transition-colors hover:text-[#A77B35]"
              >
                <ArrowRight size={14} className="shrink-0 text-[#A77B35]" />

                {label}
              </a>
            ))}
          </div>
        </nav>

        {/* ===================================== */}
        {/* 01 — THE QUESTION                     */}
        {/* ===================================== */}

        <section id="question" className="scroll-mt-24">
          <SectionLabel>01 / The Question</SectionLabel>

          <SectionTitle>Have we misunderstood olive oil?</SectionTitle>

          <p>
            One of the most frequently repeated pieces of advice in professional
            kitchens is that olive oil should not be used for cooking because of
            its relatively low smoke point.
          </p>

          <p className="mt-5">
            The reasoning appears straightforward. If an oil begins smoking at a
            lower temperature than another oil, it must be less suitable for
            cooking.
          </p>

          <p className="mt-5">
            But does a single temperature adequately explain everything that
            happens inside a cooking pan?
          </p>

          <p className="mt-5">
            Cooking is not simply the process of heating oil. It is a
            continuously changing physical and chemical environment in which
            water, fats, proteins, carbohydrates, minerals and aromatic
            compounds interact.
          </p>

          <figure className="my-12">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src="/images/flavor-lab/olive-oil-pour.jpg"
                alt="Extra virgin olive oil poured from a glass container"
                fill
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-cover"
              />
            </div>

            <figcaption className="mt-3 text-center text-xs italic">
              Understanding an oil requires more than knowing its smoke point.
            </figcaption>
          </figure>

          <ChefInsight
            title="A question that begins in the kitchen."
            quote="Perhaps we should study the cooking environment, not just the oil."
          >
            <p>
              When meat or vegetables enter a hot pan, they release water and
              various dissolved substances. At the same time, the cooking oil
              interacts with fat-soluble compounds from those ingredients.
            </p>

            <p>
              As cooking progresses, water evaporates, ingredients change
              composition and the distribution of heat continuously evolves.
            </p>

            <p>
              This observation raises an important question: how does the entire
              cooking system influence the suitability of olive oil?
            </p>
          </ChefInsight>
        </section>

        {/* ===================================== */}
        {/* 02 — THE FORMATION OF TWO PHASES       */}
        {/* ===================================== */}

        <section id="phases" className="mt-24 scroll-mt-24">
          <SectionLabel>02 / Culinary Chemistry</SectionLabel>

          <SectionTitle>Two phases. One cooking environment.</SectionTitle>

          <p>
            As meat and vegetables are heated, their cellular and structural
            properties begin to change.
          </p>

          <p className="mt-5">
            Plant tissue may lose rigidity and release cellular fluids. Animal
            proteins change structure, and muscle contraction can contribute to
            moisture loss.
          </p>

          <p className="mt-5">
            These processes release substances that interact differently with
            water and oil.
          </p>

          <div className="my-12 grid gap-6 sm:grid-cols-2">
            <div className="overflow-hidden border border-[#79AFC1]/40">
              <div className="bg-[#DCE9E9] p-7">
                <Droplets
                  size={36}
                  strokeWidth={1.4}
                  className="mb-4 text-[#527F91]"
                />

                <p className="text-xs uppercase tracking-[0.2em] text-[#527F91]">
                  Phase A
                </p>

                <h3
                  className={`${serif.className} mt-3 text-4xl text-[#2B2622]`}
                >
                  The Aqueous Phase
                </h3>
              </div>

              <div className="p-7 text-base">
                <p>
                  The water-rich portion of the cooking environment may contain:
                </p>

                <ul className="mt-5 space-y-2">
                  <li>• Dissolved salts and minerals</li>
                  <li>• Sugars and organic acids</li>
                  <li>• Amino acids</li>
                  <li>• Water-soluble molecules</li>
                  <li>• Suspended food particles</li>
                </ul>
              </div>
            </div>

            <div className="overflow-hidden border border-[#A77B35]/30">
              <div className="bg-[#EAE2D4] p-7">
                <Droplets
                  size={36}
                  strokeWidth={1.4}
                  className="mb-4 text-[#A77B35]"
                />

                <p className="text-xs uppercase tracking-[0.2em] text-[#A77B35]">
                  Phase B
                </p>

                <h3
                  className={`${serif.className} mt-3 text-4xl text-[#2B2622]`}
                >
                  The Oil Phase
                </h3>
              </div>

              <div className="p-7 text-base">
                <p>The fat-rich portion may contain:</p>

                <ul className="mt-5 space-y-2">
                  <li>• Triglycerides</li>
                  <li>• Rendered animal fats</li>
                  <li>• Fat-soluble aromatic compounds</li>
                  <li>• Lipid-soluble pigments</li>
                  <li>• Oil degradation products</li>
                </ul>
              </div>
            </div>
          </div>

          <p>
            Water and oil are largely immiscible because of their different
            molecular characteristics.
          </p>

          <p className="mt-5">
            Nevertheless, agitation and naturally occurring surface-active
            compounds can temporarily disperse one phase within the other.
          </p>

          <p className="mt-5">
            The resulting cooking environment is not necessarily two perfectly
            separated, homogeneous solutions. It may contain emulsions,
            suspended particles, food surfaces and several interconnected
            regions of different composition.
          </p>

          <Link
            href="/flavor-lab/art-of-emulsion"
            className="mt-7 inline-flex items-center gap-2 text-sm text-[#A77B35]"
          >
            Explore the Art of Emulsion
            <ArrowUpRight size={16} />
          </Link>
        </section>

        {/* ===================================== */}
        {/* 03 — BOILING POINT ELEVATION          */}
        {/* ===================================== */}

        <section id="boiling" className="mt-24 scroll-mt-24">
          <BoilingPointCalculator />
          <SectionLabel>03 / Physical Chemistry</SectionLabel>

          <SectionTitle>Does seasoning change the boiling point?</SectionTitle>

          <p>
            At normal atmospheric pressure, pure water boils at approximately
            212°F, or 100°C.
          </p>

          <p className="mt-5">
            When nonvolatile substances such as salt or sugar dissolve in water,
            they reduce its vapor pressure.
          </p>

          <p className="mt-5">
            A higher temperature is therefore required for the vapor pressure of
            the solution to equal the surrounding atmospheric pressure.
          </p>

          <p className="mt-5">
            This phenomenon is known as
            <strong className="text-[#2B2622]">
              {" "}
              boiling point elevation.
            </strong>
          </p>

          {/* Equation */}

          <div className="my-12 border border-[#A77B35]/30">
            <div className="bg-[#181916] p-8 text-center">
              <p className="text-xs uppercase tracking-[0.2em] text-[#C5A36B]">
                The Scientific Equation
              </p>

              <p
                className={`${serif.className} mt-6 text-4xl text-[#F4EFE5] md:text-6xl`}
              >
                ΔT<sub>b</sub> = iK<sub>b</sub>m
              </p>
            </div>

            <div className="space-y-5 p-7 text-base">
              {[
                ["ΔTb", "Increase in boiling temperature"],
                ["i", "van 't Hoff factor"],
                ["Kb", "Boiling point elevation constant"],
                ["m", "Moles of solute per kilogram of solvent"],
              ].map(([symbol, description]) => (
                <div
                  key={symbol}
                  className="flex gap-5 border-b border-[#A77B35]/15 pb-4"
                >
                  <span className="w-12 shrink-0 font-medium text-[#A77B35]">
                    {symbol}
                  </span>

                  <span>{description}</span>
                </div>
              ))}

              <p className="text-sm">
                For water, the boiling point elevation constant is approximately
                0.512°C·kg/mol. The equation is most reliable for dilute
                solutions.
              </p>
            </div>
          </div>

          <Subheading>How significant is the effect in cooking?</Subheading>

          <p>
            Although seasoning can increase the boiling point of cooking
            liquids, the magnitude is generally modest.
          </p>

          <div className="my-10 overflow-x-auto border border-[#A77B35]/25">
            <table className="w-full min-w-[460px] text-left text-sm">
              <thead className="bg-[#181916] text-[#F4EFE5]">
                <tr>
                  <th className="p-4 font-medium">Solution</th>

                  <th className="p-4 font-medium">Salt per kg of Water</th>

                  <th className="p-4 font-medium">Boiling Point</th>
                </tr>
              </thead>

              <tbody>
                {boilingPoints.map((item) => (
                  <tr
                    key={item.solution}
                    className="border-b border-[#A77B35]/15"
                  >
                    <td className="p-4 text-[#2B2622]">{item.solution}</td>

                    <td className="p-4">{item.concentration}</td>

                    <td className="p-4 font-medium text-[#A77B35]">
                      {item.temperature}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs italic">
            Illustrative boiling points calculated using the ideal
            dilute-solution equation and an approximate van&apos;t Hoff factor
            of 2 for sodium chloride. Real solutions deviate from ideal
            behavior, especially at higher concentrations.
          </p>

          <Subheading>A practical calculation</Subheading>

          <p>
            Suppose 10 grams of sodium chloride are dissolved in one kilogram of
            water. Sodium chloride has a molar mass of approximately 58.44 grams
            per mole.
          </p>

          <div className="my-8 space-y-5 border border-[#A77B35]/25 bg-[#EAE2D4]/50 p-7 text-center">
            <p className="text-xs uppercase tracking-[0.15em] text-[#A77B35]">
              Step 1 / Calculate Molality
            </p>

            <p className={`${serif.className} text-3xl text-[#2B2622]`}>
              10 ÷ 58.44 ≈ 0.171 mol/kg
            </p>

            <div className="h-px bg-[#A77B35]/20" />

            <p className="text-xs uppercase tracking-[0.15em] text-[#A77B35]">
              Step 2 / Calculate Temperature Increase
            </p>

            <p className={`${serif.className} text-3xl text-[#2B2622]`}>
              2 × 0.512 × 0.171
            </p>

            <p className={`${serif.className} text-3xl text-[#2B2622]`}>
              ≈ 0.175°C
            </p>

            <div className="h-px bg-[#A77B35]/20" />

            <p className="text-xs uppercase tracking-[0.15em] text-[#A77B35]">
              Result / Approximate Boiling Point
            </p>

            <p className={`${serif.className} text-5xl text-[#A77B35]`}>
              212.3°F
            </p>
          </div>

          <p>
            Water released from food contains many dissolved substances. As
            evaporation progresses, their concentration may increase.
          </p>

          <p className="mt-5">
            Nevertheless, normal concentrations in everyday meat and vegetable
            preparations are unlikely to raise the boiling temperature anywhere
            near 250°F while substantial amounts of water remain.
          </p>

          <p className="mt-5">
            Highly concentrated sugar syrups are a notable culinary example
            where much higher boiling temperatures can occur.
          </p>
        </section>

        {/* ===================================== */}
        {/* 04 — LATENT HEAT                      */}
        {/* ===================================== */}

        <section id="evaporation" className="mt-24 scroll-mt-24">
          <SectionLabel>04 / Thermodynamics</SectionLabel>

          <SectionTitle>Where does the energy go?</SectionTitle>

          <p>
            When heat is supplied to liquid water, its molecules gain thermal
            energy and the temperature increases.
          </p>

          <p className="mt-5">
            Once pure water reaches its boiling point at constant pressure,
            further energy is largely used to transform liquid water into vapor
            rather than raising the equilibrium temperature of the liquid.
          </p>

          <p className="mt-5">
            The energy required for this transformation is called the latent
            heat of vaporization.
          </p>

          <VaporizationDiagram />

          <Subheading>How much energy does evaporation require?</Subheading>

          <p>
            At its normal boiling point, one gram of water requires
            approximately 2,257 joules of energy to become vapor.
          </p>

          <div className="my-10 bg-[#181916] p-8 text-center md:p-12">
            <FlaskConical
              size={32}
              strokeWidth={1.3}
              className="mx-auto mb-5 text-[#C5A36B]"
            />

            <p className="text-xs uppercase tracking-[0.2em] text-[#C5A36B]">
              A Culinary Energy Calculation
            </p>

            <p
              className={`${serif.className} mt-6 text-4xl text-[#F4EFE5] md:text-5xl`}
            >
              Q = mL<sub>v</sub>
            </p>

            <p className="mt-6 text-sm text-[#BEBAB1]">
              Consider 100 grams of water released from vegetables that has
              already reached its boiling point.
            </p>

            <p className={`${serif.className} mt-7 text-3xl text-[#F4EFE5]`}>
              100 × 2,257
            </p>

            <p
              className={`${serif.className} mt-4 text-5xl text-[#C5A36B] md:text-6xl`}
            >
              225.7 kJ
            </p>

            <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-[#BEBAB1]">
              Approximately 225,700 joules are required to vaporize that
              quantity of water. This excludes the energy needed to heat the
              water initially and energy lost to the surrounding environment.
            </p>
          </div>

          <p>
            This substantial energy requirement explains why adding
            moisture-rich vegetables to a hot pan can dramatically change the
            cooking environment.
          </p>

          <p className="mt-5">
            Water can absorb energy from nearby food, oil and cooking surfaces
            as it heats and evaporates.
          </p>

          <p className="mt-5">
            However, this effect is localized and does not guarantee a uniform
            temperature throughout the pan.
          </p>
        </section>

        {/* ===================================== */}
        {/* 05 — MULTIPLE TEMPERATURES             */}
        {/* ===================================== */}

        <section id="thermodynamics" className="mt-24 scroll-mt-24">
          <SectionLabel>05 / Heat Transfer</SectionLabel>

          <SectionTitle>One pan does not have one temperature.</SectionTitle>

          <p>A cooking pan is not necessarily in thermal equilibrium.</p>

          <p className="mt-5">
            Energy continuously enters through the heated metal, travels through
            oil and food, and escapes through evaporation and heat exchange with
            the surrounding environment.
          </p>

          <p className="mt-5">
            Because these processes occur at different locations and rates,
            several temperature regions can coexist.
          </p>

          <PanTemperatureDiagram />

          <div className="my-10 space-y-6">
            {[
              {
                title: "The Heated Pan",
                description:
                  "Receives energy from the burner or heating element. Exposed regions can become extremely hot, particularly when they are not in contact with moist food.",
              },
              {
                title: "The Cooking Oil",
                description:
                  "Transfers heat between the cooking surface and the food. Its temperature can substantially exceed the boiling point of water.",
              },
              {
                title: "The Food Surface",
                description:
                  "Experiences competing processes of heat absorption, moisture loss and chemical browning. Its temperature changes with local moisture availability.",
              },
              {
                title: "The Food Interior",
                description:
                  "Generally heats more slowly than the exterior and may retain considerable moisture while the surface browns.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="border-b border-[#A77B35]/20 pb-6"
              >
                <h3 className={`${serif.className} text-3xl text-[#2B2622]`}>
                  {item.title}
                </h3>

                <p className="mt-3">{item.description}</p>
              </div>
            ))}
          </div>

          <Subheading>Deep frying demonstrates this principle.</Subheading>

          <p>
            A potato can be immersed in oil at approximately 350°F while water
            inside the potato is being transformed into vapor.
          </p>

          <p className="mt-5">
            The escaping bubbles demonstrate the release of moisture, while the
            surrounding oil remains substantially hotter than the normal boiling
            point of water.
          </p>

          <figure className="my-12">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src="/images/flavor-lab/frying-potatoes.jpg"
                alt="Potatoes releasing water vapor while frying in hot oil"
                fill
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-cover"
              />
            </div>

            <figcaption className="mt-3 text-center text-xs italic">
              Hot oil and evaporating water can coexist at substantially
              different temperatures.
            </figcaption>
          </figure>

          <ChefInsight
            title="Water regulates temperature locally."
            quote="A cooking pan is a landscape of thermal gradients."
          >
            <p>
              Evaporation can limit the temperature of sufficiently wet regions
              of food. However, dry areas and exposed oil may continue heating.
            </p>

            <p>
              This explains why moisture is such an important variable in
              cooking, but also why it cannot guarantee protection against oil
              overheating.
            </p>
          </ChefInsight>
        </section>

        {/* ===================================== */}
        {/* 06 — THE TRANSITION TO BROWNING       */}
        {/* ===================================== */}

        <section id="transition" className="mt-24 scroll-mt-24">
          <SectionLabel>06 / The Dynamics of Cooking</SectionLabel>

          <SectionTitle>From evaporation to browning.</SectionTitle>

          <p>
            The thermal behavior of an ingredient changes as its available
            surface moisture decreases.
          </p>

          <p className="mt-5">
            During the early stages of cooking, evaporation may consume a
            significant portion of the energy reaching moist food surfaces.
          </p>

          <p className="mt-5">
            As those surfaces become drier, the influence of evaporative cooling
            diminishes and their temperature can rise more rapidly.
          </p>

          <MoistureTemperatureDiagram />

          <div className="my-12 grid gap-5 sm:grid-cols-3">
            {[
              {
                number: "01",
                title: "Evaporation",
                color: "#527F91",
                description:
                  "Available moisture absorbs energy and escapes from the food as vapor.",
              },
              {
                number: "02",
                title: "Browning",
                color: "#A77B35",
                description:
                  "Drier surfaces can become hotter, accelerating reactions that create desirable color and flavor.",
              },
              {
                number: "03",
                title: "Overheating",
                color: "#A85D45",
                description:
                  "Excessive temperature or duration may lead to unwanted degradation, bitterness and burning.",
              },
            ].map((stage) => (
              <div
                key={stage.number}
                className="border border-[#A77B35]/25 p-6"
              >
                <span
                  className={`${serif.className} text-4xl`}
                  style={{ color: stage.color }}
                >
                  {stage.number}
                </span>

                <h3
                  className={`${serif.className} mt-4 text-3xl text-[#2B2622]`}
                >
                  {stage.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>

          <Subheading>Why mushrooms steam before they brown</Subheading>

          <p>
            Mushrooms provide an excellent culinary example of this transition.
          </p>

          <p className="mt-5">
            During heating, they can release substantial quantities of water
            into the pan. If moisture accumulates faster than it evaporates, the
            mushrooms may initially soften and steam.
          </p>

          <p className="mt-5">
            Once enough surface moisture has evaporated, more effective surface
            browning becomes possible.
          </p>

          <div className="my-12 grid gap-5 sm:grid-cols-2">
            {[
              {
                image: "/images/flavor-lab/mushrooms-moist.jpg",
                title: "The Moist Phase",
                description:
                  "Released water accumulates and evaporation influences the cooking temperature.",
              },
              {
                image: "/images/flavor-lab/mushrooms-browned.jpg",
                title: "The Browning Phase",
                description:
                  "Reduced surface moisture permits more effective browning under appropriate heat.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="overflow-hidden border border-[#A77B35]/25"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 400px"
                    className="object-cover"
                  />
                </div>

                <div className="p-6">
                  <h3 className={`${serif.className} text-3xl text-[#2B2622]`}>
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <p>
            Importantly, food does not need to lose all its internal water
            before browning. The relevant changes occur primarily within the
            surface environment.
          </p>

          <Link
            href="/flavor-lab/maillard-reaction"
            className="mt-7 inline-flex items-center gap-2 text-sm text-[#A77B35]"
          >
            Explore the Maillard Reaction
            <ArrowUpRight size={16} />
          </Link>
        </section>

        {/* ===================================== */}
        {/* 07 — SMOKE POINT                      */}
        {/* ===================================== */}

        <section id="smoke-point" className="mt-24 scroll-mt-24">
          <SectionLabel>07 / Oil Chemistry</SectionLabel>

          <SectionTitle>What does the smoke point actually mean?</SectionTitle>

          <p>
            The smoke point is a useful practical property of cooking oils.
            However, it is frequently confused with other physical and chemical
            characteristics.
          </p>

          <div className="my-12 grid gap-5 sm:grid-cols-2">
            {oilProperties.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="border border-[#A77B35]/25 p-7"
                >
                  <Icon
                    size={32}
                    strokeWidth={1.3}
                    className="mb-5 text-[#A77B35]"
                  />

                  <h3 className={`${serif.className} text-3xl text-[#2B2622]`}>
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <Subheading>Why oil is different from water</Subheading>

          <p>
            Cooking oils are complex mixtures dominated by triglycerides,
            together with varying quantities of other lipid compounds.
          </p>

          <p className="mt-5">
            As an oil is heated, its components can undergo chemical
            transformations and produce volatile degradation products.
          </p>

          <p className="mt-5">
            Therefore, its smoke point is not simply the boiling point of a
            homogeneous liquid.
          </p>

          <p className="mt-5">
            The equation used to describe boiling point elevation in dilute
            aqueous solutions cannot be directly applied to determine whether
            adding food components will increase the smoke point of cooking oil.
          </p>

          <Subheading>What happens when oil changes composition?</Subheading>

          <p>
            During cooking, fats and fat-soluble compounds can migrate from food
            into the surrounding oil.
          </p>

          <p className="mt-5">
            This changes the composition of the oil, but it does not necessarily
            increase its smoke point or improve its thermal stability.
          </p>

          <p className="mt-5">
            Free fatty acids, suspended food particles and accumulated
            degradation products may contribute to earlier visible smoking.
            Water can also participate in hydrolytic reactions.
          </p>

          <div className="my-12 border-l-2 border-[#A77B35] bg-[#EAE2D4] p-7">
            <Microscope size={28} className="mb-4 text-[#A77B35]" />

            <SectionLabel>Scientific Distinction</SectionLabel>

            <h3 className={`${serif.className} mb-4 text-3xl text-[#2B2622]`}>
              Boiling point elevation is not smoke point elevation.
            </h3>

            <p className="text-base">
              The former describes a change in vapor-liquid equilibrium caused
              by dissolved substances. The latter involves the production of
              visible smoke from a complex oil system.
            </p>
          </div>

          <Subheading>Three important degradation processes</Subheading>

          <div className="my-10 grid gap-5">
            {[
              {
                title: "Oxidation",
                description:
                  "Lipids react with oxygen, producing primary and secondary oxidation products. Susceptibility depends partly on molecular structure and antioxidant content.",
              },
              {
                title: "Hydrolysis",
                description:
                  "Water can participate in the breakdown of triglycerides, producing compounds such as free fatty acids and partial glycerides.",
              },
              {
                title: "Polymerization",
                description:
                  "During prolonged or repeated heating, lipid-derived molecules may combine into larger compounds, contributing to changes in oil viscosity and quality.",
              },
            ].map((item) => (
              <div key={item.title} className="border border-[#A77B35]/25 p-7">
                <h3 className={`${serif.className} text-3xl text-[#2B2622]`}>
                  {item.title}
                </h3>

                <p className="mt-3 text-base">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ===================================== */}
        {/* 08 — MOLECULAR STABILITY              */}
        {/* ===================================== */}

        <section id="chemistry" className="mt-24 scroll-mt-24">
          <SectionLabel>08 / Molecular Gastronomy</SectionLabel>

          <SectionTitle>Stability begins at the molecular level.</SectionTitle>

          <p>
            Olive oil has a chemical composition that makes it particularly
            interesting from the perspective of culinary science.
          </p>

          <p className="mt-5">
            It contains a high proportion of monounsaturated fatty acids,
            particularly oleic acid.
          </p>

          <Subheading>Understanding molecular unsaturation</Subheading>

          <div className="my-12 space-y-5">
            {[
              {
                title: "Saturated Fatty Acids",
                bonds: "No carbon-carbon double bonds",
                formula: "C — C — C — C — C — C",
                description:
                  "Their molecular structure is generally less susceptible to oxidation than highly unsaturated fatty acids.",
              },
              {
                title: "Monounsaturated Fatty Acids",
                bonds: "One carbon-carbon double bond",
                formula: "C — C — C = C — C — C",
                description:
                  "Oleic acid is the principal fatty acid in olive oil and contributes to its characteristic composition.",
              },
              {
                title: "Polyunsaturated Fatty Acids",
                bonds: "Multiple carbon-carbon double bonds",
                formula: "C = C — C — C = C — C",
                description:
                  "Their molecular structures are generally more susceptible to lipid oxidation, particularly at elevated temperatures.",
              },
            ].map((item) => (
              <div key={item.title} className="border border-[#A77B35]/25 p-7">
                <p className="text-xs uppercase tracking-[0.15em] text-[#A77B35]">
                  {item.bonds}
                </p>

                <h3
                  className={`${serif.className} mt-3 text-3xl text-[#2B2622]`}
                >
                  {item.title}
                </h3>

                <div className="my-6 overflow-x-auto bg-[#EAE2D4] p-5 text-center">
                  <p className="whitespace-nowrap font-mono text-sm text-[#527C58] sm:text-lg">
                    {item.formula}
                  </p>
                </div>

                <p className="text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}

            <p className="text-xs italic">
              Simplified carbon-chain fragments. These are not complete
              molecular structures of individual fatty acids.
            </p>
          </div>

          <FattyAcidCompositionDiagram />

          <Subheading>The role of natural antioxidants</Subheading>

          <p>
            Extra virgin olive oil also contains minor constituents, including
            phenolic compounds and tocopherols, that contribute to its
            resistance to oxidation.
          </p>

          <p className="mt-5">
            These compounds can help interrupt oxidative reactions, although
            some are consumed, transformed or lost during heating.
          </p>

          <p className="mt-5">
            Extra virgin olive oil is therefore not immune to thermal
            degradation. Rather, its composition can offer useful resistance
            under appropriate cooking conditions.
          </p>

          <div className="my-12 grid gap-5 sm:grid-cols-2">
            <div className="border border-[#A77B35]/25 p-7">
              <Leaf size={32} className="mb-5 text-[#527C58]" />

              <h3 className={`${serif.className} text-3xl text-[#2B2622]`}>
                Extra Virgin Olive Oil
              </h3>

              <p className="mt-4 text-sm">
                Mechanically extracted oil with characteristic aroma, flavor and
                naturally occurring minor compounds.
              </p>

              <p className="mt-4 text-sm">
                Its sensory profile and composition make it valuable in many
                culinary applications.
              </p>
            </div>

            <div className="border border-[#A77B35]/25 p-7">
              <FlaskConical size={32} className="mb-5 text-[#A77B35]" />

              <h3 className={`${serif.className} text-3xl text-[#2B2622]`}>
                Refined Olive Oil
              </h3>

              <p className="mt-4 text-sm">
                Refining generally reduces free fatty acids and changes the
                concentration of minor compounds.
              </p>

              <p className="mt-4 text-sm">
                Refined olive oil typically has a higher smoke point and a
                milder flavor than extra virgin olive oil.
              </p>
            </div>
          </div>

          <Subheading>Smoke point is only one variable.</Subheading>

          <div className="my-10 grid gap-5 sm:grid-cols-2">
            {stabilityFactors.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="border border-[#A77B35]/25 p-7"
                >
                  <Icon
                    size={30}
                    strokeWidth={1.3}
                    className="mb-5 text-[#A77B35]"
                  />

                  <h3 className={`${serif.className} text-3xl text-[#2B2622]`}>
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ===================================== */}
        {/* 09 — SCIENTIFIC EVIDENCE              */}
        {/* ===================================== */}

        <section id="evidence" className="mt-24 scroll-mt-24">
          <SectionLabel>09 / Scientific Evidence</SectionLabel>

          <SectionTitle>What does the research tell us?</SectionTitle>

          <p>
            Scientific investigation of cooking oils extends beyond the
            observation of visible smoke.
          </p>

          <p className="mt-5">
            Researchers measure changes in chemical composition, antioxidant
            content, oxidation products, free fatty acids and other indicators
            of oil degradation.
          </p>

          <div className="my-12 space-y-6">
            {[
              {
                year: "2010",
                title: "Stability during deep frying",
                description:
                  "Research published in Food and Chemical Toxicology demonstrated that the tested olive oils resisted degradation during controlled frying conditions, with performance varying according to their composition.",
                url: "https://doi.org/10.1016/j.fct.2010.07.036",
              },
              {
                year: "2022",
                title: "Interactions between food and olive oil",
                description:
                  "A review in Trends in Food Science & Technology examined how the fatty acid profile and minor compounds of extra virgin olive oil influence heating stability and interactions with food.",
                url: "https://doi.org/10.1016/j.tifs.2022.02.022",
              },
              {
                year: "2024",
                title: "Temperature and antioxidant degradation",
                description:
                  "Experimental heating of different extra virgin olive oils showed greater chemical changes at 220°C than at 180°C, emphasizing the importance of controlled heat.",
                url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11545581/",
              },
              {
                year: "2025",
                title: "The complexity of smoke point",
                description:
                  "Analysis of virgin olive oil samples identified free fatty acid content as a major influence on smoke point, alongside other characteristics associated with lipid composition and stability.",
                url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12692607/",
              },
            ].map((study) => (
              <div key={study.year} className="border border-[#A77B35]/25 p-7">
                <p className={`${serif.className} text-4xl text-[#A77B35]`}>
                  {study.year}
                </p>

                <h3
                  className={`${serif.className} mt-3 text-3xl text-[#2B2622]`}
                >
                  {study.title}
                </h3>

                <p className="mt-4 text-base">{study.description}</p>

                <a
                  href={study.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm text-[#A77B35]"
                >
                  Read the Research
                  <ArrowUpRight size={15} />
                </a>
              </div>
            ))}
          </div>

          <div className="my-12 bg-[#EAE2D4] p-8">
            <SectionLabel>Interpreting Scientific Evidence</SectionLabel>

            <h3 className={`${serif.className} mb-5 text-3xl text-[#2B2622]`}>
              No single oil is ideal for every situation.
            </h3>

            <p className="text-base">
              Research outcomes depend on the selected oil, initial quality,
              experimental temperature, heating duration and analytical methods.
            </p>

            <p className="mt-4 text-base">
              Evidence supporting the use of olive oil in cooking should not be
              interpreted as evidence that it can be heated indefinitely or used
              at any temperature without degradation.
            </p>
          </div>
        </section>

        {/* ===================================== */}
        {/* 10 — PROFESSIONAL TECHNIQUE           */}
        {/* ===================================== */}

        <section id="technique" className="mt-24 scroll-mt-24">
          <SectionLabel>10 / The Chef&apos;s Technique</SectionLabel>

          <SectionTitle>Choose the oil. Control the heat.</SectionTitle>

          <p>
            A professional chef considers more than the maximum temperature an
            oil can tolerate.
          </p>

          <p className="mt-5">
            Flavor, ingredient characteristics, cooking duration, equipment and
            desired texture all contribute to the decision.
          </p>

          <div className="my-12 grid gap-6 sm:grid-cols-2">
            {cookingMethods.map((method) => (
              <div
                key={method.title}
                className="overflow-hidden border border-[#A77B35]/25"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={method.image}
                    alt={method.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 400px"
                    className="object-cover"
                  />
                </div>

                <div className="p-6">
                  <h3 className={`${serif.className} text-3xl text-[#2B2622]`}>
                    {method.title}
                  </h3>

                  <p className="mt-3 text-xs font-medium uppercase tracking-wider text-[#A77B35]">
                    {method.recommendation}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed">
                    {method.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <Subheading>Seven principles for cooking with oil</Subheading>

          <div className="mt-8 space-y-8">
            {techniques.map((item, index) => (
              <div
                key={item.title}
                className="flex gap-5 border-b border-[#A77B35]/20 pb-7"
              >
                <span
                  className={`${serif.className} shrink-0 text-4xl text-[#A77B35]`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3
                    className={`${serif.className} mb-3 text-3xl text-[#2B2622]`}
                  >
                    {item.title}
                  </h3>

                  <p className="text-base">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="my-12 border border-[#A77B35]/30 bg-[#EAE2D4] p-7">
            <AlertTriangle
              size={30}
              strokeWidth={1.5}
              className="mb-4 text-[#A77B35]"
            />

            <SectionLabel>A Note on Kitchen Safety</SectionLabel>

            <h3 className={`${serif.className} mb-4 text-3xl text-[#2B2622]`}>
              Moisture is not a fire-prevention system.
            </h3>

            <p className="text-base">
              Never assume that water inside food prevents cooking oil from
              overheating. Never add water to a pan of excessively hot oil or to
              an oil fire.
            </p>

            <p className="mt-4 text-base">
              If a grease fire starts, turn off the heat if it is safe to do so.
              For a small contained pan fire, slide a metal lid over the pan
              without moving it. If the fire cannot be safely contained,
              evacuate and contact emergency services.
            </p>
          </div>

          <ChefInsight
            title="Listen to the cooking environment."
            quote="Control the heat. Understand the ingredients."
          >
            <p>
              Cooking is a process of continuous observation and adjustment.
            </p>

            <p>
              The sound of escaping moisture, the appearance of the food, its
              aroma and the behavior of the oil provide valuable information
              about the cooking process.
            </p>

            <p>
              Combine these observations with appropriate temperature
              measurement and an understanding of the ingredients. The goal is
              not to push oil to its thermal limit, but to create the conditions
              that produce the desired culinary result.
            </p>
          </ChefInsight>
        </section>

        {/* ===================================== */}
        {/* 11 — MISCONCEPTIONS                   */}
        {/* ===================================== */}

        <section id="misconceptions" className="mt-24 scroll-mt-24">
          <SectionLabel>11 / Culinary Misconceptions</SectionLabel>

          <SectionTitle>Separating science from tradition.</SectionTitle>

          <div className="mt-8 space-y-6">
            {misconceptions.map((item) => (
              <div key={item.myth} className="border border-[#A77B35]/25 p-7">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#A77B35]">
                  The Misconception
                </p>

                <h3
                  className={`${serif.className} mt-3 text-3xl text-[#2B2622]`}
                >
                  {item.myth}
                </h3>

                <p className="mb-3 mt-6 text-[10px] uppercase tracking-[0.2em] text-[#527C58]">
                  The Scientific Explanation
                </p>

                <p className="text-base">{item.truth}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ===================================== */}
        {/* CONCLUSION                            */}
        {/* ===================================== */}

        <section className="mt-24 border-y border-[#A77B35]/25 py-16 text-center">
          <Flame
            size={38}
            strokeWidth={1.2}
            className="mx-auto mb-7 text-[#A77B35]"
          />

          <SectionLabel>The Flavor Lab Takeaway</SectionLabel>

          <h2
            className={`${serif.className} text-4xl leading-tight text-[#2B2622] md:text-5xl`}
          >
            Great cooking goes
            <span
              className={`${script.className} mt-3 block text-5xl text-[#A77B35] md:text-7xl`}
            >
              beyond the smoke point.
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-xl">
            Cooking is a dynamic thermodynamic process in which moisture,
            evaporation, heat transfer, ingredient composition and molecular
            stability continuously interact.
          </p>

          <p className="mx-auto mt-5 max-w-xl">
            Water released from ingredients influences local temperatures.
            Dissolved substances can modify boiling behavior. The changing
            availability of surface moisture determines, in part, when effective
            browning becomes possible.
          </p>

          <p className="mx-auto mt-5 max-w-xl">
            Meanwhile, the suitability of an oil depends on more than the
            temperature at which it begins producing visible smoke. Its
            composition, freshness, oxidative stability and exposure to heat all
            matter.
          </p>

          <p className="mx-auto mt-5 max-w-xl">
            Extra virgin olive oil can be an excellent culinary ingredient when
            selected thoughtfully and used under appropriately controlled
            cooking conditions.
          </p>

          <p
            className={`${serif.className} mt-10 text-3xl italic leading-snug text-[#A77B35] md:text-4xl`}
          >
            Science explains the process. Technique controls the outcome.
          </p>
        </section>

        {/* ===================================== */}
        {/* REFERENCES                            */}
        {/* ===================================== */}

        <section className="mt-16">
          <SectionLabel>Scientific References</SectionLabel>

          <h3 className={`${serif.className} mb-7 text-3xl text-[#2B2622]`}>
            Further Reading
          </h3>

          <div className="space-y-7 text-sm">
            {references.map((source) => (
              <div
                key={source.url}
                className="border-b border-[#A77B35]/20 pb-7"
              >
                <p className="font-medium text-[#2B2622]">{source.author}</p>

                <p className="mt-2 italic">{source.title}</p>

                <p className="mt-2 text-xs text-[#A77B35]">{source.journal}</p>

                <p className="mt-3 text-[#625C54]">{source.description}</p>

                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-[#A77B35]"
                >
                  Read the Publication
                  <ArrowUpRight size={15} />
                </a>
              </div>
            ))}

            <div className="border-b border-[#A77B35]/20 pb-7">
              <p className="font-medium text-[#2B2622]">Harold McGee</p>

              <p className="mt-2 italic">
                On Food and Cooking: The Science and Lore of the Kitchen.
              </p>

              <p className="mt-3">
                Revised edition, 2004. Further reading on cooking fats, food
                chemistry and heat transfer.
              </p>
            </div>
          </div>

          <p className="mt-8 text-xs italic leading-relaxed">
            Scientific illustrations in this article are educational models
            rather than original experimental measurements. Representative
            numerical values are provided to explain physical and chemical
            principles.
          </p>
        </section>
      </article>

      {/* ===================================== */}
      {/* RELATED ARTICLES                      */}
      {/* ===================================== */}

      <section className="border-t border-[#A77B35]/20 bg-[#EAE2D4]/50 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <SectionLabel>Continue Exploring</SectionLabel>

            <h2 className={`${serif.className} text-5xl text-[#2B2622]`}>
              More from the{" "}
              <span className={`${script.className} text-[#A77B35]`}>
                Flavor Lab.
              </span>
            </h2>
          </div>

          <div className="grid gap-10 md:grid-cols-2">
            {relatedArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/flavor-lab/${article.slug}`}
                className="group block"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <p className="mt-6 text-xs uppercase tracking-[0.2em] text-[#A77B35]">
                  {article.category}
                </p>

                <h3
                  className={`${serif.className} mt-3 text-3xl text-[#2B2622] transition-colors group-hover:text-[#A77B35]`}
                >
                  {article.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#625C54]">
                  {article.description}
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm text-[#A77B35]">
                  Read the Science
                  <ArrowUpRight
                    size={15}
                    className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/flavor-lab"
              className="inline-flex items-center gap-3 border border-[#A77B35] px-7 py-4 text-xs uppercase tracking-[0.15em] text-[#2B2622] transition-colors hover:bg-[#A77B35] hover:text-white"
            >
              <ArrowLeft size={16} />
              Back to the Flavor Lab
            </Link>
          </div>
        </div>
      </section>

      <LabCTA />
    </main>
  );
}
