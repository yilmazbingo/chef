import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowDown,
  ArrowUpRight,
  Clock,
  FlaskConical,
  ChefHat,
} from "lucide-react";
import { serif, script } from "@/lib/fonts";
import LabCTA from "@/components/flavor-lab/LabCTA";
import {
  ReactionDiagram,
  ReceptorDiagram,
} from "@/components/flavor-lab/WasabiDiagrams";
import BackToFlavorLabButton from "@/components/flavor-lab/BackToFlavorLabButton";
import WasabiPungencyExplorer from "@/components/flavor-lab/WasabiPungencyExplorer";
const url = "https://www.xenasflavorlab.com/flavor-lab/chemistry-of-wasabi";
const hero = "/images/flavor-lab/wasabi.jpg";
export const metadata: Metadata = {
  title: "The Chemistry of Wasabi | Xena's Flavor Lab",
  description:
    "Discover authentic wasabi, enzymatic reactions and the science of pungency.",
  alternates: { canonical: url },
  openGraph: {
    title: "The Chemistry of Wasabi",
    description: "Beyond the green illusion.",
    type: "article",
    url,
    images: [
      {
        url: `https://www.xenasflavorlab.com${hero}`,
        alt: "Fresh wasabi rhizome and grated wasabi",
      },
    ],
  },
};
const sections = [
  ["illusion", "The green illusion"],
  ["plant", "Understanding the plant"],
  ["molecules", "The molecular architecture"],
  ["reaction", "Chemistry activated by grating"],
  ["receptors", "The science of pungency"],
  ["chili", "Wasabi versus chili peppers"],
  ["volatility", "The fragility of flavor"],
  ["grating", "The physics of grating"],
  ["comparison", "Real versus imitation"],
  ["technique", "The chef’s technique"],
  ["takeaway", "The scientific takeaway"],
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
export default function WasabiPage() {
  return (
    <main className="bg-[#F4EFE5]">
      <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden bg-[#181916] px-6 py-28">
        <Image
          src={hero}
          alt="Fresh wasabi rhizome and grated wasabi with wasabi grater called Samegawa Oroshi"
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
            <FlaskConical size={36} strokeWidth={1.2} />
            <span className="h-px w-16 bg-[#C5A36B]" />
          </div>
          <p className="mb-6 text-xs uppercase tracking-[.3em] text-[#C5A36B]">
            Ingredient Science / 018
          </p>
          <h1
            className={`${serif.className} text-5xl text-[#F4EFE5] md:text-8xl`}
          >
            The Chemistry of Wasabi.
          </h1>
          <p
            className={`${script.className} mt-4 text-4xl text-[#C5A36B] md:text-6xl`}
          >
            Beyond the green illusion.
          </p>
          <p className="mx-auto mt-8 max-w-2xl text-white/75">
            Discover the chemistry behind the green paste, its fleeting aroma
            and the surprising difference between authentic wasabi and its
            substitutes.
          </p>
          <div className="mt-10 flex justify-center gap-3 text-xs uppercase tracking-wider text-white/60">
            <Clock size={16} /> 9 min read · Xena&apos;s Flavor Lab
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
            The green paste accompanying sushi is not always authentic wasabi.
            Many restaurants use a prepared condiment based on horseradish,
            mustard, coloring and other ingredients. Some blends contain genuine
            wasabi, while others contain none. Without a representative survey,
            it would be misleading to assign a universal percentage to imitation
            products.
          </p>
          <p>
            This substitution is possible because both plants produce related
            pungent molecules. But similar heat does not mean identical aroma.
            Authenticity is a question of ingredients, not simply intensity or
            color.
          </p>
          <Insight>
            The most interesting question is not how hot wasabi tastes, but how
            its heat is created.
          </Insight>
        </Section>
        <Section index={1}>
          <p>
            Authentic wasabi is Eutrema japonicum, a member of the Brassicaceae
            family alongside mustard, cabbage and horseradish. The prized
            culinary portion is a swollen stem commonly called a rhizome, rather
            than a true root. Leaves and leaf stalks are also edible.
          </p>
          <p>
            Commercial cultivation requires careful management of moisture,
            temperature, shade and disease. Both stream-grown and soil-grown
            systems exist. The slow development of marketable stems, limited
            supply and handling requirements contribute to its cost. Cultivation
            conditions and genetics also affect flavor.
          </p>
        </Section>
        <Section index={2}>
          <p>
            Glucosinolates are sulfur-containing plant metabolites. In intact
            tissue, they are normally separated from the enzyme myrosinase by
            cellular organization. Damage brings these components together.
            Sinigrin is one precursor of allyl isothiocyanate (AITC), a major
            contributor to pungency in wasabi and horseradish.
          </p>
          <p>
            AITC has the molecular formula C₄H₅NS and the structure
            CH₂=CH–CH₂–N=C=S. Wasabi also contains other glucosinolate-derived
            compounds, including longer-chain isothiocyanates. Their proportions
            vary with tissue, cultivar and preparation, helping create a
            distinctive aroma profile.
          </p>
        </Section>
        <Section index={3}>
          <p>
            Grating ruptures cells and permits myrosinase to hydrolyze
            glucosinolates in the presence of water. The unstable intermediate
            can rearrange into an isothiocyanate; alternative products are
            possible depending on conditions and associated proteins. This is a
            plant defense system transformed into a culinary technique.
          </p>
          <ReactionDiagram />
          <p>
            The reaction is not simply the release of a pre-existing reservoir
            of finished flavor. Preparation creates new molecules. Temperature,
            pH, enzyme activity and tissue disruption influence the resulting
            mixture.
          </p>
        </Section>
        <Section index={4}>
          <p>
            Wasabi pungency is largely chemesthesis: chemical stimulation of
            sensory nerves rather than a basic taste such as sweetness. AITC
            activates TRPA1 ion channels on sensory neurons, in part through
            interactions with reactive cysteine residues. The resulting nerve
            signals are interpreted as irritation or burning.
          </p>
          <p>
            Because AITC is volatile, it can reach nasal tissues through the air
            and during eating. This helps explain the characteristic sinus
            sensation. The perceived intensity depends on concentration,
            exposure and individual sensitivity.
          </p>
          <ReceptorDiagram />
        </Section>
        <Section index={5}>
          <p>
            Capsaicin, the principal pungent compound in many chili peppers,
            primarily activates TRPV1. It is far less volatile than AITC and
            tends to remain in contact with oral tissues. Wasabi can produce a
            rapid nasal sensation, while chili often produces a more persistent
            oral burn. These are tendencies, not exclusive receptor or
            anatomical rules.
          </p>
          <DataTable
            headers={["Property", "Wasabi (AITC)", "Chili (capsaicin)"]}
            rows={[
              ["Formula", "C₄H₅NS", "C₁₈H₂₇NO₃"],
              ["Principal receptor", "TRPA1", "TRPV1"],
              ["Volatility", "Relatively high", "Low"],
              [
                "Typical sensation",
                "Rapid, nasal and oral",
                "Persistent oral warmth",
              ],
            ]}
          />
        </Section>
        <Section index={6}>
          <p>
            After grating, enzymatic formation and loss of pungent compounds
            occur simultaneously. Volatile compounds escape into the surrounding
            air; chemical reactions can also alter the mixture. A freshly
            prepared paste may develop its pungency before gradually losing it.
          </p>
          <p>
            The rate depends on surface area, temperature, airflow, composition
            and storage. There is no universal expiration minute. A covered
            paste and a thin exposed layer need not behave alike.
          </p>
          <WasabiPungencyExplorer />
          <p>
            The interactive curve illustrates competing formation and loss
            processes, not a measured shelf-life or sensory prediction.
          </p>
        </Section>
        <Section index={7}>
          <p>
            A fine grater creates extensive cell disruption and a relatively
            uniform paste. Traditional sharkskin graters, known as samegawa, and
            modern fine wasabi graters can both serve this purpose. Coarse
            shredding leaves more intact tissue and produces a different
            texture.
          </p>
          <p>
            Particle size affects exposed area and mixing. Greater disruption
            can promote contact between enzyme and substrate, but greater
            exposure also facilitates volatile loss. The optimum is not
            necessarily the smallest particle size possible. It is a balance
            between formation, texture and retention.
          </p>
        </Section>
        <Section index={8}>
          <p>
            Horseradish and mustard can reproduce the familiar pungency because
            they share related glucosinolate chemistry. Prepared substitutes
            offer consistent texture, lower cost and convenient storage. Genuine
            wasabi may offer a broader vegetal and aromatic profile, but sensory
            impressions vary and cannot establish authenticity alone.
          </p>
          <DataTable
            headers={[
              "Feature",
              "Authentic freshly grated wasabi",
              "Typical imitation paste",
            ]}
            rows={[
              ["Base", "Eutrema japonicum stem", "Horseradish and/or mustard"],
              ["Color", "Natural, variable green", "Often added coloring"],
              [
                "Preparation",
                "Grated close to service",
                "Premixed or reconstituted",
              ],
              [
                "Identification",
                "Ingredient provenance",
                "Ingredient declaration",
              ],
            ]}
          />
          <p>
            Read ingredient lists carefully. A product labeled wasabi may be a
            blend; the presence of wasabi powder does not mean it is
            predominantly authentic wasabi. Ask suppliers for composition and
            provenance.
          </p>
        </Section>
        <Section index={9}>
          <p>
            For service, select a firm fresh stem from a reputable supplier,
            follow its refrigerated storage instructions, and wash and trim the
            portion to be used. Grate a small quantity with a clean fine grater.
            Allow a brief rest, taste, and serve promptly rather than preparing
            an entire evening’s supply at once.
          </p>
          <p>
            Keep unused stem refrigerated and protected from drying according to
            supplier guidance. Use clean utensils and follow normal food hygiene
            procedures. Avoid treating pungency as evidence of microbial safety.
          </p>
          <Insight>
            With wasabi, timing is part of the recipe. The grater begins a
            chemical process that continues until the ingredient reaches the
            guest.
          </Insight>
        </Section>

        <Section index={10}>
          <p>
            Authentic wasabi illustrates the connection between plant biology,
            enzyme chemistry, physical preparation and sensory perception. The
            flavor is generated through tissue damage and evolves as volatile
            compounds form and disappear. Imitation products exploit related
            chemistry, but do not necessarily reproduce the complete ingredient
            profile.
          </p>
          <p>
            For a chef, understanding this mechanism is useful: choose
            ingredients deliberately, prepare them with appropriate tools, and
            coordinate preparation with service. The science explains why
            freshness and timing matter.
          </p>
        </Section>
        <section className="mt-24 border-y border-[#A77B35]/25 py-16 text-center">
          <FlaskConical className="mx-auto mb-6 text-[#A77B35]" size={36} />
          <p className="text-xs uppercase tracking-[.2em] text-[#A77B35]">
            The Flavor Lab Takeaway
          </p>
          <h2 className={`${serif.className} mt-5 text-5xl text-[#2B2622]`}>
            Flavor is created.
            <span className={`${script.className} mt-3 block text-[#A77B35]`}>
              Timing preserves it.
            </span>
          </h2>
          <p className="mt-7">
            Wasabi reminds us that preparation is chemistry, and that flavor is
            a changing molecular experience.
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
              [
                "Halkier & Gershenzon — Biology and biochemistry of glucosinolates (2006)",
                "https://doi.org/10.1146/annurev.arplant.57.032905.105228",
              ],
              [
                "Jordt et al. — Mustard oils and cannabinoids excite sensory nerve fibres through the TRP channel ANKTM1 (2004)",
                "https://doi.org/10.1038/nature02282",
              ],
              [
                "Caterina et al. — The capsaicin receptor: a heat-activated ion channel in the pain pathway (1997)",
                "https://doi.org/10.1038/39807",
              ],
              [
                "PubChem — Allyl isothiocyanate",
                "https://pubchem.ncbi.nlm.nih.gov/compound/Allyl-isothiocyanate",
              ],
            ].map(([label, href]) => (
              <p key={href} className="border-b border-[#A77B35]/20 pb-5">
                <a
                  href={href}
                  className="underline decoration-[#A77B35] underline-offset-4"
                >
                  {label}
                </a>
              </p>
            ))}
          </div>
          <p className="mt-6 text-xs italic">
            Diagrams and calculator models are conceptual. Kitchen experiments
            are proposed, not performed.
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
              ["science-of-herbs", "Timing Is Everything", "herbs.jpg"],
              [
                "science-of-seasoning",
                "The Science of Seasoning",
                "seasoning.jpg",
              ],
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
