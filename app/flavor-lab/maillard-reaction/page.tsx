import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import {
  FlaskConical,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  Clock,
  Flame,
  Droplets,
  Thermometer,
  Hexagon,
  ChefHat,
  UtensilsCrossed,
} from "lucide-react";

import { serif, script } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "The Maillard Reaction | Xena's Flavor Lab",
  description:
    "Discover the chemistry behind the perfect sear. Learn how amino acids, reducing sugars, heat and moisture transform ingredients into extraordinary flavors.",

  alternates: {
    canonical: "https://www.xenasflavorlab.com/flavor-lab/maillard-reaction",
  },

  openGraph: {
    title: "The Maillard Reaction — The Chemistry of a Perfect Sear",
    description:
      "Understanding the invisible chemistry behind extraordinary flavor.",
    type: "article",
    url: "https://www.xenasflavorlab.com/flavor-lab/maillard-reaction",
    images: [
      {
        url: "https://www.xenasflavorlab.com/images/flavor-lab/maillard.jpg",
        alt: "A beautifully seared steak demonstrating the Maillard reaction",
      },
    ],
  },
};

const factors = [
  {
    icon: Thermometer,
    title: "Temperature",
    description:
      "Higher temperatures generally accelerate browning. In everyday cooking, rapid browning often becomes noticeable around 140–165°C (284–329°F), although the reaction can occur at much lower temperatures.",
  },
  {
    icon: Droplets,
    title: "Moisture",
    description:
      "Excess surface moisture delays browning because energy must first evaporate the water. A moderately dry surface encourages faster browning.",
  },
  {
    icon: Clock,
    title: "Time",
    description:
      "Flavor development requires time. Too little produces insufficient browning; excessive heating can introduce bitterness and burning.",
  },
  {
    icon: FlaskConical,
    title: "pH Level",
    description:
      "More alkaline conditions generally accelerate the Maillard reaction, while acidic conditions tend to slow it down.",
  },
];

const techniques = [
  {
    title: "Dry the surface",
    description:
      "Pat meat or seafood dry with a paper towel before cooking. Removing excess surface moisture allows the surface temperature to rise more efficiently.",
  },
  {
    title: "Preheat the cooking surface",
    description:
      "Use a sufficiently hot, heavy-bottomed or cast-iron pan. A pan with good heat retention helps maintain its temperature when cold ingredients are introduced.",
  },
  {
    title: "Choose the right cooking fat",
    description:
      "Use a cooking oil suitable for high-temperature searing. Whole butter can be introduced later to add flavor while reducing the risk of burning its milk solids.",
  },
  {
    title: "Avoid overcrowding",
    description:
      "Too many ingredients release moisture and lower the temperature of the pan. Cook in batches when necessary to maintain effective browning.",
  },
  {
    title: "Allow proper surface contact",
    description:
      "Give the ingredient sufficient contact with the cooking surface to develop color. Turn it as needed to achieve even browning without overcooking the interior.",
  },
  {
    title: "Use the fond",
    description:
      "The browned deposits left in a pan contain concentrated flavors. Deglaze with stock, wine or another suitable liquid to incorporate these flavors into a sauce.",
  },
];

const comparisons = [
  {
    title: "The Maillard Reaction",
    points: [
      "Involves amino compounds and reducing sugars.",
      "Creates roasted, nutty, savory and toasted aromas.",
      "Occurs in seared meat, bread crust and roasted coffee.",
      "Produces numerous flavor compounds and brown pigments.",
    ],
  },
  {
    title: "Caramelization",
    points: [
      "Involves the thermal transformation of sugars.",
      "Does not require amino acids or proteins.",
      "Creates caramel-like, sweet, nutty and sometimes bitter flavors.",
      "Occurs when sugar is heated sufficiently.",
    ],
  },
];

const relatedArticles = [
  {
    title: "Timing Is Everything",
    category: "Flavor & Aroma",
    image: "/images/flavor-lab/herbs.jpg",
    slug: "science-of-herbs",
    description:
      "Discover how heat and timing influence the aromatic compounds in fresh herbs.",
  },
  {
    title: "The Art of Emulsion",
    category: "Texture & Structure",
    image: "/images/flavor-lab/emulsion.jpg",
    slug: "art-of-emulsion",
    description:
      "Understand the science behind silky sauces and stable dressings.",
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

export default function MaillardReactionPage() {
  return (
    <main className="bg-[#F4EFE5]">
      {/* ===================================== */}
      {/* ARTICLE HERO                          */}
      {/* ===================================== */}

      <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden bg-[#181916] px-6 py-28">
        <Image
          src="/images/flavor-lab/maillard.jpg"
          alt="A golden-brown seared steak in a cast-iron pan"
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

            <FlaskConical
              size={34}
              strokeWidth={1.2}
              className="text-[#C5A36B]"
            />

            <span className="h-px w-16 bg-[#C5A36B]" />
          </div>

          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-[#C5A36B]">
            Culinary Chemistry / 001
          </p>

          <h1
            className={`${serif.className} text-5xl font-medium leading-tight text-[#F4EFE5] md:text-8xl`}
          >
            The Maillard Reaction.
          </h1>

          <p
            className={`${script.className} mt-4 text-4xl text-[#C5A36B] md:text-6xl`}
          >
            The chemistry of a perfect sear.
          </p>

          <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
            Understanding the invisible chemistry behind extraordinary flavor.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-xs uppercase tracking-wider text-white/60">
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-[#C5A36B]" />5 min read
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
          <p className="mb-5 text-xs uppercase tracking-[0.2em] text-[#A77B35]">
            Inside This Article
          </p>

          <div className="grid gap-3 text-sm sm:grid-cols-2">
            {[
              ["question", "Why browning creates flavor"],
              ["science", "The science behind the reaction"],
              ["factors", "The four controlling factors"],
              ["comparison", "Maillard vs. caramelization"],
              ["technique", "The chef's technique"],
              ["misconceptions", "Common misconceptions"],
            ].map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className="flex items-center gap-2 transition-colors hover:text-[#A77B35]"
              >
                <ArrowRight size={14} className="text-[#A77B35]" />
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

          <SectionTitle>Why does browning create flavor?</SectionTitle>

          <p>
            Imagine two identical cuts of beef. One is gently cooked in water,
            while the other is placed onto a hot cast-iron pan. Both may reach
            the same internal temperature, yet their aromas, textures and
            flavors can be remarkably different.
          </p>

          <p className="mt-5">
            The first may taste mild and delicate. The second develops a rich,
            roasted aroma and a beautifully browned exterior.
          </p>

          <p className="mt-5">
            What creates this transformation? The answer lies partly in one of
            the most important chemical processes in the culinary world: the{" "}
            <strong className="text-[#2B2622]">Maillard reaction.</strong>
          </p>

          <blockquote className="my-12 border-l-2 border-[#A77B35] pl-7">
            <p
              className={`${serif.className} text-3xl italic leading-snug text-[#2B2622] md:text-4xl`}
            >
              Flavor is not simply found within ingredients. It can also be
              created through cooking.
            </p>

            <cite className="mt-4 block text-xs not-italic uppercase tracking-[0.2em] text-[#A77B35]">
              Xena&apos;s Flavor Lab
            </cite>
          </blockquote>
        </section>

        {/* ===================================== */}
        {/* 02 — THE SCIENCE                      */}
        {/* ===================================== */}

        <section id="science" className="mt-20 scroll-mt-24">
          <SectionLabel>02 / The Science</SectionLabel>

          <SectionTitle>When heat becomes flavor.</SectionTitle>

          <p>
            First described in 1912 by French chemist Louis Camille Maillard,
            the Maillard reaction is a form of non-enzymatic browning.
          </p>

          <p className="mt-5">
            It begins when reactive amino groups, found in amino acids, peptides
            and proteins, interact with the carbonyl groups of reducing sugars.
            This initial interaction triggers a network of chemical
            transformations.
          </p>

          <p className="mt-5">
            Rather than producing a single substance, these reactions generate a
            diverse collection of compounds. Some contribute roasted and nutty
            aromas, while others contribute color and taste.
          </p>

          {/* Scientific reaction diagram */}

          <figure className="my-12 overflow-hidden border border-[#A77B35]/30">
            <div className="bg-[#EAE2D4] px-6 py-5 text-center">
              <p className="text-xs uppercase tracking-[0.2em] text-[#A77B35]">
                Flavor Lab / Scientific Illustration
              </p>

              <h3 className={`${serif.className} mt-2 text-3xl text-[#2B2622]`}>
                The Chemistry of Browning
              </h3>
            </div>

            <div className="p-6 md:p-10">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col items-center border border-[#A77B35]/20 bg-[#EAE2D4]/50 p-5 text-center">
                  <FlaskConical
                    size={35}
                    strokeWidth={1.3}
                    className="mb-4 text-[#A77B35]"
                  />

                  <h4
                    className={`${serif.className} text-xl text-[#2B2622] md:text-2xl`}
                  >
                    Amino Compounds
                  </h4>

                  <p className="mt-2 text-xs">
                    Amino acids, peptides and proteins
                  </p>
                </div>

                <div className="flex flex-col items-center border border-[#A77B35]/20 bg-[#EAE2D4]/50 p-5 text-center">
                  <Hexagon
                    size={35}
                    strokeWidth={1.3}
                    className="mb-4 text-[#A77B35]"
                  />

                  <h4
                    className={`${serif.className} text-xl text-[#2B2622] md:text-2xl`}
                  >
                    Reducing Sugars
                  </h4>

                  <p className="mt-2 text-xs">Glucose, fructose and others</p>
                </div>
              </div>

              <div className="flex flex-col items-center gap-4 py-6">
                <ArrowDown size={22} className="text-[#A77B35]" />

                <div className="flex items-center gap-3 text-sm font-medium text-[#2B2622]">
                  <Flame size={26} className="text-[#A77B35]" />
                  Heat + Time
                </div>

                <ArrowDown size={22} className="text-[#A77B35]" />
              </div>

              <div className="bg-[#2B2622] p-7 text-center">
                <p className={`${serif.className} text-3xl text-[#C5A36B]`}>
                  Maillard Reaction
                </p>

                <div className="my-4 h-px bg-[#C5A36B]/30" />

                <p className="text-sm tracking-wide text-[#F4EFE5]">
                  Aroma · Flavor · Brown Pigments
                </p>
              </div>
            </div>

            <figcaption className="border-t border-[#A77B35]/20 px-6 py-4 text-center text-xs">
              Figure 1. A simplified conceptual illustration of the Maillard
              reaction, rather than a complete chemical reaction equation.
            </figcaption>
          </figure>

          <h3 className={`${serif.className} mb-5 text-3xl text-[#2B2622]`}>
            Three stages of transformation
          </h3>

          <p>
            Although the chemistry is complex, the process can be understood
            through three general stages.
          </p>

          <div className="mt-8 space-y-7">
            {[
              {
                number: "01",
                title: "Initial reaction",
                text: "A reducing sugar reacts with an amino group, forming an unstable intermediate that can subsequently rearrange.",
              },
              {
                number: "02",
                title: "Flavor development",
                text: "Intermediate molecules undergo further reactions and generate compounds responsible for characteristic roasted, toasted and savory aromas.",
              },
              {
                number: "03",
                title: "Color development",
                text: "Further reactions generate complex products, including brown pigments known as melanoidins.",
              },
            ].map((stage) => (
              <div
                key={stage.number}
                className="flex gap-5 border-b border-[#A77B35]/20 pb-7"
              >
                <span className={`${serif.className} text-4xl text-[#A77B35]`}>
                  {stage.number}
                </span>

                <div>
                  <h4 className={`${serif.className} text-2xl text-[#2B2622]`}>
                    {stage.title}
                  </h4>

                  <p className="mt-3 text-base">{stage.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===================================== */}
        {/* 03 — CONTROLLING FACTORS              */}
        {/* ===================================== */}

        <section id="factors" className="mt-24 scroll-mt-24">
          <SectionLabel>03 / The Variables</SectionLabel>

          <SectionTitle>Four factors that shape flavor.</SectionTitle>

          <p>
            Understanding the Maillard reaction means understanding the
            conditions that influence it. In a professional kitchen, controlling
            these variables helps produce consistent results.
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

          <div className="mt-10 bg-[#EAE2D4] p-7">
            <div className="mb-4 flex items-center gap-3">
              <FlaskConical size={24} className="text-[#A77B35]" />

              <span className="text-xs uppercase tracking-[0.2em] text-[#A77B35]">
                A Scientific Note
              </span>
            </div>

            <p className="text-base">
              The Maillard reaction does not have one universal starting
              temperature. Its speed depends on the combination of temperature,
              time, water activity, pH and the ingredients involved.
            </p>
          </div>
        </section>

        {/* ===================================== */}
        {/* 04 — COMPARISON                       */}
        {/* ===================================== */}

        <section id="comparison" className="mt-24 scroll-mt-24">
          <SectionLabel>04 / Understanding the Difference</SectionLabel>

          <SectionTitle>Maillard reaction or caramelization?</SectionTitle>

          <p>
            Both processes produce browning, and both can contribute to
            delicious food. However, they are chemically different mechanisms.
          </p>

          <div className="my-10 grid gap-5 sm:grid-cols-2">
            {comparisons.map((comparison) => (
              <div
                key={comparison.title}
                className="border border-[#A77B35]/30"
              >
                <div className="bg-[#2B2622] p-5">
                  <h3 className={`${serif.className} text-2xl text-[#C5A36B]`}>
                    {comparison.title}
                  </h3>
                </div>

                <ul className="space-y-5 p-6 text-sm leading-relaxed">
                  {comparison.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A77B35]" />

                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p>
            In real cooking, different browning processes may occur
            simultaneously. Roasted vegetables, baked pastries and other complex
            foods can develop flavor through more than one mechanism.
          </p>
        </section>

        {/* ===================================== */}
        {/* 05 — CHEF'S TECHNIQUE                 */}
        {/* ===================================== */}

        <section id="technique" className="mt-24 scroll-mt-24">
          <SectionLabel>05 / From Science to Practice</SectionLabel>

          <SectionTitle>Mastering the perfect sear.</SectionTitle>

          <p>
            Scientific knowledge becomes valuable when it changes the way we
            cook. The following techniques translate culinary chemistry into
            practical kitchen decisions.
          </p>

          <figure className="my-12">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src="/images/flavor-lab/maillard-searing.jpg"
                alt="Steak developing a deep brown crust during searing"
                fill
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-cover"
              />
            </div>

            <figcaption className="mt-4 text-center text-xs italic">
              Developing surface color through controlled heat and proper
              moisture management.
            </figcaption>
          </figure>

          <div className="space-y-8">
            {techniques.map((technique, index) => (
              <div
                key={technique.title}
                className="flex gap-5 border-b border-[#A77B35]/20 pb-8"
              >
                <span className={`${serif.className} text-4xl text-[#A77B35]`}>
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3
                    className={`${serif.className} mb-3 text-3xl text-[#2B2622]`}
                  >
                    {technique.title}
                  </h3>

                  <p className="text-base">{technique.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Chef's insight */}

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
              Listen to the pan.
            </h3>

            <p className="text-base leading-relaxed text-[#BEBAB1]">
              Cooking is not exclusively about following temperatures and
              timers. The sound of moisture evaporating, the changing aroma and
              the developing color all provide valuable information about what
              is happening at the surface of the food.
            </p>

            <p className="mt-5 text-base leading-relaxed text-[#BEBAB1]">
              Science explains the process. Experience helps us recognize the
              moment.
            </p>
          </div>
        </section>

        {/* ===================================== */}
        {/* 06 — COMMON MISCONCEPTIONS            */}
        {/* ===================================== */}

        <section id="misconceptions" className="mt-24 scroll-mt-24">
          <SectionLabel>06 / Culinary Misconceptions</SectionLabel>

          <SectionTitle>Separating science from myth.</SectionTitle>

          <div className="mt-8 space-y-6">
            {[
              {
                myth: "Searing seals in the juices.",
                truth:
                  "Searing creates flavor and surface texture, but it does not form a waterproof barrier. Moisture continues to escape during cooking.",
              },
              {
                myth: "The reaction only happens above 140°C.",
                truth:
                  "The reaction can occur at lower temperatures. Higher temperatures simply accelerate many of the reactions involved.",
              },
              {
                myth: "More browning always means more flavor.",
                truth:
                  "Excessive heating can introduce bitter flavors and unwanted compounds. A desirable brown crust is different from a burnt surface.",
              },
              {
                myth: "A browned exterior means the food is fully cooked.",
                truth:
                  "Surface color does not establish internal doneness or food safety. Use an appropriate food thermometer and follow safe internal-temperature guidelines.",
              },
            ].map((item) => (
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
        {/* 07 — CONCLUSION                       */}
        {/* ===================================== */}

        <section className="mt-24 border-y border-[#A77B35]/25 py-14 text-center">
          <FlaskConical
            size={35}
            strokeWidth={1.2}
            className="mx-auto mb-6 text-[#A77B35]"
          />

          <SectionLabel>The Flavor Lab Takeaway</SectionLabel>

          <h2
            className={`${serif.className} text-4xl leading-tight text-[#2B2622] md:text-5xl`}
          >
            Great flavor is
            <span
              className={`${script.className} mt-2 block text-5xl text-[#A77B35] md:text-6xl`}
            >
              not accidental.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl">
            The Maillard reaction reminds us that cooking is a process of
            transformation. Through the careful control of heat, time and
            moisture, ordinary ingredients can develop extraordinary character.
          </p>

          <p className="mx-auto mt-5 max-w-xl">
            Understanding the science allows us to move beyond simply following
            recipes and begin making more intentional culinary decisions.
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

          <div className="space-y-5 text-sm">
            <div className="border-b border-[#A77B35]/20 pb-5">
              <p className="font-medium text-[#2B2622]">
                El Hosry et al. (2025)
              </p>

              <p className="mt-2">
                Maillard Reaction: Mechanism, Influencing Parameters,
                Advantages, Disadvantages, and Food Industrial Applications: A
                Review.
              </p>

              <p className="mt-1 italic">Foods, 14(11), 1881.</p>

              <a
                href="https://doi.org/10.3390/foods14111881"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 text-[#A77B35] underline-offset-4 hover:underline"
              >
                Read the publication
                <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="border-b border-[#A77B35]/20 pb-5">
              <p className="font-medium text-[#2B2622]">
                Shakoor et al. (2022)
              </p>

              <p className="mt-2">
                Maillard reaction chemistry in formation of critical
                intermediates and flavour compounds and their antioxidant
                properties.
              </p>

              <p className="mt-1 italic">Food Chemistry, 393, 133416.</p>

              <a
                href="https://www.sciencedirect.com/science/article/pii/S0308814622013784"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 text-[#A77B35] underline-offset-4 hover:underline"
              >
                Read the publication
                <ArrowUpRight size={14} />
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
                  className={`${serif.className} mt-3 text-3xl text-[#2B2622] group-hover:text-[#A77B35]`}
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

      {/* ===================================== */}
      {/* BOOKING CTA                           */}
      {/* ===================================== */}

      <section className="bg-[#181916] px-6 py-24 text-center md:py-32">
        <div className="mx-auto max-w-3xl">
          <div className="mb-7 flex items-center justify-center gap-5">
            <span className="h-px w-16 bg-[#C5A36B]" />

            <UtensilsCrossed
              size={32}
              strokeWidth={1.3}
              className="text-[#C5A36B]"
            />

            <span className="h-px w-16 bg-[#C5A36B]" />
          </div>

          <p className="mb-6 text-xs uppercase tracking-[0.25em] text-[#C5A36B]">
            From Theory to Table
          </p>

          <h2
            className={`${serif.className} text-5xl leading-tight text-[#F4EFE5] md:text-7xl`}
          >
            Experience the science of
            <span className={`${script.className} mt-2 block text-[#C5A36B]`}>
              extraordinary flavor.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl leading-relaxed text-[#BEBAB1]">
            Discover what happens when culinary knowledge, creativity and
            genuine hospitality come together at your table.
          </p>

          <Link
            href="/#inquiry"
            className="group mt-10 inline-flex items-center gap-4 bg-[#C5A36B] px-8 py-5 text-xs font-medium uppercase tracking-[0.15em] text-[#181916] transition-colors hover:bg-[#D5BC89]"
          >
            Design Your Experience
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>
    </main>
  );
}
