import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowDown,
  ArrowUpRight,
  Clock,
  Droplets,
  ChefHat,
} from "lucide-react";
import { serif, script } from "@/lib/fonts";
import LabCTA from "@/components/flavor-lab/LabCTA";
import {
  DropletDiagram,
  CrowdingDiagram,
  RheologyDiagram,
  TemperatureDiagram,
} from "@/components/flavor-lab/ViscosityScienceDiagrams";
import DropletSizeCalculator from "@/components/flavor-lab/DropletSizeCalculator";
import OilConcentrationCalculator from "@/components/flavor-lab/OilConcentrationCalculator";
import BackToFlavorLabButton from "@/components/flavor-lab/BackToFlavorLabButton";
const url = "https://www.xenasflavorlab.com/flavor-lab/physics-of-viscosity";
const hero = "/images/flavor-lab/viscosity.jpg";
export const metadata: Metadata = {
  title: "The Physics of Viscosity | Xena's Flavor Lab",
  description:
    "Explore the physics of flow, emulsification, droplet crowding, rheology and culinary thickening.",
  alternates: { canonical: url },
  openGraph: {
    title: "The Physics of Viscosity — The Architecture of Flow",
    description: "Why identical ingredients can produce different textures.",
    type: "article",
    url,
    images: [
      {
        url: `https://www.xenasflavorlab.com${hero}`,
        alt: "Emulsified dressing coating a spoon",
      },
    ],
  },
};
const sections = [
  ["question", "Why does blending change texture?"],
  ["viscosity", "What is viscosity?"],
  ["droplets", "The mathematics of droplets"],
  ["crowding", "Oil concentration and crowding"],
  ["rheology", "The science of flow"],
  ["temperature", "Temperature and structure"],
  ["mechanisms", "Five ways to thicken food"],
  ["experiment", "A kitchen experiment"],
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
const mechanisms = [
  [
    "Emulsification",
    "Droplets dispersed in a continuous liquid can resist flow through crowding and interactions.",
    "Mayonnaise, vinaigrette, hollandaise.",
  ],
  [
    "Starch gelatinization",
    "With sufficient water and heat, starch granules swell and lose ordered structure; released polymers can increase viscosity. Excessive shear, acid or heating can reduce thickness.",
    "Béchamel, gravy.",
  ],
  [
    "Protein aggregation",
    "Heating can unfold proteins and promote interactions that form a thickened liquid or gel. Excessive aggregation may produce curds and expel water.",
    "Custard, crème anglaise.",
  ],
  [
    "Reduction",
    "Evaporation concentrates nonvolatile dissolved and suspended ingredients. The result depends on the composition, not just the volume removed.",
    "Demi-glace, wine reduction.",
  ],
  [
    "Gel formation",
    "Interconnected molecular networks restrict liquid movement. Gelatin sets on cooling; other gelling agents have different requirements.",
    "Gelatin, agar, pectin.",
  ],
];
export default function PhysicsOfViscosityPage() {
  return (
    <main className="bg-[#F4EFE5]">
      <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden bg-[#181916] px-6 py-28">
        <Image
          src={hero}
          alt="Thick golden vinaigrette flowing from a spoon"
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
            <Droplets size={36} strokeWidth={1.2} />
            <span className="h-px w-16 bg-[#C5A36B]" />
          </div>
          <p className="mb-6 text-xs uppercase tracking-[.3em] text-[#C5A36B]">
            Texture &amp; Structure / 008
          </p>
          <h1
            className={`${serif.className} text-5xl text-[#F4EFE5] md:text-8xl`}
          >
            The Physics of Viscosity.
          </h1>
          <p
            className={`${script.className} mt-4 text-4xl text-[#C5A36B] md:text-6xl`}
          >
            The architecture of flow.
          </p>
          <p className="mx-auto mt-8 max-w-2xl text-white/75">
            Discover how molecular interactions, mechanical energy, temperature
            and ingredient composition determine the way food flows, thickens
            and transforms.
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
            Two vinaigrettes. Identical ingredients. Identical proportions. Yet
            one flows effortlessly while the other coats the back of a spoon.
            What has changed?
          </p>
          <p>
            In a professional kitchen, a dressing may become unexpectedly thick
            after blending. The ingredients have not necessarily changed, but
            their physical organization has. Mechanical energy can break oil
            into droplets, redistribute emulsifiers and change interactions
            between the dispersed and continuous phases.
          </p>
          <p>
            Longer blending can also warm the mixture, introduce air or
            destabilize an emulsion. Time alone cannot predict the final
            consistency.
          </p>
          <Insight>
            Texture is not merely an ingredient. It is a structure.
          </Insight>
        </Section>
        <Section index={1}>
          <p>
            Dynamic viscosity describes resistance to flow under shear. For a
            Newtonian liquid, shear stress is proportional to shear rate.
          </p>
          <div className="bg-[#EAE2D4] p-8 text-center">
            <p className={`${serif.className} text-4xl text-[#2B2622]`}>
              τ = μγ̇
            </p>
            <p className="mt-4 text-sm">
              τ: shear stress (Pa) · μ: dynamic viscosity (Pa·s) · γ̇: shear rate
              (s⁻¹)
            </p>
          </div>
          <p>
            Water flows easily; honey resists movement much more strongly. One
            millipascal-second equals one centipoise.
          </p>
          <DataTable
            headers={["Liquid", "Illustrative viscosity at about 20°C (mPa·s)"]}
            rows={[
              ["Water", "1"],
              ["Whole milk", "2–3"],
              ["Olive oil", "80–100"],
              ["Honey", "2,000–10,000+"],
            ]}
          />
          <p className="text-xs italic">
            Representative orders of magnitude, not product specifications.
            Honey and milk vary substantially with composition and measurement
            conditions.
          </p>
          <p>
            For non-Newtonian foods, a single viscosity value is often
            insufficient: the measurement must specify shear rate, temperature
            and sometimes the sample’s history.
          </p>
        </Section>
        <Section index={2}>
          <p>
            In a successful oil-in-water vinaigrette, blending breaks the oil
            into droplets dispersed in the aqueous phase. Mustard and other
            surface-active ingredients can help stabilize the new interfaces.
          </p>
          <DropletDiagram />
          <p>
            For a spherical droplet of radius r, the surface area is 4πr² and
            the volume is 4πr³/3. Their ratio is 3/r. At fixed total oil volume,
            reducing the radius tenfold increases the total interface tenfold.
          </p>
          <DropletSizeCalculator />
          <p>
            More interface requires adequate emulsifier coverage. Smaller
            droplets can influence viscosity through interfacial layers, droplet
            interactions and deformation. However, ideal dilute emulsions do not
            automatically become more viscous simply because their droplets are
            smaller at the same volume fraction.
          </p>
          <p>
            Droplet breakup competes with coalescence. Once a
            processing-dependent balance is reached, additional blending may
            have little benefit or may destabilize the mixture.
          </p>
          <Link
            href="/flavor-lab/art-of-emulsion"
            className="text-sm text-[#A77B35]"
          >
            Explore the Art of Emulsion ↗
          </Link>
        </Section>
        <Section index={3}>
          <p>
            Oil volume fraction is often a major determinant of thickness. At
            higher concentrations, droplets have less room to move
            independently. Crowding, deformation and interactions can create a
            highly viscous or yield-stress material, as in mayonnaise.
          </p>
          <CrowdingDiagram />
          <DataTable
            headers={["Oil : vinegar", "Nominal oil volume fraction"]}
            rows={[
              ["1 : 1", "50%"],
              ["2 : 1", "66.7%"],
              ["3 : 1", "75%"],
              ["4 : 1", "80%"],
            ]}
          />
          <OilConcentrationCalculator />
          <p>
            These fractions do not guarantee an oil-in-water emulsion. At high
            oil loading, insufficient emulsifier or unsuitable processing can
            cause separation or phase inversion. A vinaigrette containing large
            amounts of oil may remain thin if the oil is not successfully
            dispersed.
          </p>
          <Insight>
            Adding more liquid oil can make an emulsified sauce thicker, not
            thinner.
          </Insight>
        </Section>
        <Section index={4}>
          <p>
            Rheology studies flow and deformation. Many culinary preparations
            are non-Newtonian: their apparent viscosity depends on the rate at
            which they are sheared.
          </p>
          <RheologyDiagram />
          <DataTable
            headers={[
              "Behavior",
              "Response to increasing shear rate",
              "Example",
            ]}
            rows={[
              [
                "Newtonian",
                "Approximately constant viscosity",
                "Water, plain oil",
              ],
              [
                "Shear thinning",
                "Apparent viscosity decreases",
                "Many purées, mayonnaise",
              ],
              [
                "Shear thickening",
                "Apparent viscosity increases",
                "Concentrated cornstarch suspension",
              ],
            ]}
          />
          <p>
            Yield stress describes the stress needed to initiate sustained flow
            in an idealized yield-stress material. Ketchup can resist flowing
            until sufficient stress is applied. Thixotropy is a separate,
            time-dependent phenomenon in which structure breaks down under shear
            and can recover at rest.
          </p>
          <p>
            A vinaigrette may become thicker after emulsification while becoming
            temporarily easier to stir under shear. There is no contradiction:
            one process changes structure, while the other describes how that
            structure responds to deformation.
          </p>
        </Section>
        <Section index={5}>
          <p>
            Most simple liquids become less viscous as temperature rises.
            Blending may therefore warm a dressing and partially counteract
            thickening caused by emulsification.
          </p>
          <TemperatureDiagram />
          <p>
            Foods undergoing structural transformations can behave differently.
            Heating starch in water may thicken a sauce; heating egg proteins
            may form a network; cooling gelatin can create a gel. Refrigerated
            olive oil may partly crystallize, changing the texture of a
            dressing.
          </p>
          <p>
            Always compare sauce consistency at the intended serving
            temperature. A warm sauce and a chilled sauce are not directly
            comparable.
          </p>
          <Link
            href="/flavor-lab/beyond-the-smoke-point"
            className="text-sm text-[#A77B35]"
          >
            Explore Beyond the Smoke Point ↗
          </Link>
        </Section>
        <Section index={6}>
          <p>
            Different mechanisms can produce similar textures, but they respond
            differently to heat, dilution and mechanical processing.
          </p>
          <div className="grid gap-5 sm:grid-cols-2">
            {mechanisms.map(([title, description, example]) => (
              <div key={title} className="border border-[#A77B35]/25 p-6">
                <h3 className={`${serif.className} text-3xl text-[#2B2622]`}>
                  {title}
                </h3>
                <p className="mt-3 text-sm">{description}</p>
                <p className="mt-4 text-xs italic text-[#A77B35]">{example}</p>
              </div>
            ))}
          </div>
        </Section>
        <Section index={7}>
          <p>
            Does longer blending produce a thicker vinaigrette? The following is
            a proposed experiment, not a report of completed measurements.
          </p>
          <DataTable
            headers={["Ingredient", "Per batch"]}
            rows={[
              ["Olive oil", "150 ml"],
              ["White wine vinegar", "50 ml"],
              ["Dijon mustard", "5 g"],
              ["Salt", "1 g"],
            ]}
          />
          <DataTable
            headers={[
              "Sample",
              "Blending duration",
              "Flow distance / temperature",
            ]}
            rows={[
              ["A", "10 seconds", "Not measured"],
              ["B", "30 seconds", "Not measured"],
              ["C", "90 seconds", "Not measured"],
            ]}
          />
          <div className="border border-[#A77B35]/25 bg-[#EAE2D4] p-7">
            <h3 className={`${serif.className} text-3xl text-[#2B2622]`}>
              Experimental protocol
            </h3>
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-base">
              <li>
                Prepare independent batches with identical ingredients and
                starting temperatures. Premix vinegar, mustard and salt; add oil
                using the same method and duration for each batch.
              </li>
              <li>
                Start timing the assigned blending treatment after the
                standardized addition. Use the same blender, speed and vessel.
                Avoid exceeding the equipment’s operating limits.
              </li>
              <li>
                Record final temperature, visible separation and any foam. Allow
                each sample the same resting time and compare at a common
                temperature.
              </li>
              <li>
                Place an equal volume on a clean, identical inclined surface at
                a fixed angle. Record the distance traveled in ten seconds using
                the same release method.
              </li>
              <li>
                Repeat each treatment at least three times and record the
                individual results and averages. Clean and dry equipment between
                runs.
              </li>
            </ol>
          </div>
          <p>
            This is a comparative flow test, not a calibrated viscosity
            measurement. Density, wetting, yield stress and surface properties
            also affect the distance. A rheometer would be needed to quantify
            the flow curve reliably.
          </p>
          <p>
            Do not assume the longest-blended sample will be thickest. The
            experiment is intended to test that hypothesis.
          </p>
        </Section>
        <Section index={8}>
          <DataTable
            headers={["Problem", "Possible cause", "Practical adjustment"]}
            rows={[
              [
                "Too thick",
                "High dispersed oil fraction",
                "Whisk in small amounts of water, or vinegar if more acidity is needed.",
              ],
              [
                "Too thin",
                "Low oil fraction or poor emulsification",
                "Check emulsion stability first; gradually add oil if appropriate.",
              ],
              [
                "Separated",
                "Insufficient interfacial stabilization",
                "Start a fresh aqueous base with suitable emulsifier and gradually incorporate the broken dressing.",
              ],
              [
                "Thick when cold",
                "Temperature or fat crystallization",
                "Evaluate at the intended serving temperature, maintaining safe holding conditions.",
              ],
              [
                "Foamy",
                "Air incorporated during blending",
                "Keep blender head submerged and allow a brief rest.",
              ],
            ]}
          />
          <p>
            For a stable oil-in-water dressing, adding water reduces the
            dispersed oil fraction. Adding vinegar also changes acidity and
            flavor, so choose the adjustment according to the intended taste.
            Adding more oil is not a reliable way to thin this kind of emulsion.
          </p>
          <p>
            For a sauce intended to coat a spoon, test its flow at service
            temperature. For a salad dressing, consider whether it spreads
            easily over dry leaves without pooling or weighing them down.
          </p>
          <Insight>
            Ingredients determine composition. Technique determines structure.
            Structure determines texture.
          </Insight>
        </Section>
        <Section index={9}>
          {[
            [
              "Longer blending always thickens dressing.",
              "Droplet breakup, warming, coalescence and emulsifier availability can produce different outcomes.",
            ],
            [
              "Smaller droplets always mean higher viscosity.",
              "Droplet size alone does not determine viscosity; volume fraction and interactions matter.",
            ],
            [
              "All thick liquids are non-Newtonian.",
              "A liquid can have high viscosity while remaining approximately Newtonian.",
            ],
            [
              "Heating always thins a sauce.",
              "Starch gelatinization and protein aggregation can increase thickness during heating.",
            ],
            [
              "A flow test directly measures viscosity.",
              "Flow distance is a comparative observation affected by multiple material properties.",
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
          <Droplets className="mx-auto mb-6 text-[#A77B35]" size={36} />
          <p className="text-xs uppercase tracking-[.2em] text-[#A77B35]">
            The Flavor Lab Takeaway
          </p>
          <h2 className={`${serif.className} mt-5 text-5xl text-[#2B2622]`}>
            Texture is a structure.
            <span className={`${script.className} mt-3 block text-[#A77B35]`}>
              Learn to control it.
            </span>
          </h2>
          <p className="mt-7">
            A chef who understands flow can adjust a sauce deliberately rather
            than relying on trial and error. Composition, processing,
            temperature and molecular organization work together to determine
            the final experience.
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
              "David J. McClements. Food Emulsions: Principles, Practices, and Techniques. 3rd edition, 2015.",
              "M. A. Rao. Rheology of Fluid, Semisolid, and Solid Foods: Principles and Applications. 3rd edition, 2014.",
              "Harold McGee. On Food and Cooking: The Science and Lore of the Kitchen. Revised edition, 2004.",
            ].map((ref) => (
              <p key={ref} className="border-b border-[#A77B35]/20 pb-5">
                {ref}
              </p>
            ))}
          </div>
          <p className="mt-6 text-xs italic">
            Illustrations are conceptual. Calculators use ideal geometry and
            nominal ingredient volumes. The kitchen experiment is proposed and
            has not been performed.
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
                "beyond-the-smoke-point",
                "Beyond the Smoke Point",
                "olive-oil.jpg",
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
