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
import KnifeCutDiagram from "@/components/flavor-lab/KnifeCutDiagram";
import BackToFlavorLabButton from "@/components/flavor-lab/BackToFlavorLabButton";
import CutGeometryExplorer from "@/components/flavor-lab/CutGeometryExplorer";
const url = "https://www.xenasflavorlab.com/flavor-lab/science-of-knife-cuts";
const hero = "/images/flavor-lab/knife-cuts.jpg";
export const metadata: Metadata = {
  title: "The Science of Knife Cuts | Xena's Flavor Lab",
  description:
    "Explore how knife cuts influence heat transfer, browning, texture and flavor.",
  alternates: { canonical: url },
  openGraph: {
    title: "The Science of Knife Cuts",
    description: "How geometry shapes flavor.",
    type: "article",
    url,
    images: [
      {
        url: `https://www.xenasflavorlab.com${hero}`,
        alt: "Carrots cut into different shapes",
      },
    ],
  },
};
const sections = [
  ["question", "Does the cut change flavor?"],
  ["geometry", "The geometry of a knife cut"],
  ["area", "Surface area and volume"],
  ["heat", "Heat transfer and cooking time"],
  ["moisture", "Moisture and perceived sweetness"],
  ["browning", "The chemistry of browning"],
  ["texture", "Texture and cell disruption"],
  ["seasoning", "Seasoning and sauce contact"],
  ["comparison", "Choosing the right cut"],
  ["technique", "The chef’s technique"],
  ["experiment", "A controlled kitchen experiment"],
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
export default function KnifeCutsPage() {
  return (
    <main className="bg-[#F4EFE5]">
      <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden bg-[#181916] px-6 py-28">
        <Image
          src={hero}
          alt="Carrots cut into different shapes"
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
            The Chef’s Technique / 019
          </p>
          <h1
            className={`${serif.className} text-5xl text-[#F4EFE5] md:text-8xl`}
          >
            The Science of Knife Cuts.
          </h1>
          <p
            className={`${script.className} mt-4 text-4xl text-[#C5A36B] md:text-6xl`}
          >
            How geometry shapes flavor.
          </p>
          <p className="mx-auto mt-8 max-w-2xl text-white/75">
            Explore the geometry of ingredients and discover why the shape of a
            carrot can change the experience of eating it.
          </p>
          <div className="mt-10 flex justify-center gap-3 text-xs uppercase tracking-wider text-white/60">
            <Clock size={16} /> 10 min read · Xena&apos;s Flavor Lab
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
            The geometry of an ingredient plays a fundamental role in its
            physical and chemical transformation during cooking. Variations in
            cutting angle, thickness and surface-area-to-volume ratio influence
            heat transfer, moisture evaporation, cellular disruption and the
            development of flavor compounds.
          </p>
          <p>
            Although cutting does not inherently increase an ingredient's sugar
            content or alter its initial chemical composition, it can
            significantly influence the mechanisms through which flavor and
            texture develop and are perceived.
          </p>
          <p>
            Carrots provide an excellent model for examining these
            relationships. By comparing different cutting geometries under
            identical cooking conditions, we can investigate how physical
            structure influences browning, moisture retention, perceived
            sweetness and overall sensory quality.
          </p>
          <p>
            The photographed pieces appear consistent with an oblique or roll
            cut, often called rangiri. The exact cutting motion cannot be
            established from the finished pieces alone. Cutting does not create
            additional sugar, but it changes the exposed tissue, dimensions and
            shape of the food. Those properties influence cooking and the
            sensory experience.
          </p>
          <Insight>
            A knife cut is not merely decoration. It is a decision about how an
            ingredient will cook and how a guest will experience it.
          </Insight>
        </Section>
        <Section index={1}>
          <p>
            Rondelles are crosswise discs; batonnet pieces are rectangular
            sticks; julienne consists of much finer sticks. An oblique roll cut
            is made by cutting diagonally and rotating the vegetable between
            cuts. Its angular surfaces and tapered ends create a range of local
            thicknesses.
          </p>
          <KnifeCutDiagram />
          <p>
            Equal mass does not imply equal geometry. Two pieces of the same
            carrot can have different exposed areas and different distances from
            surface to center. A diagonal face on an ideal cylinder has area
            πr²/cos θ, where θ is the tilt from a perpendicular cross-section.
            At 45 degrees that face is about 41% larger, but this does not
            establish that the whole roll-cut piece has 41% more surface area
            per gram.
          </p>
        </Section>
        <Section index={2}>
          <p>
            Surface area divided by volume describes how much interface is
            available relative to the amount of food. For a rectangular piece of
            length L, width W and height H, A/V = 2(1/L + 1/W + 1/H). For a
            cylinder of radius r and thickness h, A/V = 2/r + 2/h. Units are
            inverse length.
          </p>
          <CutGeometryExplorer />
          <p>
            For example, a 2 cm cube has A/V = 3 cm⁻¹. Dividing it into eight 1
            cm cubes doubles total exposed area while preserving total volume,
            assuming all faces are exposed. In a crowded pan, contact between
            pieces reduces the area available to air.
          </p>
          <p>
            Oblique cuts are irregular, so their actual ratio requires
            measurement or a geometric approximation. A fine julienne can expose
            substantially more area per gram than a large roll cut.
          </p>
        </Section>
        <Section index={3}>
          <p>
            Heat reaches the surface through convection, radiation and contact
            with cookware, then travels inward mainly by conduction. Thermal
            diffusivity α = k/(ρc) describes how rapidly temperature differences
            spread through a material. A characteristic diffusion time scales as
            L²/α, with L a representative distance to the interior.
          </p>
          <p>
            Halving that distance reduces the characteristic diffusion time to
            one quarter under comparable idealized conditions. This is a scaling
            relationship, not an oven timer. Actual cooking depends on surface
            heat transfer, evaporation, initial temperature and changing tissue
            properties.
          </p>
          <p>
            A tapered carrot can soften and brown at its tips while its thicker
            region remains firmer. That contrast may be desirable in roasting
            but undesirable when every piece must reach the same tenderness at
            once.
          </p>
        </Section>
        <Section index={4}>
          <p>
            Carrots contain water and naturally occurring sucrose, glucose and
            fructose. Roasting can remove water and concentrate soluble solids
            locally. If a hypothetical 100 g portion contains 5 g sugar and
            loses 20 g water without losing sugar, its sugar mass fraction rises
            from 5% to 6.25%. This is a mass-balance illustration, not a
            measured carrot result.
          </p>
          <p>
            Actual sugar content can also change through leaching and chemical
            reactions. Boiling can transfer soluble compounds into the cooking
            water. Roasting and glazing produce different moisture environments.
            Sweetness perception additionally depends on aroma, temperature,
            texture and other tastes.
          </p>
        </Section>
        <Section index={5}>
          <p>
            Maillard reactions involve reducing sugars and amino groups;
            caramelization involves thermal transformations of sugars. Both can
            contribute to cooked aromas and color under suitable conditions.
            Carrot browning should not automatically be attributed to
            caramelization alone.
          </p>
          <p>
            Water evaporation can keep a wet surface relatively cool. Once the
            surface dries, its temperature can rise and browning may accelerate.
            Thin edges often dry faster, but excessive heat can produce
            bitterness and scorching. Pan spacing, oil, oven temperature and
            cooking duration can matter as much as the cut itself.
          </p>
        </Section>
        <Section index={6}>
          <p>
            Raw carrot crispness depends partly on cell turgor and cell-wall
            structure. Cutting disrupts cells at exposed surfaces, releasing
            some liquid and soluble compounds. Chewing then breaks more tissue
            and changes the rate at which flavor compounds reach saliva and the
            nose.
          </p>
          <p>
            Heating alters cell membranes and pectin-rich structures between
            cells, contributing to softening. A fine slice and a thick angular
            piece therefore deliver different resistance and chewing patterns. A
            sharp knife helps produce clean, predictable pieces, but the sensory
            effect of blade sharpness should not be confused with a proven
            increase in sweetness.
          </p>
        </Section>
        <Section index={7}>
          <p>
            More exposed area can allow more contact with a coating when
            sufficient oil or sauce is present. With a fixed quantity of sauce,
            however, a larger area may simply produce a thinner coating. Salt
            and other water-soluble compounds move through aqueous tissue over
            time; oil mainly coats the surface rather than uniformly penetrating
            intact carrot tissue.
          </p>
          <p>
            For glazing, broad faces and angular edges can provide attractive
            coated surfaces. For salads, thin ribbons offer flexibility and a
            delicate bite. Match the geometry to the desired balance of coating,
            texture and moisture.
          </p>
        </Section>
        <Section index={8}>
          <DataTable
            headers={["Cut", "Typical behavior", "Useful application"]}
            rows={[
              [
                "Oblique / roll",
                "Variable thickness, contrasting textures",
                "Roasting, glazing",
              ],
              [
                "Rondelle",
                "Consistent thickness when cut evenly",
                "Sautéing, soups",
              ],
              ["Batonnet", "Regular cross-section", "Roasting, crudités"],
              [
                "Julienne",
                "High area per volume, rapid heating",
                "Stir-fry, salads",
              ],
              ["Ribbon", "Very thin, flexible", "Raw salads, quick pickles"],
            ]}
          />
          <p>
            These are tendencies for typical dimensions, not fixed rankings. A
            thick rondelle may cook more slowly than a small roll-cut piece. No
            cut is universally superior.
          </p>
        </Section>
        <Section index={9}>
          <p>
            For roasted carrots, aim for comparable piece masses while allowing
            the oblique shape to create some variation in thickness. Toss evenly
            with oil and seasoning, spread in a single layer, and turn when
            needed for even browning. Check tenderness in the thickest regions
            rather than judging only by the tips.
          </p>
          <p>
            For a uniform glazed carrot dish, regular pieces may be preferable.
            For a raw salad, choose thin slices or ribbons if you want a more
            delicate texture. The best cut is the one that supports the intended
            eating experience.
          </p>
          <Insight>
            Choose the cut for the result, not simply for tradition. Geometry is
            one of the chef’s tools for controlling texture.
          </Insight>
        </Section>
        <Section index={10}>
          <p>
            Test the chef’s claim using carrots from the same batch. Prepare
            equal starting masses of oblique cuts, rondelles and batonnets.
            Record dimensions and individual piece masses. Use identical oil and
            salt per gram, equal tray loading, the same oven setting and
            randomized tray positions. Repeat the trial on several batches.
          </p>
          <p>
            Run two comparisons: first, roast all cuts for the same duration;
            second, cook each to a comparable center tenderness. Weigh before
            and after cooking, photograph browning under consistent lighting,
            and score sweetness, roasted aroma, tenderness and preference
            separately using coded samples. Serve at comparable temperatures.
          </p>
          <p>
            Mass loss is not a direct measurement of sugar, and preference is
            not a chemical assay. A refractometer measures soluble solids rather
            than sugar alone. Report variation and any differences in size or
            cooking conditions. This is a proposed experiment; no results are
            claimed.
          </p>
        </Section>
        <Section index={11}>
          <p>
            The chef’s observation is plausible: an oblique cut can create an
            appealing combination of browned edges, moist interiors and varied
            texture. But it is not evidence that the cut intrinsically increases
            sugar or always tastes better than other shapes.
          </p>
          <p>
            Geometry influences surface exposure and heat transport. Those
            physical changes affect moisture, chemical reactions and the way
            food breaks down during eating. A thoughtful chef uses these
            relationships to design the desired experience.
          </p>
        </Section>
        <section className="mt-24 border-y border-[#A77B35]/25 py-16 text-center">
          <FlaskConical className="mx-auto mb-6 text-[#A77B35]" size={36} />
          <p className="text-xs uppercase tracking-[.2em] text-[#A77B35]">
            The Flavor Lab Takeaway
          </p>
          <h2 className={`${serif.className} mt-5 text-5xl text-[#2B2622]`}>
            Geometry shapes cooking.
            <span className={`${script.className} mt-3 block text-[#A77B35]`}>
              Technique shapes flavor.
            </span>
          </h2>
          <p className="mt-7">
            The same ingredient can deliver different sensory experiences when
            its geometry changes.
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
                "Harold McGee — On Food and Cooking (2004)",
                "https://books.google.com/books?vid=ISBN9780684800011",
              ],
              [
                "Fennema’s Food Chemistry — general food chemistry reference",
                "https://www.routledge.com/search?kw=Fennema%27s%20Food%20Chemistry",
              ],
              [
                "OpenStax — University Physics, heat transfer",
                "https://openstax.org/books/university-physics-volume-2/pages/1-6-mechanisms-of-heat-transfer",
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
              [
                "physics-of-heat-transfer",
                "The Physics of Heat Transfer",
                "heat-transfer.jpg",
              ],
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
