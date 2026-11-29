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
  AcidScale,
  AcidProteinDiagram,
  ChlorophyllDiagram,
} from "@/components/flavor-lab/AcidityScienceDiagrams";
import AcidityExplorer from "@/components/flavor-lab/AcidityExplorer";
import BackToFlavorLabButton from "@/components/flavor-lab/BackToFlavorLabButton";
const url = "https://www.xenasflavorlab.com/flavor-lab/science-of-acidity";
const hero = "/images/flavor-lab/acidity.jpg";
export const metadata: Metadata = {
  title: "The Science of Acidity | Xena's Flavor Lab",
  description:
    "Explore pH, sourness, marinades, vegetable color and the chemistry of flavor balance.",
  alternates: { canonical: url },
  openGraph: {
    title: "The Science of Acidity",
    description: "The chemistry behind balance, brightness and transformation.",
    type: "article",
    url,
    images: [
      {
        url: `https://www.xenasflavorlab.com${hero}`,
        alt: "Lemon and culinary vinegars",
      },
    ],
  },
};
const sections = [
  ["question", "Why does a squeeze of lemon change everything?"],
  ["chemistry", "What makes an acid an acid?"],
  ["ph", "The logarithmic pH scale"],
  ["sourness", "pH, titratable acidity and sourness"],
  ["proteins", "Acidity and protein structure"],
  ["vegetables", "The chemistry of vegetable color"],
  ["ingredients", "Choosing the right culinary acid"],
  ["balance", "The architecture of flavor balance"],
  ["technique", "The chef’s technique"],
  ["preservation", "Acidity and preservation"],
  ["myths", "Common culinary misconceptions"],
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
export default function ScienceOfAcidityPage() {
  return (
    <main className="bg-[#F4EFE5]">
      <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden bg-[#181916] px-6 py-28">
        <Image
          src={hero}
          alt="Lemon and culinary vinegars"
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
            Culinary Chemistry / 011
          </p>
          <h1
            className={`${serif.className} text-5xl text-[#F4EFE5] md:text-8xl`}
          >
            The Science of Acidity.
          </h1>
          <p
            className={`${script.className} mt-4 text-4xl text-[#C5A36B] md:text-6xl`}
          >
            The architecture of balance.
          </p>
          <p className="mx-auto mt-8 max-w-2xl text-white/75">
            Discover how acids transform flavor, color, texture and the
            chemistry of food.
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
            A rich sauce can taste heavy until a few drops of lemon juice bring
            its flavors into focus. A green vegetable can turn olive-colored in
            an acidic braise. Milk can become curds when its acidity changes.
            These are different consequences of the same broad chemical
            principle.
          </p>
          <p>
            Acidity is not merely sourness. It changes the chemical environment
            in which proteins, pigments, enzymes and other ingredients interact.
            The chef must decide not only which acid to use, but how much, when
            and why.
          </p>
          <Insight>
            Acidity is not the opposite of richness. It is one of the tools that
            makes richness enjoyable.
          </Insight>
        </Section>
        <Section index={1}>
          <p>
            In the Brønsted–Lowry definition, an acid donates a proton and a
            base accepts one. In water, an acid transfers protons to water
            molecules, forming hydronium ions. Culinary acids are generally weak
            organic acids: only a fraction of their molecules dissociate at a
            given pH.
          </p>
          <div className="border border-[#A77B35]/25 p-6 text-center">
            <p className="text-xs uppercase tracking-widest text-[#A77B35]">
              Acid dissociation
            </p>
            <p className="my-4 text-2xl text-[#2B2622]">HA + H₂O ⇌ H₃O⁺ + A⁻</p>
            <p className="text-sm">
              HA is the acid; A⁻ is its conjugate base. The equilibrium depends
              on acid identity and solution conditions.
            </p>
          </div>
          <p>
            Citric acid is prominent in citrus, acetic acid in vinegar, malic
            acid in apples and lactic acid in fermented dairy. Tartaric acid is
            important in grapes. Their different dissociation behavior, aromas
            and accompanying ingredients create distinct culinary effects. Weak
            acid does not mean harmless or necessarily less sour: concentration
            matters.
          </p>
        </Section>
        <Section index={2}>
          <p>
            pH is defined as the negative base-ten logarithm of hydrogen ion
            activity. A drop from pH 5 to pH 3 represents a hundredfold increase
            in hydrogen ion activity, not a hundredfold increase in total acid
            or perceived sourness.
          </p>
          <AcidScale />
          <AcidityExplorer />
          <p>
            Food pH varies by variety, formulation and processing. A calibrated
            food-appropriate pH meter is more useful than guessing from taste.
            Measure a representative sample according to an appropriate method;
            temperature and calibration matter.
          </p>
        </Section>
        <Section index={3}>
          <p>
            Two dressings can have the same pH and still taste different. pH
            describes hydrogen ion activity at equilibrium. Titratable acidity
            describes the amount of base needed to bring a sample to a specified
            endpoint, and reflects its acid reserve and buffering behavior.
          </p>
          <DataTable
            headers={["Property", "What it describes"]}
            rows={[
              ["pH", "Hydrogen ion activity on a logarithmic scale."],
              [
                "Titratable acidity",
                "Neutralizable acidity to a specified endpoint; units and acid equivalent must be stated.",
              ],
              [
                "Buffering",
                "Resistance to pH change when acid or base is added.",
              ],
              [
                "Perceived sourness",
                "Sensory response influenced by acid identity, concentration, sugar, salt, aroma and food matrix.",
              ],
            ]}
          />
          <p>
            Proteins, phosphates and organic acid salts can buffer foods.
            Consequently, adding identical amounts of vinegar to water and to a
            protein-rich sauce need not produce the same pH change. A pH value
            cannot tell you how much lemon juice to add without knowing the
            formulation.
          </p>
          <Insight>
            Measure pH when chemistry matters. Taste when flavor matters.
            Neither measurement replaces the other.
          </Insight>
        </Section>
        <Section index={4}>
          <p>
            Changing pH alters the charge of protein groups and can modify
            electrostatic interactions, folding, aggregation and water
            retention. The outcome depends on the protein, acid concentration,
            salt, time and temperature.
          </p>
          <AcidProteinDiagram />
          <p>
            In milk, acidification toward the casein isoelectric region near pH
            4.6 reduces net charge and changes calcium balance, encouraging
            aggregation. In fish, citrus can alter the appearance and texture of
            proteins without applying heat. Ceviche is not equivalent to heat
            cooking for pathogen or parasite control.
          </p>
          <p>
            Marinades usually affect the outer regions of a thick cut more
            strongly than its center. Excessive acid exposure can create a soft,
            chalky or otherwise undesirable surface. Acid is not a substitute
            for the time and temperature needed to solubilize collagen in tough
            meat.
          </p>
          <p>
            Use refrigerated marination, choose duration according to the cut
            and recipe, and reserve a clean portion of marinade for serving. Do
            not reuse raw-meat marinade as a finishing sauce without appropriate
            cooking.
          </p>
          <Link
            href="/flavor-lab/chemistry-of-cheese"
            className="text-[#A77B35] hover:underline"
          >
            Explore the Chemistry of Cheese ↗
          </Link>
        </Section>
        <Section index={5}>
          <p>
            Chlorophyll contains a central magnesium ion. Under acidic
            conditions, particularly with heat, magnesium can be displaced by
            hydrogen ions, forming pheophytins with a duller olive-green
            appearance.
          </p>
          <ChlorophyllDiagram />
          <p>
            For vivid green vegetables, use a suitable brief cooking method and
            add acidic dressings near service when appropriate. Baking soda can
            help retain green color but can also soften plant tissues
            excessively and change flavor; it is not a universal solution.
          </p>
          <p>
            Anthocyanins behave differently: red cabbage pigments generally
            appear redder in acidic conditions and shift toward purple or blue
            as pH increases. Actual color depends on pigment identity,
            concentration and other ingredients. Color is not a reliable food
            safety test.
          </p>
        </Section>
        <Section index={6}>
          <DataTable
            headers={[
              "Ingredient",
              "Acid and culinary character",
              "Application",
            ]}
            rows={[
              [
                "Lemon juice",
                "Citric acid; fresh citrus aroma",
                "Fish, dressings, finishing",
              ],
              [
                "Wine vinegar",
                "Acetic acid; wine-derived aroma",
                "Vinaigrettes, pan sauces",
              ],
              [
                "Balsamic vinegar",
                "Acetic acid with grape-derived sugars and aromas",
                "Glazes, vegetables, reductions",
              ],
              [
                "Pomegranate molasses",
                "Concentrated fruit acids and sugars; tart fruit character",
                "Muhammara, marinades, salads",
              ],
              [
                "Cultured yogurt",
                "Lactic acid, milk proteins and fat",
                "Marinades, sauces",
              ],
              [
                "Tamarind",
                "Tartaric acid and other fruit components",
                "Chutneys, soups, sauces",
              ],
            ]}
          />
          <p>
            Pomegranate molasses is generally concentrated pomegranate juice,
            sometimes with added sugar or acid. Balsamic vinegar is a
            grape-derived vinegar product whose production and composition vary
            by designation. Both can be sweet and sour, but their aromas, sugar
            content, viscosity and acid profiles differ.
          </p>
          <p>
            When substituting one for the other, begin with a smaller quantity,
            taste, then adjust sweetness, acidity and liquid consistency
            separately. Do not assume equal volumes have equal acidity.
          </p>
        </Section>
        <Section index={7}>
          <p>
            Acidity can counter the sensory impression of richness without
            chemically removing fat. It can stimulate salivation and change the
            perceived balance of sweetness, saltiness and bitterness. These
            interactions depend on concentration and the food matrix; they are
            not fixed cancellation rules.
          </p>
          <p>
            In a vinaigrette, the aqueous acid phase contributes flavor and
            helps determine the oil volume fraction. Adding vinegar or water may
            thin a concentrated oil-in-water emulsion, but acid can also change
            the behavior of protein-based emulsifiers. Adjust gradually.
          </p>
          <Link
            href="/flavor-lab/art-of-emulsion"
            className="text-[#A77B35] hover:underline"
          >
            Explore the Art of Emulsion ↗
          </Link>
          <Insight>
            Balance is not a universal ratio. It is the relationship between
            ingredients in a particular dish.
          </Insight>
        </Section>
        <Section index={8}>
          <p>
            Add acid early when you want it to participate in cooking or soften
            the flavor of a braise; add it late when you want a fresh aromatic
            finish or to protect the color of green vegetables. Reduction can
            concentrate nonvolatile acids and sugars, while volatile acetic acid
            can also be lost. Taste after reduction rather than assuming acidity
            always increases.
          </p>
          <p>
            For a controlled tasting, divide 300 g of the same unsalted
            vegetable purée into three 100 g portions. Add 0, 1 and 2 g of the
            same lemon juice respectively. Keep temperature and salt constant,
            mix equally, and compare sourness, perceived richness and overall
            balance. Record pH if you have a calibrated meter. Repeat with
            blinded labels. These are proposed trials, not measured results.
          </p>
          <p>
            For a practical finishing method, reserve a little acid, taste the
            dish at serving temperature, add a small amount, mix and taste
            again. If a sauce is too sour, dilution with an appropriate unsalted
            base can reduce acid concentration; sweetness may balance perception
            but does not neutralize the acid.
          </p>
        </Section>
        <Section index={9}>
          <p>
            Acidification is one tool in preservation, but safety depends on the
            entire process: equilibrium pH, water activity, heat treatment,
            refrigeration, packaging and the organisms involved. The pH 4.6
            boundary is important in controlling growth and toxin production of
            Clostridium botulinum in relevant foods, not a universal guarantee
            of safety.
          </p>
          <p>
            Do not use this article or the calculator to formulate shelf-stable
            products. Use tested canning recipes and validated commercial
            processes. Keep quick pickles refrigerated unless prepared using a
            tested shelf-stable process. Acid does not sterilize food, and lemon
            juice is not a reliable substitute for safe cooking.
          </p>
          <p>
            For preservation guidance, consult the{" "}
            <a
              href="https://nchfp.uga.edu/"
              className="text-[#A77B35] underline"
            >
              National Center for Home Food Preservation
            </a>{" "}
            and applicable local food safety requirements.
          </p>
        </Section>
        <Section index={10}>
          {[
            [
              "A lower pH always means a more sour taste.",
              "Acid identity, buffering, sugar and other sensory factors matter.",
            ],
            [
              "Lemon juice cooks fish safely.",
              "Acid changes proteins but does not reliably eliminate pathogens or parasites.",
            ],
            [
              "Sugar neutralizes acid.",
              "Sugar can balance sourness without neutralizing acid chemically.",
            ],
            [
              "Acid tenderizes every cut of meat.",
              "Its effects vary and excessive exposure can damage surface texture.",
            ],
            [
              "All vinegars are interchangeable.",
              "Acid concentration, aroma, sugar and composition vary.",
            ],
            [
              "A pH below 4.6 makes any food shelf-stable.",
              "A validated preservation process is still necessary.",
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
          <FlaskConical className="mx-auto mb-6 text-[#A77B35]" size={36} />
          <p className="text-xs uppercase tracking-[.2em] text-[#A77B35]">
            The Flavor Lab Takeaway
          </p>
          <h2 className={`${serif.className} mt-5 text-5xl text-[#2B2622]`}>
            Acidity brings flavor into focus.
            <span className={`${script.className} mt-3 block text-[#A77B35]`}>
              Balance creates the experience.
            </span>
          </h2>
          <p className="mt-7">
            Understanding acidity allows a chef to control flavor, color and
            texture with intention.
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
              "Damodaran and Parkin (eds.). Fennema’s Food Chemistry, 5th ed., 2017.",
              "Belitz, Grosch and Schieberle. Food Chemistry, 4th revised ed., 2009.",
              "National Center for Home Food Preservation. General canning guidance.",
              "Harold McGee. On Food and Cooking, revised edition, 2004.",
            ].map((ref) => (
              <p key={ref} className="border-b border-[#A77B35]/20 pb-5">
                {ref}
              </p>
            ))}
          </div>
          <p className="mt-6 text-xs italic">
            Illustrations are conceptual and do not represent measured reaction
            kinetics or validated preservation processes.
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
              ["art-of-emulsion", "The Art of Emulsion", "emulsion.jpg"],
              ["chemistry-of-cheese", "The Chemistry of Cheese", "cheese.jpg"],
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
