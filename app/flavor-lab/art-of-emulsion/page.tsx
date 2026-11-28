import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import {
  Droplets,
  FlaskConical,
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  Clock,
  Flame,
  Thermometer,
  ChefHat,
  Users,
  AlertTriangle,
  Check,
} from "lucide-react";

import { serif, script } from "@/lib/fonts";
import LabCTA from "@/components/flavor-lab/LabCTA";

export const metadata: Metadata = {
  title: "The Art of Emulsion | Xena's Flavor Lab",

  description:
    "Explore the science behind emulsions, mayonnaise, hollandaise and lemon butter. Learn how fat, water, temperature and emulsifiers create silky sauces.",

  alternates: {
    canonical: "https://www.xenasflavorlab.com/flavor-lab/art-of-emulsion",
  },

  openGraph: {
    title: "The Art of Emulsion — Bringing Opposites Together",
    description:
      "The delicate science behind silky sauces and extraordinary textures.",
    type: "article",
    url: "https://www.xenasflavorlab.com/flavor-lab/art-of-emulsion",
    images: [
      {
        url: "https://www.xenasflavorlab.com/images/flavor-lab/emulsion.jpg",
        alt: "A silky emulsified butter sauce",
      },
    ],
  },
};

const contents = [
  ["question", "Why oil and water separate"],
  ["science", "The science of emulsions"],
  ["emulsifiers", "The role of emulsifiers"],
  ["factors", "Four controlling factors"],
  ["examples", "Emulsions in the kitchen"],
  ["lemon-butter", "The science of lemon butter"],
  ["recipe", "Classic lemon butter recipe"],
  ["troubleshooting", "Why emulsions break"],
  ["misconceptions", "Common misconceptions"],
];

const factors = [
  {
    icon: Thermometer,
    title: "Temperature",
    description:
      "Temperature influences fat melting, viscosity and emulsion stability. Excessive heat can destabilize delicate butter sauces and coagulate egg proteins in yolk-based sauces.",
  },
  {
    icon: Droplets,
    title: "Phase Ratio",
    description:
      "The balance between fat and the aqueous phase influences texture and stability. Introducing more fat than the system can accommodate may cause separation.",
  },
  {
    icon: FlaskConical,
    title: "Emulsifiers",
    description:
      "Surface-active molecules help stabilize the interface between fat and water, reducing the tendency of dispersed droplets to merge.",
  },
  {
    icon: Clock,
    title: "Agitation & Timing",
    description:
      "Whisking or blending breaks fat into smaller droplets. Gradual incorporation allows the dispersed phase to develop without overwhelming the system.",
  },
];

const examples = [
  {
    title: "Mayonnaise",
    category: "Egg Yolk-Stabilized",
    image: "/images/flavor-lab/mayonnaise.jpg",
    description:
      "An oil-in-water emulsion stabilized by surface-active compounds in egg yolk, including phospholipids and proteins.",
    application: "Sandwiches, dressings, aioli and cold sauces.",
  },
  {
    title: "Hollandaise",
    category: "Warm Butter Emulsion",
    image: "/images/flavor-lab/hollandaise.jpg",
    description:
      "A warm emulsion of butterfat dispersed in an aqueous phase containing egg yolks and acid. Gentle temperature control is essential.",
    application: "Eggs Benedict, asparagus, fish and vegetables.",
  },
  {
    title: "Lemon Butter",
    category: "Butter-Mounted Sauce",
    image: "/images/flavor-lab/lemon-butter.jpg",
    description:
      "A delicate sauce created by gradually incorporating butter into a warm lemon-based reduction without added egg yolk.",
    application: "Seafood, chicken, fish and roasted vegetables.",
  },
  {
    title: "Vinaigrette",
    category: "Typically Temporary Emulsion",
    image: "/images/flavor-lab/vinaigrette.jpg",
    description:
      "A dispersion of oil and vinegar that may separate over time. Mustard and other stabilizing ingredients can improve its stability.",
    application: "Salads, vegetables and cold preparations.",
  },
];

const ingredients = [
  { amount: "120 g", name: "Cold unsalted butter, cubed" },
  { amount: "2 tbsp", name: "Fresh lemon juice" },
  { amount: "3 tbsp", name: "Dry white wine or water" },
  { amount: "1 tbsp", name: "Finely minced shallot (optional)" },
  { amount: "To taste", name: "Fine sea salt" },
  { amount: "To taste", name: "Freshly ground white pepper" },
  { amount: "Optional", name: "Fresh lemon zest" },
];

const recipeSteps = [
  {
    title: "Prepare the reduction",
    description:
      "Combine the lemon juice, white wine and minced shallot in a small saucepan. Simmer gently until approximately two tablespoons of liquid remain.",
    science:
      "Reduction concentrates acidity and aromatic compounds while retaining the aqueous phase needed for emulsification.",
  },
  {
    title: "Reduce the temperature",
    description:
      "Turn the heat to its lowest setting or temporarily remove the saucepan from the heat. The reduction should remain warm but should not boil.",
    science:
      "Controlling temperature limits excessive water evaporation and helps prevent rapid separation of melted butterfat.",
  },
  {
    title: "Gradually incorporate the butter",
    description:
      "Add the cold butter a few cubes at a time while whisking continuously. Allow each addition to become incorporated before introducing more butter.",
    science:
      "Whisking disperses butterfat into small droplets throughout the aqueous phase. Gradual addition helps maintain the developing emulsion.",
  },
  {
    title: "Control the consistency",
    description:
      "Continue whisking until the sauce becomes smooth and glossy. If the pan becomes too cool, briefly return it to gentle heat. If the sauce becomes too thick or oily, whisk in a small amount of water.",
    science:
      "Maintaining sufficient water and an appropriate temperature helps support the continuous phase of the emulsion.",
  },
  {
    title: "Season and serve",
    description:
      "Remove from the heat. Adjust with salt, white pepper and optional lemon zest. Strain if a refined texture is desired and serve promptly.",
    science:
      "Finishing away from direct heat helps preserve the emulsion and the fresh aromatic character of the lemon.",
  },
];

const troubleshooting = [
  {
    problem: "The sauce becomes oily",
    cause:
      "Fat droplets have merged and begun separating from the aqueous phase.",
    solution:
      "Remove from the heat. Place a tablespoon of cool water in a clean saucepan and gradually whisk the broken sauce into it.",
  },
  {
    problem: "The sauce becomes too thick",
    cause:
      "The proportion of dispersed fat may be high, or too much water may have evaporated.",
    solution:
      "Whisk in a teaspoon of warm water at a time until the desired consistency returns.",
  },
  {
    problem: "The butter separates during cooking",
    cause:
      "Excessive heat, rapid butter addition or insufficient aqueous liquid may have destabilized the emulsion.",
    solution:
      "Reduce the temperature, restore a small amount of water if necessary and whisk gently.",
  },
  {
    problem: "The sauce separates before service",
    cause:
      "Prolonged holding, temperature changes and droplet coalescence can reduce stability.",
    solution:
      "Prepare delicate butter sauces close to service. Keep them gently warm for brief periods and follow applicable food-safety requirements.",
  },
];

const misconceptions = [
  {
    myth: "Oil and water dissolve into each other.",
    truth:
      "An emulsion is a dispersion, not a true molecular solution. One liquid exists as small droplets distributed throughout another liquid.",
  },
  {
    myth: "Every emulsion requires egg yolk.",
    truth:
      "Egg yolk is an effective emulsifying ingredient, but mustard, milk proteins and other surface-active substances can also stabilize emulsions. Mechanical agitation alone can produce temporary emulsions.",
  },
  {
    myth: "Melted butter is the same as emulsified butter sauce.",
    truth:
      "Simply melting butter does not guarantee a stable sauce. Butter mounting involves managing fat dispersion, water content and temperature.",
  },
  {
    myth: "More heat makes a sauce emulsify faster.",
    truth:
      "Heat can assist melting, but excessive heat can destabilize emulsions through water loss, changes in viscosity and, in egg-based sauces, protein coagulation.",
  },
  {
    myth: "A broken emulsion cannot be repaired.",
    truth:
      "Many broken emulsions can be rebuilt by gradually incorporating them into a suitable fresh aqueous phase or emulsifying base. Severely overheated or coagulated sauces may not recover completely.",
  },
];

const relatedArticles = [
  {
    title: "The Maillard Reaction",
    category: "Culinary Chemistry",
    image: "/images/flavor-lab/maillard.jpg",
    slug: "maillard-reaction",
    description:
      "Discover how browning transforms ingredients into complex flavors and aromas.",
  },
  {
    title: "Timing Is Everything",
    category: "Flavor & Aroma",
    image: "/images/flavor-lab/herbs.jpg",
    slug: "science-of-herbs",
    description:
      "Explore how temperature and timing influence the aromatic compounds in culinary herbs.",
  },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-5 text-xs uppercase tracking-[0.25em] text-[#A77B35]">
      {children}
    </p>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className={`${serif.className} mb-7 text-4xl font-medium leading-tight text-[#2B2622] md:text-5xl`}
    >
      {children}
    </h2>
  );
}

function EmulsionDiagram() {
  const droplets = [
    [220, 45, 11],
    [260, 38, 13],
    [305, 50, 10],
    [345, 35, 8],
    [240, 85, 12],
    [285, 90, 9],
    [330, 85, 14],
    [215, 125, 9],
    [260, 135, 13],
    [305, 130, 11],
    [350, 130, 8],
    [235, 165, 11],
    [285, 165, 10],
    [330, 165, 12],
  ];

  return (
    <figure className="my-12 overflow-hidden border border-[#A77B35]/30">
      <div className="bg-[#EAE2D4] px-6 py-6 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-[#A77B35]">
          Flavor Lab / Scientific Illustration
        </p>

        <h3 className={`${serif.className} mt-3 text-3xl text-[#2B2622]`}>
          From Separation to Emulsion
        </h3>
      </div>

      <div className="p-5 md:p-10">
        <svg
          viewBox="0 0 380 240"
          className="h-auto w-full"
          role="img"
          aria-labelledby="emulsion-title emulsion-desc"
        >
          <title id="emulsion-title">Oil-in-water emulsion</title>

          <desc id="emulsion-desc">
            Oil and water initially form separate layers. After emulsification,
            small oil droplets are dispersed throughout a continuous water
            phase.
          </desc>

          {/* Separated water phase */}

          <rect
            x="10"
            y="15"
            width="150"
            height="170"
            rx="4"
            fill="#C5DDE3"
            stroke="#91B2BF"
          />

          {/* Separated oil phase */}

          <path
            d="M10 19 Q10 15 14 15
               H156 Q160 15 160 19
               V90 H10 Z"
            fill="#DDBA62"
          />

          <text x="85" y="55" textAnchor="middle" fontSize="14" fill="#735718">
            Oil
          </text>

          <text x="85" y="140" textAnchor="middle" fontSize="14" fill="#315E73">
            Water
          </text>

          {/* Direction arrow */}

          <path
            d="M169 100 H191
               M184 93 L191 100 L184 107"
            stroke="#A77B35"
            strokeWidth="2"
            fill="none"
          />

          {/* Continuous water phase */}

          <rect
            x="200"
            y="15"
            width="170"
            height="170"
            rx="4"
            fill="#C5DDE3"
            stroke="#91B2BF"
          />

          {/* Dispersed oil droplets */}

          {droplets.map(([x, y, r], index) => (
            <circle
              key={index}
              cx={x}
              cy={y}
              r={r}
              fill="#DDBA62"
              stroke="#A77B35"
              strokeWidth="0.8"
            />
          ))}

          <text
            x="85"
            y="208"
            textAnchor="middle"
            fontSize="13"
            fontWeight="500"
            fill="#2B2622"
          >
            Separated phases
          </text>

          <text
            x="285"
            y="208"
            textAnchor="middle"
            fontSize="13"
            fontWeight="500"
            fill="#2B2622"
          >
            Oil-in-water emulsion
          </text>

          <text x="85" y="226" textAnchor="middle" fontSize="10" fill="#625C54">
            Two distinct liquid layers
          </text>

          <text
            x="285"
            y="226"
            textAnchor="middle"
            fontSize="10"
            fill="#625C54"
          >
            Dispersed fat droplets
          </text>
        </svg>

        <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded-full bg-[#DDBA62]" />
            Fat phase
          </div>

          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded-full bg-[#C5DDE3]" />
            Water phase
          </div>
        </div>
      </div>

      <figcaption className="border-t border-[#A77B35]/20 px-6 py-4 text-center text-xs leading-relaxed">
        Figure 1. Simplified conceptual illustration of an oil-in-water
        emulsion. Droplet sizes and proportions are illustrative and are not
        drawn to scale.
      </figcaption>
    </figure>
  );
}

function EmulsifierDiagram() {
  return (
    <figure className="my-12 overflow-hidden border border-[#A77B35]/30">
      <div className="bg-[#EAE2D4] px-6 py-6 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-[#A77B35]">
          Flavor Lab / Molecular Illustration
        </p>

        <h3 className={`${serif.className} mt-3 text-3xl text-[#2B2622]`}>
          How Emulsifiers Work
        </h3>
      </div>

      <div className="p-6 md:p-10">
        <svg
          viewBox="0 0 400 320"
          className="h-auto w-full"
          role="img"
          aria-label="A fat droplet surrounded by emulsifier molecules with water-loving heads facing outward and fat-loving tails facing inward."
        >
          <rect
            x="5"
            y="5"
            width="390"
            height="310"
            rx="4"
            fill="#C5DDE3"
            fillOpacity="0.6"
          />

          <circle cx="200" cy="160" r="78" fill="#DDBA62" stroke="#A77B35" />

          {/* Emulsifier molecules */}

          {Array.from({ length: 24 }, (_, index) => {
            const angle = (index * 360) / 24;

            return (
              <g key={index} transform={`rotate(${angle} 200 160)`}>
                <path
                  d="M196 72 L194 84 L198 97
                     M204 72 L206 84 L202 97"
                  stroke="#A77B35"
                  strokeWidth="2"
                  fill="none"
                />

                <circle
                  cx="200"
                  cy="67"
                  r="6"
                  fill="#527C58"
                  stroke="#34583A"
                  strokeWidth="0.8"
                />
              </g>
            );
          })}

          <text
            x="200"
            y="156"
            textAnchor="middle"
            fontSize="16"
            fontWeight="500"
            fill="#735718"
          >
            Fat droplet
          </text>

          <text
            x="200"
            y="176"
            textAnchor="middle"
            fontSize="11"
            fill="#735718"
          >
            Dispersed phase
          </text>

          <text x="20" y="28" fontSize="12" fill="#315E73">
            Continuous water phase
          </text>
        </svg>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="border border-[#A77B35]/20 p-5">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-4 w-4 rounded-full bg-[#527C58]" />

              <strong className="text-sm text-[#2B2622]">
                Hydrophilic Head
              </strong>
            </div>

            <p className="text-sm">
              The water-attracting region interacts with the surrounding aqueous
              phase.
            </p>
          </div>

          <div className="border border-[#A77B35]/20 p-5">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-1 w-5 bg-[#A77B35]" />

              <strong className="text-sm text-[#2B2622]">
                Hydrophobic Tails
              </strong>
            </div>

            <p className="text-sm">
              The fat-compatible regions associate with the dispersed oil
              droplet.
            </p>
          </div>
        </div>
      </div>

      <figcaption className="border-t border-[#A77B35]/20 px-6 py-4 text-center text-xs">
        Figure 2. Simplified representation of phospholipid-like emulsifiers at
        an oil-water interface. Actual molecular structures and stabilization
        mechanisms vary.
      </figcaption>
    </figure>
  );
}

export default function ArtOfEmulsionPage() {
  return (
    <main className="bg-[#F4EFE5]">
      {/* ===================================== */}
      {/* ARTICLE HERO                          */}
      {/* ===================================== */}

      <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden bg-[#181916] px-6 py-28">
        <Image
          src="/images/flavor-lab/emulsion.jpg"
          alt="A silky golden emulsified sauce being whisked"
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

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <div className="mb-8 flex items-center justify-center gap-5">
            <span className="h-px w-16 bg-[#C5A36B]" />

            <Droplets size={36} strokeWidth={1.2} className="text-[#C5A36B]" />

            <span className="h-px w-16 bg-[#C5A36B]" />
          </div>

          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-[#C5A36B]">
            Texture & Structure / 003
          </p>

          <h1
            className={`${serif.className} text-5xl font-medium leading-tight text-[#F4EFE5] md:text-8xl`}
          >
            The Art of Emulsion.
          </h1>

          <p
            className={`${script.className} mt-4 text-4xl text-[#C5A36B] md:text-7xl`}
          >
            Bringing opposites together.
          </p>

          <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
            Discover the delicate science behind silky sauces, creamy textures
            and the union of fat and water.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-xs uppercase tracking-wider text-white/60">
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-[#C5A36B]" />7 min read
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
      {/* ARTICLE CONTENT                       */}
      {/* ===================================== */}

      <article
        id="article"
        className="mx-auto max-w-4xl scroll-mt-20 px-6 py-20 text-base leading-[1.9] text-[#625C54] md:px-12 md:py-28 md:text-lg"
      >
        {/* Table of contents */}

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

          <SectionTitle>How do oil and water come together?</SectionTitle>

          <p>
            Pour olive oil into a glass of water and observe what happens. The
            two liquids form separate layers. Even after vigorous stirring, they
            eventually begin to separate again.
          </p>

          <p className="mt-5">
            Yet mayonnaise, hollandaise and many refined restaurant sauces
            appear remarkably smooth and uniform.
          </p>

          <p className="mt-5">
            How can ingredients that naturally resist mixing become a silky,
            cohesive preparation? The answer lies in the physical chemistry of
            <strong className="text-[#2B2622]"> emulsions.</strong>
          </p>

          <blockquote className="my-12 border-l-2 border-[#A77B35] pl-7">
            <p
              className={`${serif.className} text-3xl italic leading-snug text-[#2B2622] md:text-4xl`}
            >
              A sauce is more than a combination of ingredients. It is a
              carefully constructed physical structure.
            </p>

            <cite className="mt-4 block text-xs not-italic uppercase tracking-[0.2em] text-[#A77B35]">
              Xena&apos;s Flavor Lab
            </cite>
          </blockquote>
        </section>

        {/* ===================================== */}
        {/* 02 — THE SCIENCE                      */}
        {/* ===================================== */}

        <section id="science" className="mt-24 scroll-mt-24">
          <SectionLabel>02 / The Science</SectionLabel>

          <SectionTitle>The invisible architecture of a sauce.</SectionTitle>

          <p>
            Water molecules are polar, while the molecules that make up most
            culinary fats are largely nonpolar. These differences make oil and
            water poorly miscible.
          </p>

          <p className="mt-5">
            An emulsion is a dispersion of one liquid throughout another liquid
            with which it does not normally mix.
          </p>

          <p className="mt-5">
            Through whisking, blending or other forms of mechanical agitation,
            one liquid can be broken into small droplets and distributed
            throughout the other.
          </p>

          <EmulsionDiagram />

          <h3 className={`${serif.className} mb-5 text-3xl text-[#2B2622]`}>
            Understanding the two phases
          </h3>

          <div className="my-8 grid gap-5 sm:grid-cols-2">
            <div className="border border-[#A77B35]/25 p-6">
              <Droplets size={30} className="mb-4 text-[#A77B35]" />

              <h4 className={`${serif.className} text-2xl text-[#2B2622]`}>
                Dispersed Phase
              </h4>

              <p className="mt-3 text-sm leading-relaxed">
                The liquid distributed as small droplets throughout the
                surrounding liquid.
              </p>
            </div>

            <div className="border border-[#A77B35]/25 p-6">
              <FlaskConical size={30} className="mb-4 text-[#A77B35]" />

              <h4 className={`${serif.className} text-2xl text-[#2B2622]`}>
                Continuous Phase
              </h4>

              <p className="mt-3 text-sm leading-relaxed">
                The surrounding liquid in which the dispersed droplets are
                distributed.
              </p>
            </div>
          </div>

          <h3 className={`${serif.className} mb-5 text-3xl text-[#2B2622]`}>
            Two major types of emulsion
          </h3>

          <div className="space-y-6">
            <div className="border-b border-[#A77B35]/20 pb-6">
              <h4 className={`${serif.className} text-2xl text-[#2B2622]`}>
                Oil-in-Water (O/W)
              </h4>

              <p className="mt-3">
                Fat droplets are dispersed throughout a continuous aqueous
                phase. Mayonnaise, milk and many emulsified sauces are examples.
              </p>
            </div>

            <div className="border-b border-[#A77B35]/20 pb-6">
              <h4 className={`${serif.className} text-2xl text-[#2B2622]`}>
                Water-in-Oil (W/O)
              </h4>

              <p className="mt-3">
                Water droplets are dispersed throughout a continuous fat phase.
                Conventional butter is a familiar culinary example.
              </p>
            </div>
          </div>

          <p className="mt-6">
            The arrangement of these phases influences texture, mouthfeel,
            appearance and the physical behavior of the finished preparation.
          </p>
        </section>

        {/* ===================================== */}
        {/* 03 — EMULSIFIERS                      */}
        {/* ===================================== */}

        <section id="emulsifiers" className="mt-24 scroll-mt-24">
          <SectionLabel>03 / Molecular Interactions</SectionLabel>

          <SectionTitle>The bridge between fat and water.</SectionTitle>

          <p>
            Creating small droplets is only part of the challenge. The next
            challenge is preventing those droplets from merging back together.
          </p>

          <p className="mt-5">
            Emulsifiers are surface-active substances that interact with the
            interface between oil and water. Many possess both hydrophilic and
            hydrophobic regions.
          </p>

          <p className="mt-5">
            By accumulating at the interface, they can reduce interfacial
            tension and help form protective barriers around dispersed droplets.
          </p>

          <EmulsifierDiagram />

          <h3 className={`${serif.className} mb-5 text-3xl text-[#2B2622]`}>
            Emulsifying ingredients in the kitchen
          </h3>

          <div className="overflow-x-auto border border-[#A77B35]/25">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead className="bg-[#2B2622] text-[#C5A36B]">
                <tr>
                  <th scope="col" className="p-5 font-medium">
                    Ingredient
                  </th>
                  <th scope="col" className="p-5 font-medium">
                    Stabilizing components
                  </th>
                  <th scope="col" className="p-5 font-medium">
                    Application
                  </th>
                </tr>
              </thead>

              <tbody>
                {[
                  [
                    "Egg yolk",
                    "Phospholipids and proteins",
                    "Mayonnaise, hollandaise",
                  ],
                  ["Mustard", "Proteins and polysaccharides", "Vinaigrette"],
                  [
                    "Milk",
                    "Milk proteins and phospholipids",
                    "Dairy emulsions",
                  ],
                  [
                    "Butter",
                    "Residual milk proteins and phospholipids",
                    "Mounted butter sauces",
                  ],
                ].map(([ingredient, component, application], index) => (
                  <tr
                    key={ingredient}
                    className={`border-b border-[#A77B35]/15 ${
                      index % 2 === 0 ? "bg-[#EAE2D4]/40" : ""
                    }`}
                  >
                    <th scope="row" className="p-5 font-medium text-[#2B2622]">
                      {ingredient}
                    </th>

                    <td className="p-5">{component}</td>

                    <td className="p-5">{application}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 bg-[#EAE2D4] p-7">
            <div className="mb-4 flex items-center gap-3">
              <FlaskConical size={24} className="text-[#A77B35]" />

              <span className="text-xs uppercase tracking-[0.2em] text-[#A77B35]">
                A Scientific Note
              </span>
            </div>

            <p className="text-base">
              Most culinary emulsions are not thermodynamically stable.
              Emulsifiers and other stabilizing mechanisms slow down separation
              rather than making it fundamentally impossible.
            </p>
          </div>
        </section>

        {/* ===================================== */}
        {/* 04 — CONTROLLING FACTORS              */}
        {/* ===================================== */}

        <section id="factors" className="mt-24 scroll-mt-24">
          <SectionLabel>04 / The Variables</SectionLabel>

          <SectionTitle>Four factors that determine stability.</SectionTitle>

          <p>
            Successful emulsification depends on more than simply whisking
            ingredients together. A chef must manage the physical conditions
            that influence droplet formation and stability.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {factors.map((factor) => {
              const Icon = factor.icon;

              return (
                <div
                  key={factor.title}
                  className="border border-[#A77B35]/25 p-7"
                >
                  <Icon
                    size={32}
                    strokeWidth={1.3}
                    className="mb-5 text-[#A77B35]"
                  />

                  <h3 className={`${serif.className} text-3xl text-[#2B2622]`}>
                    {factor.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed">
                    {factor.description}
                  </p>
                </div>
              );
            })}
          </div>

          <h3
            className={`${serif.className} mt-12 mb-5 text-3xl text-[#2B2622]`}
          >
            Why droplet size matters
          </h3>

          <p>
            Smaller droplets generally reduce the rate of gravitational
            separation and can contribute to a smoother sensory experience.
          </p>

          <p className="mt-5">
            However, creating smaller droplets also increases the total
            interfacial area that must be stabilized. Whisking alone is
            therefore not always sufficient to create a long-lasting emulsion.
          </p>
        </section>

        {/* ===================================== */}
        {/* 05 — CULINARY EXAMPLES                */}
        {/* ===================================== */}

        <section id="examples" className="mt-24 scroll-mt-24">
          <SectionLabel>05 / Culinary Applications</SectionLabel>

          <SectionTitle>Four expressions of emulsion.</SectionTitle>

          <p>
            From cold dressings to delicate warm sauces, emulsification is one
            of the most versatile techniques in professional cooking.
          </p>

          <div className="my-12 grid gap-7 sm:grid-cols-2">
            {examples.map((example) => (
              <div key={example.title} className="border border-[#A77B35]/25">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={example.image}
                    alt={example.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 400px"
                    className="object-cover"
                  />
                </div>

                <div className="p-6">
                  <p className="text-xs uppercase tracking-[0.15em] text-[#A77B35]">
                    {example.category}
                  </p>

                  <h3
                    className={`${serif.className} mt-3 text-3xl text-[#2B2622]`}
                  >
                    {example.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed">
                    {example.description}
                  </p>

                  <div className="mt-6 border-t border-[#A77B35]/20 pt-4 text-sm">
                    <strong className="text-[#2B2622]">
                      Culinary applications
                    </strong>

                    <p className="mt-2">{example.application}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===================================== */}
        {/* 06 — THE SCIENCE OF LEMON BUTTER      */}
        {/* ===================================== */}

        <section id="lemon-butter" className="mt-24 scroll-mt-24">
          <SectionLabel>06 / The Science of Lemon Butter</SectionLabel>

          <SectionTitle>Butter is already an emulsion.</SectionTitle>

          <p>
            Butter is not simply a block of pure fat. Conventional butter
            typically contains around 80–82 percent milkfat, approximately 16–18
            percent water and small quantities of other milk components.
          </p>

          <p className="mt-5">
            In its original structure, butter contains water droplets
            distributed throughout a continuous fat phase.
          </p>

          <p className="mt-5">
            When butter is gradually incorporated into a warm lemon-based
            reduction, the chef can create a new emulsion in which butterfat is
            dispersed throughout a continuous aqueous phase.
          </p>

          {/* Phase transformation */}

          <figure className="my-12 overflow-hidden border border-[#A77B35]/30">
            <div className="bg-[#EAE2D4] px-6 py-6 text-center">
              <p className="text-xs uppercase tracking-[0.2em] text-[#A77B35]">
                Flavor Lab / Structural Transformation
              </p>

              <h3 className={`${serif.className} mt-3 text-3xl text-[#2B2622]`}>
                From Butter to Butter Sauce
              </h3>
            </div>

            <div className="p-6 md:p-10">
              <div className="grid grid-cols-2 gap-5">
                <div className="text-center">
                  <svg
                    viewBox="0 0 160 160"
                    className="w-full"
                    role="img"
                    aria-label="Water droplets dispersed in a continuous fat phase"
                  >
                    <rect
                      x="5"
                      y="5"
                      width="150"
                      height="150"
                      rx="4"
                      fill="#DDBA62"
                    />

                    {[
                      [30, 30, 7],
                      [80, 35, 9],
                      [125, 25, 6],
                      [50, 80, 10],
                      [115, 80, 8],
                      [25, 125, 7],
                      [80, 120, 9],
                      [130, 130, 7],
                    ].map(([x, y, r], index) => (
                      <circle
                        key={index}
                        cx={x}
                        cy={y}
                        r={r}
                        fill="#C5DDE3"
                        stroke="#91B2BF"
                      />
                    ))}
                  </svg>

                  <h4
                    className={`${serif.className} mt-4 text-2xl text-[#2B2622]`}
                  >
                    Butter
                  </h4>

                  <p className="mt-2 text-xs">Water-in-oil</p>
                </div>

                <div className="text-center">
                  <svg
                    viewBox="0 0 160 160"
                    className="w-full"
                    role="img"
                    aria-label="Fat droplets dispersed in a continuous water phase"
                  >
                    <rect
                      x="5"
                      y="5"
                      width="150"
                      height="150"
                      rx="4"
                      fill="#C5DDE3"
                    />

                    {[
                      [25, 25, 13],
                      [65, 25, 14],
                      [110, 25, 13],
                      [40, 65, 16],
                      [85, 65, 13],
                      [130, 65, 12],
                      [25, 110, 12],
                      [65, 110, 15],
                      [110, 115, 16],
                      [140, 140, 9],
                    ].map(([x, y, r], index) => (
                      <circle
                        key={index}
                        cx={x}
                        cy={y}
                        r={r}
                        fill="#DDBA62"
                        stroke="#A77B35"
                      />
                    ))}
                  </svg>

                  <h4
                    className={`${serif.className} mt-4 text-2xl text-[#2B2622]`}
                  >
                    Butter Sauce
                  </h4>

                  <p className="mt-2 text-xs">Oil-in-water</p>
                </div>
              </div>

              <div className="my-7 flex justify-center">
                <ArrowDown size={24} className="text-[#A77B35]" />
              </div>

              <div className="bg-[#2B2622] p-6 text-center">
                <p className={`${serif.className} text-2xl text-[#C5A36B]`}>
                  A New Physical Structure
                </p>

                <p className="mt-3 text-sm text-[#F4EFE5]">
                  Water · Gentle Heat · Agitation · Butter
                </p>
              </div>
            </div>

            <figcaption className="border-t border-[#A77B35]/20 px-6 py-4 text-center text-xs">
              Figure 3. Conceptual comparison of conventional butter and a
              successfully formed oil-in-water butter sauce. Phase proportions
              are not to scale.
            </figcaption>
          </figure>

          <h3 className={`${serif.className} mb-5 text-3xl text-[#2B2622]`}>
            Why lemon juice matters
          </h3>

          <p>
            Lemon juice provides acidity, aromatic character and water. Its
            acidity balances the richness of butter, while its water contributes
            to the continuous phase of the developing sauce.
          </p>

          <p className="mt-5">
            Lemon juice itself is not the primary emulsifier. The stability of
            the sauce depends on mechanical dispersion, butter composition,
            temperature and the availability of sufficient aqueous liquid.
          </p>

          <div className="my-12 bg-[#181916] p-8 md:p-12">
            <ChefHat
              size={36}
              strokeWidth={1.3}
              className="mb-5 text-[#C5A36B]"
            />

            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-[#C5A36B]">
              The Chef&apos;s Insight
            </p>

            <h3 className={`${serif.className} mb-5 text-4xl text-[#F4EFE5]`}>
              Mount the butter. Do not simply melt it.
            </h3>

            <p className="text-base leading-relaxed text-[#BEBAB1]">
              The French technique of monter au beurre involves gradually
              incorporating butter into a liquid or sauce to develop richness,
              gloss and a refined texture.
            </p>

            <p className="mt-5 text-base leading-relaxed text-[#BEBAB1]">
              The objective is not merely to add fat. It is to control how that
              fat becomes distributed throughout the sauce.
            </p>

            <p
              className={`${serif.className} mt-8 text-3xl italic text-[#C5A36B]`}
            >
              The difference between greasy and silky is structure.
            </p>
          </div>
        </section>

        {/* ===================================== */}
        {/* 07 — LEMON BUTTER RECIPE              */}
        {/* ===================================== */}

        <section id="recipe" className="mt-24 scroll-mt-24">
          <SectionLabel>07 / From Science to Practice</SectionLabel>

          <SectionTitle>Classic lemon butter sauce.</SectionTitle>

          <p>
            A beurre blanc-inspired lemon butter sauce provides an excellent
            opportunity to apply the principles of emulsification in a
            professional culinary preparation.
          </p>

          <div className="my-10 overflow-hidden border border-[#A77B35]/30">
            {/* Recipe photograph */}

            <div className="relative aspect-[16/10]">
              <Image
                src="/images/flavor-lab/lemon-butter-fish.jpg"
                alt="Pan-seared fish served with silky lemon butter sauce"
                fill
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-cover"
              />
            </div>

            {/* Recipe heading */}

            <div className="bg-[#181916] p-7 text-center md:p-10">
              <ChefHat size={32} className="mx-auto mb-4 text-[#C5A36B]" />

              <p className="text-xs uppercase tracking-[0.2em] text-[#C5A36B]">
                The Flavor Lab Recipe / 001
              </p>

              <h3
                className={`${serif.className} mt-4 text-4xl text-[#F4EFE5] md:text-5xl`}
              >
                Lemon Butter Sauce
              </h3>

              <p className={`${script.className} mt-3 text-3xl text-[#C5A36B]`}>
                Beurre au citron.
              </p>

              <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-[#BEBAB1]">
                Silky, bright and delicately balanced. An expression of
                controlled heat and careful emulsification.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-3 border-t border-[#C5A36B]/25 pt-7">
                <div>
                  <Clock size={22} className="mx-auto mb-3 text-[#C5A36B]" />

                  <p className="text-[10px] uppercase tracking-wider text-[#BEBAB1]">
                    Total Time
                  </p>

                  <p className="mt-1 text-sm text-[#F4EFE5]">15 min</p>
                </div>

                <div>
                  <Users size={22} className="mx-auto mb-3 text-[#C5A36B]" />

                  <p className="text-[10px] uppercase tracking-wider text-[#BEBAB1]">
                    Servings
                  </p>

                  <p className="mt-1 text-sm text-[#F4EFE5]">4</p>
                </div>

                <div>
                  <ChefHat size={22} className="mx-auto mb-3 text-[#C5A36B]" />

                  <p className="text-[10px] uppercase tracking-wider text-[#BEBAB1]">
                    Difficulty
                  </p>

                  <p className="mt-1 text-sm text-[#F4EFE5]">Intermediate</p>
                </div>
              </div>
            </div>

            {/* Ingredients */}

            <div className="p-6 md:p-10">
              <SectionLabel>The Ingredients</SectionLabel>

              <h3 className={`${serif.className} mb-7 text-3xl text-[#2B2622]`}>
                What you will need
              </h3>

              <ul className="divide-y divide-[#A77B35]/20">
                {ingredients.map((ingredient) => (
                  <li
                    key={ingredient.name}
                    className="flex items-start gap-4 py-4 text-sm"
                  >
                    <span className="w-24 shrink-0 font-medium text-[#A77B35]">
                      {ingredient.amount}
                    </span>

                    <span className="text-[#2B2622]">{ingredient.name}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 bg-[#EAE2D4] p-5 text-sm">
                <strong className="text-[#2B2622]">Equipment</strong>

                <p className="mt-2">
                  Small saucepan, whisk, measuring spoons and an optional
                  fine-mesh strainer.
                </p>
              </div>

              {/* Method */}

              <div className="mt-12">
                <SectionLabel>The Method</SectionLabel>

                <h3
                  className={`${serif.className} mb-8 text-3xl text-[#2B2622]`}
                >
                  Technique meets chemistry.
                </h3>

                <div className="space-y-9">
                  {recipeSteps.map((step, index) => (
                    <div
                      key={step.title}
                      className="border-b border-[#A77B35]/20 pb-8"
                    >
                      <div className="flex gap-4">
                        <span
                          className={`${serif.className} shrink-0 text-4xl text-[#A77B35]`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <div>
                          <h4
                            className={`${serif.className} mb-3 text-2xl text-[#2B2622] md:text-3xl`}
                          >
                            {step.title}
                          </h4>

                          <p className="text-base">{step.description}</p>
                        </div>
                      </div>

                      {/* Scientific explanation */}

                      <div className="mt-5 border-l-2 border-[#A77B35] bg-[#EAE2D4]/60 p-5">
                        <div className="mb-3 flex items-center gap-2">
                          <FlaskConical size={18} className="text-[#A77B35]" />

                          <span className="text-[10px] uppercase tracking-[0.2em] text-[#A77B35]">
                            The Science Behind This Step
                          </span>
                        </div>

                        <p className="text-sm leading-relaxed">
                          {step.science}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Important temperature note */}

              <div className="mt-10 flex items-start gap-4 border border-[#A77B35]/40 bg-[#EAE2D4] p-6">
                <AlertTriangle
                  size={24}
                  className="mt-1 shrink-0 text-[#A77B35]"
                />

                <div>
                  <h4 className={`${serif.className} text-2xl text-[#2B2622]`}>
                    Temperature is critical.
                  </h4>

                  <p className="mt-3 text-sm leading-relaxed">
                    Do not allow the sauce to boil after incorporating the
                    butter. Excessive heating can evaporate water and
                    destabilize the emulsion.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <h3 className={`${serif.className} mb-5 text-3xl text-[#2B2622]`}>
            Culinary applications
          </h3>

          <div className="grid gap-3 sm:grid-cols-2">
            {[
              "Pan-seared halibut",
              "Grilled salmon",
              "Seared scallops",
              "Roasted chicken",
              "Poached lobster",
              "Grilled asparagus",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 border border-[#A77B35]/20 p-4 text-sm"
              >
                <Check size={18} className="text-[#A77B35]" />

                {item}
              </div>
            ))}
          </div>
        </section>

        {/* ===================================== */}
        {/* 08 — TROUBLESHOOTING                  */}
        {/* ===================================== */}

        <section id="troubleshooting" className="mt-24 scroll-mt-24">
          <SectionLabel>08 / Understanding Failure</SectionLabel>

          <SectionTitle>Why emulsions break.</SectionTitle>

          <p>
            An emulsion can destabilize when dispersed droplets merge, when the
            continuous phase becomes insufficient or when changes in temperature
            alter its physical structure.
          </p>

          <p className="mt-5">
            One important mechanism is coalescence: the merging of smaller
            droplets into larger droplets, eventually leading to visible
            separation.
          </p>

          <div className="my-10 space-y-6">
            {troubleshooting.map((item) => (
              <div key={item.problem} className="border border-[#A77B35]/25">
                <div className="flex items-center gap-3 bg-[#EAE2D4] p-5">
                  <AlertTriangle
                    size={20}
                    className="shrink-0 text-[#A77B35]"
                  />

                  <h3 className={`${serif.className} text-2xl text-[#2B2622]`}>
                    {item.problem}
                  </h3>
                </div>

                <div className="p-6">
                  <p className="mb-2 text-xs uppercase tracking-[0.2em] text-[#A77B35]">
                    The Cause
                  </p>

                  <p className="text-sm leading-relaxed">{item.cause}</p>

                  <div className="my-5 h-px bg-[#A77B35]/20" />

                  <p className="mb-2 text-xs uppercase tracking-[0.2em] text-[#527C58]">
                    The Solution
                  </p>

                  <p className="text-sm leading-relaxed">{item.solution}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===================================== */}
        {/* 09 — COMMON MISCONCEPTIONS            */}
        {/* ===================================== */}

        <section id="misconceptions" className="mt-24 scroll-mt-24">
          <SectionLabel>09 / Culinary Misconceptions</SectionLabel>

          <SectionTitle>Separating science from myth.</SectionTitle>

          <div className="mt-8 space-y-6">
            {misconceptions.map((item) => (
              <div key={item.myth} className="border border-[#A77B35]/25 p-6">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#A77B35]">
                  The Myth
                </p>

                <h3
                  className={`${serif.className} mt-2 text-2xl text-[#2B2622]`}
                >
                  {item.myth}
                </h3>

                <p className="mb-2 mt-5 text-[10px] uppercase tracking-[0.2em] text-[#A77B35]">
                  The Reality
                </p>

                <p className="text-base">{item.truth}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ===================================== */}
        {/* CONCLUSION                            */}
        {/* ===================================== */}

        <section className="mt-24 border-y border-[#A77B35]/25 py-14 text-center">
          <Droplets
            size={36}
            strokeWidth={1.2}
            className="mx-auto mb-6 text-[#A77B35]"
          />

          <SectionLabel>The Flavor Lab Takeaway</SectionLabel>

          <h2
            className={`${serif.className} text-4xl leading-tight text-[#2B2622] md:text-5xl`}
          >
            Silky textures are
            <span
              className={`${script.className} mt-2 block text-5xl text-[#A77B35] md:text-6xl`}
            >
              engineered.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl">
            Emulsification reveals that texture is not simply a property of
            ingredients. It is also the result of how those ingredients are
            physically organized.
          </p>

          <p className="mx-auto mt-5 max-w-xl">
            By understanding fat, water, temperature and interfacial
            interactions, a chef can create sauces with greater precision,
            consistency and elegance.
          </p>

          <p
            className={`${serif.className} mt-8 text-2xl italic text-[#A77B35]`}
          >
            Science explains stability. Technique creates elegance.
          </p>
        </section>

        {/* ===================================== */}
        {/* SCIENTIFIC REFERENCES                 */}
        {/* ===================================== */}

        <section className="mt-16">
          <SectionLabel>Scientific References</SectionLabel>

          <h3 className={`${serif.className} mb-6 text-3xl text-[#2B2622]`}>
            Further Reading
          </h3>

          <div className="space-y-6 text-sm">
            <div className="border-b border-[#A77B35]/20 pb-6">
              <p className="font-medium text-[#2B2622]">
                David Julian McClements
              </p>

              <p className="mt-2">
                Food Emulsions: Principles, Practices, and Techniques.
              </p>

              <p className="mt-2 italic">Third edition, CRC Press, 2015.</p>

              <p className="mt-3">
                A technical reference covering emulsion formation, interfacial
                phenomena, droplet behavior and physical stability.
              </p>
            </div>

            <div className="border-b border-[#A77B35]/20 pb-6">
              <p className="font-medium text-[#2B2622]">Harold McGee</p>

              <p className="mt-2">
                On Food and Cooking: The Science and Lore of the Kitchen.
              </p>

              <p className="mt-2 italic">Revised edition, 2004.</p>

              <p className="mt-3">
                A culinary science reference explaining fats, dairy products,
                sauces and the physical transformations involved in cooking.
              </p>
            </div>

            <div className="border-b border-[#A77B35]/20 pb-6">
              <p className="font-medium text-[#2B2622]">Peter Walstra</p>

              <p className="mt-2">Physical Chemistry of Foods.</p>

              <p className="mt-2 italic">Marcel Dekker, 2003.</p>

              <p className="mt-3">
                A scientific reference for food dispersions, surface phenomena,
                colloidal systems and physical stability.
              </p>
            </div>
          </div>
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
                  Read the science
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
