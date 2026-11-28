import {
  FlaskConical,
  Thermometer,
  Leaf,
  Droplets,
  Microscope,
  ChefHat,
  ArrowUpRight,
} from "lucide-react";

import { serif, script } from "@/lib/fonts";

const categories = [
  {
    icon: FlaskConical,
    title: "Culinary Chemistry",
    description: "Browning, acidity, fermentation and chemical reactions.",
    filter: "Chemistry",
  },
  {
    icon: Thermometer,
    title: "Heat & Temperature",
    description: "Heat transfer, cooking methods and temperature control.",
    filter: "Temperature",
  },
  {
    icon: Leaf,
    title: "Flavor & Aroma",
    description: "Herbs, spices, aromatic compounds and flavor pairing.",
    filter: "Aroma",
  },
  {
    icon: Droplets,
    title: "Texture & Structure",
    description: "Proteins, collagen, emulsions and moisture.",
    filter: "Texture",
  },
  {
    icon: Microscope,
    title: "Ingredient Science",
    description: "Understanding the properties of everyday ingredients.",
    filter: "Ingredients",
  },
  {
    icon: ChefHat,
    title: "The Chef's Technique",
    description: "Turning scientific principles into practical kitchen skills.",
    filter: "Technique",
  },
];

export default function LabCategories() {
  return (
    <section
      id="lab-foundations"
      className="scroll-mt-20 bg-[#F4EFE5] px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#A77B35]">
            The Foundations
          </p>

          <h2
            className={`${serif.className} text-5xl font-medium leading-tight text-[#2B2622] md:text-7xl`}
          >
            The science behind
            <span className={`${script.className} block text-[#A77B35]`}>
              every bite.
            </span>
          </h2>

          <p className="mt-5 text-base text-[#625C54]">
            Six perspectives. Endless discoveries.
          </p>
        </div>

        {/* Category cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <a
                key={category.title}
                href={`#lab-journal-${category.filter.toLowerCase()}`}
                className="group flex flex-col items-center border border-[#A77B35]/25 px-8 py-12 text-center transition-all duration-500 hover:-translate-y-1 hover:border-[#A77B35] hover:bg-white/40"
              >
                <Icon
                  size={40}
                  strokeWidth={1.2}
                  className="mb-6 text-[#A77B35]"
                />

                <h3
                  className={`${serif.className} text-3xl font-medium text-[#2B2622]`}
                >
                  {category.title}
                </h3>

                <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#625C54]">
                  {category.description}
                </p>

                <ArrowUpRight
                  size={18}
                  className="mt-6 text-[#A77B35] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
