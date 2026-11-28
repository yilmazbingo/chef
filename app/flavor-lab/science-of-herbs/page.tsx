import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import {
  Leaf,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  Clock,
  Flame,
  Droplets,
  Wind,
  FlaskConical,
  ChefHat,
  Thermometer,
} from "lucide-react";

import { serif, script } from "@/lib/fonts";
import LabCTA from "@/components/flavor-lab/LabCTA";
import HerbCookingGraph from "@/components/flavor-lab/HerbCookingGraph";

export const metadata: Metadata = {
  title: "The Science of Herbs | Xena's Flavor Lab",

  description:
    "Discover how heat, timing and aromatic compounds influence the flavor of culinary herbs. Learn when to add fresh and dried herbs for better cooking.",

  alternates: {
    canonical: "https://www.xenasflavorlab.com/flavor-lab/science-of-herbs",
  },

  openGraph: {
    title: "Timing Is Everything — The Science of Herbs",

    description:
      "Explore the chemistry of aromatic herbs and the relationship between heat, time and flavor.",

    type: "article",

    url: "https://www.xenasflavorlab.com/flavor-lab/science-of-herbs",

    images: [
      {
        url: "https://www.xenasflavorlab.com/images/flavor-lab/herbs.jpg",
        alt: "Fresh aromatic culinary herbs",
      },
    ],
  },
};

const aromaticCompounds = [
  {
    herb: "Thyme",
    compound: "Thymol",
    aroma: "Earthy, herbal, medicinal",
  },
  {
    herb: "Rosemary",
    compound: "1,8-Cineole, pinene",
    aroma: "Pine-like, woody, eucalyptus-like",
  },
  {
    herb: "Basil",
    compound: "Linalool, eugenol",
    aroma: "Floral, sweet, clove-like",
  },
  {
    herb: "Oregano",
    compound: "Carvacrol, thymol",
    aroma: "Warm, pungent, herbal",
  },
  {
    herb: "Mint",
    compound: "Menthol (peppermint)",
    aroma: "Cooling, fresh",
  },
  {
    herb: "Cilantro",
    compound: "Aliphatic aldehydes",
    aroma: "Citrusy, green, sometimes soapy",
  },
  {
    herb: "Dill",
    compound: "Alpha-phellandrene",
    aroma: "Fresh, green, citrus-like",
  },
  {
    herb: "Sage",
    compound: "Camphor, thujone",
    aroma: "Earthy, woody, camphor-like",
  },
];

const factors = [
  {
    icon: Thermometer,
    title: "Temperature",
    description:
      "Heat accelerates the release of aromatic compounds. However, prolonged or intense heating can also cause evaporation, oxidation and chemical degradation.",
  },
  {
    icon: Clock,
    title: "Time",
    description:
      "Longer cooking allows flavor compounds to migrate into the surrounding ingredients, but it can also reduce the fresh aromatic character of delicate herbs.",
  },
  {
    icon: Droplets,
    title: "The Cooking Medium",
    description:
      "Many aromatic compounds dissolve more readily in fat than in water. Oil, butter and other fats can help extract and distribute these compounds throughout a dish.",
  },
  {
    icon: Wind,
    title: "Volatility",
    description:
      "Volatile compounds readily enter the air, allowing us to perceive their aromas. Cooking conditions influence how much aroma escapes and how much remains in the food.",
  },
];

const techniques = [
  {
    title: "Build an aromatic foundation",
    description:
      "Introduce robust herbs such as rosemary, bay leaf and thyme during the earlier stages of appropriate slow-cooked dishes. This allows their flavors to become integrated into stocks, sauces and braises.",
  },
  {
    title: "Bloom herbs gently in fat",
    description:
      "Briefly heating suitable herbs in oil or butter can help release and distribute fat-soluble aromatic compounds. Avoid excessive heat, which can scorch the herbs and create bitter flavors.",
  },
  {
    title: "Use herbs in multiple stages",
    description:
      "Adding one portion during cooking and another near the end creates layers of flavor. The first develops an integrated aromatic foundation, while the second preserves a fresher character.",
  },
  {
    title: "Protect delicate herbs",
    description:
      "Add basil, cilantro, chives and other delicate herbs near the end when their fresh aroma is important. Residual heat is often sufficient to release their fragrance.",
  },
  {
    title: "Adjust fresh and dried quantities",
    description:
      "Dried herbs are generally more concentrated by weight, but drying also changes their aromatic profile. A common starting point is one teaspoon of dried herbs for one tablespoon of fresh herbs, adjusted according to taste.",
  },
  {
    title: "Cut herbs close to service",
    description:
      "Chopping damages plant cells and releases aromatic compounds. Preparing delicate herbs shortly before serving can help preserve their fragrance, color and texture.",
  },
];

const misconceptions = [
  {
    myth: "All fresh herbs should be added at the end.",
    truth:
      "The ideal timing depends on the herb, the cooking method and the desired result. Rosemary, thyme and sage can benefit from earlier addition, while fresh basil and chives are often used to finish dishes.",
  },
  {
    myth: "Dried herbs are always stronger than fresh herbs.",
    truth:
      "Drying removes water and concentrates some components, but it also causes the loss or transformation of aromatic compounds. Dried herbs are not simply stronger versions of fresh herbs.",
  },
  {
    myth: "The longer herbs cook, the more flavor they produce.",
    truth:
      "Longer cooking can improve extraction, but it can also cause aromatic compounds to escape or degrade. Flavor extraction and aroma preservation must be balanced.",
  },
  {
    myth: "Thyme should only be added at the beginning.",
    truth:
      "Thyme can be used at multiple stages. Early addition creates a more integrated flavor, while a small amount of fresh thyme near the end can provide a brighter aromatic finish.",
  },
];

const relatedArticles = [
  {
    title: "The Maillard Reaction",
    category: "Culinary Chemistry",
    image: "/images/flavor-lab/maillard.jpg",
    slug: "maillard-reaction",
    description:
      "Discover the chemical reactions that transform heat into color, aroma and extraordinary flavor.",
  },
  {
    title: "The Art of Emulsion",
    category: "Texture & Structure",
    image: "/images/flavor-lab/emulsion.jpg",
    slug: "art-of-emulsion",
    description:
      "Understand how ingredients that naturally separate come together in silky sauces.",
  },
];

const contents = [
  ["question", "Why timing matters"],
  ["science", "The chemistry of aroma"],
  ["compounds", "Aromatic compounds"],
  ["factors", "The four controlling factors"],
  ["classification", "Robust and delicate herbs"],
  ["fresh-dried", "Fresh versus dried herbs"],
  ["technique", "The chef's technique"],
  ["misconceptions", "Common misconceptions"],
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

export default function ScienceOfHerbsPage() {
  return (
    <main className="bg-[#F4EFE5]">
      {/* ===================================== */}
      {/* ARTICLE HERO                          */}
      {/* ===================================== */}

      <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden bg-[#181916] px-6 py-28">
        <Image
          src="/images/flavor-lab/herbs.jpg"
          alt="Fresh rosemary, thyme, basil and aromatic culinary herbs"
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

            <Leaf size={36} strokeWidth={1.2} className="text-[#C5A36B]" />

            <span className="h-px w-16 bg-[#C5A36B]" />
          </div>

          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-[#C5A36B]">
            Flavor & Aroma / 002
          </p>

          <h1
            className={`${serif.className} text-5xl font-medium leading-tight text-[#F4EFE5] md:text-8xl`}
          >
            Timing Is Everything.
          </h1>

          <p
            className={`${script.className} mt-4 text-5xl text-[#C5A36B] md:text-7xl`}
          >
            The science of herbs.
          </p>

          <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
            Discover how temperature, time and aromatic compounds shape the
            character of every dish.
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
            {contents.map(([id, label]) => (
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

          <SectionTitle>Why does timing change everything?</SectionTitle>

          <p>
            Imagine preparing two identical tomato sauces. Both contain the same
            tomatoes, olive oil, garlic and fresh basil.
          </p>

          <p className="mt-5">
            In the first sauce, basil is added at the beginning and allowed to
            simmer for an hour. In the second, basil is introduced shortly
            before serving.
          </p>

          <p className="mt-5">
            Although the ingredients are identical, the aromatic experience can
            be remarkably different. The first sauce may develop a more
            integrated, cooked herbal character, while the second may retain a
            brighter and fresher basil aroma.
          </p>

          <p className="mt-5">
            The difference lies in the chemistry of
            <strong className="text-[#2B2622]">
              {" "}
              volatile aromatic compounds.
            </strong>
          </p>

          <blockquote className="my-12 border-l-2 border-[#A77B35] pl-7">
            <p
              className={`${serif.className} text-3xl italic leading-snug text-[#2B2622] md:text-4xl`}
            >
              Knowing which ingredient to use is knowledge. Knowing when to use
              it is technique.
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

          <SectionTitle>The invisible world of aroma.</SectionTitle>

          <p>
            Culinary herbs contain a complex mixture of naturally occurring
            chemical compounds. Many of the compounds responsible for their
            characteristic aromas are volatile organic compounds.
          </p>

          <p className="mt-5">
            These molecules can enter the air and interact with olfactory
            receptors in the nose. This is one of the reasons herbs contribute
            so significantly to our perception of flavor.
          </p>

          <p className="mt-5">
            Aromatic compounds may be stored in specialized structures within
            the plant, including glandular trichomes and oil-containing tissues.
            Chopping, crushing, chewing and heating can release these compounds.
          </p>

          <p className="mt-5">
            However, releasing aroma is not the same as preserving it. Heat can
            accelerate extraction while simultaneously increasing evaporation
            and chemical transformation.
          </p>

          {/* Scientific illustration */}

          <figure className="my-12 overflow-hidden border border-[#A77B35]/30">
            <div className="bg-[#EAE2D4] px-6 py-5 text-center">
              <p className="text-xs uppercase tracking-[0.2em] text-[#A77B35]">
                Flavor Lab / Scientific Illustration
              </p>

              <h3 className={`${serif.className} mt-2 text-3xl text-[#2B2622]`}>
                From Herb to Aroma
              </h3>
            </div>

            <div className="p-6 md:p-10">
              <div className="flex flex-col items-center gap-3 border border-[#A77B35]/20 bg-[#EAE2D4]/50 p-6 text-center">
                <Leaf size={40} strokeWidth={1.3} className="text-[#A77B35]" />

                <h4 className={`${serif.className} text-2xl text-[#2B2622]`}>
                  Plant Tissue
                </h4>

                <p className="text-sm">
                  Naturally occurring aromatic compounds
                </p>
              </div>

              <div className="flex flex-col items-center gap-3 py-6">
                <ArrowDown size={22} className="text-[#A77B35]" />

                <div className="flex items-center gap-3 text-sm font-medium text-[#2B2622]">
                  <Flame size={25} className="text-[#A77B35]" />
                  Cutting · Crushing · Heating
                </div>

                <ArrowDown size={22} className="text-[#A77B35]" />
              </div>

              <div className="bg-[#2B2622] p-6 text-center">
                <FlaskConical
                  size={32}
                  className="mx-auto mb-3 text-[#C5A36B]"
                />

                <p className={`${serif.className} text-3xl text-[#C5A36B]`}>
                  Released Aromatic Compounds
                </p>
              </div>

              <div className="flex justify-center py-5">
                <ArrowDown size={22} className="text-[#A77B35]" />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="border border-[#A77B35]/25 p-5 text-center">
                  <Droplets size={30} className="mx-auto mb-3 text-[#A77B35]" />

                  <h4 className={`${serif.className} text-2xl text-[#2B2622]`}>
                    Flavor Extraction
                  </h4>

                  <p className="mt-2 text-sm">
                    Compounds migrate into the food and cooking medium.
                  </p>
                </div>

                <div className="border border-[#A77B35]/25 p-5 text-center">
                  <Wind size={30} className="mx-auto mb-3 text-[#A77B35]" />

                  <h4 className={`${serif.className} text-2xl text-[#2B2622]`}>
                    Aroma Release
                  </h4>

                  <p className="mt-2 text-sm">
                    Volatile molecules enter the air and become perceptible.
                  </p>
                </div>
              </div>
            </div>

            <figcaption className="border-t border-[#A77B35]/20 px-6 py-4 text-center text-xs">
              Figure 1. A simplified illustration of aromatic compound release
              and extraction. Chemical transformations may also occur during
              cooking.
            </figcaption>
          </figure>
        </section>

        {/* ===================================== */}
        {/* 03 — AROMATIC COMPOUNDS               */}
        {/* ===================================== */}

        <section id="compounds" className="mt-24 scroll-mt-24">
          <SectionLabel>03 / Culinary Chemistry</SectionLabel>

          <SectionTitle>The molecules behind the fragrance.</SectionTitle>

          <p>
            Each herb possesses a distinctive chemical profile. Its aroma is not
            usually produced by one molecule alone, but by a combination of
            compounds interacting with one another.
          </p>

          <p className="mt-5">
            Terpenes, terpenoids, phenolic compounds and aldehydes are among the
            chemical groups that contribute to the characteristic aromas of
            culinary herbs.
          </p>

          <div className="my-10 overflow-x-auto border border-[#A77B35]/25">
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead className="bg-[#2B2622] text-[#C5A36B]">
                <tr>
                  <th scope="col" className="px-5 py-5 font-medium">
                    Herb
                  </th>

                  <th scope="col" className="px-5 py-5 font-medium">
                    Aromatic Compound
                  </th>

                  <th scope="col" className="px-5 py-5 font-medium">
                    Aroma Profile
                  </th>
                </tr>
              </thead>

              <tbody>
                {aromaticCompounds.map((item, index) => (
                  <tr
                    key={item.herb}
                    className={`border-b border-[#A77B35]/15 ${
                      index % 2 === 0 ? "bg-[#EAE2D4]/40" : ""
                    }`}
                  >
                    <th
                      scope="row"
                      className="px-5 py-5 font-medium text-[#2B2622]"
                    >
                      {item.herb}
                    </th>

                    <td className="px-5 py-5">{item.compound}</td>

                    <td className="px-5 py-5">{item.aroma}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-[#EAE2D4] p-7">
            <div className="mb-4 flex items-center gap-3">
              <FlaskConical size={24} className="text-[#A77B35]" />

              <span className="text-xs uppercase tracking-[0.2em] text-[#A77B35]">
                A Scientific Note
              </span>
            </div>

            <p className="text-base">
              The compounds listed above are representative examples, not
              complete chemical profiles. Herb variety, genetics, growing
              conditions, maturity, harvesting and storage can all influence
              their chemical composition.
            </p>
          </div>
        </section>

        {/* ===================================== */}
        {/* 04 — CONTROLLING FACTORS              */}
        {/* ===================================== */}

        <section id="factors" className="mt-24 scroll-mt-24">
          <SectionLabel>04 / The Variables</SectionLabel>

          <SectionTitle>Four factors that shape aroma.</SectionTitle>

          <p>
            Working with herbs requires balancing the extraction of desirable
            compounds with the preservation of their aromatic character. Four
            important variables influence this balance.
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
          <HerbCookingGraph />
        </section>

        {/* ===================================== */}
        {/* 05 — ROBUST VS DELICATE HERBS         */}
        {/* ===================================== */}

        <section id="classification" className="mt-24 scroll-mt-24">
          <SectionLabel>05 / Understanding the Ingredients</SectionLabel>

          <SectionTitle>Not all herbs behave the same way.</SectionTitle>

          <p>
            In professional kitchens, herbs are often grouped according to their
            texture, aromatic intensity and suitability for different cooking
            methods.
          </p>

          <p className="mt-5">
            The distinction between robust and delicate herbs is a practical
            culinary guideline rather than a strict scientific classification.
          </p>

          <div className="my-12 grid gap-8 sm:grid-cols-2">
            {/* Robust herbs */}

            <div className="border border-[#A77B35]/25">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/images/flavor-lab/woody-herbs.jpg"
                  alt="Rosemary, thyme, sage and bay leaves"
                  fill
                  sizes="(max-width: 640px) 100vw, 400px"
                  className="object-cover"
                />
              </div>

              <div className="p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-[#A77B35]">
                  Often Added Earlier
                </p>

                <h3
                  className={`${serif.className} mt-3 text-3xl text-[#2B2622]`}
                >
                  Robust Herbs
                </h3>

                <p className="mt-4 text-sm leading-relaxed">
                  Rosemary, thyme, sage, oregano and bay leaves are frequently
                  used in longer cooking preparations.
                </p>

                <p className="mt-4 text-sm leading-relaxed">
                  Their aromatic profiles and physical structures often make
                  them suitable for stocks, braises, roasted meats and sauces.
                </p>

                <div className="mt-6 border-t border-[#A77B35]/20 pt-4 text-sm">
                  <strong className="text-[#2B2622]">Best applications:</strong>

                  <p className="mt-2">
                    Braising, roasting, stocks and slow cooking.
                  </p>
                </div>
              </div>
            </div>

            {/* Delicate herbs */}

            <div className="border border-[#A77B35]/25">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/images/flavor-lab/delicate-herbs.jpg"
                  alt="Fresh basil, cilantro, parsley, dill and chives"
                  fill
                  sizes="(max-width: 640px) 100vw, 400px"
                  className="object-cover"
                />
              </div>

              <div className="p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-[#A77B35]">
                  Often Added Later
                </p>

                <h3
                  className={`${serif.className} mt-3 text-3xl text-[#2B2622]`}
                >
                  Delicate Herbs
                </h3>

                <p className="mt-4 text-sm leading-relaxed">
                  Basil, cilantro, parsley, dill and chives are frequently used
                  to provide freshness and aromatic brightness.
                </p>

                <p className="mt-4 text-sm leading-relaxed">
                  Adding them near the end of cooking often helps preserve their
                  characteristic fresh aromas and visual appearance.
                </p>

                <div className="mt-6 border-t border-[#A77B35]/20 pt-4 text-sm">
                  <strong className="text-[#2B2622]">Best applications:</strong>

                  <p className="mt-2">
                    Finishing, garnishing, salads and fresh sauces.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p>
            These categories are not absolute. Fresh thyme can be an excellent
            finishing herb, while cilantro stems and parsley stems can be used
            earlier to develop aromatic foundations.
          </p>

          <p className="mt-5">
            The most important question is not simply whether an herb is robust
            or delicate, but what aromatic result the chef wants to achieve.
          </p>
        </section>

        {/* ===================================== */}
        {/* 06 — FRESH VS DRIED HERBS             */}
        {/* ===================================== */}

        <section id="fresh-dried" className="mt-24 scroll-mt-24">
          <SectionLabel>06 / Ingredient Transformation</SectionLabel>

          <SectionTitle>
            Fresh or dried? More than a question of strength.
          </SectionTitle>

          <p>
            Drying herbs changes more than their moisture content. It can alter
            the balance of aromatic compounds through evaporation, oxidation and
            other chemical transformations.
          </p>

          <p className="mt-5">
            As water is removed, some compounds become more concentrated by
            weight. Others may be lost during drying and storage.
          </p>

          <div className="my-10 grid gap-5 sm:grid-cols-2">
            <div className="border border-[#A77B35]/25">
              <div className="bg-[#2B2622] p-5">
                <h3 className={`${serif.className} text-3xl text-[#C5A36B]`}>
                  Fresh Herbs
                </h3>
              </div>

              <ul className="space-y-4 p-6 text-sm">
                {[
                  "Often provide brighter, greener aromas.",
                  "Contribute fresh color and texture.",
                  "Contain substantial amounts of water.",
                  "Especially useful in finishing and raw preparations.",
                ].map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A77B35]" />

                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[#A77B35]/25">
              <div className="bg-[#2B2622] p-5">
                <h3 className={`${serif.className} text-3xl text-[#C5A36B]`}>
                  Dried Herbs
                </h3>
              </div>

              <ul className="space-y-4 p-6 text-sm">
                {[
                  "Contain less moisture.",
                  "Often have a more concentrated flavor by weight.",
                  "May lose some fresh aromatic notes during drying.",
                  "Frequently useful in sauces, stews and longer cooking.",
                ].map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A77B35]" />

                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p>
            Fresh and dried herbs should therefore be considered related but
            distinct culinary ingredients. Substituting one for the other may
            change the character of a dish, even when the overall flavor
            intensity is similar.
          </p>
        </section>

        {/* ===================================== */}
        {/* 07 — CHEF'S TECHNIQUE                 */}
        {/* ===================================== */}

        <section id="technique" className="mt-24 scroll-mt-24">
          <SectionLabel>07 / From Science to Practice</SectionLabel>

          <SectionTitle>Mastering aromatic timing.</SectionTitle>

          <p>
            A chef can use herbs to build depth, create aromatic contrast and
            introduce freshness. Timing becomes a tool for controlling the final
            sensory experience.
          </p>

          {/* Cooking timeline */}

          <figure className="my-12 border border-[#A77B35]/25">
            <div className="bg-[#EAE2D4] px-6 py-6 text-center">
              <p className="text-xs uppercase tracking-[0.2em] text-[#A77B35]">
                Flavor Lab / Culinary Timeline
              </p>

              <h3 className={`${serif.className} mt-2 text-3xl text-[#2B2622]`}>
                Building Layers of Flavor
              </h3>
            </div>

            <div className="p-6 md:p-10">
              <div className="relative grid gap-8 md:grid-cols-3 md:gap-5">
                <div className="absolute left-[16.67%] right-[16.67%] top-5 hidden h-px bg-[#A77B35]/40 md:block" />

                {[
                  {
                    stage: "01",
                    title: "Beginning",
                    subtitle: "Build the foundation",
                    herbs: "Rosemary · Bay leaf · Sage",
                    description: "Develop integrated aromatic depth.",
                  },
                  {
                    stage: "02",
                    title: "During Cooking",
                    subtitle: "Develop complexity",
                    herbs: "Thyme · Oregano",
                    description: "Balance extraction with aroma retention.",
                  },
                  {
                    stage: "03",
                    title: "Finishing",
                    subtitle: "Preserve freshness",
                    herbs: "Basil · Chives · Cilantro",
                    description: "Introduce fresh aromatic character.",
                  },
                ].map((item) => (
                  <div
                    key={item.stage}
                    className="relative flex flex-col items-center text-center"
                  >
                    <div className="z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#A77B35] text-sm text-white">
                      {item.stage}
                    </div>

                    <h4
                      className={`${serif.className} mt-5 text-2xl text-[#2B2622]`}
                    >
                      {item.title}
                    </h4>

                    <p className="mt-2 text-xs uppercase tracking-wider text-[#A77B35]">
                      {item.subtitle}
                    </p>

                    <p className="mt-4 text-sm font-medium text-[#2B2622]">
                      {item.herbs}
                    </p>

                    <p className="mt-3 text-sm">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <figcaption className="border-t border-[#A77B35]/20 px-6 py-4 text-center text-xs">
              Figure 2. General aromatic timing guidelines. Actual timing
              depends on the cooking method and desired flavor profile.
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
              One herb. Two expressions.
            </h3>

            <p className="text-base leading-relaxed text-[#BEBAB1]">
              Consider a slow-cooked beef dish prepared with red wine, stock and
              thyme.
            </p>

            <p className="mt-5 text-base leading-relaxed text-[#BEBAB1]">
              Adding thyme during the braising process allows its aromatic
              character to become integrated into the sauce. Introducing a small
              amount of fresh thyme near the end creates a different, brighter
              aromatic layer.
            </p>

            <p className="mt-5 text-base leading-relaxed text-[#BEBAB1]">
              The ingredient has not changed. The timing has changed its
              expression.
            </p>

            <p
              className={`${serif.className} mt-8 text-3xl italic text-[#C5A36B]`}
            >
              Great cooking is often the art of layering.
            </p>
          </div>
        </section>

        {/* ===================================== */}
        {/* 08 — COMMON MISCONCEPTIONS            */}
        {/* ===================================== */}

        <section id="misconceptions" className="mt-24 scroll-mt-24">
          <SectionLabel>08 / Culinary Misconceptions</SectionLabel>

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
        {/* 09 — CONCLUSION                       */}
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
            Flavor is also
            <span
              className={`${script.className} mt-2 block text-5xl text-[#A77B35] md:text-6xl`}
            >
              a matter of timing.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl">
            Herbs are more than decorative ingredients. They are complex sources
            of aromatic compounds that respond differently to heat, time,
            moisture and cooking methods.
          </p>

          <p className="mx-auto mt-5 max-w-xl">
            Understanding these relationships allows us to create deeper
            flavors, preserve freshness and approach every dish with greater
            intention.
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
                A foundational reference for understanding culinary ingredients,
                flavor chemistry and cooking transformations.
              </p>
            </div>

            <div className="border-b border-[#A77B35]/20 pb-6">
              <p className="font-medium text-[#2B2622]">K. V. Peter (Editor)</p>

              <p className="mt-2">Handbook of Herbs and Spices.</p>

              <p className="mt-2 italic">Woodhead Publishing.</p>

              <p className="mt-3">
                A technical reference covering the composition, processing and
                properties of culinary herbs and spices.
              </p>
            </div>

            <div className="border-b border-[#A77B35]/20 pb-6">
              <p className="font-medium text-[#2B2622]">
                PubChem — National Library of Medicine
              </p>

              <p className="mt-2">
                Chemical information and molecular properties of representative
                aromatic compounds.
              </p>

              <div className="mt-4 flex flex-wrap gap-4">
                {[
                  ["Thymol", "Thymol"],
                  ["Linalool", "Linalool"],
                  ["Eugenol", "Eugenol"],
                  ["Carvacrol", "Carvacrol"],
                  ["Menthol", "Menthol"],
                ].map(([name, compound]) => (
                  <a
                    key={name}
                    href={`https://pubchem.ncbi.nlm.nih.gov/compound/${compound}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#A77B35] underline-offset-4 hover:underline"
                  >
                    {name}

                    <ArrowUpRight size={13} />
                  </a>
                ))}
              </div>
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

      {/* Reusable booking section */}

      <LabCTA />
    </main>
  );
}
