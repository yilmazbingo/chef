import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowDown,
  ArrowUpRight,
  Clock,
  Milk,
  ChefHat,
} from "lucide-react";
import { serif, script } from "@/lib/fonts";
import LabCTA from "@/components/flavor-lab/LabCTA";
import {
  MilkDiagram,
  CoagulationDiagram,
  CheeseProcessDiagram,
} from "@/components/flavor-lab/CheeseScienceDiagrams";
import CheeseAcidityExplorer from "@/components/flavor-lab/CheeseAcidityExplorer";
const url = "https://www.xenasflavorlab.com/flavor-lab/chemistry-of-cheese";
const hero = "/images/flavor-lab/cheese.jpg";
export const metadata: Metadata = {
  title: "The Chemistry of Cheese | Xena's Flavor Lab",
  description:
    "Explore casein, rennet, acidity, fermentation and the science of cheese.",
  alternates: { canonical: url },
  openGraph: {
    title: "The Chemistry of Cheese",
    description: "The molecular transformation of milk.",
    type: "article",
    url,
    images: [
      { url: `https://www.xenasflavorlab.com${hero}`, alt: "Artisan cheese" },
    ],
  },
};
const sections = [
  ["question", "How does milk become cheese?"],
  ["milk", "The molecular structure of milk"],
  ["coagulation", "Two routes to coagulation"],
  ["rennet", "Rennet and vegetarian cheese"],
  ["acidity", "The role of acidity"],
  ["curds", "Curds, whey and moisture"],
  ["aging", "Fermentation and aging"],
  ["melting", "Why cheeses melt differently"],
  ["technique", "The chef’s technique"],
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
export default function ChemistryOfCheesePage() {
  return (
    <main className="bg-[#F4EFE5]">
      <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden bg-[#181916] px-6 py-28">
        <Image
          src={hero}
          alt="Artisan cheese and fresh curds"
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
            <Milk size={36} strokeWidth={1.2} />
            <span className="h-px w-16 bg-[#C5A36B]" />
          </div>
          <p className="mb-6 text-xs uppercase tracking-[.3em] text-[#C5A36B]">
            Culinary Chemistry / 010
          </p>
          <h1
            className={`${serif.className} text-5xl text-[#F4EFE5] md:text-8xl`}
          >
            The Chemistry of Cheese.
          </h1>
          <p
            className={`${script.className} mt-4 text-4xl text-[#C5A36B] md:text-6xl`}
          >
            The molecular transformation of milk.
          </p>
          <p className="mx-auto mt-8 max-w-2xl text-white/75">
            Discover how proteins, enzymes, acidity and time transform milk into
            cheese.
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
            Milk flows freely, yet cheese can be spreadable, elastic, crumbly or
            hard enough to grate. These textures emerge when proteins form a
            network that retains varying amounts of water and fat.
          </p>
          <p>
            Cheesemaking is controlled destabilization: the producer changes the
            conditions that keep milk proteins dispersed, then manages drainage,
            salt, microbes and time. Different choices produce different
            structures even when the starting milk is similar.
          </p>
          <Insight>
            Cheese is not simply concentrated milk. It is milk reorganized into
            a new molecular structure.
          </Insight>
        </Section>
        <Section index={1}>
          <p>
            Cow’s milk is typically about 87% water, with lactose, fat, proteins
            and minerals making up most of the remainder. Composition varies
            with breed, season and processing. Fat exists in globules, while
            much of the protein is organized into casein micelles.
          </p>
          <MilkDiagram />
          <p>
            Casein accounts for roughly four fifths of cow milk protein.
            Micelles contain several casein types and colloidal calcium
            phosphate. A surface layer rich in κ-casein helps stabilize the
            particles through steric and electrostatic effects. Whey proteins
            are a distinct group that generally remain soluble during
            conventional rennet coagulation.
          </p>
          <p>
            Heat can unfold whey proteins and alter their interactions with
            casein. This is useful in some fresh cheeses, but intense heating
            can impair conventional rennet setting.
          </p>
        </Section>
        <Section index={2}>
          <p>
            Rennet and acid can both destabilize casein micelles, but they do so
            by different mechanisms.
          </p>
          <CoagulationDiagram />
          <p>
            Chymosin, the principal enzyme in many rennets, cleaves κ-casein.
            With suitable calcium availability and temperature, destabilized
            micelles aggregate into a gel. In acid coagulation, declining pH
            reduces electrostatic repulsion and dissolves colloidal calcium
            phosphate. Near pH 4.6, casein has minimal net charge and readily
            aggregates.
          </p>
          <p>
            Many cheeses combine acidification and enzyme action. Heat-acid
            cheeses such as paneer use heating and acid together; traditional
            whey ricotta recovers proteins from whey using heat and suitable
            acidity.
          </p>
        </Section>
        <Section index={3}>
          <p>
            Traditional animal rennet is obtained from the abomasum, the fourth
            stomach compartment of young ruminants. It is not intestine tissue
            added to cheese. The enzyme preparation is used to coagulate milk.
          </p>
          <DataTable
            headers={["Coagulant", "Origin and vegetarian suitability"]}
            rows={[
              [
                "Animal rennet",
                "Stomach-derived enzymes; not suitable for vegetarians who avoid slaughter-derived ingredients.",
              ],
              [
                "Microbial coagulant",
                "Enzymes produced by microorganisms; often vegetarian, verify product.",
              ],
              [
                "Fermentation-produced chymosin",
                "Chymosin produced by fermentation using microorganisms; often vegetarian, verify product.",
              ],
              [
                "Plant coagulant",
                "Proteases from plants such as cardoon; suitable when other ingredients are vegetarian.",
              ],
              [
                "Acid coagulation",
                "No rennet necessarily required; check the complete recipe.",
              ],
            ]}
          />
          <p>
            Authentic Parmigiano Reggiano PDO requires calf rennet under its
            production specification. Generic Parmesan-style cheeses may use
            different enzymes. A label saying only “enzymes” does not establish
            their origin. Ask the manufacturer or select a verified vegetarian
            cheese when serving vegetarian guests.
          </p>
          <Insight>
            Milk-based does not automatically mean vegetarian. Verify the
            coagulant before designing a vegetarian menu.
          </Insight>
        </Section>
        <Section index={4}>
          <p>
            Starter bacteria convert lactose into lactic acid. The resulting pH
            change affects calcium balance, protein charge, drainage, microbial
            growth and the final texture. pH is logarithmic: a decrease of one
            unit corresponds to a tenfold increase in hydrogen ion activity.
          </p>
          <CheeseAcidityExplorer />
          <p>
            Fresh milk is usually near pH 6.6–6.8. The approximate isoelectric
            region of casein is pH 4.6, but cheese texture cannot be predicted
            from pH alone. Temperature, calcium, moisture, salt and processing
            history also matter. A pH reading alone does not establish food
            safety.
          </p>
        </Section>
        <Section index={5}>
          <p>
            Once a gel forms, cutting and stirring allow whey to escape. Smaller
            curds generally drain more rapidly because they expose more surface
            area. Heating, acidification, pressing and salting can further
            change water retention. This expulsion of liquid from a gel is
            called syneresis.
          </p>
          <CheeseProcessDiagram />
          <DataTable
            headers={["Cheese", "Typical structural approach"]}
            rows={[
              [
                "Mascarpone",
                "Cream thickened through heat and acid; rich, high-fat texture.",
              ],
              [
                "Cream cheese",
                "Cultured or acidified milk and cream, drained or concentrated; tangy spreadable texture.",
              ],
              [
                "Mozzarella",
                "Acidified curd stretched at suitable calcium balance and temperature.",
              ],
              [
                "Cheddar",
                "Rennet curd, acidification, drainage, salting and aging.",
              ],
              [
                "Parmigiano Reggiano",
                "Cooked curd, extensive drainage, brining and long maturation.",
              ],
            ]}
          />
          <p>
            Mascarpone and cream cheese are not interchangeable in every recipe.
            Their fat, moisture, acidity and protein structures differ,
            affecting stability and flavor in desserts and sauces.
          </p>
        </Section>
        <Section index={6}>
          <p>
            Ripening changes cheese through residual enzyme activity and
            microbial metabolism. Proteolysis breaks proteins into peptides and
            amino acids; lipolysis releases fatty acids; subsequent reactions
            generate aroma compounds.
          </p>
          <p>
            In blue cheeses, selected Penicillium cultures contribute
            characteristic aromas, including methyl ketones. In bloomy-rind
            cheeses, surface organisms can consume lactate and increase surface
            pH, helping soften the cheese from the outside inward. In Swiss-type
            cheeses, propionic acid bacteria can generate carbon dioxide that
            forms eyes.
          </p>
          <p>
            These are controlled processes using appropriate cultures and
            conditions, not an invitation to age ordinary cheese at room
            temperature. Follow validated procedures and refrigeration
            requirements.
          </p>
        </Section>
        <Section index={7}>
          <p>
            Melting involves softening fat and changing the mobility of the
            protein network. A cheese may release oil without flowing smoothly
            if its protein network remains rigid. Moisture, calcium, pH,
            proteolysis and heating history influence the outcome.
          </p>
          <DataTable
            headers={["Cheese", "Heating behavior"]}
            rows={[
              [
                "Mozzarella",
                "Often stretches when its protein network and calcium balance are suitable.",
              ],
              [
                "Cheddar",
                "Can flow and melt; age and moisture influence behavior.",
              ],
              [
                "Halloumi",
                "Often retains shape because of its processing and protein network.",
              ],
              [
                "Paneer",
                "Heat-acid coagulated structure generally resists melting.",
              ],
              [
                "Parmesan",
                "Low moisture; can melt or disperse in sauces but may clump under excessive heat.",
              ],
            ]}
          />
          <p>
            For smooth cheese sauces, emulsifying salts such as sodium citrate
            can bind calcium and help disperse casein, allowing proteins to
            stabilize fat droplets. This is different from simply adding more
            fat or whisking harder.
          </p>
          <Link
            href="/flavor-lab/art-of-emulsion"
            className="text-sm text-[#A77B35]"
          >
            Explore the Art of Emulsion ↗
          </Link>
        </Section>
        <Section index={8}>
          <p>
            Grate cheese finely, add gradually to a warm liquid base and avoid
            unnecessary boiling. For a starch-thickened sauce, develop the
            starch base before adding cheese. If a sauce separates, remove
            excess heat and assess whether a small addition of liquid and gentle
            mixing can restore the dispersion.
          </p>
          <p>
            For a comparative kitchen demonstration, melt equal masses of
            mozzarella, cheddar and halloumi separately on identical heat-safe
            dishes at the same oven setting and for the same duration. Record
            spread, visible oil release and stretch at the same serving
            temperature. Repeat trials; differences in moisture, age and
            composition remain confounders. This is a proposed observation, not
            measured data.
          </p>
          <p>
            Use pasteurized milk for fresh cheese preparation, clean equipment
            and validated recipes. Keep perishable fresh cheeses refrigerated at
            40°F (4°C) or below at home; commercial kitchens must follow
            applicable local rules.
          </p>
          <Link
            href="/flavor-lab/physics-of-viscosity"
            className="text-sm text-[#A77B35]"
          >
            Explore the Physics of Viscosity ↗
          </Link>
        </Section>
        <Section index={9}>
          {[
            [
              "All cheese is vegetarian.",
              "Animal rennet is slaughter-derived; verify the coagulant and other ingredients.",
            ],
            [
              "Rennet is made from intestines.",
              "Traditional calf rennet comes from the abomasum, a stomach compartment.",
            ],
            [
              "All cheese needs rennet.",
              "Acid and heat-acid coagulation can produce cheese without rennet.",
            ],
            [
              "More fat always means better melting.",
              "Protein network, calcium, acidity and moisture also govern melting.",
            ],
            [
              "Aged cheese is always lactose-free.",
              "Many aged cheeses contain very little lactose, but amounts vary; check product information.",
            ],
            [
              "Lactose-free cheese is safe for milk allergy.",
              "Milk proteins can remain even when lactose is absent.",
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
          <Milk className="mx-auto mb-6 text-[#A77B35]" size={36} />
          <p className="text-xs uppercase tracking-[.2em] text-[#A77B35]">
            The Flavor Lab Takeaway
          </p>
          <h2 className={`${serif.className} mt-5 text-5xl text-[#2B2622]`}>
            Milk is only the beginning.
            <span className={`${script.className} mt-3 block text-[#A77B35]`}>
              Chemistry creates the character.
            </span>
          </h2>
          <p className="mt-7">
            Understanding coagulation, acidity, moisture and ripening allows a
            chef to choose cheese for its structure as well as its flavor.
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
              "Fox, Guinee, Cogan and McSweeney. Fundamentals of Cheese Science, 2nd ed., 2017.",
              "Walstra, Wouters and Geurts. Dairy Science and Technology, 2nd ed., 2006.",
              "Consorzio del Formaggio Parmigiano Reggiano. Production specification.",
              "Harold McGee. On Food and Cooking, revised edition, 2004.",
            ].map((ref) => (
              <p key={ref} className="border-b border-[#A77B35]/20 pb-5">
                {ref}
              </p>
            ))}
          </div>
          <p className="mt-6 text-xs italic">
            Illustrations are conceptual and do not represent measured
            coagulation kinetics or food safety thresholds.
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
              [
                "physics-of-viscosity",
                "The Physics of Viscosity",
                "viscosity.jpg",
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
