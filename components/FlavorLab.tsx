import Image from "next/image";
import Link from "next/link";
import { FlaskConical, ArrowUpRight } from "lucide-react";
import { serif, script } from "@/lib/fonts";
import LabStatistics from "@/components/flavor-lab/LabStatistics";
const articles = [
  {
    title: "The Maillard Reaction",
    category: "The Chemistry of Flavor",
    description:
      "Why browning creates some of the most complex flavors in cooking.",
    image: "/images/flavor-lab/maillard.jpg",
    slug: "maillard-reaction",
  },
  {
    title: "Timing Is Everything",
    category: "The Science of Aroma",
    description:
      "How heat and timing influence the aromatic compounds in fresh herbs.",
    image: "/images/flavor-lab/herbs.jpg",
    slug: "science-of-herbs",
  },
  {
    title: "The Art of Emulsion",
    category: "Texture & Technique",
    description:
      "How ingredients that naturally separate come together in silky sauces.",
    image: "/images/flavor-lab/emulsion.jpg",
    slug: "art-of-emulsion",
  },
];

export default function FlavorLab() {
  return (
    <section
      id="flavor-lab"
      className="bg-[#181916] px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          {/* Decorative icon */}
          <div className="mb-6 flex items-center justify-center gap-5">
            <span className="h-px w-16 bg-[#A77B35] md:w-24" />

            <FlaskConical
              size={30}
              strokeWidth={1.3}
              className="text-[#C5A36B]"
            />

            <span className="h-px w-16 bg-[#A77B35] md:w-24" />
          </div>

          {/* Section label */}
          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-[#C5A36B]">
            Inside the Flavor Lab
          </p>

          {/* Main title */}
          <h2
            className={`${serif.className} text-5xl font-medium leading-tight text-[#F4EFE5] md:text-7xl`}
          >
            Where science meets
            <br />
            <span className={`${script.className} text-[#C5A36B]`}>
              the art of cooking.
            </span>
          </h2>

          {/* Introduction */}
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#BEBAB1]">
            Behind every extraordinary dish lies a world of chemistry, technique
            and curiosity. Discover the science that transforms ingredients into
            experiences.
          </p>
        </div>
        <LabStatistics />
        {/* Article cards */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/flavor-lab/${article.slug}`}
              className="group block"
            >
              {/* Article photograph */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Image overlay */}
                <div className="absolute inset-0 bg-black/10 transition-colors duration-300 group-hover:bg-black/0" />

                {/* Corner arrow */}
                <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center border border-white/40 bg-black/20 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <ArrowUpRight size={18} />
                </div>
              </div>

              {/* Article information */}
              <div className="mt-6">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#C5A36B]">
                  {article.category}
                </p>

                <h3
                  className={`${serif.className} mt-3 text-3xl font-medium text-[#F4EFE5] transition-colors duration-300 group-hover:text-[#C5A36B]`}
                >
                  {article.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#BEBAB1]">
                  {article.description}
                </p>

                {/* Article link */}
                <div className="mt-5 flex items-center gap-2 text-sm text-[#C5A36B]">
                  <span>Read the science</span>

                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Divider */}
        <div className="mt-16 h-px bg-[#C5A36B]/20" />

        {/* Explore button */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/flavor-lab"
            className="group inline-flex items-center justify-center gap-4 border border-[#A77B35] px-8 py-4 text-xs uppercase tracking-[0.15em] text-[#F4EFE5] transition-all duration-300 hover:bg-[#A77B35] hover:text-white"
          >
            <FlaskConical
              size={20}
              strokeWidth={1.5}
              className="text-[#C5A36B] group-hover:text-white"
            />
            Explore the Flavor Lab
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
