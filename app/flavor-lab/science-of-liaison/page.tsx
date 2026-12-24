import type { Metadata } from "next";
import Image from "next/image";
import BackToFlavorLabButton from "@/components/flavor-lab/BackToFlavorLabButton";
import LabCTA from "@/components/flavor-lab/LabCTA";

export const metadata: Metadata = {
  title: "The Science of Liaison | Xena’s Flavor Lab",
  description:
    "Discover the science of culinary binding, from classical French liaison and Turkish terbiye to protein coagulation, starch gelatinization, emulsification and temperature control.",
};

const sections = [
  { id: "definition", title: "What is a liaison?" },
  { id: "classical-liaison", title: "The classical French liaison" },
  { id: "binding-mechanisms", title: "The science of binding" },
  { id: "temperature", title: "Temperature and protein behavior" },
  { id: "tempering", title: "The science of tempering" },
  { id: "acidity", title: "The role of acidity" },
  { id: "terbiye", title: "French liaison meets Turkish terbiye" },
  { id: "applications", title: "Applications beyond soup" },
  { id: "comparison", title: "Choosing the right binding technique" },
  { id: "mistakes", title: "Common mistakes" },
  { id: "experiment", title: "Inside the Flavor Lab" },
  { id: "conclusion", title: "The chef's perspective" },
];

const bindingMethods = [
  {
    method: "Classical liaison",
    ingredients: "Egg yolks and cream",
    mechanism: "Protein coagulation",
    result: "Silky, rich consistency",
    application: "Velouté, Allemande, blanquette",
  },
  {
    method: "Roux",
    ingredients: "Flour and fat",
    mechanism: "Starch gelatinization",
    result: "Smooth, substantial body",
    application: "Béchamel, gravies, sauces",
  },
  {
    method: "Beurre manié",
    ingredients: "Soft butter and flour",
    mechanism: "Starch gelatinization",
    result: "Late-stage thickening",
    application: "Stews, pan sauces",
  },
  {
    method: "Slurry",
    ingredients: "Starch and cold liquid",
    mechanism: "Starch gelatinization",
    result: "Glossy, thickened liquid",
    application: "Glazes, sauces, stir-fries",
  },
  {
    method: "Terbiye",
    ingredients: "Yogurt, egg, flour",
    mechanism: "Protein and starch",
    result: "Creamy, tangy consistency",
    application: "Turkish soups and stews",
  },
  {
    method: "Emulsification",
    ingredients: "Fat, water, emulsifier",
    mechanism: "Droplet stabilization",
    result: "Cohesive, creamy texture",
    application: "Hollandaise, mayonnaise",
  },
];

const applications = [
  {
    title: "Sauces",
    example: "Sauce Allemande",
    description:
      "An egg yolk and cream liaison enriches a velouté, producing a smooth, luxurious consistency.",
  },
  {
    title: "Stews",
    example: "Blanquette de veau",
    description:
      "A finishing liaison transforms the cooking liquid into a delicate sauce that coats the meat.",
  },
  {
    title: "Soups",
    example: "Yayla çorbası",
    description:
      "Yogurt, egg and flour combine acidity, protein and starch to create a cohesive preparation.",
  },
  {
    title: "Custards",
    example: "Crème anglaise",
    description:
      "Controlled egg protein coagulation creates a fluid custard with enough body to coat a spoon.",
  },
  {
    title: "Emulsified sauces",
    example: "Hollandaise",
    description:
      "Egg yolks help stabilize dispersed butterfat, while gentle heating contributes to the sauce's body.",
  },
  {
    title: "Gravies and braising liquids",
    example: "Beurre manié",
    description:
      "Flour dispersed in butter provides controlled starch-based thickening near the end of cooking.",
  },
];

const mistakes = [
  {
    title: "Excessive heat",
    problem:
      "Egg proteins aggregate excessively, producing a grainy or curdled texture.",
    solution:
      "Use gentle heat and avoid boiling after incorporating a classical liaison.",
  },
  {
    title: "Insufficient tempering",
    problem:
      "Sudden exposure to hot liquid creates localized protein coagulation.",
    solution: "Gradually introduce hot liquid while whisking continuously.",
  },
  {
    title: "Insufficient starch cooking",
    problem: "The preparation may remain thin or develop a raw flour taste.",
    solution: "Allow starch-based mixtures sufficient time and heat to cook.",
  },
  {
    title: "Ignoring acidity",
    problem:
      "Acidic conditions can reduce the stability of certain dairy proteins.",
    solution:
      "Consider acidity, temperature and stabilizing ingredients together.",
  },
  {
    title: "Over-thickening",
    problem: "Excessive binding agents produce a heavy, pasty consistency.",
    solution: "Add binding agents gradually and evaluate the final texture.",
  },
];

export default function ScienceOfLiaisonPage() {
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
            <span>12 min read</span>
          </div>

          <h1 className="font-display text-4xl leading-tight md:text-6xl">
            The Science of Liaison
          </h1>

          <p className="mt-5 text-xl leading-relaxed opacity-70">
            The art of binding, thickening and transforming ingredients through
            culinary science.
          </p>

          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl">
            <Image
              src="/images/flavor-lab/liaison.jpg"
              alt="Chef whisking an egg yolk and cream liaison in a stainless steel mixing bowl"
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
            A perfectly executed sauce does more than deliver flavor. It coats,
            connects and carries ingredients, transforming separate components
            into a cohesive culinary experience.
          </p>

          <p>
            Behind this transformation lies one of the fundamental concepts of
            classical cooking: liaison.
          </p>

          <p>
            Although traditionally associated with egg yolks and cream, the
            concept opens a broader discussion about how chefs manipulate
            proteins, starches, fats and water to create structure.
          </p>

          <p>
            Understanding liaison means understanding how ingredients interact
            at the molecular level, and how those interactions determine the
            final texture of a preparation.
          </p>
        </div>

        <aside className="my-10 border-l-2 border-gold bg-gold/5 p-6">
          <p className="mb-2 text-xs uppercase tracking-widest text-gold">
            The scientific takeaway
          </p>

          <p className="text-lg leading-relaxed">
            Culinary binding is not simply about making a liquid thicker. It is
            about controlling its structure, stability, mouthfeel and ability to
            carry flavor.
          </p>
        </aside>

        {/* CONTENTS */}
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
          <section id="definition" className="scroll-mt-28 space-y-5">
            <h2 className="font-display text-3xl md:text-4xl">
              <span className="mr-3 text-gold">01.</span>
              What is a liaison?
            </h2>

            <p>
              The French word liaison means a connection, link or binding
              relationship.
            </p>

            <p>
              In classical culinary terminology, a liaison commonly refers to a
              mixture of egg yolks and cream used to enrich and gently thicken
              sauces, soups and other preparations.
            </p>

            <p>
              More broadly, culinary binding describes the techniques through
              which chefs create cohesion, viscosity and stability within a
              preparation.
            </p>

            <p>
              Roux, starch slurries and emulsification are related techniques,
              but they should not be confused with a classical egg-and-cream
              liaison. Each relies on a different scientific mechanism.
            </p>

            <div className="rounded-xl border border-ink/10 p-6">
              <h3 className="mb-4 font-display text-xl">
                What can culinary binding accomplish?
              </h3>

              <ul className="list-disc space-y-2 pl-5">
                <li>Increase viscosity.</li>
                <li>Create a smooth mouthfeel.</li>
                <li>Improve the coating ability of a sauce.</li>
                <li>Contribute richness and flavor.</li>
                <li>Help stabilize certain preparations.</li>
                <li>Control the release and perception of flavor.</li>
              </ul>
            </div>
          </section>

          {/* SECTION 2 */}
          <section id="classical-liaison" className="scroll-mt-28 space-y-5">
            <h2 className="font-display text-3xl md:text-4xl">
              <span className="mr-3 text-gold">02.</span>
              The classical French liaison
            </h2>

            <p>
              A traditional French liaison combines egg yolks with cream. It is
              generally incorporated toward the end of cooking to refine the
              consistency and richness of a preparation.
            </p>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-ink/10 p-6">
                <h3 className="mb-3 font-display text-xl">Egg yolks</h3>

                <p className="text-base opacity-80">
                  Supply proteins that thicken through controlled coagulation,
                  along with fats and phospholipids that contribute richness and
                  emulsifying properties.
                </p>
              </div>

              <div className="rounded-xl border border-ink/10 p-6">
                <h3 className="mb-3 font-display text-xl">Cream</h3>

                <p className="text-base opacity-80">
                  Contributes milk fat, water and dairy solids, producing a
                  richer mouthfeel and modifying the concentration of egg
                  proteins.
                </p>
              </div>
            </div>

            <p>
              Unlike a roux, a classical liaison does not depend on starch
              gelatinization. Its thickening effect comes primarily from the
              behavior of egg proteins under controlled heating.
            </p>

            <p>
              The objective is not to cook the eggs into a solid structure, but
              to develop enough protein interaction to increase viscosity while
              preserving fluidity.
            </p>
          </section>

          {/* SECTION 3 */}
          <section id="binding-mechanisms" className="scroll-mt-28 space-y-5">
            <h2 className="font-display text-3xl md:text-4xl">
              <span className="mr-3 text-gold">03.</span>
              The science of binding
            </h2>

            <p>
              Several molecular mechanisms can create similar culinary results.
              Understanding their differences allows chefs to select the
              appropriate technique.
            </p>

            <div className="space-y-5">
              <div className="rounded-2xl border border-ink/10 p-6">
                <span className="text-xs uppercase tracking-widest text-gold">
                  Mechanism 01
                </span>

                <h3 className="my-3 font-display text-2xl">
                  Protein coagulation
                </h3>

                <p>
                  Heat changes the three-dimensional structure of proteins, a
                  process known as denaturation. Unfolded proteins can then
                  interact and form aggregates or networks that restrict liquid
                  movement.
                </p>

                <p className="mt-3 text-base opacity-70">
                  Examples: classical liaison, custards, egg-based sauces.
                </p>
              </div>

              <div className="rounded-2xl border border-ink/10 p-6">
                <span className="text-xs uppercase tracking-widest text-gold">
                  Mechanism 02
                </span>

                <h3 className="my-3 font-display text-2xl">
                  Starch gelatinization
                </h3>

                <p>
                  When starch is heated in sufficient water, its granules absorb
                  moisture and swell. Some starch molecules disperse into the
                  surrounding liquid, increasing viscosity.
                </p>

                <p className="mt-3 text-base opacity-70">
                  Examples: roux, starch slurry, beurre manié.
                </p>
              </div>

              <div className="rounded-2xl border border-ink/10 p-6">
                <span className="text-xs uppercase tracking-widest text-gold">
                  Mechanism 03
                </span>

                <h3 className="my-3 font-display text-2xl">Emulsification</h3>

                <p>
                  Emulsification disperses one liquid into another that would
                  not normally mix with it. Emulsifiers help stabilize the
                  resulting droplets and reduce their tendency to merge.
                </p>

                <p className="mt-3 text-base opacity-70">
                  Examples: mayonnaise, hollandaise, emulsified vinaigrettes.
                </p>
              </div>

              <div className="rounded-2xl border border-ink/10 p-6">
                <span className="text-xs uppercase tracking-widest text-gold">
                  Mechanism 04
                </span>

                <h3 className="my-3 font-display text-2xl">
                  Combined mechanisms
                </h3>

                <p>
                  Some preparations rely on multiple mechanisms simultaneously.
                  Egg proteins, starch and emulsifying ingredients can
                  contribute to the same final texture.
                </p>

                <p className="mt-3 text-base opacity-70">
                  Examples: Turkish terbiye, pastry cream and certain enriched
                  sauces.
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 4 */}
          <section id="temperature" className="scroll-mt-28 space-y-5">
            <h2 className="font-display text-3xl md:text-4xl">
              <span className="mr-3 text-gold">04.</span>
              Temperature and protein behavior
            </h2>

            <p>
              Temperature is one of the most important variables in an egg-based
              liaison.
            </p>

            <p>
              Insufficient heating may leave the preparation too thin. Excessive
              heating can cause proteins to aggregate into visible particles,
              producing a grainy texture or releasing water.
            </p>

            <figure className="rounded-2xl border border-ink/10 p-6">
              <h3 className="mb-6 text-center font-display text-xl">
                From liquid to coagulated protein
              </h3>

              <div className="grid gap-4 md:grid-cols-3">
                {[
                  {
                    number: "01",
                    title: "Native proteins",
                    description:
                      "Proteins retain much of their original folded structure.",
                  },
                  {
                    number: "02",
                    title: "Controlled heating",
                    description:
                      "Protein interactions increase viscosity while the mixture remains fluid.",
                  },
                  {
                    number: "03",
                    title: "Excessive heating",
                    description:
                      "Excessive aggregation can create curds and a grainy texture.",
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
                A conceptual illustration of protein behavior, not a
                quantitative temperature model.
              </figcaption>
            </figure>

            <p>
              There is no single universal coagulation temperature for every
              liaison. Protein concentration, acidity, salt, sugar, fat,
              dilution and heating time all influence the outcome.
            </p>

            <aside className="border-l-2 border-gold bg-gold/5 p-5">
              <h3 className="mb-2 font-semibold">The chef's rule</h3>

              <p className="text-base">
                Avoid boiling a classical egg-and-cream liaison. Use controlled
                heat, continuous stirring and the appropriate food-safe
                time-temperature combination.
              </p>
            </aside>
          </section>

          {/* SECTION 5 */}
          <section id="tempering" className="scroll-mt-28 space-y-5">
            <h2 className="font-display text-3xl md:text-4xl">
              <span className="mr-3 text-gold">05.</span>
              The science of tempering
            </h2>

            <p>
              Tempering is the gradual incorporation of hot liquid into a
              cooler, heat-sensitive mixture.
            </p>

            <p>
              Pouring a cold egg mixture directly into a very hot preparation
              can expose some proteins to intense localized heat before the
              mixture becomes evenly distributed.
            </p>

            <p>
              Tempering reduces these temperature gradients. It also dilutes the
              egg proteins before the mixture is returned to the main
              preparation.
            </p>

            <div className="rounded-2xl border border-ink/10 p-6">
              <h3 className="mb-6 font-display text-xl">
                The tempering sequence
              </h3>

              <ol className="space-y-5">
                {[
                  "Whisk the liaison until homogeneous.",
                  "Gradually add a small amount of hot liquid while whisking.",
                  "Continue adding hot liquid to raise the mixture's temperature.",
                  "Reduce the heat of the main preparation.",
                  "Slowly incorporate the tempered liaison while stirring.",
                  "Finish cooking gently until the desired consistency and safe temperature are achieved.",
                ].map((step, index) => (
                  <li key={step} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold text-sm text-gold">
                      {index + 1}
                    </span>

                    <span className="text-base">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <p>
              Tempering is a temperature-management technique, not a guarantee
              against curdling. Excessive heating after tempering can still
              damage the final texture.
            </p>
          </section>

          {/* SECTION 6 */}
          <section id="acidity" className="scroll-mt-28 space-y-5">
            <h2 className="font-display text-3xl md:text-4xl">
              <span className="mr-3 text-gold">06.</span>
              The role of acidity
            </h2>

            <p>
              Acidity affects the electrical charges, interactions and stability
              of proteins. Its influence depends on the specific protein and the
              surrounding ingredients.
            </p>

            <p>
              Dairy proteins are particularly important when working with
              yogurt, lemon juice, wine or other acidic ingredients.
            </p>

            <p>
              Yogurt already contains an acid-induced casein network. Heating
              and mechanical agitation can disrupt this structure, causing
              aggregation or whey separation.
            </p>

            <p>
              Starch can help stabilize certain acidic dairy preparations by
              increasing the viscosity of the surrounding liquid and reducing
              the mobility of water and protein particles.
            </p>

            <p>
              This explains why flour is frequently combined with yogurt and
              eggs in traditional Turkish cooking.
            </p>
          </section>

          {/* SECTION 7 */}
          <section id="terbiye" className="scroll-mt-28 space-y-5">
            <h2 className="font-display text-3xl md:text-4xl">
              <span className="mr-3 text-gold">07.</span>
              French liaison meets Turkish terbiye
            </h2>

            <p>
              Different culinary traditions often develop techniques that
              address similar physical and chemical challenges.
            </p>

            <p>
              Turkish cuisine uses a preparation known as terbiye, which can
              include combinations of yogurt, eggs, flour and lemon juice. The
              exact ingredients vary according to the dish.
            </p>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-ink/10 p-6">
                <p className="text-xs uppercase tracking-widest text-gold">
                  French cuisine
                </p>

                <h3 className="my-3 font-display text-2xl">
                  Classical liaison
                </h3>

                <ul className="list-disc space-y-2 pl-5 text-base">
                  <li>Egg yolks and cream.</li>
                  <li>Protein-based thickening.</li>
                  <li>Rich, delicate mouthfeel.</li>
                  <li>Generally added near the end of cooking.</li>
                  <li>Requires gentle temperature control.</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-ink/10 p-6">
                <p className="text-xs uppercase tracking-widest text-gold">
                  Turkish cuisine
                </p>

                <h3 className="my-3 font-display text-2xl">Terbiye</h3>

                <ul className="list-disc space-y-2 pl-5 text-base">
                  <li>Often yogurt, egg and flour.</li>
                  <li>Combined protein and starch mechanisms.</li>
                  <li>Creamy, frequently tangy character.</li>
                  <li>Used in soups, stews and other dishes.</li>
                  <li>Requires careful heat management.</li>
                </ul>
              </div>
            </div>

            <p>
              In Yayla çorbası, flour contributes starch, egg contributes
              heat-sensitive proteins, and yogurt supplies acidity, dairy
              proteins and characteristic flavor.
            </p>

            <p>
              The two traditions are not identical, but both demonstrate how
              culinary knowledge can control texture through the interaction of
              ingredients and heat.
            </p>
          </section>

          {/* SECTION 8 */}
          <section id="applications" className="scroll-mt-28 space-y-5">
            <h2 className="font-display text-3xl md:text-4xl">
              <span className="mr-3 text-gold">08.</span>
              Applications beyond soup
            </h2>

            <p>
              Classical liaison and related binding techniques appear throughout
              professional cooking, from delicate sauces to desserts.
            </p>

            <div className="grid gap-4 md:grid-cols-2">
              {applications.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-ink/10 p-6"
                >
                  <p className="text-xs uppercase tracking-widest text-gold">
                    {item.title}
                  </p>

                  <h3 className="my-3 font-display text-xl">{item.example}</h3>

                  <p className="text-base leading-relaxed opacity-80">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-sm opacity-60">
              Custards, emulsified sauces and starch-thickened preparations are
              related examples of culinary binding, rather than classical
              liaisons in the strict French sense.
            </p>
          </section>

          {/* SECTION 9 */}
          <section id="comparison" className="scroll-mt-28 space-y-5">
            <h2 className="font-display text-3xl md:text-4xl">
              <span className="mr-3 text-gold">09.</span>
              Choosing the right binding technique
            </h2>

            <p>
              The best binding technique depends on the desired texture, flavor,
              cooking temperature and stability of the preparation.
            </p>

            <div className="overflow-x-auto rounded-xl border border-ink/10">
              <table className="w-full min-w-[850px] text-left text-sm">
                <thead className="bg-ink/[0.05]">
                  <tr>
                    <th scope="col" className="p-4">
                      Technique
                    </th>
                    <th scope="col" className="p-4">
                      Ingredients
                    </th>
                    <th scope="col" className="p-4">
                      Mechanism
                    </th>
                    <th scope="col" className="p-4">
                      Texture
                    </th>
                    <th scope="col" className="p-4">
                      Application
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {bindingMethods.map((item) => (
                    <tr key={item.method} className="border-t border-ink/10">
                      <td className="p-4 font-medium">{item.method}</td>
                      <td className="p-4 opacity-80">{item.ingredients}</td>
                      <td className="p-4 opacity-80">{item.mechanism}</td>
                      <td className="p-4 opacity-80">{item.result}</td>
                      <td className="p-4 opacity-80">{item.application}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p>
              A chef should not select a thickening agent solely according to
              its ability to increase viscosity. Each technique changes the
              character of the preparation differently.
            </p>
          </section>

          {/* SECTION 10 */}
          <section id="mistakes" className="scroll-mt-28 space-y-5">
            <h2 className="font-display text-3xl md:text-4xl">
              <span className="mr-3 text-gold">10.</span>
              Common mistakes
            </h2>

            <div className="space-y-4">
              {mistakes.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-ink/10 p-6"
                >
                  <h3 className="mb-3 font-display text-xl">{item.title}</h3>

                  <p className="text-base">
                    <strong>What happens:</strong> {item.problem}
                  </p>

                  <p className="mt-3 text-base">
                    <strong className="text-gold">The solution:</strong>{" "}
                    {item.solution}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 11 */}
          <section id="experiment" className="scroll-mt-28 space-y-5">
            <h2 className="font-display text-3xl md:text-4xl">
              <span className="mr-3 text-gold">11.</span>
              Inside the Flavor Lab
            </h2>

            <p>
              Different binding mechanisms can be explored through a simple
              side-by-side kitchen experiment.
            </p>

            <div className="rounded-2xl border border-ink/10 p-6 md:p-8">
              <p className="text-xs uppercase tracking-widest text-gold">
                Kitchen experiment
              </p>

              <h3 className="my-4 font-display text-2xl">
                One liquid, three binding techniques
              </h3>

              <p className="text-base">
                Divide the same unsalted stock into three equal portions of 250
                ml each.
              </p>

              <div className="mt-6 space-y-4">
                {[
                  {
                    name: "Sample A — Classical liaison",
                    method:
                      "Combine one egg yolk with 30 ml cream. Temper and gently incorporate into the stock.",
                  },
                  {
                    name: "Sample B — Roux",
                    method:
                      "Prepare a light roux using 10 g butter and 10 g flour. Gradually incorporate the stock and cook sufficiently.",
                  },
                  {
                    name: "Sample C — Slurry",
                    method:
                      "Mix 5 g cornstarch with a small amount of cold water. Incorporate into the stock and heat until thickened.",
                  },
                ].map((sample) => (
                  <div
                    key={sample.name}
                    className="rounded-xl bg-ink/[0.03] p-5"
                  >
                    <h4 className="mb-2 font-semibold">{sample.name}</h4>

                    <p className="text-base opacity-80">{sample.method}</p>
                  </div>
                ))}
              </div>

              <h4 className="mb-3 mt-8 font-semibold">Observe the following</h4>

              <ul className="list-disc space-y-2 pl-5 text-base">
                <li>How each preparation coats a spoon.</li>
                <li>Differences in gloss and opacity.</li>
                <li>Perceived richness and mouthfeel.</li>
                <li>How consistency changes during cooling.</li>
                <li>How each preparation carries the stock's flavor.</li>
              </ul>

              <p className="mt-6 text-sm opacity-60">
                This is a qualitative kitchen demonstration, not a controlled
                scientific comparison. The formulations differ in fat, protein,
                starch and total liquid content. Use pasteurized eggs and
                appropriate food-safe cooking procedures.
              </p>
            </div>
          </section>

          {/* SECTION 12 */}
          <section id="conclusion" className="scroll-mt-28 space-y-5">
            <h2 className="font-display text-3xl md:text-4xl">
              <span className="mr-3 text-gold">12.</span>
              The chef's perspective
            </h2>

            <p>
              Classical liaison is a specific culinary technique, but its
              underlying principles connect to a much larger field of food
              science.
            </p>

            <p>
              Protein coagulation, starch gelatinization and emulsification
              provide chefs with different tools for controlling the
              relationship between ingredients.
            </p>

            <p>
              Understanding these mechanisms allows a chef to move beyond
              memorized recipes and make informed decisions about texture,
              stability, temperature and flavor.
            </p>

            <blockquote className="my-8 border-l-2 border-gold pl-6 font-display text-2xl italic leading-relaxed">
              Thickening changes the consistency of a liquid. Binding changes
              the relationship between its ingredients.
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
              The Culinary Institute of America. <em>The Professional Chef.</em>
            </li>

            <li>
              Damodaran, Srinivasan, and Parkin, Kirk L., editors.{" "}
              <em>Fennema’s Food Chemistry.</em> 5th edition, CRC Press, 2017.
            </li>

            <li>
              This, Hervé.{" "}
              <em>Molecular Gastronomy: Exploring the Science of Flavor.</em>{" "}
              Columbia University Press, 2006.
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
