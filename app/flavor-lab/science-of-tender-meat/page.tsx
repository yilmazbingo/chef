import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  FlaskConical,
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  Clock,
  Flame,
  Droplets,
  Thermometer,
  ChefHat,
  Beef,
  Scissors,
  Check,
  UtensilsCrossed,
} from "lucide-react";

import { serif, script } from "@/lib/fonts";

import LabCTA from "@/components/flavor-lab/LabCTA";

import {
  CollagenTransformationDiagram,
  MeatCookingGraph,
  MeatGrainDiagram,
} from "@/components/flavor-lab/MeatScienceDiagrams";

export const metadata: Metadata = {
  title: "The Science of Tender Meat | Xena's Flavor Lab",

  description:
    "Discover how collagen, gelatin, muscle proteins, temperature and cooking duration influence meat tenderness. Explore professional braising techniques and culinary science.",

  alternates: {
    canonical:
      "https://www.xenasflavorlab.com/flavor-lab/science-of-tender-meat",
  },

  openGraph: {
    title: "The Science of Tender Meat — The Transformation of Texture",

    description:
      "Understand why some cuts benefit from quick cooking while others require prolonged heat to become tender.",

    type: "article",

    url: "https://www.xenasflavorlab.com/flavor-lab/science-of-tender-meat",

    images: [
      {
        url: "https://www.xenasflavorlab.com/images/flavor-lab/collagen.jpg",
        alt: "Slow-braised beef with a rich red wine sauce",
      },
    ],
  },
};

const contents = [
  ["question", "Why meat becomes tender or tough"],
  ["anatomy", "Understanding muscle structure"],
  ["collagen", "From collagen to gelatin"],
  ["temperature", "Temperature and time"],
  ["cuts", "Choosing the right cooking method"],
  ["moisture", "Tenderness versus juiciness"],
  ["tenderizing", "The science of tenderizing"],
  ["grain", "Cutting against the grain"],
  ["technique", "Professional braising techniques"],
  ["recipe", "Red wine braised beef recipe"],
  ["misconceptions", "Common misconceptions"],
];

const muscleComponents = [
  {
    icon: Beef,
    title: "Muscle Fibers",
    description:
      "Bundles of elongated muscle cells containing proteins such as actin and myosin. Their organization and heat-induced changes influence firmness and texture.",
  },
  {
    icon: FlaskConical,
    title: "Connective Tissue",
    description:
      "Structural tissue containing collagen and other proteins. Its quantity, organization and thermal stability influence the toughness of a cut.",
  },
  {
    icon: Droplets,
    title: "Water",
    description:
      "Water retained within muscle structures contributes to juiciness. Heating can reduce the ability of these structures to retain moisture.",
  },
  {
    icon: Flame,
    title: "Intramuscular Fat",
    description:
      "Commonly called marbling, intramuscular fat contributes to flavor, lubrication and the perception of richness during eating.",
  },
];

const meatCuts = [
  {
    cut: "Tenderloin",
    collagen: "Relatively low",
    method: "Quick searing or roasting",
    description: "Naturally tender muscle",
  },
  {
    cut: "Ribeye",
    collagen: "Relatively low",
    method: "Grilling or pan-searing",
    description: "Rich intramuscular fat",
  },
  {
    cut: "Striploin",
    collagen: "Relatively low",
    method: "Grilling or roasting",
    description: "Firm but naturally tender",
  },
  {
    cut: "Brisket",
    collagen: "High",
    method: "Slow cooking or smoking",
    description: "Connective tissue-rich cut",
  },
  {
    cut: "Chuck",
    collagen: "Moderate to high",
    method: "Braising or stewing",
    description: "Flavorful working muscle",
  },
  {
    cut: "Short Ribs",
    collagen: "High",
    method: "Slow braising",
    description: "Rich fat and connective tissue",
  },
  {
    cut: "Shank",
    collagen: "High",
    method: "Prolonged moist cooking",
    description: "Heavily exercised muscle",
  },
];

const tenderizingMethods = [
  {
    icon: Clock,
    title: "Time and Controlled Heat",
    description:
      "Prolonged cooking under suitable conditions allows collagen-rich connective tissue to soften and become increasingly soluble.",
  },
  {
    icon: Droplets,
    title: "Salt",
    description:
      "Salt influences muscle protein interactions and water-holding capacity. Appropriate salting can improve seasoning and perceived juiciness.",
  },
  {
    icon: FlaskConical,
    title: "Acidic Marinades",
    description:
      "Wine, vinegar and citrus can alter proteins near the meat surface. Their penetration is limited, and excessive exposure may create an unpleasant surface texture.",
  },
  {
    icon: Beef,
    title: "Proteolytic Enzymes",
    description:
      "Bromelain in pineapple and papain in papaya can break down proteins. Excessive exposure may produce a mushy texture.",
  },
  {
    icon: Scissors,
    title: "Mechanical Tenderization",
    description:
      "Pounding, blade tenderization and slicing can physically disrupt muscle structures. Piercing meat may introduce surface bacteria into its interior.",
  },
  {
    icon: Thermometer,
    title: "Controlled Aging",
    description:
      "During properly controlled meat aging, naturally occurring enzymes modify muscle proteins and improve tenderness. Aging requires appropriate food-safety conditions.",
  },
];

const braisingTechniques = [
  {
    title: "Choose a collagen-rich cut",
    description:
      "Brisket, chuck, short ribs and shank are particularly suitable for braising because of their connective tissue content.",
  },
  {
    title: "Dry and season the surface",
    description:
      "Removing excess surface moisture promotes browning. Season appropriately before searing.",
  },
  {
    title: "Develop flavor through searing",
    description:
      "Sear the meat in batches to encourage Maillard reactions. Browning creates flavor; it does not seal moisture inside.",
  },
  {
    title: "Build an aromatic foundation",
    description:
      "Cook onions, carrots, celery and other aromatics in the same vessel to develop additional layers of flavor.",
  },
  {
    title: "Deglaze the cooking vessel",
    description:
      "Use wine or stock to dissolve the flavorful browned material attached to the pan.",
  },
  {
    title: "Control the cooking environment",
    description:
      "Add braising liquid, cover the vessel and maintain gentle, sustained heat rather than aggressive boiling.",
  },
  {
    title: "Evaluate tenderness, not only temperature",
    description:
      "Use a thermometer alongside a fork or probe. Collagen-rich meat may reach a safe temperature long before its connective tissue has softened sufficiently.",
  },
  {
    title: "Finish and balance the sauce",
    description:
      "Remove the tender meat, skim excess fat and reduce the cooking liquid separately when necessary. Adjust acidity, seasoning and fresh aromatics before service.",
  },
];

const ingredients = [
  ["1.5 kg", "Beef brisket or chuck"],
  ["30 ml", "Neutral cooking oil"],
  ["250 g", "Onion, diced"],
  ["200 g", "Carrots, diced"],
  ["150 g", "Celery, diced"],
  ["4 cloves", "Garlic"],
  ["30 g", "Tomato paste"],
  ["500 ml", "Dry red wine"],
  ["500–750 ml", "Beef stock"],
  ["5 sprigs", "Fresh thyme"],
  ["2 leaves", "Bay leaves"],
  ["To taste", "Salt and black pepper"],
];

const recipeSteps = [
  {
    title: "Prepare the meat",
    description:
      "Preheat the oven to 300°F (150°C). Cut the beef into large portions if desired. Pat the surface dry and season with salt and black pepper.",
  },
  {
    title: "Create the Maillard reaction",
    description:
      "Heat the oil in a heavy oven-safe pot. Sear the beef in batches until deeply browned on multiple sides. Transfer the meat to a separate plate.",
  },
  {
    title: "Build the aromatic base",
    description:
      "Add onion, carrots and celery. Cook until softened and lightly colored. Add garlic and tomato paste, stirring until fragrant.",
  },
  {
    title: "Deglaze with red wine",
    description:
      "Add the wine and scrape the browned material from the bottom of the pot. Simmer until the wine has reduced by approximately one-third.",
  },
  {
    title: "Create the braising environment",
    description:
      "Return the beef to the pot. Add stock, thyme and bay leaves. Use enough liquid to reach approximately halfway to two-thirds up the meat.",
  },
  {
    title: "Cook slowly",
    description:
      "Bring the liquid to a gentle simmer, cover the pot and transfer it to the oven. Cook for approximately 3–4 hours, checking periodically and adjusting the time according to the cut and size.",
  },
  {
    title: "Check the connective tissue",
    description:
      "Continue cooking until a fork or probe enters the meat with little resistance. Do not rely exclusively on a predetermined cooking time or internal temperature.",
  },
  {
    title: "Finish the sauce",
    description:
      "Carefully remove the beef. Discard the bay leaves and thyme stems, skim excess fat and reduce the sauce to the desired consistency. Adjust seasoning and acidity.",
  },
  {
    title: "Bring everything together",
    description:
      "Return the meat to the finished sauce and warm gently if necessary. Finish with fresh thyme leaves or chopped parsley immediately before serving.",
  },
];

const misconceptions = [
  {
    myth: "Searing seals the juices inside meat.",
    truth:
      "Searing develops flavor and color through browning reactions. It does not create a waterproof barrier that prevents moisture loss.",
  },
  {
    myth: "Cooking meat longer always makes it more tender.",
    truth:
      "Collagen-rich cuts may benefit from prolonged cooking, but lean, naturally tender cuts can become progressively firmer and drier.",
  },
  {
    myth: "Collagen instantly melts at one specific temperature.",
    truth:
      "Collagen transformation depends on temperature, time, tissue characteristics and the cooking environment. It is not an instantaneous event at a universal temperature.",
  },
  {
    myth: "Meat cooked in liquid cannot become dry.",
    truth:
      "Muscle proteins can lose their ability to retain water even when surrounded by cooking liquid. Braising liquid does not prevent all internal moisture loss.",
  },
  {
    myth: "A higher internal temperature always means tougher meat.",
    truth:
      "Higher temperatures can increase muscle fiber firmness, but they can also accelerate connective tissue transformation. The overall texture depends on the cut and duration.",
  },
  {
    myth: "Acidic marinades tenderize an entire thick cut.",
    truth:
      "Acidic marinades primarily influence the surface and nearby tissue. Their effects are limited by penetration and exposure time.",
  },
  {
    myth: "Tender meat is always juicy.",
    truth:
      "Tenderness and juiciness are different sensory properties. Meat may become easy to pull apart while still containing relatively little retained muscle moisture.",
  },
];

const relatedArticles = [
  {
    title: "The Maillard Reaction",
    category: "Culinary Chemistry",
    image: "/images/flavor-lab/maillard.jpg",
    slug: "maillard-reaction",
    description:
      "Understand how browning transforms heat into complex flavors and aromas.",
  },
  {
    title: "Why Shrimp Turns Rubbery",
    category: "Heat & Temperature",
    image: "/images/flavor-lab/shrimp.jpg",
    slug: "why-shrimp-turns-rubbery",
    description:
      "Explore how protein transformation and moisture loss influence seafood texture.",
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

export default function ScienceOfTenderMeatPage() {
  return (
    <main className="bg-[#F4EFE5]">
      {/* ===================================== */}
      {/* ARTICLE HERO                          */}
      {/* ===================================== */}

      <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden bg-[#181916] px-6 py-28">
        <Image
          src="/images/flavor-lab/collagen.jpg"
          alt="Slow-braised beef with a rich sauce and fresh herbs"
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

            <FlaskConical
              size={36}
              strokeWidth={1.2}
              className="text-[#C5A36B]"
            />

            <span className="h-px w-16 bg-[#C5A36B]" />
          </div>

          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-[#C5A36B]">
            Texture & Structure / 005
          </p>

          <h1
            className={`${serif.className} text-5xl font-medium leading-tight text-[#F4EFE5] md:text-8xl`}
          >
            The Science of Tender Meat.
          </h1>

          <p
            className={`${script.className} mt-4 text-4xl text-[#C5A36B] md:text-7xl`}
          >
            The transformation of texture.
          </p>

          <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
            Discover how collagen, muscle proteins, temperature and time
            transform tough cuts into extraordinary culinary experiences.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-xs uppercase tracking-wider text-white/60">
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-[#C5A36B]" />8 min read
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

          <SectionTitle>
            Why does time make some meat tender and other meat tough?
          </SectionTitle>

          <p>
            Imagine placing two different cuts of beef into separate cooking
            vessels. One is a tenderloin, the other a brisket.
          </p>

          <p className="mt-5">
            After several hours of cooking, the tenderloin may become firm and
            dry. The brisket, initially tough and resistant to chewing, may
            become exceptionally tender.
          </p>

          <p className="mt-5">
            Both cuts come from the same animal. Both contain muscle proteins.
            Both are exposed to heat. Yet their responses to prolonged cooking
            can be remarkably different.
          </p>

          <div className="my-12 grid gap-6 sm:grid-cols-2">
            {[
              {
                title: "Tenderloin",
                image: "/images/flavor-lab/tenderloin.jpg",
                label: "Naturally Tender",
                description:
                  "Relatively little connective tissue. Usually benefits from shorter, controlled cooking.",
              },
              {
                title: "Brisket",
                image: "/images/flavor-lab/brisket.jpg",
                label: "Connective Tissue Rich",
                description:
                  "Contains substantial connective tissue that benefits from prolonged, controlled cooking.",
              },
            ].map((cut) => (
              <div
                key={cut.title}
                className="overflow-hidden border border-[#A77B35]/25"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={cut.image}
                    alt={cut.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 400px"
                    className="object-cover"
                  />
                </div>

                <div className="p-6">
                  <p className="text-[10px] uppercase tracking-[0.15em] text-[#A77B35]">
                    {cut.label}
                  </p>

                  <h3
                    className={`${serif.className} mt-3 text-3xl text-[#2B2622]`}
                  >
                    {cut.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed">
                    {cut.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p>
            The explanation lies in the relationship between muscle fibers,
            connective tissue, fat, moisture and the way these components
            respond to heat.
          </p>

          <blockquote className="my-12 border-l-2 border-[#A77B35] pl-7">
            <p
              className={`${serif.className} text-3xl italic leading-snug text-[#2B2622] md:text-4xl`}
            >
              Great cooking begins by understanding the structure of the
              ingredient, not simply following the clock.
            </p>

            <cite className="mt-4 block text-xs not-italic uppercase tracking-[0.2em] text-[#A77B35]">
              Xena&apos;s Flavor Lab
            </cite>
          </blockquote>
        </section>

        {/* ===================================== */}
        {/* 02 — MUSCLE ANATOMY                   */}
        {/* ===================================== */}

        <section id="anatomy" className="mt-24 scroll-mt-24">
          <SectionLabel>02 / The Anatomy of Meat</SectionLabel>

          <SectionTitle>Understanding what we are cooking.</SectionTitle>

          <p>
            Meat is not a uniform material. It is a complex biological structure
            composed of muscle fibers, connective tissue, water, fat and various
            other cellular components.
          </p>

          <p className="mt-5">
            Each component responds differently to heat, and their combined
            behavior determines the final eating experience.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {muscleComponents.map((component) => {
              const Icon = component.icon;

              return (
                <div
                  key={component.title}
                  className="border border-[#A77B35]/25 p-7"
                >
                  <Icon
                    size={32}
                    strokeWidth={1.3}
                    className="mb-5 text-[#A77B35]"
                  />

                  <h3 className={`${serif.className} text-3xl text-[#2B2622]`}>
                    {component.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed">
                    {component.description}
                  </p>
                </div>
              );
            })}
          </div>

          <Subheading>Why working muscles are often tougher</Subheading>

          <p>
            Muscles involved in movement and structural support frequently
            contain substantial connective tissue.
          </p>

          <p className="mt-5">
            Cuts from the shoulder, chest and legs often require different
            cooking methods from muscles that perform less strenuous work.
          </p>

          <p className="mt-5">
            Animal age, muscle type, connective tissue cross-linking, postmortem
            aging and other biological factors also influence tenderness.
          </p>

          <div className="my-10 bg-[#EAE2D4] p-7">
            <FlaskConical size={26} className="mb-4 text-[#A77B35]" />

            <SectionLabel>A Scientific Note</SectionLabel>

            <p className="text-base">
              Connective tissue is not composed exclusively of collagen. It also
              contains proteins such as elastin, which is comparatively
              resistant to softening during ordinary cooking. Not every tough
              structure becomes gelatin.
            </p>
          </div>
        </section>

        {/* ===================================== */}
        {/* 03 — COLLAGEN AND GELATIN             */}
        {/* ===================================== */}

        <section id="collagen" className="mt-24 scroll-mt-24">
          <SectionLabel>03 / Protein Chemistry</SectionLabel>

          <SectionTitle>From collagen to gelatin.</SectionTitle>

          <p>
            Collagen is an important structural protein in animal connective
            tissue. Its molecular organization includes three polypeptide chains
            arranged into a characteristic triple helix.
          </p>

          <p className="mt-5">
            These molecules assemble into larger structures that provide
            strength and mechanical support.
          </p>

          <p className="mt-5">
            During cooking, heat can disrupt the organized structure of
            collagen. With sufficient time and appropriate conditions, some
            collagen becomes soluble and contributes to the formation of
            gelatin.
          </p>

          <CollagenTransformationDiagram />

          <div className="space-y-7">
            {[
              {
                title: "01. Native Collagen",
                description:
                  "Before cooking, collagen contributes to the mechanical strength of connective tissue and helps hold muscle structures together.",
              },
              {
                title: "02. Thermal Denaturation",
                description:
                  "Heat disrupts the molecular organization of collagen. Connective tissue may initially shrink before sufficient solubilization occurs.",
              },
              {
                title: "03. Collagen Solubilization",
                description:
                  "With continued heating under suitable conditions, collagen structures progressively break down and become more soluble.",
              },
              {
                title: "04. Gelatin Formation",
                description:
                  "Solubilized collagen-derived protein chains contribute body to the cooking liquid and can form a gel as the liquid cools.",
              },
            ].map((stage) => (
              <div
                key={stage.title}
                className="border-b border-[#A77B35]/20 pb-6"
              >
                <h3 className={`${serif.className} text-3xl text-[#2B2622]`}>
                  {stage.title}
                </h3>

                <p className="mt-3">{stage.description}</p>
              </div>
            ))}
          </div>

          <ChefInsight
            title="Gelatin is not melted fat."
            quote="Richness can come from protein as well as fat."
          >
            <p>
              Fat and gelatin both contribute to the perception of richness, but
              they are chemically different substances.
            </p>

            <p>
              Fat consists primarily of lipids. Gelatin consists of protein
              chains derived from collagen.
            </p>

            <p>
              This distinction explains why a properly prepared beef stock can
              develop a jelly-like consistency when refrigerated, even after
              most of its fat has been removed.
            </p>
          </ChefInsight>
        </section>

        {/* ===================================== */}
        {/* 04 — TEMPERATURE AND TIME             */}
        {/* ===================================== */}

        <section id="temperature" className="mt-24 scroll-mt-24">
          <SectionLabel>04 / Heat & Temperature</SectionLabel>

          <SectionTitle>Two competing transformations.</SectionTitle>

          <p>
            When meat is heated, muscle proteins and connective tissue undergo
            different structural transformations.
          </p>

          <p className="mt-5">
            Muscle proteins denature and aggregate, often increasing firmness
            and reducing water-holding capacity.
          </p>

          <p className="mt-5">
            At the same time, sufficient thermal exposure can soften
            collagen-rich connective tissue and reduce its contribution to
            toughness.
          </p>

          <MeatCookingGraph />

          <p>
            These processes may occur simultaneously. The overall tenderness of
            the meat depends on which structural effects dominate.
          </p>

          <Subheading>Understanding temperature ranges</Subheading>

          <p className="mb-7">
            Protein transformations occur across overlapping temperature ranges
            rather than at perfectly defined thresholds.
          </p>

          <div className="overflow-x-auto border border-[#A77B35]/25">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-[#2B2622] text-[#C5A36B]">
                <tr>
                  <th scope="col" className="p-5 font-medium">
                    Temperature
                  </th>
                  <th scope="col" className="p-5 font-medium">
                    Typical Structural Changes
                  </th>
                </tr>
              </thead>

              <tbody>
                {[
                  [
                    "40–60°C / 104–140°F",
                    "Various muscle proteins begin or undergo denaturation, influencing firmness and water retention.",
                  ],
                  [
                    "55–70°C / 131–158°F",
                    "Collagen denaturation and shrinkage can become significant, depending on tissue characteristics.",
                  ],
                  [
                    "65–80°C / 149–176°F",
                    "Further muscle protein transformation and moisture loss may occur. Collagen solubilization can progress with sufficient time.",
                  ],
                  [
                    "80–95°C / 176–203°F",
                    "Prolonged cooking can accelerate connective tissue softening, although muscle fibers may continue losing moisture.",
                  ],
                ].map(([temperature, description], index) => (
                  <tr
                    key={temperature}
                    className={`border-b border-[#A77B35]/15 ${
                      index % 2 === 0 ? "bg-[#EAE2D4]/40" : ""
                    }`}
                  >
                    <th scope="row" className="p-5 font-medium text-[#2B2622]">
                      {temperature}
                    </th>

                    <td className="p-5 leading-relaxed">{description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-xs italic">
            Approximate, overlapping ranges for educational purposes. These are
            not food-safety recommendations or universal protein transition
            temperatures.
          </p>

          <Subheading>Why time matters as much as temperature</Subheading>

          <p>
            Collagen solubilization is a time-dependent process. At lower
            temperatures, it can proceed slowly over an extended period. Higher
            temperatures generally accelerate the transformation but may also
            increase moisture loss.
          </p>

          <p className="mt-5">
            This principle explains why controlled low-temperature cooking,
            traditional braising and pressure cooking can all produce tender
            results through different combinations of time and temperature.
          </p>

          <div className="my-10 bg-[#EAE2D4] p-7">
            <Thermometer size={30} className="mb-4 text-[#A77B35]" />

            <SectionLabel>The Flavor Lab Principle</SectionLabel>

            <h3 className={`${serif.className} mb-4 text-3xl text-[#2B2622]`}>
              Safe does not necessarily mean tender.
            </h3>

            <p className="text-base">
              A brisket may reach a safe internal temperature long before enough
              connective tissue has softened to produce the desired texture.
              Food safety and culinary tenderness are separate objectives.
            </p>
          </div>
        </section>

        {/* ===================================== */}
        {/* 05 — CHOOSING THE RIGHT CUT           */}
        {/* ===================================== */}

        <section id="cuts" className="mt-24 scroll-mt-24">
          <SectionLabel>05 / Ingredient Science</SectionLabel>

          <SectionTitle>
            Different cuts require different strategies.
          </SectionTitle>

          <p>
            The choice of cooking method should begin with the structural
            characteristics of the meat rather than a universal recipe.
          </p>

          <div className="my-10 overflow-x-auto border border-[#A77B35]/25">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="bg-[#2B2622] text-[#C5A36B]">
                <tr>
                  {[
                    "Cut",
                    "Connective Tissue",
                    "Cooking Method",
                    "Characteristics",
                  ].map((heading) => (
                    <th key={heading} scope="col" className="p-4 font-medium">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {meatCuts.map((cut, index) => (
                  <tr
                    key={cut.cut}
                    className={`border-b border-[#A77B35]/15 ${
                      index % 2 === 0 ? "bg-[#EAE2D4]/40" : ""
                    }`}
                  >
                    <th scope="row" className="p-4 font-medium text-[#2B2622]">
                      {cut.cut}
                    </th>

                    <td className="p-4">{cut.collagen}</td>
                    <td className="p-4">{cut.method}</td>
                    <td className="p-4">{cut.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="border border-[#A77B35]/25">
              <div className="bg-[#181916] p-6">
                <Flame size={30} className="mb-4 text-[#C5A36B]" />

                <h3 className={`${serif.className} text-3xl text-[#F4EFE5]`}>
                  Quick Cooking
                </h3>
              </div>

              <div className="p-6">
                <p className="text-base">
                  Suitable for many naturally tender cuts where the objective is
                  to develop flavor while limiting excessive muscle contraction
                  and moisture loss.
                </p>

                <p className="mt-5 text-sm font-medium text-[#A77B35]">
                  Tenderloin · Ribeye · Striploin
                </p>
              </div>
            </div>

            <div className="border border-[#A77B35]/25">
              <div className="bg-[#181916] p-6">
                <Clock size={30} className="mb-4 text-[#C5A36B]" />

                <h3 className={`${serif.className} text-3xl text-[#F4EFE5]`}>
                  Prolonged Cooking
                </h3>
              </div>

              <div className="p-6">
                <p className="text-base">
                  Suitable for many connective tissue-rich cuts where sustained
                  thermal exposure helps soften structural proteins and improve
                  tenderness.
                </p>

                <p className="mt-5 text-sm font-medium text-[#A77B35]">
                  Brisket · Chuck · Short Ribs · Shank
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================== */}
        {/* 06 — TENDERNESS AND JUICINESS         */}
        {/* ===================================== */}

        <section id="moisture" className="mt-24 scroll-mt-24">
          <SectionLabel>06 / Texture & Sensory Science</SectionLabel>

          <SectionTitle>Tenderness is not the same as juiciness.</SectionTitle>

          <p>
            Tenderness describes the amount of mechanical effort required to
            bite, cut and chew meat. Juiciness describes the perception of
            moisture and lubrication during eating.
          </p>

          <p className="mt-5">
            Although these qualities often complement one another, they are not
            identical.
          </p>

          <p className="mt-5">
            Slow-cooked beef may become easy to pull apart because its
            connective tissue has softened, while individual muscle fibers have
            simultaneously lost substantial moisture.
          </p>

          <div className="my-10 grid gap-5 sm:grid-cols-2">
            {[
              {
                title: "Tenderness",
                description:
                  "Influenced by muscle structure, connective tissue, protein transformation and cutting direction.",
                color: "#A77B35",
              },
              {
                title: "Juiciness",
                description:
                  "Influenced by retained water, intramuscular fat, gelatin, lubrication and accompanying sauces.",
                color: "#527C58",
              },
            ].map((item) => (
              <div key={item.title} className="border border-[#A77B35]/25 p-7">
                <h3
                  className={`${serif.className} text-4xl`}
                  style={{ color: item.color }}
                >
                  {item.title}
                </h3>

                <p className="mt-4 text-base">{item.description}</p>
              </div>
            ))}
          </div>

          <ChefInsight
            title="Why braised meat feels succulent."
            quote="Tenderness is structural. Succulence is sensory."
          >
            <p>
              Gelatin-rich cooking liquid can coat and lubricate muscle fibers.
              Rendered fat and a well-balanced sauce can further enhance the
              perception of richness.
            </p>

            <p>
              This does not mean the muscle has retained all its original water.
              It means the combined sensory experience can remain exceptionally
              satisfying.
            </p>
          </ChefInsight>
        </section>

        {/* ===================================== */}
        {/* 07 — TENDERIZING METHODS              */}
        {/* ===================================== */}

        <section id="tenderizing" className="mt-24 scroll-mt-24">
          <SectionLabel>07 / Culinary Chemistry</SectionLabel>

          <SectionTitle>
            Can we influence tenderness before cooking?
          </SectionTitle>

          <p>
            Heat is not the only tool available to a chef. Chemical, enzymatic
            and mechanical techniques can also influence the texture of meat.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {tenderizingMethods.map((method) => {
              const Icon = method.icon;

              return (
                <div
                  key={method.title}
                  className="border border-[#A77B35]/25 p-7"
                >
                  <Icon
                    size={30}
                    strokeWidth={1.3}
                    className="mb-5 text-[#A77B35]"
                  />

                  <h3 className={`${serif.className} text-3xl text-[#2B2622]`}>
                    {method.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed">
                    {method.description}
                  </p>
                </div>
              );
            })}
          </div>

          <Subheading>Does red wine tenderize meat?</Subheading>

          <p>
            Red wine contains organic acids, water, alcohol and numerous
            aromatic compounds. Its acidity can influence proteins near the
            surface of meat during marination.
          </p>

          <p className="mt-5">
            However, the deep tenderness achieved during red wine braising is
            primarily associated with sustained cooking and connective tissue
            transformation.
          </p>

          <p className="mt-5">
            Wine contributes acidity, aroma, complexity and a flavorful cooking
            environment. It should not be considered a substitute for sufficient
            cooking time.
          </p>

          <div className="my-10 bg-[#EAE2D4] p-7">
            <FlaskConical size={28} className="mb-4 text-[#A77B35]" />

            <SectionLabel>A Scientific Note</SectionLabel>

            <p className="text-base">
              Enzymatic tenderizers and acidic marinades do not reliably
              penetrate an entire thick cut. Excessive exposure can damage
              surface texture before the interior becomes tender. Marinate meat
              under refrigeration.
            </p>
          </div>
        </section>

        {/* ===================================== */}
        {/* 08 — CUTTING AGAINST THE GRAIN        */}
        {/* ===================================== */}

        <section id="grain" className="mt-24 scroll-mt-24">
          <SectionLabel>08 / The Physics of Texture</SectionLabel>

          <SectionTitle>Tenderness can begin with the knife.</SectionTitle>

          <p>
            Muscle fibers are organized into bundles that often follow a
            recognizable direction. Chefs commonly refer to this direction as
            the grain of the meat.
          </p>

          <p className="mt-5">
            Cutting parallel to the grain leaves relatively long muscle fibers
            within each slice. Cutting perpendicular to the grain produces
            shorter fibers.
          </p>

          <MeatGrainDiagram />

          <p>
            Shorter fibers generally require less mechanical effort to chew,
            improving perceived tenderness without changing the chemical
            composition of the meat.
          </p>

          <ArticleImage
            src="/images/flavor-lab/meat-grain.jpg"
            alt="Cooked beef sliced across its visible muscle grain"
            caption="Identifying the direction of muscle fibers before slicing."
          />

          <ChefInsight
            title="The final cut matters."
            quote="Sometimes the last technique determines the first impression."
          >
            <p>
              A carefully cooked piece of flank steak or brisket can still feel
              unnecessarily chewy when sliced in the wrong direction.
            </p>

            <p>
              Identify the grain before cooking whenever possible, and adjust
              your cutting direction if the muscle fibers change orientation
              across the cut.
            </p>
          </ChefInsight>
        </section>

        {/* ===================================== */}
        {/* 09 — PROFESSIONAL BRAISING            */}
        {/* ===================================== */}

        <section id="technique" className="mt-24 scroll-mt-24">
          <SectionLabel>09 / The Chef&apos;s Technique</SectionLabel>

          <SectionTitle>The art of controlled braising.</SectionTitle>

          <ArticleImage
            src="/images/flavor-lab/beef-braising.jpg"
            alt="Beef slowly braising in a heavy pot with aromatic vegetables"
          />

          <p>
            Braising combines multiple culinary principles into a single cooking
            method. Surface browning develops flavor, while prolonged cooking in
            a controlled, moist environment transforms connective tissue.
          </p>

          <div className="mt-10 space-y-8">
            {braisingTechniques.map((technique, index) => (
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

          <div className="my-12 border border-[#A77B35]/30 p-7">
            <SectionLabel>Connected Culinary Principles</SectionLabel>

            <h3 className={`${serif.className} text-3xl text-[#2B2622]`}>
              Tenderness begins with structure. Flavor begins with browning.
            </h3>

            <p className="mt-4 text-base">
              Searing before braising introduces complex flavors through the
              Maillard reaction. The subsequent slow cooking develops tenderness
              through a different set of protein transformations.
            </p>

            <Link
              href="/flavor-lab/maillard-reaction"
              className="mt-6 inline-flex items-center gap-2 text-sm text-[#A77B35]"
            >
              Explore the Maillard Reaction
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="my-12 bg-[#181916] p-8 text-center md:p-12">
            <Thermometer
              size={38}
              strokeWidth={1.3}
              className="mx-auto mb-5 text-[#C5A36B]"
            />

            <p className="text-xs uppercase tracking-[0.2em] text-[#C5A36B]">
              Culinary Tenderness Reference
            </p>

            <p
              className={`${serif.className} mt-5 text-5xl text-[#F4EFE5] md:text-7xl`}
            >
              190–205°F
            </p>

            <p className={`${serif.className} mt-2 text-3xl text-[#C5A36B]`}>
              88–96°C
            </p>

            <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-[#BEBAB1]">
              Many traditionally braised or smoked collagen-rich beef cuts
              become tender within this approximate internal-temperature range.
              It is a culinary reference, not a universal requirement. Evaluate
              probe tenderness alongside temperature.
            </p>

            <div className="mx-auto mt-8 max-w-lg border-t border-[#C5A36B]/25 pt-6">
              <p className="text-xs uppercase tracking-wider text-[#C5A36B]">
                Food Safety Is a Separate Consideration
              </p>

              <p className="mt-4 text-sm text-[#BEBAB1]">
                USDA consumer guidance recommends 145°F (63°C) with a
                three-minute rest for whole beef steaks and roasts, and 160°F
                (71°C) for ground beef. Commercial food-service requirements may
                differ.
              </p>

              <a
                href="https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#C5A36B]"
              >
                Food Safety Guidance
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </section>

        {/* ===================================== */}
        {/* 10 — THE FLAVOR LAB RECIPE            */}
        {/* ===================================== */}

        <section id="recipe" className="mt-24 scroll-mt-24">
          <SectionLabel>10 / From Theory to Practice</SectionLabel>

          <SectionTitle>Slow-braised beef in red wine.</SectionTitle>

          <p>
            This recipe brings together the principles explored throughout this
            article: Maillard browning, aromatic extraction, collagen
            transformation, moisture management and sauce reduction.
          </p>

          <div className="my-12 overflow-hidden border border-[#A77B35]/30">
            {/* Recipe Image */}

            <div className="relative aspect-[16/10]">
              <Image
                src="/images/flavor-lab/red-wine-beef.jpg"
                alt="Slow-braised beef served with a rich red wine sauce"
                fill
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-cover"
              />
            </div>

            {/* Recipe Header */}

            <div className="bg-[#181916] p-8 md:p-10">
              <UtensilsCrossed
                size={32}
                strokeWidth={1.3}
                className="mb-5 text-[#C5A36B]"
              />

              <p className="text-xs uppercase tracking-[0.2em] text-[#C5A36B]">
                The Flavor Lab Recipe
              </p>

              <h3
                className={`${serif.className} mt-4 text-4xl text-[#F4EFE5] md:text-5xl`}
              >
                Red Wine Braised Beef
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[#BEBAB1]">
                A slow transformation of connective tissue, aromatic ingredients
                and deeply developed flavor.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-5 border-t border-[#C5A36B]/25 pt-7 sm:grid-cols-4">
                {[
                  ["Preparation", "25 min"],
                  ["Cooking", "3–4 hrs"],
                  ["Servings", "6"],
                  ["Oven", "300°F"],
                ].map(([label, value]) => (
                  <div key={label}>
                    <p className="text-[10px] uppercase tracking-wider text-[#C5A36B]">
                      {label}
                    </p>

                    <p
                      className={`${serif.className} mt-2 text-2xl text-[#F4EFE5]`}
                    >
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Ingredients */}

            <div className="p-6 md:p-10">
              <h3 className={`${serif.className} mb-6 text-4xl text-[#2B2622]`}>
                Ingredients
              </h3>

              <div className="divide-y divide-[#A77B35]/15">
                {ingredients.map(([amount, ingredient]) => (
                  <div
                    key={ingredient}
                    className="grid grid-cols-[100px_1fr] gap-4 py-4 text-sm sm:grid-cols-[140px_1fr]"
                  >
                    <span className="font-medium text-[#A77B35]">{amount}</span>

                    <span>{ingredient}</span>
                  </div>
                ))}
              </div>

              {/* Instructions */}

              <h3
                className={`${serif.className} mb-8 mt-12 text-4xl text-[#2B2622]`}
              >
                Method
              </h3>

              <div className="space-y-8">
                {recipeSteps.map((step, index) => (
                  <div
                    key={step.title}
                    className="flex gap-5 border-b border-[#A77B35]/15 pb-6"
                  >
                    <span
                      className={`${serif.className} shrink-0 text-3xl text-[#A77B35]`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div>
                      <h4
                        className={`${serif.className} mb-3 text-2xl text-[#2B2622]`}
                      >
                        {step.title}
                      </h4>

                      <p className="text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 bg-[#EAE2D4] p-6">
                <ChefHat size={28} className="mb-4 text-[#A77B35]" />

                <SectionLabel>Chef&apos;s Note</SectionLabel>

                <p className="text-sm leading-relaxed">
                  If the beef remains tough after the estimated cooking time, it
                  may require additional cooking for connective tissue
                  transformation. Check the liquid level and continue gently,
                  evaluating tenderness at regular intervals.
                </p>

                <p className="mt-4 text-sm leading-relaxed">
                  However, meat that has already become dry and excessively
                  fragile will not necessarily improve with further cooking.
                </p>
              </div>
            </div>
          </div>

          {/* Scientific explanation of the recipe */}

          <Subheading>The science behind the recipe</Subheading>

          <div className="space-y-5">
            {[
              {
                title: "Searing",
                science: "The Maillard Reaction",
                description:
                  "Creates complex aromas and browned flavor compounds before the prolonged moist-cooking stage.",
                href: "/flavor-lab/maillard-reaction",
              },
              {
                title: "Slow Braising",
                science: "Collagen Solubilization",
                description:
                  "Provides sustained thermal exposure that progressively softens collagen-rich connective tissue.",
              },
              {
                title: "Fresh Thyme",
                science: "Aromatic Compound Management",
                description:
                  "Adding thyme during cooking builds an aromatic foundation. A small fresh addition near service introduces a brighter aromatic expression.",
                href: "/flavor-lab/science-of-herbs",
              },
              {
                title: "Sauce Reduction",
                science: "Concentration and Viscosity",
                description:
                  "Evaporation concentrates dissolved substances and flavor compounds. Gelatin contributes body and can enhance the perception of richness.",
              },
            ].map((item) => (
              <div key={item.title} className="border border-[#A77B35]/25 p-6">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#A77B35]">
                  {item.science}
                </p>

                <h4
                  className={`${serif.className} mt-3 text-3xl text-[#2B2622]`}
                >
                  {item.title}
                </h4>

                <p className="mt-3 text-sm leading-relaxed">
                  {item.description}
                </p>

                {item.href && (
                  <Link
                    href={item.href}
                    className="mt-5 inline-flex items-center gap-2 text-sm text-[#A77B35]"
                  >
                    Read the science
                    <ArrowUpRight size={15} />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ===================================== */}
        {/* 11 — COMMON MISCONCEPTIONS            */}
        {/* ===================================== */}

        <section id="misconceptions" className="mt-24 scroll-mt-24">
          <SectionLabel>11 / Culinary Misconceptions</SectionLabel>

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

          <SectionTitle>Before the meat reaches the plate.</SectionTitle>

          <div className="grid gap-3 sm:grid-cols-2">
            {[
              "Understand the cut and its structure",
              "Choose an appropriate cooking method",
              "Develop flavor through controlled browning",
              "Manage cooking temperature and duration",
              "Allow sufficient connective tissue transformation",
              "Evaluate tenderness with a fork or probe",
              "Balance the cooking liquid and sauce",
              "Slice against the grain where appropriate",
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
          <FlaskConical
            size={36}
            strokeWidth={1.2}
            className="mx-auto mb-6 text-[#A77B35]"
          />

          <SectionLabel>The Flavor Lab Takeaway</SectionLabel>

          <h2
            className={`${serif.className} text-4xl leading-tight text-[#2B2622] md:text-5xl`}
          >
            Tenderness is the result of
            <span
              className={`${script.className} mt-2 block text-5xl text-[#A77B35] md:text-6xl`}
            >
              understanding.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl">
            Meat tenderness emerges from the interaction of muscle proteins,
            connective tissue, temperature, moisture and time.
          </p>

          <p className="mx-auto mt-5 max-w-xl">
            By understanding these relationships, a chef can select the
            appropriate technique for each ingredient and transform even humble
            cuts into extraordinary experiences.
          </p>

          <p
            className={`${serif.className} mt-8 text-3xl italic text-[#A77B35]`}
          >
            Heat transforms. Time reveals.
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
              <p className="font-medium text-[#2B2622]">Eva Tornberg</p>

              <p className="mt-2">
                Effects of Heat on Meat Proteins — Implications on Structure and
                Quality of Meat Products.
              </p>

              <p className="mt-2 italic">Meat Science, 70(3), 493–508, 2005.</p>

              <p className="mt-3">
                A scientific review of heat-induced transformations in muscle
                proteins, connective tissue and meat structure.
              </p>

              <a
                href="https://doi.org/10.1016/j.meatsci.2004.11.021"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-[#A77B35]"
              >
                Read the scientific paper
                <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="border-b border-[#A77B35]/20 pb-6">
              <p className="font-medium text-[#2B2622]">Peter P. Purslow</p>

              <p className="mt-2">
                Intramuscular Connective Tissue and Its Role in Meat Quality.
              </p>

              <p className="mt-2 italic">Meat Science, 70(3), 435–447, 2005.</p>

              <p className="mt-3">
                A review of connective tissue organization and its relationship
                to meat quality and tenderness.
              </p>
            </div>

            <div className="border-b border-[#A77B35]/20 pb-6">
              <p className="font-medium text-[#2B2622]">Harold McGee</p>

              <p className="mt-2">
                On Food and Cooking: The Science and Lore of the Kitchen.
              </p>

              <p className="mt-2 italic">Revised edition, 2004.</p>

              <p className="mt-3">
                A culinary science reference covering muscle structure,
                connective tissue, cooking methods and food chemistry.
              </p>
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
                View temperature guidelines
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
