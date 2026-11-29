import type { Metadata } from "next";
import type { ReactNode } from "react";

import Image from "next/image";
import Link from "next/link";

import {
  Leaf,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  Clock,
  Droplets,
  Microscope,
  FlaskConical,
  ShieldCheck,
  Thermometer,
  ChefHat,
  Check,
} from "lucide-react";
import { AiOutlineInstagram as Instagram } from "react-icons/ai";

import { serif, script } from "@/lib/fonts";

import LabCTA from "@/components/flavor-lab/LabCTA";

import {
  LeafAnatomyDiagram,
  WashingScienceDiagram,
  DressingMoistureDiagram,
} from "@/components/flavor-lab/LeafScienceDiagrams";

export const metadata: Metadata = {
  title: "Beyond the Leaves | Xena's Flavor Lab",

  description:
    "Explore the science of washing leafy vegetables, plant anatomy, food safety, moisture management and professional salad preparation.",

  alternates: {
    canonical: "https://www.xenasflavorlab.com/flavor-lab/beyond-the-leaves",
  },

  openGraph: {
    title: "Beyond the Leaves — What the Eye Cannot See",

    description:
      "Discover the hidden complexity of leafy vegetables and the science behind professional preparation.",

    type: "article",

    url: "https://www.xenasflavorlab.com/flavor-lab/beyond-the-leaves",

    images: [
      {
        url: "https://www.xenasflavorlab.com/images/flavor-lab/lettuce.jpg",

        alt: "Fresh green lettuce leaves with water droplets",
      },
    ],
  },
};

const contents = [
  ["question", "How clean is a clean-looking leaf?"],
  ["anatomy", "The hidden architecture of leaves"],
  ["contamination", "Visible and invisible contamination"],
  ["washing", "The physics of washing"],
  ["crispness", "The science of crispness"],
  ["moisture", "Surface moisture and dressing"],
  ["technique", "Professional preparation"],
  ["demonstration", "Inside the professional kitchen"],
  ["misconceptions", "Common misconceptions"],
];

const leafStructures = [
  {
    title: "Overlapping Leaves",
    description:
      "Closely arranged leaves create spaces that may shelter soil, insects and other unwanted material.",
  },
  {
    title: "Veins and Central Ribs",
    description:
      "The structural framework of a leaf creates irregular surfaces where small particles may accumulate.",
  },
  {
    title: "Folds and Crevices",
    description:
      "Curly and uneven leaf surfaces can make complete physical cleaning more difficult.",
  },
  {
    title: "Damaged Tissue",
    description:
      "Bruised or damaged areas can release nutrients and create conditions that may support microbial growth.",
  },
];

const contaminationTypes = [
  {
    icon: Leaf,
    title: "Physical Contamination",
    description:
      "Sand, soil, plant debris and small insects may remain between leaves or attached to their surfaces.",
  },
  {
    icon: Microscope,
    title: "Biological Contamination",
    description:
      "Microorganisms may be present even when a vegetable appears perfectly clean. Some can cause foodborne illness.",
  },
  {
    icon: FlaskConical,
    title: "Chemical Contamination",
    description:
      "Produce may encounter agricultural chemicals or inappropriate cleaning substances. Washing cannot guarantee complete removal of chemical residues.",
  },
  {
    icon: ShieldCheck,
    title: "Cross-Contamination",
    description:
      "Hands, utensils, sinks, cutting boards and raw animal products can introduce contamination during preparation.",
  },
];

const preparationSteps = [
  {
    title: "Prepare the workstation",
    description:
      "Wash your hands and ensure that the preparation sink, colanders, knives, cutting boards and salad spinner are clean and appropriately sanitized.",
  },
  {
    title: "Inspect the vegetables",
    description:
      "Remove unsuitable outer leaves and trim damaged areas. Discard produce showing signs of decay or spoilage.",
  },
  {
    title: "Separate the leaves",
    description:
      "Open tightly arranged layers so that water can reach surfaces that would otherwise remain inaccessible.",
  },
  {
    title: "Release excessive soil",
    description:
      "For heavily soiled greens, gently agitate the leaves in a clean container of potable water to loosen visible sediment. This is a preliminary cleaning step.",
  },
  {
    title: "Lift rather than pour",
    description:
      "Lift the leaves away from settled sediment instead of pouring the entire contents of the container over them.",
  },
  {
    title: "Rinse under running water",
    description:
      "Thoroughly rinse the separated leaves using clean running potable water. Gently turn them so that both surfaces are exposed.",
  },
  {
    title: "Remove excess moisture",
    description:
      "Use a clean salad spinner or suitable clean absorbent towels. Work in manageable batches to avoid crushing delicate leaves.",
  },
  {
    title: "Store under refrigeration",
    description:
      "Place the prepared greens into clean, protected containers and refrigerate promptly. Follow applicable commercial food-safety requirements.",
  },
  {
    title: "Dress close to service",
    description:
      "Add the vinaigrette shortly before serving to maintain texture, control seasoning and avoid unnecessary liquid accumulation.",
  },
];

const misconceptions = [
  {
    myth: "If lettuce looks clean, it is clean.",
    truth:
      "Visible appearance cannot establish microbial safety. Debris may also remain hidden between overlapping leaves.",
  },
  {
    myth: "Organic vegetables do not need washing.",
    truth:
      "Organic and conventionally grown produce can both encounter soil, microorganisms and contamination during handling.",
  },
  {
    myth: "Washing removes all bacteria.",
    truth:
      "Washing can reduce microbial contamination, but it cannot guarantee the removal of every harmful microorganism.",
  },
  {
    myth: "Vinegar or lemon juice sterilizes lettuce.",
    truth:
      "Household acids are not reliable substitutes for appropriate produce washing or validated food-safety controls.",
  },
  {
    myth: "Soap makes vegetables safer.",
    truth:
      "Household soap and detergent are not appropriate for washing produce and may leave unwanted residues.",
  },
  {
    myth: "All packaged greens must be washed again.",
    truth:
      "Commercially washed produce labeled ready-to-eat can generally be used directly according to package instructions.",
  },
  {
    myth: "Wet leaves make a salad fresher.",
    truth:
      "Internal cellular hydration contributes to crispness. Excess external water can dilute dressing and reduce culinary quality.",
  },
  {
    myth: "Drying greens means dehydrating them.",
    truth:
      "A salad spinner primarily removes external water. Properly drained leaves can retain their internal moisture and crisp structure.",
  },
];

const relatedArticles = [
  {
    title: "The Art of Emulsion",
    category: "Texture & Structure",
    image: "/images/flavor-lab/emulsion.jpg",
    slug: "art-of-emulsion",
    description:
      "Discover how oil, water and emulsifiers come together to create balanced vinaigrettes and sauces.",
  },
  {
    title: "Timing Is Everything",
    category: "Flavor & Aroma",
    image: "/images/flavor-lab/herbs.jpg",
    slug: "science-of-herbs",
    description:
      "Explore how preparation, temperature and timing influence the aromatic properties of fresh herbs.",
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

function ArticleImage({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  return (
    <figure className="my-10">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 800px"
          className="object-cover"
        />
      </div>

      {caption && (
        <figcaption className="mt-3 text-center text-xs italic text-[#625C54]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function ChefInsight({
  title,
  children,
  quote,
}: {
  title: string;
  children: ReactNode;
  quote?: string;
}) {
  return (
    <aside className="my-12 bg-[#181916] p-8 md:p-12">
      <ChefHat size={36} strokeWidth={1.3} className="mb-5 text-[#C5A36B]" />

      <p className="mb-4 text-xs uppercase tracking-[0.2em] text-[#C5A36B]">
        The Chef&apos;s Insight
      </p>

      <h3 className={`${serif.className} mb-5 text-4xl text-[#F4EFE5]`}>
        {title}
      </h3>

      <div className="space-y-5 text-base leading-relaxed text-[#BEBAB1]">
        {children}
      </div>

      {quote && (
        <p className={`${serif.className} mt-8 text-3xl italic text-[#C5A36B]`}>
          {quote}
        </p>
      )}
    </aside>
  );
}

export default function BeyondTheLeavesPage() {
  return (
    <main className="bg-[#F4EFE5]">
      {/* ===================================== */}
      {/* HERO                                  */}
      {/* ===================================== */}

      <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden bg-[#181916] px-6 py-28">
        <Image
          src="/images/flavor-lab/lettuce.jpg"
          alt="Fresh lettuce leaves with delicate water droplets"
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

            <Leaf size={36} strokeWidth={1.2} className="text-[#C5A36B]" />

            <span className="h-px w-16 bg-[#C5A36B]" />
          </div>

          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-[#C5A36B]">
            Ingredient Science / 006
          </p>

          <h1
            className={`${serif.className} text-5xl font-medium leading-tight text-[#F4EFE5] md:text-8xl`}
          >
            Beyond the Leaves.
          </h1>

          <p
            className={`${script.className} mt-4 text-4xl text-[#C5A36B] md:text-7xl`}
          >
            What the eye cannot see.
          </p>

          <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
            Explore the hidden complexity of leafy vegetables, the science of
            washing, and the importance of preparation in the professional
            kitchen.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-xs uppercase tracking-wider text-white/60">
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-[#C5A36B]" />6 min read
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

          <SectionTitle>How clean is a clean-looking leaf?</SectionTitle>

          <p>
            A head of lettuce may appear fresh, vibrant and perfectly suitable
            for service. Its leaves may show no obvious signs of dirt or
            contamination.
          </p>

          <p className="mt-5">
            Yet when the layers are separated and the leaves are thoroughly
            washed, small particles of sand, soil and plant debris may become
            visible.
          </p>

          <p className="mt-5">
            This simple observation reveals an important culinary principle: the
            appearance of an ingredient does not tell us everything about its
            condition.
          </p>

          <div className="my-12 grid gap-6 sm:grid-cols-2">
            {[
              {
                title: "What We See",
                image: "/images/flavor-lab/lettuce.jpg",
                label: "Visible Appearance",
                description:
                  "Fresh green leaves that appear clean and ready for preparation.",
              },
              {
                title: "What We Overlook",
                image: "/images/flavor-lab/lettuce-sediment.jpg",
                label: "Hidden Physical Debris",
                description:
                  "Soil and sand that may be released when the leaves are separated and washed.",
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
                  <p className="text-[10px] uppercase tracking-[0.15em] text-[#A77B35]">
                    {item.label}
                  </p>

                  <h3
                    className={`${serif.className} mt-3 text-3xl text-[#2B2622]`}
                  >
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p>
            Understanding why these particles remain hidden requires us to
            examine the biological structure of leafy vegetables and the
            physical processes involved in cleaning them.
          </p>

          <blockquote className="my-12 border-l-2 border-[#A77B35] pl-7">
            <p
              className={`${serif.className} text-3xl italic leading-snug text-[#2B2622] md:text-4xl`}
            >
              Great cooking begins with attention to the details that never
              reach the plate.
            </p>

            <cite className="mt-4 block text-xs not-italic uppercase tracking-[0.2em] text-[#A77B35]">
              Xena&apos;s Flavor Lab
            </cite>
          </blockquote>
        </section>

        {/* ===================================== */}
        {/* 02 — PLANT ANATOMY                    */}
        {/* ===================================== */}

        <section id="anatomy" className="mt-24 scroll-mt-24">
          <SectionLabel>02 / Plant Anatomy</SectionLabel>

          <SectionTitle>The hidden architecture of a leaf.</SectionTitle>

          <p>
            A leaf is not simply a flat green surface. It is a complex
            biological structure designed to capture light, transport nutrients,
            exchange gases and regulate water movement.
          </p>

          <p className="mt-5">
            Its veins, folds, surface characteristics and overlapping layers
            influence how particles interact with the vegetable.
          </p>

          <LeafAnatomyDiagram />

          <div className="grid gap-5 sm:grid-cols-2">
            {leafStructures.map((item) => (
              <div key={item.title} className="border border-[#A77B35]/25 p-7">
                <Leaf
                  size={28}
                  strokeWidth={1.3}
                  className="mb-5 text-[#527C58]"
                />

                <h3 className={`${serif.className} text-3xl text-[#2B2622]`}>
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <Subheading>
            Why rinsing an intact head may be insufficient
          </Subheading>

          <p>
            Water flowing across the exterior of an intact lettuce head does not
            necessarily reach every internal surface.
          </p>

          <p className="mt-5">
            Closely overlapping leaves can restrict water movement and protect
            small particles from the mechanical action of rinsing.
          </p>

          <p className="mt-5">
            Separating the leaves increases the accessible surface area and
            makes thorough cleaning more effective.
          </p>
        </section>

        {/* ===================================== */}
        {/* 03 — CONTAMINATION                    */}
        {/* ===================================== */}

        <section id="contamination" className="mt-24 scroll-mt-24">
          <SectionLabel>03 / Food Safety & Microbiology</SectionLabel>

          <SectionTitle>Not everything can be seen.</SectionTitle>

          <p>
            Leafy vegetables can encounter contamination during cultivation,
            harvesting, transportation, storage and food preparation.
          </p>

          <p className="mt-5">
            Some contamination is immediately visible. Other forms cannot be
            identified through appearance alone.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {contaminationTypes.map((item) => {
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

                  <p className="mt-3 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <Subheading>The microbiological dimension</Subheading>

          <p>
            Microorganisms exist naturally throughout the environment. While
            many are harmless, certain pathogens can cause foodborne illness.
          </p>

          <p className="mt-5">
            Leafy vegetables may be associated with pathogens such as
            Salmonella, pathogenic Escherichia coli and Listeria monocytogenes.
          </p>

          <p className="mt-5">
            Because salads are frequently served raw, there may be no subsequent
            cooking stage to reduce these hazards through heat.
          </p>

          <div className="my-10 border border-[#527C58]/30 bg-[#E5EADD] p-7">
            <ShieldCheck size={30} className="mb-4 text-[#527C58]" />

            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-[#527C58]">
              An Important Food Safety Distinction
            </p>

            <h3 className={`${serif.className} mb-4 text-3xl text-[#2B2622]`}>
              Washing is not sterilization.
            </h3>

            <p className="text-base">
              Physical washing can remove debris and reduce some microbial
              contamination, but it cannot guarantee that produce is free of
              pathogens.
            </p>

            <p className="mt-4 text-base">
              Clear wash water is not proof of microbiological safety. Proper
              sourcing, hygiene, refrigeration and cross-contamination
              prevention remain essential.
            </p>
          </div>
        </section>

        {/* ===================================== */}
        {/* 04 — THE PHYSICS OF WASHING           */}
        {/* ===================================== */}

        <section id="washing" className="mt-24 scroll-mt-24">
          <SectionLabel>04 / The Physics of Preparation</SectionLabel>

          <SectionTitle>Washing is a process of separation.</SectionTitle>

          <p>
            Cleaning a leafy vegetable involves more than exposing it to water.
            Water movement, mechanical agitation, gravity and particle
            properties influence how physical debris is released.
          </p>

          <WashingScienceDiagram />

          <div className="space-y-7">
            {[
              {
                title: "01. Mechanical Agitation",
                description:
                  "Gentle movement of leaves through clean water can help release loosely attached soil and particles from irregular surfaces.",
              },
              {
                title: "02. Sedimentation",
                description:
                  "Some particles, particularly relatively dense sand and mineral particles, settle toward the bottom of a container under the influence of gravity.",
              },
              {
                title: "03. Physical Separation",
                description:
                  "Lifting leaves away from the settled sediment helps prevent the removed particles from being transferred directly back onto them.",
              },
              {
                title: "04. Running Water",
                description:
                  "A final rinse exposes the leaf surfaces to fresh potable water and carries away additional loosened material.",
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

          <ChefInsight
            title="Do not return the sediment to the leaves."
            quote="Cleaning is not only about release. It is also about separation."
          >
            <p>
              When heavily soiled vegetables are preliminarily washed in a
              container, dense particles may accumulate underneath the leaves.
            </p>

            <p>
              Pouring the entire container through a strainer can expose the
              greens to the same sediment again.
            </p>

            <p>
              Lift the greens away from the sediment, discard the dirty water
              and finish with a thorough rinse under clean running water.
            </p>
          </ChefInsight>

          <div className="my-10 bg-[#EAE2D4] p-7">
            <Microscope size={28} className="mb-4 text-[#A77B35]" />

            <SectionLabel>A Scientific Note</SectionLabel>

            <p className="text-base">
              Not all particles behave identically. Their settling behavior
              depends on size, density, shape and interaction with water.
              Microorganisms cannot be reliably removed through ordinary
              sedimentation.
            </p>
          </div>
        </section>

        {/* ===================================== */}
        {/* 05 — THE SCIENCE OF CRISPNESS         */}
        {/* ===================================== */}

        <section id="crispness" className="mt-24 scroll-mt-24">
          <SectionLabel>05 / Plant Physiology</SectionLabel>

          <SectionTitle>Why do leaves lose their crispness?</SectionTitle>

          <p>
            The crispness of fresh lettuce is closely associated with its
            cellular structure and hydration.
          </p>

          <p className="mt-5">
            Plant cells contain water and are surrounded by relatively rigid
            cell walls. Water inside the cells contributes to internal pressure
            against these walls.
          </p>

          <p className="mt-5">
            This internal pressure is known as
            <strong className="text-[#2B2622]"> turgor pressure.</strong>
          </p>

          {/* Turgor pressure illustration */}

          <figure className="my-12 overflow-hidden border border-[#A77B35]/30">
            <div className="bg-[#EAE2D4] px-6 py-7 text-center">
              <p className="text-xs uppercase tracking-[0.2em] text-[#A77B35]">
                Flavor Lab / Scientific Illustration
              </p>

              <h3 className={`${serif.className} mt-3 text-3xl text-[#2B2622]`}>
                The Science of Crispness
              </h3>

              <p className="mt-3 text-sm">
                Turgid versus water-depleted plant cells
              </p>
            </div>

            <div className="p-6 md:p-10">
              <svg
                viewBox="0 0 600 300"
                className="h-auto w-full"
                role="img"
                aria-label="Comparison of a hydrated plant cell with a large vacuole and a less hydrated plant cell with reduced internal pressure."
              >
                {/* Cell walls */}

                {[40, 340].map((x) => (
                  <rect
                    key={x}
                    x={x}
                    y="20"
                    width="220"
                    height="200"
                    rx="25"
                    fill="#DCE5B8"
                    stroke="#527C58"
                    strokeWidth="7"
                  />
                ))}

                {/* Hydrated cell */}

                <rect
                  x="58"
                  y="38"
                  width="184"
                  height="164"
                  rx="25"
                  fill="#A9D2D9"
                  stroke="#79AFC1"
                  strokeWidth="2"
                />

                {/* Lower hydration */}

                <path
                  d="M395 75
                     Q450 55 500 90
                     Q530 130 505 170
                     Q450 195 395 165
                     Q365 125 395 75Z"
                  fill="#A9D2D9"
                  stroke="#79AFC1"
                  strokeWidth="2"
                />

                {/* Pressure arrows */}

                {[
                  "M150 75 V43 M142 53 L150 43 L158 53",
                  "M150 165 V197 M142 187 L150 197 L158 187",
                  "M100 120 H63 M73 112 L63 120 L73 128",
                  "M200 120 H237 M227 112 L237 120 L227 128",
                ].map((d, i) => (
                  <path
                    key={i}
                    d={d}
                    stroke="#527C58"
                    strokeWidth="3"
                    fill="none"
                  />
                ))}

                <text
                  x="150"
                  y="255"
                  textAnchor="middle"
                  fontSize="18"
                  fill="#2B2622"
                >
                  Hydrated Cell
                </text>

                <text
                  x="150"
                  y="278"
                  textAnchor="middle"
                  fontSize="13"
                  fill="#527C58"
                >
                  Greater turgor pressure
                </text>

                <text
                  x="450"
                  y="255"
                  textAnchor="middle"
                  fontSize="18"
                  fill="#2B2622"
                >
                  Water-Depleted Cell
                </text>

                <text
                  x="450"
                  y="278"
                  textAnchor="middle"
                  fontSize="13"
                  fill="#625C54"
                >
                  Reduced turgor pressure
                </text>
              </svg>
            </div>

            <figcaption className="border-t border-[#A77B35]/20 px-6 py-5 text-center text-xs leading-relaxed">
              Conceptual illustration of cellular hydration and turgor pressure.
              Plant cell structures are simplified and not drawn to scale.
            </figcaption>
          </figure>

          <p>
            When plant tissue loses water, turgor pressure decreases and the
            leaves may become softer, less rigid and visibly wilted.
          </p>

          <Subheading>Can cold water restore wilted lettuce?</Subheading>

          <p>
            Mildly wilted but otherwise sound leaves may recover some crispness
            when exposed briefly to clean, cool water.
          </p>

          <p className="mt-5">
            Water uptake through living tissue can help restore hydration and
            cellular pressure. However, severely damaged or deteriorated tissue
            may not recover.
          </p>

          <p className="mt-5">
            Rehydration does not reverse spoilage or make contaminated produce
            safe.
          </p>

          <ChefInsight
            title="Internal hydration. External dryness."
            quote="A crisp leaf does not need to be a wet leaf."
          >
            <p>
              The objective is to maintain the water inside the plant tissue
              while removing unnecessary water from its exterior.
            </p>

            <p>
              This distinction explains why properly drained lettuce can remain
              beautifully crisp without carrying excess liquid onto the plate.
            </p>
          </ChefInsight>
        </section>

        {/* ===================================== */}
        {/* 06 — MOISTURE AND DRESSING            */}
        {/* ===================================== */}

        <section id="moisture" className="mt-24 scroll-mt-24">
          <SectionLabel>06 / Surface Science</SectionLabel>

          <SectionTitle>Why drying is as important as washing.</SectionTitle>

          <p>
            A properly prepared salad depends on the interaction between its
            ingredients and dressing.
          </p>

          <p className="mt-5">
            Excess water on the leaf surface introduces an additional liquid
            that was not accounted for when the dressing was prepared.
          </p>

          <p className="mt-5">
            This can dilute the concentration of salt, acidity and other flavor
            components, while also changing the way dressing coats the leaves.
          </p>

          <DressingMoistureDiagram />

          <div className="my-10 grid gap-5 sm:grid-cols-2">
            {[
              {
                icon: Droplets,
                title: "Flavor Dilution",
                description:
                  "Uncontrolled surface water reduces the concentration of seasoning and acidic ingredients in the dressing.",
              },
              {
                icon: FlaskConical,
                title: "Emulsion Behavior",
                description:
                  "Additional water changes the oil-to-water ratio and may affect viscosity and coating behavior.",
              },
              {
                icon: Leaf,
                title: "Texture",
                description:
                  "Excess liquid can collect beneath the salad and create a less controlled eating experience.",
              },
              {
                icon: ChefHat,
                title: "Presentation",
                description:
                  "Well-drained ingredients allow more precise seasoning and reduce unwanted liquid accumulation on the plate.",
              },
            ].map((item) => {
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

          <Subheading>How does a salad spinner work?</Subheading>

          <p>
            A salad spinner relies on rotational motion to separate excess water
            from the leaves.
          </p>

          <p className="mt-5">
            As the perforated basket rotates, water can move outward relative to
            the basket and escape through its openings. The basket retains the
            larger leaves while the separated water collects outside it.
          </p>

          <ArticleImage
            src="/images/flavor-lab/salad-spinner.jpg"
            alt="Fresh leafy greens inside a commercial salad spinner"
            caption="Mechanical removal of excess surface water from prepared greens."
          />

          <p>
            This is a physical separation technique. Its primary purpose is not
            to remove the internal water that contributes to the structure of
            the vegetable.
          </p>

          <Subheading>What happens after dressing is added?</Subheading>

          <p>
            Salt, acidity, mixing and exposure time can influence the texture of
            a dressed salad.
          </p>

          <p className="mt-5">
            Dissolved salt can create concentration differences that encourage
            water movement out of plant tissue. Mechanical handling and
            prolonged contact with dressing may also contribute to declining
            crispness.
          </p>

          <p className="mt-5">
            This is one reason why delicate salads are often dressed immediately
            before service.
          </p>

          <div className="my-12 border border-[#A77B35]/30 p-7">
            <SectionLabel>Connected Culinary Principles</SectionLabel>

            <h3 className={`${serif.className} text-3xl text-[#2B2622]`}>
              A great vinaigrette deserves properly prepared ingredients.
            </h3>

            <p className="mt-4 text-base">
              Dressing viscosity, emulsion stability and surface moisture work
              together to determine how a salad is coated, seasoned and
              experienced.
            </p>

            <Link
              href="/flavor-lab/art-of-emulsion"
              className="mt-6 inline-flex items-center gap-2 text-sm text-[#A77B35]"
            >
              Explore the Art of Emulsion
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>

        {/* ===================================== */}
        {/* 07 — PROFESSIONAL TECHNIQUE           */}
        {/* ===================================== */}

        <section id="technique" className="mt-24 scroll-mt-24">
          <SectionLabel>07 / The Chef&apos;s Technique</SectionLabel>

          <SectionTitle>From preparation to presentation.</SectionTitle>

          <p>
            In a professional kitchen, ingredient preparation is a controlled
            process rather than an incidental task.
          </p>

          <p className="mt-5">
            Each stage contributes to food safety, consistency, flavor and the
            quality of the final presentation.
          </p>

          <div className="my-12 grid gap-5 sm:grid-cols-3">
            {[
              {
                title: "01. Wash",
                image: "/images/flavor-lab/washing-lettuce.jpg",
                description: "Inspect, separate and rinse.",
              },
              {
                title: "02. Dry",
                image: "/images/flavor-lab/salad-spinner.jpg",
                description: "Remove excess surface water.",
              },
              {
                title: "03. Dress",
                image: "/images/flavor-lab/finished-salad.jpg",
                description: "Season with precision near service.",
              },
            ].map((item) => (
              <div key={item.title}>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 250px"
                    className="object-cover"
                  />
                </div>

                <h3
                  className={`${serif.className} mt-4 text-2xl text-[#2B2622]`}
                >
                  {item.title}
                </h3>

                <p className="mt-2 text-sm">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 space-y-8">
            {preparationSteps.map((step, index) => (
              <div
                key={step.title}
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
                    {step.title}
                  </h3>

                  <p className="text-base">{step.description}</p>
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
              Professional Cold Holding
            </p>

            <p
              className={`${serif.className} mt-5 text-5xl text-[#F4EFE5] md:text-7xl`}
            >
              41°F or below
            </p>

            <p className="mt-2 text-3xl text-[#C5A36B]">5°C</p>

            <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-[#BEBAB1]">
              The FDA Food Code identifies cut leafy greens as a food requiring
              time and temperature control for safety. The standard cold-holding
              temperature is 41°F (5°C) or below, subject to applicable
              regulatory provisions.
            </p>

            <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-[#BEBAB1]">
              For household refrigeration, FDA consumer guidance generally
              recommends 40°F (4°C) or below.
            </p>

            <p className="mx-auto mt-5 max-w-lg text-xs leading-relaxed text-[#BEBAB1]">
              Refrigeration slows microbial growth but does not eliminate
              contamination. Commercial kitchens must follow their applicable
              local food-safety regulations.
            </p>

            <a
              href="https://www.fda.gov/food/fda-food-code/food-code-2022"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#C5A36B]"
            >
              FDA Food Code
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="my-10 bg-[#EAE2D4] p-7">
            <ShieldCheck size={30} className="mb-4 text-[#527C58]" />

            <SectionLabel>Ready-to-Eat Produce</SectionLabel>

            <h3 className={`${serif.className} mb-4 text-3xl text-[#2B2622]`}>
              What about triple-washed greens?
            </h3>

            <p className="text-base">
              Commercially washed produce labeled pre-washed or ready-to-eat can
              generally be used without additional washing, provided it has been
              properly handled and package instructions are followed.
            </p>

            <p className="mt-4 text-base">
              Unnecessary rewashing can introduce contamination through hands,
              utensils or food-contact surfaces.
            </p>
          </div>
        </section>

        {/* ===================================== */}
        {/* 08 — KITCHEN DEMONSTRATION            */}
        {/* ===================================== */}

        <section id="demonstration" className="mt-24 scroll-mt-24">
          <SectionLabel>08 / Inside the Professional Kitchen</SectionLabel>

          <SectionTitle>What remains after washing?</SectionTitle>

          <p>
            The principles discussed in this article become particularly clear
            during the everyday preparation of leafy vegetables.
          </p>

          <p className="mt-5">
            Observing the sediment released during washing provides a practical
            demonstration of why apparently clean ingredients may require
            careful preparation.
          </p>

          <div className="my-12 overflow-hidden bg-[#181916]">
            <div className="grid items-center md:grid-cols-2">
              <div className="relative aspect-[3/4] overflow-hidden md:h-full">
                <Image
                  src="/images/flavor-lab/lettuce-sediment.jpg"
                  alt="Visible sediment collected during lettuce preparation"
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover"
                />
              </div>

              <div className="p-8 md:p-10">
                <Instagram
                  size={32}
                  strokeWidth={1.4}
                  className="mb-6 text-[#C5A36B]"
                />

                <p className="text-xs uppercase tracking-[0.2em] text-[#C5A36B]">
                  From the Kitchen
                </p>

                <h3
                  className={`${serif.className} mt-4 text-4xl text-[#F4EFE5]`}
                >
                  Beyond what we see.
                </h3>

                <p className="mt-5 text-sm leading-relaxed text-[#BEBAB1]">
                  A closer look at the preparation behind the plate and the
                  details that make a difference in a professional kitchen.
                </p>

                <p className="mt-5 text-sm leading-relaxed text-[#BEBAB1]">
                  Discover more culinary observations, techniques and
                  educational content through Xena&apos;s Flavor Lab.
                </p>

                <a
                  href="https://www.instagram.com/reel/DftJF00KmoC/?avpt=MXRwbXBvcWViZmVwcg=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-3 border border-[#C5A36B]/60 px-6 py-4 text-[10px] uppercase tracking-[0.15em] text-[#C5A36B] transition-colors hover:bg-[#C5A36B] hover:text-[#181916]"
                >
                  Explore on Instagram
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </div>

          <p className="text-sm italic">
            Visible sediment demonstrates physical debris removal. It is not a
            laboratory measurement of bacterial contamination or washing
            effectiveness.
          </p>
        </section>

        {/* ===================================== */}
        {/* 09 — MISCONCEPTIONS                   */}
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

                <p className="mb-2 mt-5 text-[10px] uppercase tracking-[0.2em] text-[#527C58]">
                  The Reality
                </p>

                <p className="text-base">{item.truth}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ===================================== */}
        {/* PROFESSIONAL CHECKLIST                */}
        {/* ===================================== */}

        <section className="mt-24">
          <SectionLabel>The Professional Kitchen Checklist</SectionLabel>

          <SectionTitle>Before the leaves reach the plate.</SectionTitle>

          <div className="grid gap-3 sm:grid-cols-2">
            {[
              "Clean hands and equipment",
              "Inspect ingredient quality",
              "Remove unsuitable outer leaves",
              "Separate and inspect individual layers",
              "Rinse with potable running water",
              "Prevent cross-contamination",
              "Remove excess surface moisture",
              "Maintain proper refrigeration",
              "Use clean and protected containers",
              "Dress close to service",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 border border-[#A77B35]/20 p-4 text-sm"
              >
                <Check size={18} className="shrink-0 text-[#527C58]" />

                {item}
              </div>
            ))}
          </div>
        </section>

        {/* ===================================== */}
        {/* CONCLUSION                            */}
        {/* ===================================== */}

        <section className="mt-24 border-y border-[#A77B35]/25 py-14 text-center">
          <Leaf
            size={36}
            strokeWidth={1.2}
            className="mx-auto mb-6 text-[#A77B35]"
          />

          <SectionLabel>The Flavor Lab Takeaway</SectionLabel>

          <h2
            className={`${serif.className} text-4xl leading-tight text-[#2B2622] md:text-5xl`}
          >
            Excellence begins with
            <span
              className={`${script.className} mt-2 block text-5xl text-[#A77B35] md:text-6xl`}
            >
              preparation.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl">
            Washing leafy vegetables is not simply a routine kitchen task. It
            brings together plant biology, physical separation, microbiology and
            culinary technique.
          </p>

          <p className="mx-auto mt-5 max-w-xl">
            By understanding the relationship between cleanliness, cellular
            hydration and surface moisture, chefs can create safer, more
            consistent and more thoughtfully prepared culinary experiences.
          </p>

          <p
            className={`${serif.className} mt-8 text-3xl italic text-[#A77B35]`}
          >
            Great cooking begins long before the heat.
          </p>
        </section>

        {/* ===================================== */}
        {/* REFERENCES                            */}
        {/* ===================================== */}

        <section className="mt-16">
          <SectionLabel>Scientific References</SectionLabel>

          <h3 className={`${serif.className} mb-6 text-3xl text-[#2B2622]`}>
            Further Reading
          </h3>

          <div className="space-y-6 text-sm">
            {[
              {
                author: "U.S. Food and Drug Administration",
                title: "Selecting and Serving Produce Safely",
                description:
                  "Consumer guidance on fresh produce preparation, washing, refrigeration and ready-to-eat products.",
                url: "https://www.fda.gov/food/buy-store-serve-safe-food/selecting-and-serving-produce-safely",
              },
              {
                author: "U.S. Food and Drug Administration",
                title: "FDA Food Code 2022",
                description:
                  "Model food-service guidance covering produce washing, hygiene and temperature control, including Sections 3-302.15 and 3-501.16.",
                url: "https://www.fda.gov/food/fda-food-code/food-code-2022",
              },
              {
                author: "University of Minnesota Extension",
                title: "Washing Fresh Fruits and Vegetables Safely",
                description:
                  "Practical guidance for safe handling and preparation of fresh produce.",
                url: "https://extension.umn.edu/food/preparing/cooking-at-home/washing-fresh-fruits-and-vegetables",
              },
              {
                author: "FoodSafety.gov",
                title: "Safe Ways to Handle and Clean Produce",
                description:
                  "Food-safety recommendations concerning produce washing and inappropriate cleaning chemicals.",
                url: "https://www.foodsafety.gov/blog/safe-ways-handle-and-clean-produce",
              },
            ].map((source) => (
              <div
                key={source.title}
                className="border-b border-[#A77B35]/20 pb-6"
              >
                <p className="font-medium text-[#2B2622]">{source.author}</p>

                <p className="mt-2 italic">{source.title}</p>

                <p className="mt-3">{source.description}</p>

                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-[#A77B35]"
                >
                  Read the reference
                  <ArrowUpRight size={15} />
                </a>
              </div>
            ))}

            <div className="border-b border-[#A77B35]/20 pb-6">
              <p className="font-medium text-[#2B2622]">Harold McGee</p>

              <p className="mt-2 italic">
                On Food and Cooking: The Science and Lore of the Kitchen.
                Revised edition, 2004.
              </p>

              <p className="mt-3">
                Further reading on plant tissues, vegetable preparation and
                culinary science.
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
