import Link from "next/link";
import { FlaskConical, ArrowUpRight } from "lucide-react";

import { serif, script } from "@/lib/fonts";
import { labArticles } from "@/lib/flavorLab";

import LabStatistics from "@/components/flavor-lab/LabStatistics";
import ArticleCarousel from "@/components/flavor-lab/ArticleCarousel";

export default function FlavorLab() {
  const selectedArticles = labArticles.filter((article) => article.homepage);

  const homepageArticles =
    selectedArticles.length > 0 ? selectedArticles : labArticles.slice(0, 6);

  return (
    <section
      id="flavor-lab"
      className="bg-[#181916] px-6 py-24
        md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <div className="mb-6 flex items-center justify-center gap-5">
            <span className="h-px w-16 bg-[#A77B35] md:w-24" />

            <FlaskConical
              size={28}
              strokeWidth={1.3}
              className="text-[#C5A36B]"
            />

            <span className="h-px w-16 bg-[#A77B35] md:w-24" />
          </div>

          <p
            className="mb-6 text-xs uppercase
              tracking-[0.3em] text-[#C5A36B]"
          >
            Inside the Flavor Lab
          </p>

          <h2
            className={`${serif.className}
              text-5xl leading-tight
              text-[#F4EFE5] md:text-7xl`}
          >
            Where science meets
            <br />
            <span
              className={`${script.className}
                text-[#C5A36B]`}
            >
              the art of cooking.
            </span>
          </h2>

          <p
            className="mx-auto mt-6 max-w-xl
              text-base leading-relaxed text-[#BEBAB1]"
          >
            Behind every extraordinary dish lies a world of chemistry, technique
            and curiosity. Discover the science that transforms ingredients into
            experiences.
          </p>
        </div>

        {/* Dynamic statistics */}
        <LabStatistics />

        {/* Article carousel */}
        <ArticleCarousel articles={homepageArticles} />

        {/* Divider */}
        <div className="mt-10 h-px bg-[#C5A36B]/20" />

        {/* Explore the Flavor Lab */}
        <div className="mt-10 text-center">
          <Link
            href="/flavor-lab"
            className="group inline-flex items-center
              justify-center gap-4
              border border-[#A77B35]
              px-7 py-4 text-xs uppercase
              tracking-[0.15em] text-[#F4EFE5]
              transition-colors duration-300
              hover:bg-[#A77B35] hover:text-white"
          >
            <FlaskConical
              size={18}
              strokeWidth={1.4}
              className="text-[#C5A36B]
                group-hover:text-white"
            />
            Explore all {labArticles.length} articles
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300
                group-hover:-translate-y-1
                group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
