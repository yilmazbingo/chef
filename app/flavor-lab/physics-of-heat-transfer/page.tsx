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
  HeatModesDiagram,
  CookwareDiagram,
  OvenRecoveryDiagram,
  CarryoverDiagram,
} from "@/components/flavor-lab/HeatTransferDiagrams";
import {
  HeatEnergyCalculator,
  ThicknessExplorer,
} from "@/components/flavor-lab/HeatTransferCalculators";
import BackToFlavorLabButton from "@/components/flavor-lab/BackToFlavorLabButton";
const url =
  "https://www.xenasflavorlab.com/flavor-lab/physics-of-heat-transfer";
const hero = "/images/flavor-lab/heat-transfer.jpg";
export const metadata: Metadata = {
  title: "The Physics of Heat Transfer | Xena's Flavor Lab",
  description:
    "Explore conduction, convection, radiation and oven recovery in professional cooking.",
  alternates: { canonical: url },
  openGraph: {
    title: "The Physics of Heat Transfer",
    description: "The invisible architecture of cooking.",
    type: "article",
    url,
    images: [
      {
        url: `https://www.xenasflavorlab.com${hero}`,
        alt: "Professional oven and cookware",
      },
    ],
  },
};
const sections = [
  ["question", "Why does a hot oven suddenly cool down?"],
  ["energy", "Heat, temperature and thermal energy"],
  ["conduction", "Conduction: the science of contact"],
  ["convection", "Convection: moving fluids"],
  ["radiation", "Radiation: energy across space"],
  ["materials", "The physics of cookware"],
  ["diffusion", "Why thickness changes cooking time"],
  ["moisture", "Evaporation and browning"],
  ["recovery", "The science of oven recovery"],
  ["carryover", "Carryover cooking"],
  ["technique", "The professional chef’s technique"],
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
export default function PhysicsOfHeatTransferPage() {
  return (
    <main className="bg-[#F4EFE5]">
      <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden bg-[#181916] px-6 py-28">
        <Image
          src={hero}
          alt="Professional oven and cookware"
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
            Heat & Temperature / 012
          </p>
          <h1
            className={`${serif.className} text-5xl text-[#F4EFE5] md:text-8xl`}
          >
            The Physics of Heat Transfer.
          </h1>
          <p
            className={`${script.className} mt-4 text-4xl text-[#C5A36B] md:text-6xl`}
          >
            The invisible architecture of cooking.
          </p>
          <p className="mx-auto mt-8 max-w-2xl text-white/75">
            Discover how thermal energy moves through cookware, air and food.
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
            A commercial convection oven set to 500°F can display 350°F after
            loading. This observation raises a fundamental question: where does
            the thermal energy go? Opening the door exchanges hot air with
            cooler room air. Cold trays and food absorb energy, and evaporation
            consumes additional energy. The sensor also responds to its local
            surroundings.
          </p>
          <p>
            The observed drop is a starting point, not a controlled measurement.
            Without the load mass, door-open duration, heater power and sensor
            location, we cannot assign an exact cause or recovery time.
          </p>
          <Insight>
            Cooking is not simply choosing a temperature. It is controlling the
            movement of energy.
          </Insight>
        </Section>
        <Section index={1}>
          <p>
            Temperature describes thermal state; heat is energy transferred
            because of a temperature difference. A large pot of warm water can
            contain more thermal energy than a small, hotter pan. Energy flows
            spontaneously from hotter to colder regions.
          </p>
          <p>
            For sensible heating without phase change, Q = mcΔT, where mass is
            in kilograms, specific heat capacity in kJ/(kg·K), and temperature
            difference in kelvins. Water requires about 4.18 kJ to raise one
            kilogram by one degree Celsius.
          </p>
          <HeatEnergyCalculator />
          <p>
            Real food has variable composition and heat capacity. This
            calculation excludes evaporation, equipment heating and losses.
          </p>
        </Section>
        <Section index={2}>
          <p>
            Conduction transfers energy through molecular interactions and, in
            metals, mobile electrons. Fourier’s law for steady one-dimensional
            conduction is q = kAΔT/L, where q is heat transfer rate in watts, k
            is conductivity, A is area and L is thickness. Real pans and food
            are transient systems, so this equation is a simplified model.
          </p>
          <p>
            Drying a steak and ensuring good contact with a preheated pan
            improves contact heating. Oil can fill small gaps, while surface
            water consumes energy as it evaporates. A sear creates flavor
            through browning; it does not seal in juices.
          </p>
          <HeatModesDiagram />
          <Link
            href="/flavor-lab/maillard-reaction"
            className="text-[#A77B35] hover:underline"
          >
            Explore the Maillard Reaction ↗
          </Link>
        </Section>
        <Section index={3}>
          <p>
            Convection transfers energy between a surface and a moving fluid.
            Natural convection arises from buoyancy; forced convection uses a
            fan or pump. A simplified surface relation is q = hA(Tfluid −
            Tsurface), where h depends on flow, geometry and fluid properties.
          </p>
          <p>
            Water baths, frying oil and oven air all transfer heat by
            convection, but their properties and operating temperatures differ.
            A fan can improve heat transfer and evaporation, although crowded
            trays can obstruct airflow. Steam condensing on cooler food releases
            latent heat, which helps explain its effective heating.
          </p>
        </Section>
        <Section index={4}>
          <p>
            Thermal radiation is electromagnetic energy emitted by matter. A
            broiler or glowing charcoal transfers substantial energy without
            direct contact. In a simplified gray-surface model, net radiation to
            large uniform surroundings is εσA(Tsurface⁴ − Tsurroundings⁴), with
            absolute temperatures in kelvins.
          </p>
          <p>
            Distance, orientation, emissivity and shielding affect radiant
            heating. Moving food closer to a broiler can intensify surface
            browning without immediately heating the center. Real grills combine
            radiation, convection and conduction at the grate.
          </p>
        </Section>
        <Section index={5}>
          <p>
            Conductivity determines how readily heat moves through a material.
            Heat capacity and mass determine how much energy a pan stores per
            degree of temperature change. Thickness, geometry and burner contact
            also matter.
          </p>
          <DataTable
            headers={[
              "Material",
              "Approximate conductivity (W/m·K)",
              "Kitchen implication",
            ]}
            rows={[
              ["Copper", "390–400", "Spreads heat rapidly"],
              ["Aluminum", "150–235", "Good heat spreading; alloy dependent"],
              ["Cast iron", "40–60", "Often heavy; substantial stored energy"],
              [
                "Stainless steel",
                "14–20",
                "Often combined with conductive cores",
              ],
            ]}
          />
          <CookwareDiagram />
          <p>
            These are representative near-room-temperature ranges, not
            specifications for particular pans. A thick cast iron pan can resist
            a temperature drop because of its mass, not because it has the
            highest conductivity. A clad stainless pan combines different
            material properties.
          </p>
        </Section>
        <Section index={6}>
          <p>
            Thermal diffusivity α = k/(ρc) describes how quickly temperature
            disturbances spread through a material. Density ρ and specific heat
            c matter alongside conductivity. A useful diffusion timescale is
            L²/α, where L is a characteristic distance to the center.
          </p>
          <ThicknessExplorer />
          <p>
            Doubling thickness can increase the characteristic diffusion time
            fourfold under comparable conduction-dominated conditions. This is
            not a cooking timer: shape, surface heat transfer, starting
            temperature, evaporation and target center temperature all matter.
          </p>
          <Insight>
            The surface responds first. The center responds to the history of
            heat transfer.
          </Insight>
        </Section>
        <Section index={7}>
          <p>
            Evaporation removes energy. At atmospheric pressure, vaporizing
            water at 100°C requires roughly 2,257 kJ/kg, far more than warming
            the same mass by a few degrees. Evaporation also occurs below
            boiling.
          </p>
          <p>
            Wet regions can remain cooler while dry regions and exposed pan
            surfaces become much hotter. A pan containing water is not uniformly
            limited to 212°F. Once surface moisture decreases, browning can
            accelerate.
          </p>
          <Link
            href="/flavor-lab/beyond-the-smoke-point"
            className="text-[#A77B35] hover:underline"
          >
            Explore Beyond the Smoke Point ↗
          </Link>
        </Section>
        <Section index={8}>
          <p>
            Oven recovery depends on heater power, stored energy in the walls
            and trays, load mass, airflow, ventilation, evaporation and
            controller behavior. The displayed air temperature is not the food
            temperature or a complete measure of energy stored in the oven.
          </p>
          <OvenRecoveryDiagram />
          <p>
            For illustration, heating 5 kg of water from 20°C to 80°C requires
            about 1,254 kJ. A hypothetical 3 kW heater delivering all its power
            to that water would require about 418 seconds. Real ovens transfer
            only part of their power to the load, and stored heat may
            contribute. This is an energy-equivalent example, not a recovery
            prediction for the Cadco.
          </p>
          <p>
            Preheat according to the manufacturer, minimize unnecessary door
            opening, avoid blocking airflow, and use appropriate batch sizes.
            Never assume a displayed setpoint guarantees safe internal food
            temperature.
          </p>
        </Section>
        <Section index={9}>
          <p>
            After removal from heat, a hotter outer region can continue
            transferring energy toward a cooler center while the exterior loses
            energy to the surroundings. The center may rise in temperature even
            as the food as a whole cools.
          </p>
          <CarryoverDiagram />
          <p>
            Carryover varies with thickness, cooking method, temperature
            gradient and resting conditions. A fixed allowance of five or ten
            degrees is unreliable. Use a calibrated probe and meet applicable
            safe cooking temperatures and holding times; do not assume carryover
            will make undercooked food safe.
          </p>
        </Section>
        <Section index={10}>
          <p>
            Choose the heat transfer mechanism to suit the desired texture:
            contact for searing, circulating liquid for gentle heating,
            radiation for surface finishing and controlled oven airflow for
            batches. Use a probe for internal temperature; infrared thermometers
            measure surfaces and shiny metal can give misleading readings.
          </p>
          <p>
            For a proposed oven observation, compare two identical permitted
            tray loads in the same oven, with the same preheat, starting food
            temperature and rack position. Record displayed temperature before
            loading and at regular intervals after closing the door, using the
            display without reopening. Repeat each condition, recording
            door-open time and load mass. Compare recovery curves, not just the
            lowest reading. No results have been measured here.
          </p>
          <DataTable
            headers={["Misconception", "Physical explanation"]}
            rows={[
              [
                "A 500°F oven makes food 500°F",
                "Food temperature depends on energy transfer and time.",
              ],
              [
                "Cast iron conducts heat best",
                "Its mass and heat capacity often explain heat retention.",
              ],
              [
                "Doubling thickness doubles cooking time",
                "Diffusion timescales depend on distance squared.",
              ],
              [
                "Resting always raises center temperature",
                "Carryover depends on the temperature gradient.",
              ],
              [
                "Water limits the entire pan to 212°F",
                "Different regions can have different temperatures.",
              ],
            ]}
          />
          <Insight>Control the energy, not just the thermostat.</Insight>
        </Section>
        <section className="mt-24 border-y border-[#A77B35]/25 py-16 text-center">
          <FlaskConical className="mx-auto mb-6 text-[#A77B35]" size={36} />
          <p className="text-xs uppercase tracking-[.2em] text-[#A77B35]">
            The Flavor Lab Takeaway
          </p>
          <h2 className={`${serif.className} mt-5 text-5xl text-[#2B2622]`}>
            Heat moves. Food transforms.
            <span className={`${script.className} mt-3 block text-[#A77B35]`}>
              Precision creates the experience.
            </span>
          </h2>
          <p className="mt-7">
            Understanding heat transfer allows a chef to control texture,
            browning and timing with intention.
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
              "Bergman et al. Fundamentals of Heat and Mass Transfer, 8th ed., 2017.",
              "Singh and Heldman. Introduction to Food Engineering, 5th ed., 2014.",
              "USDA Food Safety and Inspection Service. Safe Minimum Internal Temperature Chart.",
              "Harold McGee. On Food and Cooking, revised edition, 2004.",
            ].map((ref) => (
              <p key={ref} className="border-b border-[#A77B35]/20 pb-5">
                {ref}
              </p>
            ))}
          </div>
          <p className="mt-6 text-xs italic">
            Illustrations are conceptual, not measured oven data or cooking-time
            predictions.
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
              [
                "science-of-tender-meat",
                "The Science of Tender Meat",
                "collagen.jpg",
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
