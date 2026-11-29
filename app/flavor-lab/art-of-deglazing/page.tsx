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
  FondDiagram,
  SolventDiagram,
  ReductionDiagram,
} from "@/components/flavor-lab/DeglazingScienceDiagrams";
import BackToFlavorLabButton from "@/components/flavor-lab/BackToFlavorLabButton";
import ReductionCalculator from "@/components/flavor-lab/ReductionCalculator";
const url = "https://www.xenasflavorlab.com/flavor-lab/art-of-deglazing";
const hero = "/images/flavor-lab/deglazing.jpg";
export const metadata: Metadata = {
  title: "The Art of Deglazing | Xena's Flavor Lab",
  description:
    "Explore fond, solubility, reduction and professional pan sauce technique.",
  alternates: { canonical: url },
  openGraph: {
    title: "The Art of Deglazing",
    description: "The science of flavor extraction.",
    type: "article",
    url,
    images: [
      {
        url: `https://www.xenasflavorlab.com${hero}`,
        alt: "Browned fond and deglazing liquid in a stainless steel pan",
      },
    ],
  },
};
const sections = [
  ["question", "Why is the bottom of the pan so flavorful?"],
  ["fond", "The chemistry of fond"],
  ["solubility", "Solubility and molecular polarity"],
  ["liquids", "Choosing the deglazing liquid"],
  ["heat", "Heat, evaporation and alcohol"],
  ["reduction", "The mathematics of reduction"],
  ["balance", "Building a balanced sauce"],
  ["recipe", "A professional red wine pan sauce"],
  ["troubleshooting", "The chef’s troubleshooting guide"],
  ["experiment", "A comparative kitchen tasting"],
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
export default function ArtOfDeglazingPage() {
  return (
    <main className="bg-[#F4EFE5]">
      <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden bg-[#181916] px-6 py-28">
        <Image
          src={hero}
          alt="Browned fond and deglazing liquid in a stainless steel pan"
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
            The Chef’s Technique / 013
          </p>
          <h1
            className={`${serif.className} text-5xl text-[#F4EFE5] md:text-8xl`}
          >
            The Art of Deglazing.
          </h1>
          <p
            className={`${script.className} mt-4 text-4xl text-[#C5A36B] md:text-6xl`}
          >
            The science of flavor extraction.
          </p>
          <p className="mx-auto mt-8 max-w-2xl text-white/75">
            Discover how heat, solubility and reduction transform browned
            residues into extraordinary sauces.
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
            After searing beef, chicken or mushrooms, the pan often holds a thin
            layer of browned material. Rather than washing it away, a chef can
            add liquid and gently scrape the surface to recover its flavor. This
            is deglazing: a technique that combines dissolution, dispersion and
            mechanical release.
          </p>
          <Insight>The sauce begins before the liquid enters the pan.</Insight>
        </Section>
        <Section index={1}>
          <p>
            Fond consists of browned food residues, including proteins,
            carbohydrates and their reaction products. The Maillard reaction
            between amino groups and reducing sugars creates many aroma
            compounds and brown pigments. Other reactions, including lipid
            oxidation and thermal degradation, also contribute.
          </p>
          <p>
            Dry food surfaces and sufficient contact heat encourage browning.
            Golden to deep brown residue can be delicious; black, acrid residue
            is not a desirable foundation. Taste cautiously and discard burned
            material rather than trying to rescue it with wine.
          </p>
          <FondDiagram />
          <Link
            href="/flavor-lab/maillard-reaction"
            className="text-[#A77B35] hover:underline"
          >
            Explore the Maillard Reaction ↗
          </Link>
        </Section>
        <Section index={2}>
          <p>
            Water is polar and can dissolve many salts, sugars and other polar
            compounds. Ethanol has a polar hydroxyl group and a less polar
            carbon chain, making it compatible with water and capable of helping
            solubilize some less polar compounds. Fats preferentially retain
            many hydrophobic aroma compounds.
          </p>
          <p>
            Wine is predominantly water, with ethanol, acids and other
            compounds. It does not extract every flavor better than water.
            Temperature, composition, contact time and agitation all influence
            extraction. Some released particles are suspended rather than
            dissolved.
          </p>
          <SolventDiagram />
        </Section>
        <Section index={3}>
          <DataTable
            headers={["Liquid", "Contribution", "Best application"]}
            rows={[
              [
                "Water",
                "Neutral extraction; no added salt or acid",
                "Clean, direct pan flavor",
              ],
              [
                "Unsalted stock",
                "Gelatin, savory compounds and body",
                "Meat and mushroom sauces",
              ],
              ["Dry wine", "Acidity, aroma and ethanol", "Complex pan sauces"],
              [
                "Vinegar diluted with stock",
                "Strong acidity",
                "Rich meat or sweet-sour sauces",
              ],
              ["Fruit juice", "Sugars, acids and aroma", "Fruit-based glazes"],
            ]}
          />
          <p>
            Choose the liquid according to the desired final balance. Sweet
            liquids can scorch as they concentrate; salted stock can become
            excessively salty. Use wine you enjoy tasting, not necessarily an
            expensive bottle.
          </p>
        </Section>
        <Section index={4}>
          <p>
            Adding liquid to a hot pan consumes energy as the liquid warms and
            evaporates. Scraping with a suitable utensil releases adherent
            particles. Avoid adding liquid to pooled hot fat: remove excess fat
            and lower the heat first to reduce splattering.
          </p>
          <p>
            Pure ethanol boils near 78°C and pure water near 100°C at standard
            atmospheric pressure. Wine is a mixture, so these numbers do not
            describe two separate stages in which all alcohol disappears first.
            Both water and ethanol can evaporate together. Residual alcohol
            depends on time, geometry, composition and cooking conditions.
          </p>
          <p>
            Remove the pan from an open flame before adding wine, never pour
            from the bottle over a burner, and do not deliberately ignite the
            liquid. For an alcohol-free dish, use an alcohol-free alternative
            from the beginning.
          </p>
        </Section>
        <Section index={5}>
          <p>
            Reduction removes volatile material, primarily water in many sauces.
            For a conserved nonvolatile solute, concentration equals its mass
            divided by liquid volume. If volume decreases from 500 mL to 125 mL,
            the ideal concentration increases fourfold.
          </p>
          <ReductionDiagram />
          <ReductionCalculator />
          <p>
            Real sauces also lose aroma compounds, undergo reactions and may
            retain material on the pan. Viscosity does not necessarily increase
            in direct proportion to concentration. Gelatin, starch, fat droplets
            and temperature influence flow.
          </p>
          <Link
            href="/flavor-lab/physics-of-viscosity"
            className="text-[#A77B35] hover:underline"
          >
            Explore the Physics of Viscosity ↗
          </Link>
        </Section>
        <Section index={6}>
          <p>
            Reduction is not the same as balance. Salt, sugar and many
            nonvolatile acids become more concentrated as water leaves. Volatile
            acids and aromas can also escape. Taste before adding final
            seasoning.
          </p>
          <p>
            Stock contributes body through dissolved gelatin when present. Cold
            butter whisked into a warm, reduced aqueous base can form an
            emulsion, creating gloss and a smoother mouthfeel. Avoid vigorous
            boiling after mounting with butter.
          </p>
          <Insight>Extract first. Concentrate second. Balance last.</Insight>
          <Link
            href="/flavor-lab/science-of-acidity"
            className="text-[#A77B35] hover:underline"
          >
            Explore the Science of Acidity ↗
          </Link>
        </Section>
        <Section index={7}>
          <div className="border border-[#A77B35]/30 p-6 md:p-9">
            <p className="text-xs uppercase tracking-widest text-[#A77B35]">
              Chef’s recipe · 4 servings · about 15 minutes
            </p>
            <h3 className={`${serif.className} mt-4 text-3xl text-[#2B2622]`}>
              Red wine pan sauce
            </h3>
            <ul className="mt-5 list-disc space-y-2 pl-5">
              <li>Browned fond from searing beef or mushrooms</li>
              <li>1 small shallot, finely minced</li>
              <li>120 mL dry red wine</li>
              <li>240 mL unsalted stock</li>
              <li>1 thyme sprig</li>
              <li>30 g cold unsalted butter, cubed</li>
              <li>Salt and pepper to taste</li>
            </ul>
            <ol className="mt-8 list-decimal space-y-3 pl-5">
              <li>
                Remove the cooked food and discard excess fat, leaving a thin
                film and unburned fond.
              </li>
              <li>Soften the shallot over moderate heat without scorching.</li>
              <li>
                Take the pan off the burner and carefully add the wine. Return
                to moderate heat and scrape the fond with a suitable utensil.
              </li>
              <li>
                Simmer until the wine volume is roughly halved. Add stock and
                thyme.
              </li>
              <li>
                Reduce until the sauce lightly coats a spoon; adjust according
                to the stock’s gelatin content.
              </li>
              <li>
                Remove thyme. Off the heat, whisk in cold butter gradually.
                Taste and adjust seasoning. Serve promptly.
              </li>
            </ol>
          </div>
          <p>
            Yield and timing vary with pan diameter, heat and stock composition.
            The sauce is not guaranteed alcohol-free. Follow applicable food
            safety requirements for cooking and holding.
          </p>
        </Section>
        <Section index={8}>
          <DataTable
            headers={["Problem", "Likely cause", "Correction"]}
            rows={[
              [
                "Bitter",
                "Burned fond or excessive reduction",
                "Discard burned fond; restart if acrid",
              ],
              [
                "Too salty",
                "Salted stock or over-reduction",
                "Dilute with unsalted stock or water",
              ],
              [
                "Too thin",
                "Insufficient reduction or gelatin",
                "Reduce gently if seasoning permits",
              ],
              [
                "Greasy",
                "Excess rendered fat or broken emulsion",
                "Skim excess fat; whisk in a little warm water off heat",
              ],
              [
                "Too sharp",
                "Acid dominates the balance",
                "Add unsalted stock and adjust gradually",
              ],
            ]}
          />
          <p>
            Stainless steel is useful because browned residue is easy to see.
            Follow cookware guidance for acidic liquids and avoid scraping
            nonstick coatings with metal utensils. Deglazing is not a reason to
            subject cookware to extreme thermal shock.
          </p>
        </Section>
        <Section index={9}>
          <p>
            Try a proposed comparison using three identical pans and equal
            portions of mushrooms, oil and salt. Brown each batch under
            comparable conditions. Remove the mushrooms, then deglaze separately
            with equal volumes of water, unsalted stock and dry wine. Use
            moderate heat and reduce to the same final volume.
          </p>
          <p>
            Record initial and final volumes, time, aroma, color, perceived
            acidity and body. Taste at comparable serving temperatures. Repeat
            if possible. Stock and wine introduce their own flavors, so this
            compares culinary outcomes rather than isolating solvent polarity.
            No experimental results are claimed.
          </p>
          <Insight>
            Technique is the ability to turn scientific principles into
            repeatable culinary decisions.
          </Insight>
        </Section>
        <section className="mt-24 border-y border-[#A77B35]/25 py-16 text-center">
          <FlaskConical className="mx-auto mb-6 text-[#A77B35]" size={36} />
          <p className="text-xs uppercase tracking-[.2em] text-[#A77B35]">
            The Flavor Lab Takeaway
          </p>
          <h2 className={`${serif.className} mt-5 text-5xl text-[#2B2622]`}>
            Extract the flavor. Refine the balance.
            <span className={`${script.className} mt-3 block text-[#A77B35]`}>
              Technique creates the experience.
            </span>
          </h2>
          <p className="mt-7">
            Deglazing turns the traces of cooking into the foundation of a
            thoughtful sauce.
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
              "Harold McGee. On Food and Cooking, revised edition, 2004.",
              "The Culinary Institute of America. The Professional Chef, 9th edition.",
              "USDA. Table of Nutrient Retention Factors, Release 6, 2007 (alcohol retention).",
              "Damodaran and Parkin, eds. Fennema’s Food Chemistry, 5th edition.",
            ].map((ref) => (
              <p key={ref} className="border-b border-[#A77B35]/20 pb-5">
                {ref}
              </p>
            ))}
          </div>
          <p className="mt-6 text-xs italic">
            Illustrations are conceptual; the tasting is proposed, not
            performed.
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
              ["maillard-reaction", "The Maillard Reaction", "maillard.jpg"],
              ["art-of-emulsion", "The Art of Emulsion", "emulsion.jpg"],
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
