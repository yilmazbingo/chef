import type { Metadata } from "next";
import Image from "next/image";
import BackToFlavorLabButton from "@/components/flavor-lab/BackToFlavorLabButton";
import LabCTA from "@/components/flavor-lab/LabCTA";

export const metadata: Metadata = {
  title: "Do We Still Need to Salt Eggplant? | Xena’s Flavor Lab",
  description:
    "Explore the science behind salting eggplant, from bitterness and osmosis to moisture control, oil absorption, and texture.",
};

const cookingMethods = [
  {
    method: "Deep-frying",
    recommendation: "Beneficial",
    reason: "Can improve texture and reduce excess surface moisture.",
  },
  {
    method: "Pan-frying",
    recommendation: "Beneficial",
    reason: "Helps manage moisture and may reduce oil absorption.",
  },
  {
    method: "Oven roasting",
    recommendation: "Optional",
    reason:
      "High heat and sufficient airflow can achieve good browning without presalting.",
  },
  {
    method: "Grilling",
    recommendation: "Optional",
    reason: "Direct heat naturally removes surface moisture.",
  },
  {
    method: "Ratatouille",
    recommendation: "Optional",
    reason: "Useful when controlling the moisture of individual vegetables.",
  },
  {
    method: "Baba ganoush",
    recommendation: "Unnecessary",
    reason:
      "Whole eggplants are roasted until their internal structure softens.",
  },
  {
    method: "Stews and curries",
    recommendation: "Usually unnecessary",
    reason: "Moisture release is less problematic in liquid-based cooking.",
  },
];

const sections = [
  { id: "tradition", title: "The origin of the tradition" },
  { id: "modern-eggplants", title: "How modern eggplants have changed" },
  { id: "osmosis", title: "The science of osmosis" },
  { id: "oil-absorption", title: "Oil absorption and texture" },
  { id: "browning", title: "Moisture and browning" },
  { id: "cooking-methods", title: "When should you salt eggplant?" },
  { id: "professional-technique", title: "Professional kitchen technique" },
  { id: "verdict", title: "The final verdict" },
];

export default function SaltingEggplantPage() {
  return (
    <main className="min-h-screen bg-ivory text-ink">
      <article className="mx-auto max-w-4xl px-6 py-16 md:py-24">
        <BackToFlavorLabButton />

        {/* HERO */}
        <header className="mb-12 mt-10">
          <div className="mb-5 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.2em] text-gold">
            <span>Technique</span>
            <span>·</span>
            <span>Food Science</span>
            <span>·</span>
            <span>6 min read</span>
          </div>

          <h1 className="font-display text-4xl leading-tight md:text-6xl">
            Do We Still Need to Salt Eggplant?
          </h1>

          <p className="mt-5 text-xl leading-relaxed opacity-70">
            The science behind an old kitchen tradition—and why its purpose has
            changed.
          </p>

          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl">
            <Image
              src="/images/flavor-lab/salting-eggplant.jpg"
              alt="Freshly sliced eggplant with coarse salt on a wooden cutting board"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 900px"
              className="object-cover"
            />
          </div>
        </header>

        {/* INTRODUCTION */}
        <div className="space-y-5 text-lg leading-relaxed">
          <p>
            For generations, cooks have sprinkled salt over freshly cut eggplant
            before cooking. The traditional explanation was simple: salt removes
            bitterness.
          </p>

          <p>
            But modern eggplants are not necessarily the same as the varieties
            our grandparents cooked with. Selective breeding has produced many
            milder varieties, making this once-standard preparation step less
            essential.
          </p>

          <p>
            Does that mean salting has become obsolete? Not quite. Its value
            extends beyond flavor into the science of moisture, cellular
            structure, and heat transfer.
          </p>
        </div>

        {/* KEY TAKEAWAY */}
        <aside className="my-10 border-l-2 border-gold bg-gold/5 p-6">
          <p className="mb-2 text-xs uppercase tracking-widest text-gold">
            The scientific takeaway
          </p>

          <p className="text-lg leading-relaxed">
            Salting eggplant is no longer primarily a bitterness management
            technique for many modern varieties. Its greatest culinary value is
            often controlling moisture and modifying texture.
          </p>
        </aside>

        {/* TABLE OF CONTENTS */}
        <nav
          aria-label="Article contents"
          className="my-12 rounded-2xl border border-ink/10 p-6 md:p-8"
        >
          <h2 className="mb-5 font-display text-2xl">Inside this experiment</h2>

          <ol className="space-y-3">
            {sections.map((section, index) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="flex gap-4 transition-colors hover:text-gold"
                >
                  <span className="text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{section.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-16 text-lg leading-relaxed">
          {/* SECTION 1 */}
          <section id="tradition" className="scroll-mt-28 space-y-5">
            <h2 className="font-display text-3xl md:text-4xl">
              <span className="mr-3 text-gold">01.</span>
              The origin of the tradition
            </h2>

            <p>
              Eggplant naturally contains several compounds that influence its
              flavor, including phenolic compounds and steroidal glycoalkaloids.
            </p>

            <p>
              Their concentrations vary according to cultivar, maturity, growing
              conditions, and storage. Some eggplants develop a more noticeable
              bitter or astringent flavor than others.
            </p>

            <p>
              Historically, cooks salted eggplant and allowed liquid to
              accumulate on its surface before wiping or rinsing it away.
            </p>

            <p>
              This treatment could make bitterness less noticeable. However, the
              explanation is more complex than simply extracting bitter
              compounds with water. Sodium ions can also suppress the perception
              of certain bitter tastes.
            </p>
          </section>

          {/* SECTION 2 */}
          <section id="modern-eggplants" className="scroll-mt-28 space-y-5">
            <h2 className="font-display text-3xl md:text-4xl">
              <span className="mr-3 text-gold">02.</span>
              How modern eggplants have changed
            </h2>

            <p>
              Agricultural selection has influenced eggplant characteristics
              such as size, color, seed development, texture, and flavor.
            </p>

            <p>
              Many commercially available eggplants are relatively mild,
              especially when harvested young and used fresh. Nevertheless,
              bitterness has not disappeared from every variety.
            </p>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-ink/10 p-6">
                <h3 className="mb-3 font-display text-xl">
                  Large, mature eggplants
                </h3>

                <p className="text-base opacity-80">
                  More developed seeds and potentially stronger flavors. Salting
                  may be beneficial depending on the individual eggplant.
                </p>
              </div>

              <div className="rounded-xl border border-ink/10 p-6">
                <h3 className="mb-3 font-display text-xl">
                  Young, tender eggplants
                </h3>

                <p className="text-base opacity-80">
                  Often milder, with less developed seeds. Japanese and Chinese
                  varieties frequently require little or no presalting.
                </p>
              </div>
            </div>

            <p>
              Variety and freshness are more useful considerations than treating
              every eggplant according to the same traditional rule.
            </p>
          </section>

          {/* SECTION 3 */}
          <section id="osmosis" className="scroll-mt-28 space-y-5">
            <h2 className="font-display text-3xl md:text-4xl">
              <span className="mr-3 text-gold">03.</span>
              The science of osmosis
            </h2>

            <p>
              When salt is applied to the cut surface of an eggplant, it
              dissolves in the moisture already present and creates a
              concentrated external solution.
            </p>

            <p>
              Water moves across intact cell membranes toward regions of lower
              water potential. This process is known as <strong>osmosis</strong>
              .
            </p>

            <p>
              Cutting also damages some cells, allowing liquid to escape
              directly. Together, these mechanisms contribute to the droplets
              that appear on salted eggplant.
            </p>

            {/* CONCEPTUAL PROCESS — NO FABRICATED DATA */}
            <figure className="rounded-2xl border border-ink/10 p-6">
              <h3 className="mb-6 text-center font-display text-xl">
                What happens during salting?
              </h3>

              <div className="grid gap-4 md:grid-cols-3">
                {[
                  {
                    number: "01",
                    title: "Salt application",
                    description:
                      "Salt dissolves in surface moisture and creates a concentrated solution.",
                  },
                  {
                    number: "02",
                    title: "Water movement",
                    description:
                      "Water leaves some cells, reducing their internal pressure.",
                  },
                  {
                    number: "03",
                    title: "Structural change",
                    description:
                      "The tissue becomes less rigid as moisture is released.",
                  },
                ].map((step) => (
                  <div
                    key={step.number}
                    className="rounded-xl bg-ink/[0.03] p-5"
                  >
                    <span className="text-sm tracking-widest text-gold">
                      {step.number}
                    </span>

                    <h4 className="my-2 font-semibold">{step.title}</h4>

                    <p className="text-sm leading-relaxed opacity-70">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>

              <figcaption className="mt-5 text-center text-xs opacity-60">
                Conceptual illustration of moisture movement and tissue changes
                during salting.
              </figcaption>
            </figure>

            <p>
              The extent of moisture loss depends on salt concentration, resting
              time, slice thickness, temperature, and the condition of the
              eggplant.
            </p>
          </section>

          {/* SECTION 4 */}
          <section id="oil-absorption" className="scroll-mt-28 space-y-5">
            <h2 className="font-display text-3xl md:text-4xl">
              <span className="mr-3 text-gold">04.</span>
              Oil absorption and texture
            </h2>

            <p>
              Raw eggplant has a porous, sponge-like structure containing
              numerous air spaces between its cells. This structure helps
              explain why eggplant can absorb substantial amounts of oil during
              cooking.
            </p>

            <p>
              Presalting can reduce cellular pressure and alter the tissue
              structure before heat is applied. Under some cooking conditions,
              this may reduce oil uptake and produce a denser, creamier
              interior.
            </p>

            <p>
              However, oil absorption is not determined by salting alone.
              Cooking temperature, cooking time, surface area, moisture
              evaporation, and cooling all influence the final result.
            </p>

            <aside className="border-l-2 border-gold bg-gold/5 p-5">
              <h3 className="mb-2 font-semibold">A common misconception</h3>

              <p className="text-base">
                Salting does not make eggplant waterproof or oil-proof. It
                modifies the tissue, but the cooking technique remains equally
                important.
              </p>
            </aside>
          </section>

          {/* SECTION 5 */}
          <section id="browning" className="scroll-mt-28 space-y-5">
            <h2 className="font-display text-3xl md:text-4xl">
              <span className="mr-3 text-gold">05.</span>
              Moisture and browning
            </h2>

            <p>
              Excess surface moisture can delay browning because energy must
              first be used to evaporate water before the surface can reach
              higher temperatures.
            </p>

            <p>
              Once the surface becomes sufficiently dry and hot, browning
              reactions, including the Maillard reaction, can proceed more
              readily.
            </p>

            <p>
              This is why salted eggplant should be thoroughly dried before
              frying or roasting. Leaving the extracted liquid on its surface
              can undermine the intended benefit.
            </p>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-ink/10 p-6">
                <h3 className="mb-3 font-display text-xl">Wet surface</h3>

                <p className="text-base opacity-80">
                  More energy is spent evaporating water. Surface temperature
                  rises more slowly, potentially delaying browning.
                </p>
              </div>

              <div className="rounded-xl border border-ink/10 p-6">
                <h3 className="mb-3 font-display text-xl">Dry surface</h3>

                <p className="text-base opacity-80">
                  Less surface water needs to evaporate, allowing the eggplant
                  to brown more readily under suitable cooking conditions.
                </p>
              </div>
            </div>

            <p>
              Presalting is only one way to manage moisture. Proper oven
              temperature, airflow, pan spacing, and surface drying can be just
              as important.
            </p>
          </section>

          {/* SECTION 6 */}
          <section id="cooking-methods" className="scroll-mt-28 space-y-5">
            <h2 className="font-display text-3xl md:text-4xl">
              <span className="mr-3 text-gold">06.</span>
              When should you salt eggplant?
            </h2>

            <p>
              The decision should depend on the cooking method and the texture
              you want to achieve rather than tradition alone.
            </p>

            <div className="overflow-x-auto rounded-xl border border-ink/10">
              <table className="w-full min-w-[580px] text-left text-sm">
                <thead className="bg-ink/[0.05]">
                  <tr>
                    <th scope="col" className="p-4">
                      Cooking method
                    </th>
                    <th scope="col" className="p-4">
                      Presalting
                    </th>
                    <th scope="col" className="p-4">
                      Culinary purpose
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {cookingMethods.map((item) => (
                    <tr key={item.method} className="border-t border-ink/10">
                      <td className="p-4 font-medium">{item.method}</td>

                      <td className="p-4 font-medium">{item.recommendation}</td>

                      <td className="p-4 leading-relaxed opacity-75">
                        {item.reason}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-sm opacity-60">
              These recommendations are practical culinary guidelines, not
              universal experimental results.
            </p>
          </section>

          {/* SECTION 7 */}
          <section
            id="professional-technique"
            className="scroll-mt-28 space-y-5"
          >
            <h2 className="font-display text-3xl md:text-4xl">
              <span className="mr-3 text-gold">07.</span>
              Professional kitchen technique
            </h2>

            <p>
              When presalting is appropriate, use a consistent method rather
              than applying an arbitrary amount of salt.
            </p>

            <div className="rounded-2xl border border-ink/10 p-6 md:p-8">
              <div className="grid grid-cols-2 gap-6 text-center">
                <div>
                  <p className="font-display text-4xl text-gold">1%</p>
                  <p className="mt-2 text-sm opacity-70">
                    Salt by eggplant weight
                  </p>
                </div>

                <div>
                  <p className="font-display text-4xl text-gold">20–30</p>
                  <p className="mt-2 text-sm opacity-70">Minutes of resting</p>
                </div>
              </div>

              <ol className="mt-8 list-decimal space-y-3 pl-5 text-base">
                <li>Cut the eggplant into uniform pieces.</li>
                <li>Weigh the prepared eggplant.</li>
                <li>
                  Apply approximately 10 grams of salt per kilogram of eggplant.
                </li>
                <li>Allow the eggplant to rest for 20–30 minutes.</li>
                <li>Pat the surface thoroughly dry.</li>
                <li>
                  Adjust additional seasoning to account for the salt already
                  applied.
                </li>
              </ol>
            </div>

            <p>
              Treat these quantities as a practical starting point. Thin slices,
              thick steaks, and diced eggplant may respond differently.
            </p>
          </section>

          {/* SECTION 8 */}
          <section id="verdict" className="scroll-mt-28 space-y-5">
            <h2 className="font-display text-3xl md:text-4xl">
              <span className="mr-3 text-gold">08.</span>
              The final verdict
            </h2>

            <p>
              Salting eggplant is not an outdated technique. It is a technique
              whose purpose deserves to be reconsidered.
            </p>

            <p>
              For many modern eggplants, bitterness alone is no longer a
              compelling reason to presalt. Moisture management, texture, and
              the intended cooking method are often more relevant.
            </p>

            <p>
              A chef who understands these mechanisms can decide when salting
              adds value and when it simply adds an unnecessary preparation
              step.
            </p>

            <blockquote className="my-8 border-l-2 border-gold pl-6 font-display text-2xl italic leading-relaxed">
              Tradition tells us what to do. Science tells us when and why to do
              it.
            </blockquote>
          </section>
        </div>

        {/* REFERENCES */}
        <section className="mt-16 border-t border-ink/10 pt-10">
          <h2 className="mb-5 font-display text-2xl">Further reading</h2>

          <ul className="list-disc space-y-4 pl-5 text-sm leading-relaxed opacity-75">
            <li>
              McGee, Harold.{" "}
              <em>On Food and Cooking: The Science and Lore of the Kitchen.</em>{" "}
              Scribner, 2004.
            </li>

            <li>
              Breslin, P. A. S., and Beauchamp, G. K.{" "}
              <a
                href="https://doi.org/10.1038/42388"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-gold underline-offset-4"
              >
                Salt enhances flavour by suppressing bitterness.
              </a>{" "}
              Nature, 387, 563 (1997).
            </li>

            <li>
              Damodaran, Srinivasan, and Parkin, Kirk L., editors.{" "}
              <em>Fennema’s Food Chemistry.</em> 5th edition, CRC Press, 2017.
            </li>
          </ul>
        </section>

        <div className="mt-16">
          <BackToFlavorLabButton />
        </div>

        <LabCTA />
      </article>
    </main>
  );
}
