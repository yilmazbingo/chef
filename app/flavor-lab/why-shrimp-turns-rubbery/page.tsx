import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  Thermometer,
  FlaskConical,
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  Clock,
  Flame,
  Droplets,
  ChefHat,
  Snowflake,
  AlertTriangle,
  Check,
} from "lucide-react";

import { serif, script } from "@/lib/fonts";
import LabCTA from "@/components/flavor-lab/LabCTA";

import {
  ProteinDenaturationDiagram,
  ShrimpCookingGraph,
} from "@/components/flavor-lab/ShrimpScienceDiagrams";

export const metadata: Metadata = {
  title: "Why Shrimp Turns Rubbery | Xena's Flavor Lab",

  description:
    "Discover how protein denaturation, temperature, muscle contraction and moisture loss influence shrimp texture. Learn professional techniques for cooking tender shrimp.",

  alternates: {
    canonical:
      "https://www.xenasflavorlab.com/flavor-lab/why-shrimp-turns-rubbery",
  },

  openGraph: {
    title: "Why Shrimp Turns Rubbery — The Delicate Balance of Heat",

    description:
      "Explore the science behind tender seafood and the relationship between heat, proteins and moisture.",

    type: "article",

    url: "https://www.xenasflavorlab.com/flavor-lab/why-shrimp-turns-rubbery",

    images: [
      {
        url: "https://www.xenasflavorlab.com/images/flavor-lab/shrimp.jpg",

        alt: "Perfectly cooked shrimp in a professional kitchen",
      },
    ],
  },
};

const contents = [
  ["question", "Why shrimp becomes rubbery"],
  ["science", "Protein denaturation"],
  ["moisture", "The relationship between heat and moisture"],
  ["color", "Why shrimp changes color"],
  ["stages", "Understanding cooking stages"],
  ["factors", "Four controlling factors"],
  ["brining", "The science of brining"],
  ["technique", "Professional cooking techniques"],
  ["cocktail", "Shrimp cocktail and reheating"],
  ["misconceptions", "Common misconceptions"],
];

const factors = [
  {
    icon: Thermometer,
    title: "Temperature",
    description:
      "Higher temperatures accelerate protein transformation and muscle contraction. Excessive thermal exposure can increase moisture loss.",
  },
  {
    icon: Clock,
    title: "Cooking Duration",
    description:
      "Shrimp cooks rapidly because of its relatively small size. Even after reaching a safe internal temperature, continued cooking can progressively reduce tenderness.",
  },
  {
    icon: Droplets,
    title: "Moisture Retention",
    description:
      "The ability of muscle proteins to retain water influences juiciness. Heat-induced structural changes can reduce water-holding capacity.",
  },
  {
    icon: Flame,
    title: "Heat Transfer",
    description:
      "Poaching, steaming, grilling and pan-searing transfer heat differently. The cooking method influences how quickly the exterior and interior reach their final temperatures.",
  },
];

const cookingStages = [
  {
    title: "Undercooked",
    label: "Insufficient Thermal Exposure",
    image: "/images/flavor-lab/shrimp-raw.jpg",
    description:
      "The flesh may remain translucent, soft and insufficiently cooked. Appearance alone cannot establish food safety.",
    texture: "Soft or translucent",
    color: "#625C54",
  },
  {
    title: "Properly Cooked",
    label: "Controlled Protein Transformation",
    image: "/images/flavor-lab/shrimp-cooked.jpg",
    description:
      "The flesh becomes opaque and firm while retaining sufficient moisture to produce a tender, succulent texture.",
    texture: "Tender and succulent",
    color: "#527C58",
  },
  {
    title: "Overcooked",
    label: "Excessive Thermal Exposure",
    image: "/images/flavor-lab/shrimp-overcooked.jpg",
    description:
      "Continued protein aggregation and muscle contraction can expel additional water, creating a dense and rubbery texture.",
    texture: "Firm, dry or rubbery",
    color: "#A77B35",
  },
];

const techniques = [
  {
    title: "Start with evenly sized shrimp",
    description:
      "Shrimp of similar size cook at more consistent rates. Mixing very large and very small shrimp increases the risk of uneven cooking.",
  },
  {
    title: "Thaw properly",
    description:
      "Thaw frozen shrimp in the refrigerator. For faster preparation, use an appropriate cold-water thawing method and cook promptly.",
  },
  {
    title: "Dry the surface before searing",
    description:
      "Removing excess surface moisture improves contact with the hot pan and promotes browning without requiring unnecessarily prolonged cooking.",
  },
  {
    title: "Avoid overcrowding the pan",
    description:
      "Overcrowding reduces pan temperature and encourages steaming. Cook in batches when necessary to maintain better control over heat transfer.",
  },
  {
    title: "Monitor the internal temperature",
    description:
      "For a conservative food-safety target, cook shrimp to 145°F (63°C). Use a suitable thin-tip thermometer where practical and avoid relying exclusively on color or shape.",
  },
  {
    title: "Remove from heat promptly",
    description:
      "Once the shrimp has reached the appropriate doneness and safe temperature, remove it from the cooking vessel to limit further thermal exposure.",
  },
];

const misconceptions = [
  {
    myth: "Pink shrimp is always fully cooked.",
    truth:
      "Color change occurs as heat alters pigment-protein interactions. It is not a reliable standalone indicator of internal temperature or food safety.",
  },
  {
    myth: "A C-shaped shrimp is perfect and an O-shaped shrimp is always overcooked.",
    truth:
      "Curling can provide a useful visual clue, but shrimp shape also depends on species, size and preparation. It should not replace temperature and texture assessment.",
  },
  {
    myth: "Cooking shrimp longer makes it more tender.",
    truth:
      "Unlike collagen-rich cuts of meat that benefit from prolonged cooking, shrimp generally becomes firmer and loses moisture with excessive thermal exposure.",
  },
  {
    myth: "High heat always makes shrimp rubbery.",
    truth:
      "High heat can produce excellent browning when exposure is brief and controlled. The combined effects of temperature and time determine the final texture.",
  },
  {
    myth: "Lemon juice cooks shrimp safely.",
    truth:
      "Acid can denature proteins and change the appearance and texture of seafood, but it does not reliably eliminate harmful microorganisms or parasites.",
  },
  {
    myth: "Brining prevents all overcooking.",
    truth:
      "Brining may improve water retention and texture, but it cannot eliminate the consequences of excessive heat or prolonged cooking.",
  },
];

const relatedArticles = [
  {
    title: "The Maillard Reaction",
    category: "Culinary Chemistry",
    image: "/images/flavor-lab/maillard.jpg",
    slug: "maillard-reaction",
    description:
      "Explore how heat transforms ingredients into complex flavors and aromas.",
  },
  {
    title: "The Art of Emulsion",
    category: "Texture & Structure",
    image: "/images/flavor-lab/emulsion.jpg",
    slug: "art-of-emulsion",
    description:
      "Discover how fat and water come together in silky sauces and refined textures.",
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

export default function WhyShrimpTurnsRubberyPage() {
  return (
    <main className="bg-[#F4EFE5]">
      {/* ===================================== */}
      {/* ARTICLE HERO                          */}
      {/* ===================================== */}

      <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden bg-[#181916] px-6 py-28">
        <Image
          src="/images/flavor-lab/shrimp.jpg"
          alt="Jumbo shrimp being cooked in a hot pan"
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

            <Thermometer
              size={36}
              strokeWidth={1.2}
              className="text-[#C5A36B]"
            />

            <span className="h-px w-16 bg-[#C5A36B]" />
          </div>

          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-[#C5A36B]">
            Heat & Temperature / 004
          </p>

          <h1
            className={`${serif.className} text-5xl font-medium leading-tight text-[#F4EFE5] md:text-8xl`}
          >
            Why Shrimp Turns Rubbery.
          </h1>

          <p
            className={`${script.className} mt-4 text-4xl text-[#C5A36B] md:text-7xl`}
          >
            The delicate balance of heat.
          </p>

          <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
            Explore how temperature transforms proteins, influences moisture
            retention and determines the texture of seafood.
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

          <SectionTitle>
            How can a few extra minutes change everything?
          </SectionTitle>

          <p>
            Perfectly cooked shrimp is tender, succulent and delicately firm.
            Yet the same ingredient can become dry, dense and rubbery after only
            a short period of excessive cooking.
          </p>

          <p className="mt-5">
            Why does shrimp have such a narrow margin between tenderness and
            overcooking?
          </p>

          <p className="mt-5">
            The answer lies within its muscle structure. Heat changes the
            organization of proteins, influences their ability to retain water
            and alters the physical properties of the flesh.
          </p>

          <blockquote className="my-12 border-l-2 border-[#A77B35] pl-7">
            <p
              className={`${serif.className} text-3xl italic leading-snug text-[#2B2622] md:text-4xl`}
            >
              Cooking seafood is not simply about applying heat. It is about
              knowing when enough heat has been applied.
            </p>

            <cite className="mt-4 block text-xs not-italic uppercase tracking-[0.2em] text-[#A77B35]">
              Xena&apos;s Flavor Lab
            </cite>
          </blockquote>
        </section>

        {/* ===================================== */}
        {/* 02 — PROTEIN DENATURATION             */}
        {/* ===================================== */}

        <section id="science" className="mt-24 scroll-mt-24">
          <SectionLabel>02 / The Science</SectionLabel>

          <SectionTitle>When proteins meet heat.</SectionTitle>

          <p>
            Shrimp muscle contains several types of proteins, including the
            myofibrillar proteins myosin and actin. These proteins contribute to
            muscle organization, contraction and mechanical structure.
          </p>

          <p className="mt-5">
            In their native state, proteins possess organized three-dimensional
            structures maintained by various molecular interactions.
          </p>

          <p className="mt-5">
            When exposed to sufficient heat, these structures begin to change.
            This process is known as{" "}
            <strong className="text-[#2B2622]">protein denaturation.</strong>
          </p>

          <p className="mt-5">
            Denatured proteins may subsequently associate and aggregate,
            creating new structural arrangements within the muscle.
          </p>

          <ProteinDenaturationDiagram />

          <div className="space-y-6">
            <div className="border-b border-[#A77B35]/20 pb-6">
              <h3 className={`${serif.className} text-3xl text-[#2B2622]`}>
                01. Denaturation
              </h3>

              <p className="mt-3">
                Heat disrupts interactions that maintain the native organization
                of muscle proteins. Their physical structure begins to change.
              </p>
            </div>

            <div className="border-b border-[#A77B35]/20 pb-6">
              <h3 className={`${serif.className} text-3xl text-[#2B2622]`}>
                02. Aggregation and Contraction
              </h3>

              <p className="mt-3">
                Transformed proteins interact with one another, while muscle
                structures contract. The flesh becomes firmer and more opaque.
              </p>
            </div>

            <div className="border-b border-[#A77B35]/20 pb-6">
              <h3 className={`${serif.className} text-3xl text-[#2B2622]`}>
                03. Moisture Loss
              </h3>

              <p className="mt-3">
                Continued thermal exposure can reduce the ability of muscle
                structures to retain water. Additional liquid is expelled and
                the texture becomes denser.
              </p>
            </div>
          </div>

          <div className="mt-8 bg-[#EAE2D4] p-7">
            <div className="mb-4 flex items-center gap-3">
              <FlaskConical size={24} className="text-[#A77B35]" />

              <span className="text-xs uppercase tracking-[0.2em] text-[#A77B35]">
                A Scientific Note
              </span>
            </div>

            <p className="text-base">
              Denaturation does not mean that proteins are destroyed or that
              their amino acids disappear. It primarily describes changes in
              their higher-level molecular structure. Denaturation and
              aggregation are related but distinct processes.
            </p>
          </div>
        </section>

        {/* ===================================== */}
        {/* 03 — MOISTURE RETENTION               */}
        {/* ===================================== */}

        <section id="moisture" className="mt-24 scroll-mt-24">
          <SectionLabel>03 / Heat and Moisture</SectionLabel>

          <SectionTitle>Why tenderness disappears.</SectionTitle>

          <p>
            Water is a major component of shrimp muscle. Its distribution within
            and between muscle structures contributes significantly to the
            perception of juiciness.
          </p>

          <p className="mt-5">
            As proteins transform and muscle structures contract, their
            water-holding capacity can decrease. Some of the water originally
            retained within the tissue is released.
          </p>

          <p className="mt-5">
            This explains why shrimp can become dry even when cooked in a
            liquid. Moisture loss is not exclusively a consequence of surface
            evaporation. It can also result from structural changes inside the
            muscle.
          </p>

          <ShrimpCookingGraph />

          <p>
            The culinary objective is to achieve safe doneness while limiting
            unnecessary moisture loss and excessive muscle contraction.
          </p>

          <div className="my-12 bg-[#181916] p-8 md:p-12">
            <Droplets
              size={36}
              strokeWidth={1.3}
              className="mb-5 text-[#C5A36B]"
            />

            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-[#C5A36B]">
              The Flavor Lab Principle
            </p>

            <h3 className={`${serif.className} mb-5 text-4xl text-[#F4EFE5]`}>
              Wet cooking does not guarantee juicy food.
            </h3>

            <p className="text-base leading-relaxed text-[#BEBAB1]">
              A shrimp submerged in boiling water can still become dry and
              rubbery because the muscle itself loses its ability to retain
              sufficient moisture.
            </p>

            <p
              className={`${serif.className} mt-7 text-3xl italic text-[#C5A36B]`}
            >
              Surrounding water is not the same as retained water.
            </p>
          </div>
        </section>

        {/* ===================================== */}
        {/* 04 — COLOR TRANSFORMATION             */}
        {/* ===================================== */}

        <section id="color" className="mt-24 scroll-mt-24">
          <SectionLabel>04 / Culinary Chemistry</SectionLabel>

          <SectionTitle>Why shrimp turns pink.</SectionTitle>

          <p>
            Many raw shrimp appear gray, blue-gray or translucent. During
            cooking, their appearance changes toward pink, orange or red.
          </p>

          <p className="mt-5">
            One important pigment responsible for this transformation is
            astaxanthin, a carotenoid naturally present in crustaceans.
          </p>

          <p className="mt-5">
            In raw crustaceans, interactions between pigments and associated
            proteins can influence the visible color. Heating alters these
            protein structures and interactions, allowing the characteristic
            orange-red appearance of astaxanthin to become more apparent.
          </p>

          <figure className="my-10 overflow-hidden border border-[#A77B35]/25">
            <div className="grid grid-cols-2">
              <div className="bg-[#D5DAD7] p-6 text-center">
                <svg
                  viewBox="0 0 160 140"
                  className="mx-auto w-full max-w-[180px]"
                  role="img"
                  aria-label="Pigment associated with a native protein structure"
                >
                  <path
                    d="M25 65
                       C10 20 70 10 80 45
                       S145 10 145 65
                       S120 125 80 100
                       S15 125 25 65"
                    stroke="#788A87"
                    strokeWidth="13"
                    strokeLinecap="round"
                    fill="none"
                  />

                  <circle cx="80" cy="70" r="13" fill="#D97C4D" />
                </svg>

                <h3
                  className={`${serif.className} mt-3 text-2xl text-[#2B2622]`}
                >
                  Before Heating
                </h3>

                <p className="mt-3 text-xs leading-relaxed">
                  Pigment-protein interactions influence visible color.
                </p>
              </div>

              <div className="bg-[#EAD4C5] p-6 text-center">
                <svg
                  viewBox="0 0 160 140"
                  className="mx-auto w-full max-w-[180px]"
                  role="img"
                  aria-label="Heat-altered protein structure and visible orange-red pigment"
                >
                  <path
                    d="M20 30 Q50 5 65 40
                       T140 30
                       M20 110 Q55 135 80 100
                       T140 110"
                    stroke="#788A87"
                    strokeWidth="9"
                    strokeLinecap="round"
                    fill="none"
                  />

                  <circle cx="80" cy="70" r="18" fill="#D97C4D" />
                </svg>

                <h3
                  className={`${serif.className} mt-3 text-2xl text-[#2B2622]`}
                >
                  After Heating
                </h3>

                <p className="mt-3 text-xs leading-relaxed">
                  Altered protein interactions reveal orange-red coloration.
                </p>
              </div>
            </div>

            <figcaption className="px-6 py-5 text-center text-xs">
              Figure 3. Simplified conceptual illustration of heat-induced
              changes in pigment-protein interactions. Actual molecular
              structures are more complex.
            </figcaption>
          </figure>

          <div className="flex items-start gap-4 border border-[#A77B35]/30 bg-[#EAE2D4] p-6">
            <AlertTriangle size={24} className="mt-1 shrink-0 text-[#A77B35]" />

            <div>
              <h3 className={`${serif.className} text-2xl text-[#2B2622]`}>
                Color is not a thermometer.
              </h3>

              <p className="mt-3 text-sm leading-relaxed">
                Shrimp coloration varies by species, processing and cooking
                conditions. A pink exterior does not necessarily establish that
                the center has reached a safe internal temperature.
              </p>
            </div>
          </div>
        </section>

        {/* ===================================== */}
        {/* 05 — COOKING STAGES                   */}
        {/* ===================================== */}

        <section id="stages" className="mt-24 scroll-mt-24">
          <SectionLabel>05 / Understanding Doneness</SectionLabel>

          <SectionTitle>Three stages. Three different textures.</SectionTitle>

          <p>
            Observing the physical changes that occur during cooking can help a
            chef recognize the transition from raw muscle to cooked seafood and
            eventually to overcooked flesh.
          </p>

          <div className="my-12 grid gap-6 md:grid-cols-3">
            {cookingStages.map((stage) => (
              <div
                key={stage.title}
                className="overflow-hidden border border-[#A77B35]/25"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={stage.image}
                    alt={stage.title + " shrimp"}
                    fill
                    sizes="(max-width: 768px) 100vw, 260px"
                    className="object-cover"
                  />
                </div>

                <div className="p-5">
                  <p
                    className="text-[10px] uppercase tracking-[0.12em]"
                    style={{ color: stage.color }}
                  >
                    {stage.label}
                  </p>

                  <h3
                    className={`${serif.className} mt-3 text-3xl text-[#2B2622]`}
                  >
                    {stage.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed">
                    {stage.description}
                  </p>

                  <div className="mt-5 border-t border-[#A77B35]/20 pt-4">
                    <p className="text-xs uppercase tracking-wider text-[#A77B35]">
                      Texture
                    </p>

                    <p className="mt-2 text-sm">{stage.texture}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p>
            Shrimp often curls as its muscle structures contract. However, the
            familiar C-shape and O-shape comparison is only a rough visual
            guide, not a universal rule for doneness or safety.
          </p>
        </section>

        {/* ===================================== */}
        {/* 06 — CONTROLLING FACTORS              */}
        {/* ===================================== */}

        <section id="factors" className="mt-24 scroll-mt-24">
          <SectionLabel>06 / The Variables</SectionLabel>

          <SectionTitle>Four factors that shape texture.</SectionTitle>

          <p>
            Achieving tender seafood requires controlling the conditions that
            influence protein transformation and moisture retention.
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
            className={`${serif.className} mb-5 mt-12 text-3xl text-[#2B2622]`}
          >
            Carryover cooking
          </h3>

          <p>
            Heat does not immediately stop moving through food when it is
            removed from a cooking vessel.
          </p>

          <p className="mt-5">
            Although individual shrimp have relatively little thermal mass,
            residual heat from a hot pan, cooking liquid or a large batch can
            continue the cooking process.
          </p>

          <p className="mt-5">
            This is especially important in professional kitchens, where seafood
            may be prepared in large quantities before service.
          </p>
        </section>

        {/* ===================================== */}
        {/* 07 — BRINING                          */}
        {/* ===================================== */}

        <section id="brining" className="mt-24 scroll-mt-24">
          <SectionLabel>07 / Ingredient Science</SectionLabel>

          <SectionTitle>Can salt help shrimp retain moisture?</SectionTitle>

          <p>
            Brining is a technique used to modify seasoning, water retention and
            texture before cooking.
          </p>

          <p className="mt-5">
            Salt changes the ionic environment within muscle tissue and can
            influence interactions between myofibrillar proteins.
          </p>

          <p className="mt-5">
            Under suitable conditions, these changes can improve water-holding
            capacity and contribute to a more succulent cooked product.
          </p>

          <div className="my-10 overflow-hidden border border-[#A77B35]/30">
            <div className="bg-[#181916] p-8">
              <FlaskConical size={30} className="mb-4 text-[#C5A36B]" />

              <p className="text-xs uppercase tracking-[0.2em] text-[#C5A36B]">
                The Flavor Lab Technique / 002
              </p>

              <h3 className={`${serif.className} mt-4 text-4xl text-[#F4EFE5]`}>
                A Simple Shrimp Brine
              </h3>

              <p className="mt-4 text-sm text-[#BEBAB1]">
                A practical starting point for improving seasoning and moisture
                retention.
              </p>
            </div>

            <div className="p-6 md:p-8">
              <div className="grid gap-5 sm:grid-cols-3">
                {[
                  ["500 g", "Raw shrimp"],
                  ["500 ml", "Cold water"],
                  ["10 g", "Salt"],
                ].map(([amount, ingredient]) => (
                  <div
                    key={ingredient}
                    className="border border-[#A77B35]/20 p-5 text-center"
                  >
                    <p className={`${serif.className} text-3xl text-[#A77B35]`}>
                      {amount}
                    </p>

                    <p className="mt-2 text-sm">{ingredient}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 border-b border-[#A77B35]/20 pb-6">
                <p className="text-xs uppercase tracking-wider text-[#A77B35]">
                  Brine concentration
                </p>

                <p
                  className={`${serif.className} mt-3 text-4xl text-[#2B2622]`}
                >
                  Approximately 2%
                </p>

                <p className="mt-3 text-sm">
                  Salt relative to the weight of water.
                </p>
              </div>

              <ol className="mt-7 list-decimal space-y-4 pl-5 text-base">
                <li>Dissolve the salt in the cold water.</li>

                <li>
                  Submerge the shrimp and refrigerate for approximately 15–30
                  minutes.
                </li>

                <li>Drain and pat the shrimp dry.</li>

                <li>
                  Adjust additional seasoning according to the salt already
                  absorbed.
                </li>

                <li>Cook promptly using the desired method.</li>
              </ol>

              <div className="mt-8 bg-[#EAE2D4] p-5 text-sm">
                <strong className="text-[#2B2622]">Chef&apos;s Note</strong>

                <p className="mt-3">
                  Some commercially processed shrimp already contain added salt
                  or phosphates. Check the ingredient label before brining.
                  Adjust concentration and duration according to shrimp size and
                  processing.
                </p>
              </div>
            </div>
          </div>

          <h3 className={`${serif.className} mb-5 text-3xl text-[#2B2622]`}>
            What about baking soda?
          </h3>

          <p>
            Some culinary preparations use a small quantity of baking soda to
            increase the surface pH of shrimp.
          </p>

          <p className="mt-5">
            Raising pH can influence protein interactions, water retention and
            surface browning. This may produce a firmer, springier texture that
            is desirable in certain dishes.
          </p>

          <p className="mt-5">
            However, excessive alkalinity can produce unpleasant flavors and
            undesirable texture. Baking soda is a technique for modifying
            texture, not a substitute for controlled cooking.
          </p>
        </section>

        {/* ===================================== */}
        {/* 08 — PROFESSIONAL TECHNIQUE           */}
        {/* ===================================== */}

        <section id="technique" className="mt-24 scroll-mt-24">
          <SectionLabel>08 / The Chef&apos;s Technique</SectionLabel>

          <SectionTitle>Precision over prolonged cooking.</SectionTitle>

          <div className="relative my-10 aspect-[16/10] overflow-hidden">
            <Image
              src="/images/flavor-lab/shrimp-searing.jpg"
              alt="Shrimp being seared in a professional kitchen"
              fill
              sizes="(max-width: 768px) 100vw, 800px"
              className="object-cover"
            />
          </div>

          <p>
            The objective of professional seafood preparation is not simply to
            cook the ingredient, but to achieve consistent results while
            preserving its natural characteristics.
          </p>

          <div className="mt-10 space-y-8">
            {techniques.map((technique, index) => (
              <div
                key={technique.title}
                className="flex gap-5 border-b border-[#A77B35]/20 pb-7"
              >
                <span
                  className={`${serif.className} shrink-0 text-4xl text-[#A77B35]`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3
                    className={`${serif.className} mb-3 text-2xl text-[#2B2622] md:text-3xl`}
                  >
                    {technique.title}
                  </h3>

                  <p className="text-base">{technique.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Temperature guidance */}

          <div className="my-12 bg-[#181916] p-8 text-center md:p-12">
            <Thermometer
              size={38}
              strokeWidth={1.3}
              className="mx-auto mb-5 text-[#C5A36B]"
            />

            <p className="text-xs uppercase tracking-[0.2em] text-[#C5A36B]">
              Food Safety Reference
            </p>

            <p
              className={`${serif.className} mt-5 text-6xl text-[#F4EFE5] md:text-7xl`}
            >
              145°F
            </p>

            <p className={`${serif.className} mt-2 text-3xl text-[#C5A36B]`}>
              63°C
            </p>

            <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-[#BEBAB1]">
              A conservative internal-temperature target for seafood. Applicable
              commercial food-safety requirements may also specify holding times
              and other conditions.
            </p>

            <a
              href="https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#C5A36B]"
            >
              Food Safety Guidance
              <ArrowUpRight size={15} />
            </a>
          </div>

          <h3 className={`${serif.className} mb-5 text-3xl text-[#2B2622]`}>
            Choosing the right cooking method
          </h3>

          <div className="overflow-x-auto border border-[#A77B35]/25">
            <table className="w-full min-w-[500px] text-left text-sm">
              <thead className="bg-[#2B2622] text-[#C5A36B]">
                <tr>
                  <th scope="col" className="p-5 font-medium">
                    Method
                  </th>

                  <th scope="col" className="p-5 font-medium">
                    Characteristics
                  </th>

                  <th scope="col" className="p-5 font-medium">
                    Application
                  </th>
                </tr>
              </thead>

              <tbody>
                {[
                  [
                    "Pan-searing",
                    "Rapid surface heating and browning",
                    "Entrées and appetizers",
                  ],
                  [
                    "Poaching",
                    "Controlled liquid-based heat transfer",
                    "Shrimp cocktail",
                  ],
                  [
                    "Steaming",
                    "Heat transfer through steam condensation",
                    "Seafood preparations",
                  ],
                  [
                    "Grilling",
                    "Intense radiant and contact heating",
                    "Skewers and grilled seafood",
                  ],
                ].map(([method, characteristics, application], index) => (
                  <tr
                    key={method}
                    className={`border-b border-[#A77B35]/15 ${
                      index % 2 === 0 ? "bg-[#EAE2D4]/40" : ""
                    }`}
                  >
                    <th scope="row" className="p-5 font-medium text-[#2B2622]">
                      {method}
                    </th>

                    <td className="p-5">{characteristics}</td>

                    <td className="p-5">{application}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ===================================== */}
        {/* 09 — SHRIMP COCKTAIL AND REHEATING    */}
        {/* ===================================== */}

        <section id="cocktail" className="mt-24 scroll-mt-24">
          <SectionLabel>09 / Professional Applications</SectionLabel>

          <SectionTitle>Cooking once. Preserving tenderness.</SectionTitle>

          <div className="relative my-10 aspect-[16/10] overflow-hidden">
            <Image
              src="/images/flavor-lab/shrimp-cocktail.jpg"
              alt="Chilled shrimp cocktail elegantly presented with lemon"
              fill
              sizes="(max-width: 768px) 100vw, 800px"
              className="object-cover"
            />
          </div>

          <h3 className={`${serif.className} mb-5 text-3xl text-[#2B2622]`}>
            The science of shrimp cocktail
          </h3>

          <p>
            Shrimp cocktail requires a balance between sufficient cooking,
            attractive appearance and a tender texture after chilling.
          </p>

          <p className="mt-5">
            Gentle poaching provides a more controlled cooking environment than
            vigorous boiling. Once the shrimp reaches safe doneness, rapid
            cooling limits further cooking.
          </p>

          <div className="my-10 space-y-5">
            {[
              {
                icon: Flame,
                title: "Controlled Poaching",
                description:
                  "Use a gently heated, seasoned poaching liquid. Avoid unnecessary prolonged exposure to boiling temperatures.",
              },
              {
                icon: Thermometer,
                title: "Verify Doneness",
                description:
                  "Ensure the shrimp reaches the appropriate safe internal temperature before cooling.",
              },
              {
                icon: Snowflake,
                title: "Rapid Cooling",
                description:
                  "Transfer the cooked shrimp to a clean ice-water bath to reduce its temperature promptly and limit carryover cooking.",
              },
              {
                icon: Droplets,
                title: "Drain and Refrigerate",
                description:
                  "Drain thoroughly, protect from contamination and refrigerate at 41°F (5°C) or below in commercial food service.",
              },
            ].map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.title}
                  className="flex items-start gap-5 border border-[#A77B35]/25 p-6"
                >
                  <Icon
                    size={28}
                    strokeWidth={1.3}
                    className="mt-1 shrink-0 text-[#A77B35]"
                  />

                  <div>
                    <h4
                      className={`${serif.className} text-2xl text-[#2B2622]`}
                    >
                      {step.title}
                    </h4>

                    <p className="mt-3 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <h3 className={`${serif.className} mb-5 text-3xl text-[#2B2622]`}>
            Why reheated shrimp becomes rubbery
          </h3>

          <p>
            Previously cooked shrimp has already undergone substantial protein
            transformation. Reheating introduces additional thermal exposure,
            which can further increase contraction and moisture loss.
          </p>

          <p className="mt-5">
            When appropriate for the dish and applicable food-safety
            requirements, minimize unnecessary reheating duration and avoid
            repeatedly heating and cooling cooked seafood.
          </p>

          <p className="mt-5">
            For leftovers, follow the recommended reheating temperature of 165°F
            (74°C). Commercially processed ready-to-eat shrimp and food reheated
            for immediate service or hot holding may be subject to different
            requirements.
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
              Consider the entire cooking journey.
            </h3>

            <p className="text-base leading-relaxed text-[#BEBAB1]">
              In event catering, seafood may encounter several stages of thermal
              exposure: initial cooking, transportation, holding and final
              service.
            </p>

            <p className="mt-5 text-base leading-relaxed text-[#BEBAB1]">
              A chef must consider these stages together, planning production
              and service to minimize unnecessary heating while maintaining
              required food-safety standards.
            </p>

            <p
              className={`${serif.className} mt-8 text-3xl italic text-[#C5A36B]`}
            >
              The cooking process does not always end at the stove.
            </p>
          </div>

          {/* Connection to the emulsion article */}

          <div className="border border-[#A77B35]/30 p-7">
            <SectionLabel>From One Technique to Another</SectionLabel>

            <h3 className={`${serif.className} text-3xl text-[#2B2622]`}>
              Pair tender shrimp with a silky lemon butter.
            </h3>

            <p className="mt-4 text-base">
              Prepare the lemon butter sauce separately and combine it with
              freshly cooked shrimp just before service. This helps avoid
              unnecessary cooking of the shrimp while protecting the delicate
              butter emulsion.
            </p>

            <Link
              href="/flavor-lab/art-of-emulsion#recipe"
              className="mt-6 inline-flex items-center gap-2 text-sm text-[#A77B35]"
            >
              Explore our lemon butter recipe
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>

        {/* ===================================== */}
        {/* 10 — COMMON MISCONCEPTIONS            */}
        {/* ===================================== */}

        <section id="misconceptions" className="mt-24 scroll-mt-24">
          <SectionLabel>10 / Culinary Misconceptions</SectionLabel>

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

                <p className="mb-2 mt-5 text-[10px] uppercase tracking-[0.2em] text-[#527C58]">
                  The Reality
                </p>

                <p className="text-base">{item.truth}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ===================================== */}
        {/* PRACTICAL SUMMARY                     */}
        {/* ===================================== */}

        <section className="mt-24">
          <SectionLabel>The Professional Kitchen Checklist</SectionLabel>

          <SectionTitle>Before the shrimp reaches the plate.</SectionTitle>

          <div className="grid gap-3 sm:grid-cols-2">
            {[
              "Select consistently sized shrimp",
              "Thaw under safe conditions",
              "Consider a controlled brine",
              "Dry the surface before searing",
              "Avoid overcrowding the pan",
              "Monitor time and temperature",
              "Limit unnecessary carryover cooking",
              "Plan cooking around service",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 border border-[#A77B35]/20 p-4 text-sm"
              >
                <Check size={18} className="shrink-0 text-[#A77B35]" />

                {item}
              </div>
            ))}
          </div>
        </section>

        {/* ===================================== */}
        {/* CONCLUSION                            */}
        {/* ===================================== */}

        <section className="mt-24 border-y border-[#A77B35]/25 py-14 text-center">
          <Thermometer
            size={36}
            strokeWidth={1.2}
            className="mx-auto mb-6 text-[#A77B35]"
          />

          <SectionLabel>The Flavor Lab Takeaway</SectionLabel>

          <h2
            className={`${serif.className} text-4xl leading-tight text-[#2B2622] md:text-5xl`}
          >
            Tenderness is a matter of
            <span
              className={`${script.className} mt-2 block text-5xl text-[#A77B35] md:text-6xl`}
            >
              precision.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl">
            The transformation of shrimp during cooking reveals the delicate
            relationship between temperature, protein structure and moisture
            retention.
          </p>

          <p className="mx-auto mt-5 max-w-xl">
            By understanding these relationships, a chef can approach seafood
            preparation with greater consistency, confidence and control.
          </p>

          <p
            className={`${serif.className} mt-8 text-2xl italic text-[#A77B35]`}
          >
            Heat transforms. Precision preserves.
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
              <p className="font-medium text-[#2B2622]">Harold McGee</p>

              <p className="mt-2">
                On Food and Cooking: The Science and Lore of the Kitchen.
              </p>

              <p className="mt-2 italic">Revised edition, 2004.</p>

              <p className="mt-3">
                A culinary science reference covering seafood, muscle proteins,
                heat-induced transformations and cooking techniques.
              </p>
            </div>

            <div className="border-b border-[#A77B35]/20 pb-6">
              <p className="font-medium text-[#2B2622]">Peter Walstra</p>

              <p className="mt-2">Physical Chemistry of Foods.</p>

              <p className="mt-2 italic">Marcel Dekker, 2003.</p>

              <p className="mt-3">
                A reference for understanding protein behavior, molecular
                interactions and the physical properties of food systems.
              </p>
            </div>

            <div className="border-b border-[#A77B35]/20 pb-6">
              <p className="font-medium text-[#2B2622]">
                U.S. Food and Drug Administration
              </p>

              <p className="mt-2">FDA Food Code.</p>

              <p className="mt-3">
                Food-service guidance concerning cooking, cooling, reheating and
                safe temperature control.
              </p>

              <a
                href="https://www.fda.gov/food/retail-food-protection/fda-food-code"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-[#A77B35]"
              >
                View FDA Food Code
                <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="border-b border-[#A77B35]/20 pb-6">
              <p className="font-medium text-[#2B2622]">FoodSafety.gov</p>

              <p className="mt-2">Safe Minimum Internal Temperatures.</p>

              <a
                href="https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-[#A77B35]"
              >
                View Temperature Guidelines
                <ArrowUpRight size={15} />
              </a>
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
