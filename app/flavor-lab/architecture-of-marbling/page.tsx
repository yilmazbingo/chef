import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowDown,
  ArrowUpRight,
  Clock,
  Beef,
  ChefHat,
} from "lucide-react";
import { serif, script } from "@/lib/fonts";
import LabCTA from "@/components/flavor-lab/LabCTA";
import {
  FatDistributionDiagram,
  FattyAcidDiagram,
  TendernessDiagram,
} from "@/components/flavor-lab/MarblingScienceDiagrams";
import MarblingVisualizer from "@/components/flavor-lab/MarblingVisualizer";
import BackToFlavorLabButton from "@/components/flavor-lab/BackToFlavorLabButton";
const url =
  "https://www.xenasflavorlab.com/flavor-lab/architecture-of-marbling";
const hero = "/images/flavor-lab/marbling.jpg";
export const metadata: Metadata = {
  title: "The Architecture of Marbling | Xena's Flavor Lab",
  description:
    "Explore intramuscular fat, Wagyu, Kobe beef, grading, melting behavior and culinary technique.",
  alternates: { canonical: url },
  openGraph: {
    title: "The Architecture of Marbling",
    description: "The science of fat, tenderness and flavor.",
    type: "article",
    url,
    images: [
      {
        url: `https://www.xenasflavorlab.com${hero}`,
        alt: "Finely marbled beef",
      },
    ],
  },
};
const sections = [
  ["question", "Why does marbled beef taste different?"],
  ["anatomy", "The anatomy of marbling"],
  ["development", "How marbling develops"],
  ["chemistry", "The chemistry of beef fat"],
  ["tenderness", "Tenderness and perceived juiciness"],
  ["grading", "Wagyu, Kobe and Prime"],
  ["flavor", "The chemistry of flavor"],
  ["technique", "The chef’s technique"],
  ["experiment", "A comparative tasting"],
  ["myths", "Common misconceptions"],
];
function Section({ index, children }: { index: number; children: ReactNode }) {
  const [id, title] = sections[index];
  return (
    <section id={id} className="mt-20 scroll-mt-24 first:mt-0">
      <p className="mb-4 text-xs uppercase tracking-[.25em] text-[#A77B35]">
        {String(index + 1).padStart(2, "0")} / {id}
      </p>
      <h2
        className={`${serif.className} mb-7 text-4xl leading-tight text-[#2B2622] md:text-5xl`}
      >
        {title}
      </h2>
      <div className="space-y-5">{children}</div>
    </section>
  );
}
function Insight({ children }: { children: ReactNode }) {
  return (
    <aside className="my-10 bg-[#181916] p-8 text-[#BEBAB1] md:p-12">
      <ChefHat className="mb-4 text-[#C5A36B]" />
      <p className="mb-4 text-xs uppercase tracking-[.2em] text-[#C5A36B]">
        The Chef’s Insight
      </p>
      <div
        className={`${serif.className} text-3xl leading-snug text-[#F4EFE5]`}
      >
        {children}
      </div>
    </aside>
  );
}
function DataTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="my-8 overflow-x-auto border border-[#A77B35]/25">
      <table className="w-full min-w-[420px] text-left text-sm">
        <thead className="bg-[#181916] text-[#F4EFE5]">
          <tr>
            {headers.map((h) => (
              <th key={h} scope="col" className="p-4 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-[#A77B35]/20">
              {row.map((cell, j) => (
                <td key={j} className="p-4">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default function ArchitectureOfMarblingPage() {
  return (
    <main className="bg-[#F4EFE5]">
      <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden bg-[#181916] px-6 py-28">
        <Image
          src={hero}
          alt="Raw beef with fine intramuscular marbling"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#181916] to-transparent" />
        <Link
          href="/flavor-lab"
          className="absolute left-6 top-10 z-10 flex items-center gap-2 text-xs uppercase tracking-wider text-white/75 md:left-12"
        >
          <ArrowLeft size={16} /> Back to the Flavor Lab
        </Link>
        <div className="relative z-10 mx-auto max-w-6xl text-center">
          <div className="mb-8 flex items-center justify-center gap-5 text-[#C5A36B]">
            <span className="h-px w-16 bg-[#C5A36B]" />
            <Beef size={36} strokeWidth={1.2} />
            <span className="h-px w-16 bg-[#C5A36B]" />
          </div>
          <p className="mb-6 text-xs uppercase tracking-[.3em] text-[#C5A36B]">
            Ingredient Science / 009
          </p>
          <h1
            className={`${serif.className} text-5xl text-[#F4EFE5] md:text-8xl`}
          >
            The Architecture of Marbling.
          </h1>
          <p
            className={`${script.className} mt-4 text-4xl text-[#C5A36B] md:text-6xl`}
          >
            The science of fat, tenderness and flavor.
          </p>
          <p className="mx-auto mt-8 max-w-2xl text-white/75">
            Explore how the distribution and molecular composition of fat
            influence the eating experience of beef.
          </p>
          <div className="mt-10 flex justify-center gap-3 text-xs uppercase tracking-wider text-white/60">
            <Clock size={16} /> 8 min read · Xena&apos;s Flavor Lab
          </div>
          <a
            href="#article"
            aria-label="Start reading"
            className="mt-10 inline-flex rounded-full border border-[#C5A36B]/50 p-4 text-[#C5A36B]"
          >
            <ArrowDown size={20} />
          </a>
        </div>
      </section>
      <article
        id="article"
        className="mx-auto max-w-4xl scroll-mt-20 px-6 py-20 text-base leading-[1.9] text-[#625C54] md:px-12 md:py-28 md:text-lg"
      >
        <nav
          aria-label="Article contents"
          className="mb-16 border-y border-[#A77B35]/25 py-8"
        >
          <p className="mb-5 text-xs uppercase tracking-[.2em] text-[#A77B35]">
            Inside this article
          </p>
          <div className="grid gap-3 text-sm sm:grid-cols-2">
            {sections.map(([id, title]) => (
              <a
                key={id}
                href={`#${id}`}
                className="flex items-center gap-2 hover:text-[#A77B35]"
              >
                <ArrowUpRight size={14} className="shrink-0 text-[#A77B35]" />
                {title}
              </a>
            ))}
          </div>
        </nav>

        <Section index={0}>
          <p>
            Two steaks can come from the same anatomical cut and yet deliver
            strikingly different eating experiences. One may feel lean and firm;
            another rich, soft and lingering on the palate. The difference is
            not simply the amount of fat, but also its distribution, composition
            and interaction with the muscle.
          </p>
          <p>
            Marbling describes visible deposits of intramuscular fat. Its fine
            white patterns are a clue to the structure of the meat, not a
            complete prediction of quality. Aging, genetics, muscle type and
            cooking all influence the result.
          </p>
          <Insight>
            Fat is not merely an ingredient in beef. Its distribution is part of
            the architecture of the meat.
          </Insight>
        </Section>
        <Section index={1}>
          <p>
            Fat can occur beneath the skin, between muscles and within muscles.
            Intramuscular adipocytes accumulate lipid in the connective tissue
            spaces among muscle fibers and bundles. Visible marbling is distinct
            from microscopic lipid droplets inside muscle cells.
          </p>
          <FatDistributionDiagram />
          <p>
            Fine, evenly distributed deposits can deliver fat across many bites.
            Large deposits and seam fat may instead create distinct fatty
            pockets. Visible pattern and total chemically measured intramuscular
            fat are related but not interchangeable.
          </p>
          <MarblingVisualizer />
        </Section>
        <Section index={2}>
          <p>
            Marbling develops as adipocytes differentiate and accumulate
            triglycerides. Genetic background affects this process, but feeding,
            age, sex, management and muscle location also matter. Wagyu cattle
            are known for genetic potential for high intramuscular fat, not a
            guarantee that every animal produces highly marbled beef.
          </p>
          <DataTable
            headers={["Factor", "Influence"]}
            rows={[
              [
                "Genetics",
                "Potential for adipocyte development and lipid metabolism",
              ],
              [
                "Nutrition",
                "Energy supply and feeding history influence deposition",
              ],
              ["Age and maturity", "Fat accumulation changes during growth"],
              [
                "Muscle location",
                "Different muscles have different metabolic and structural characteristics",
              ],
            ]}
          />
          <p>
            Marbling cannot be created by simply adding oil to a finished steak.
            Injected or mechanically added fat does not reproduce the biological
            distribution of naturally deposited adipose tissue.
          </p>
        </Section>
        <Section index={3}>
          <p>
            Beef fat consists largely of triglycerides: glycerol esterified with
            three fatty acids. Common fatty acids include palmitic and stearic
            acids, which are saturated, and oleic acid, which is
            monounsaturated.
          </p>
          <FattyAcidDiagram />
          <p>
            Many Wagyu samples have a relatively high proportion of oleic acid
            compared with conventional beef, although composition varies with
            genetics, diet and tissue. Cis unsaturation can reduce molecular
            packing efficiency and lower melting temperatures in comparable
            lipid structures.
          </p>
          <p>
            Real beef fat is not a pure compound. Its triglyceride composition
            and crystal structure create a melting range rather than a single
            universal melting point. Softening and rendering are also different:
            melted fat must migrate out of the tissue before it is rendered
            away.
          </p>
          <Insight>
            Melting behavior is a molecular property. Rendering is also a
            question of tissue structure, time and heat transfer.
          </Insight>
        </Section>
        <Section index={4}>
          <p>
            Intramuscular fat can improve perceived juiciness and lubrication
            during chewing. It can also contribute to flavor persistence. But
            fat does not automatically make every muscle tender, nor does it
            prevent muscle proteins from contracting and losing water during
            heating.
          </p>
          <TendernessDiagram />
          <p>
            Initial juiciness often reflects water released during chewing,
            while fat can contribute to sustained lubrication. A lean tenderloin
            may be more tender than a heavily marbled connective-tissue-rich
            cut. Aging can improve tenderness through enzymatic breakdown of
            selected muscle proteins; slow moist cooking can soften
            collagen-rich cuts.
          </p>
          <Link
            href="/flavor-lab/science-of-tender-meat"
            className="text-sm text-[#A77B35]"
          >
            Explore the Science of Tender Meat ↗
          </Link>
        </Section>
        <Section index={5}>
          <p>
            Wagyu, Kobe and USDA Prime describe different things. They are not
            three steps on one universal quality scale.
          </p>
          <DataTable
            headers={["Term", "Meaning"]}
            rows={[
              [
                "Wagyu",
                "Japanese cattle breed group; commercial use outside Japan may include crossbred cattle.",
              ],
              [
                "Kobe beef",
                "Certified beef from eligible Tajima-line Japanese Black cattle meeting the Kobe association’s origin, carcass and other requirements.",
              ],
              [
                "USDA Prime",
                "US quality grade based on carcass maturity and marbling criteria; not a breed.",
              ],
              [
                "Japanese A5",
                "Yield grade A and quality grade 5; quality considers marbling, meat color, firmness/texture and fat quality.",
              ],
            ]}
          />
          <p>
            Japanese Beef Marbling Standard (BMS) scores range from 1 to 12.
            Quality grade 5 requires BMS 8–12 as well as the required scores for
            the other quality characteristics. A5 does not automatically mean
            Kobe, and not all Wagyu is A5.
          </p>
          <p>
            USDA and Japanese grading systems assess different characteristics
            using different standards. A direct numerical conversion between
            Prime and BMS is not reliable.
          </p>
          <div className="border border-[#A77B35]/25 bg-[#EAE2D4] p-6">
            <h3 className={`${serif.className} text-3xl text-[#2B2622]`}>
              Buying with confidence
            </h3>
            <p className="mt-3">
              Ask for country of origin, breed or crossbreed information, grade
              and traceability. For Kobe claims, look for the official
              certification rather than relying on a menu description.
            </p>
          </div>
        </Section>
        <Section index={6}>
          <p>
            Beef flavor emerges from multiple chemical pathways. Heating creates
            volatile compounds through lipid oxidation, Maillard reactions and
            interactions between their products. Fat also acts as a reservoir
            for some aroma compounds and influences their release during eating.
          </p>
          <p>
            Surface browning produces desirable roasted aromas, but excessive
            heating can generate bitter or stale notes. The fat composition,
            cooking method and oxygen exposure influence the balance of these
            reactions.
          </p>
          <Link
            href="/flavor-lab/maillard-reaction"
            className="text-sm text-[#A77B35]"
          >
            Explore the Maillard Reaction ↗
          </Link>
          <Insight>
            Marbling provides richness. Browning provides complexity. Heat
            management brings them together.
          </Insight>
        </Section>
        <Section index={7}>
          <p>
            Choose the technique according to the cut, thickness and fat
            distribution. Very rich beef often works well in smaller portions,
            where contrast from acidity, vegetables or a lightly seasoned
            accompaniment can balance richness.
          </p>
          <DataTable
            headers={["Cut or style", "Technique considerations"]}
            rows={[
              [
                "Thin, highly marbled steak",
                "Brief controlled searing; avoid excess added oil and monitor doneness.",
              ],
              [
                "Thick ribeye",
                "Manage surface browning and internal temperature separately; a two-stage method can help.",
              ],
              [
                "Lean tenderloin",
                "Limit excessive moisture loss; use appropriate heat and resting.",
              ],
              [
                "Marbled chuck or short rib",
                "Connective tissue may still require prolonged cooking for tenderness.",
              ],
            ]}
          />
          <p>
            Pat the surface dry, season appropriately, preheat under control and
            use ventilation. Fat can render rapidly and smoke or flare over open
            flames. Remove excess rendered fat safely; never add water to hot
            fat. Use a food thermometer rather than color or touch alone.
          </p>
          <p>
            For home food safety, USDA recommends whole beef steaks and roasts
            reach 145°F (63°C) followed by a three-minute rest; ground beef
            should reach 160°F (71°C). Commercial kitchens must follow
            applicable local requirements. Mechanically tenderized beef requires
            particular attention to label instructions and safe cooking.
          </p>
          <p>
            Slice across the grain when appropriate. A little acidity or fresh
            herbs can provide contrast without masking the meat’s characteristic
            flavor.
          </p>
        </Section>
        <Section index={8}>
          <p>
            Compare two steaks of the same cut with different visible marbling.
            This is a proposed tasting, not a completed experiment.
          </p>
          <DataTable
            headers={["Control", "Method"]}
            rows={[
              [
                "Cut and thickness",
                "Use comparable steaks from the same muscle",
              ],
              ["Seasoning", "Same salt per unit mass"],
              [
                "Cooking",
                "Same equipment and target safe internal temperature",
              ],
              ["Resting", "Same duration and serving temperature"],
              [
                "Evaluation",
                "Blind tasting, randomized order, repeated observations",
              ],
            ]}
          />
          <p>
            Record raw and cooked mass, cooking time, perceived tenderness,
            juiciness, richness and aroma. Calculate cooking loss as 100 × (raw
            mass − cooked mass) / raw mass. Cooking loss includes both water and
            fat, so it cannot independently quantify moisture retention.
          </p>
          <p>
            Use a simple 1–5 sensory scale with defined endpoints. Differences
            in breed, aging and composition may remain confounders; the tasting
            cannot establish that marbling alone caused the result. Repeat with
            multiple samples before drawing conclusions.
          </p>
        </Section>
        <Section index={9}>
          {[
            [
              "All Wagyu is Kobe.",
              "Kobe is a specific certified subset of Japanese beef.",
            ],
            [
              "A5 means the highest marbling score.",
              "A5 combines yield and quality grades; BMS can vary within quality grade 5.",
            ],
            [
              "Marbling guarantees tenderness.",
              "Muscle and connective tissue properties still matter.",
            ],
            [
              "Fat seals in water.",
              "Fat can contribute lubrication, but it does not seal muscle against moisture loss.",
            ],
            [
              "All beef fat melts at one temperature.",
              "Beef fat contains many triglycerides and softens over a range.",
            ],
            [
              "More marbling is always better.",
              "Preference, portion size, cooking method and the desired balance of richness all matter.",
            ],
          ].map(([myth, truth]) => (
            <div key={myth} className="border border-[#A77B35]/25 p-7">
              <p className="text-xs uppercase tracking-wider text-[#A77B35]">
                The misconception
              </p>
              <h3 className={`${serif.className} mt-3 text-3xl text-[#2B2622]`}>
                {myth}
              </h3>
              <p className="mt-4 text-base">{truth}</p>
            </div>
          ))}
        </Section>
        <section className="mt-24 border-y border-[#A77B35]/25 py-16 text-center">
          <Beef className="mx-auto mb-6 text-[#A77B35]" size={36} />
          <p className="text-xs uppercase tracking-[.2em] text-[#A77B35]">
            The Flavor Lab Takeaway
          </p>
          <h2 className={`${serif.className} mt-5 text-5xl text-[#2B2622]`}>
            Flavor has an architecture.
            <span className={`${script.className} mt-3 block text-[#A77B35]`}>
              Understand the structure.
            </span>
          </h2>
          <p className="mt-7">
            Marbling is one part of the eating experience. Select the cut,
            understand its structure and choose a technique that respects both
            fat and muscle.
          </p>
        </section>
        <section className="mt-16">
          <p className="text-xs uppercase tracking-[.2em] text-[#A77B35]">
            Scientific References
          </p>
          <h2 className={`${serif.className} mt-4 text-3xl text-[#2B2622]`}>
            Further reading
          </h2>
          <div className="mt-6 space-y-5 text-sm">
            {[
              "USDA Agricultural Marketing Service. United States Standards for Grades of Carcass Beef.",
              "Japan Meat Grading Association. Beef carcass grading standards. Kobe Beef Marketing and Distribution Promotion Association. Kobe beef certification criteria.",
              "Harold McGee. On Food and Cooking: The Science and Lore of the Kitchen. Revised edition, 2004.",
            ].map((ref) => (
              <p key={ref} className="border-b border-[#A77B35]/20 pb-5">
                {ref}
              </p>
            ))}
          </div>
          <p className="mt-6 text-xs italic">
            Illustrations are conceptual and do not represent measured fat
            content or official grading standards.
          </p>
        </section>
      </article>
      <section className="border-t border-[#A77B35]/20 bg-[#EAE2D4]/50 px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2
            className={`${serif.className} mb-10 text-center text-5xl text-[#2B2622]`}
          >
            More from the{" "}
            <span className={`${script.className} text-[#A77B35]`}>
              Flavor Lab.
            </span>
          </h2>
          <div className="grid gap-8 md:grid-cols-2">
            {[
              [
                "science-of-tender-meat",
                "The Science of Tender Meat",
                "collagen.jpg",
              ],
              ["maillard-reaction", "The Maillard Reaction", "maillard.jpg"],
            ].map(([slug, title, image]) => (
              <Link key={slug} href={`/flavor-lab/${slug}`} className="group">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={`/images/flavor-lab/${image}`}
                    alt={title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <h3
                  className={`${serif.className} mt-5 text-3xl text-[#2B2622]`}
                >
                  {title}
                </h3>
                <p className="mt-3 flex items-center gap-2 text-sm text-[#A77B35]">
                  Read the Science <ArrowUpRight size={15} />
                </p>
              </Link>
            ))}
          </div>
          <BackToFlavorLabButton />
        </div>
      </section>
      <LabCTA />
    </main>
  );
}
