"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { ArrowUpRight, Clock, FlaskConical } from "lucide-react";

import { serif, script } from "@/lib/fonts";
import { labArticles, labCategories } from "@/lib/flavorLab";

type Filter = (typeof labCategories)[number];

export default function LabJournal() {
  const [activeCategory, setActiveCategory] = useState<Filter>("All");

  // Connect the six foundation cards to journal filters.
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;

      if (!hash.startsWith("#lab-journal-")) return;

      const category = labCategories.find(
        (item) => `#lab-journal-${item.toLowerCase()}` === hash,
      );

      if (category) {
        setActiveCategory(category);

        document
          .getElementById("lab-journal")
          ?.scrollIntoView({ behavior: "smooth" });
      }
    };

    handleHashChange();

    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const filteredArticles =
    activeCategory === "All"
      ? labArticles
      : labArticles.filter((article) => article.category === activeCategory);

  return (
    <section
      id="lab-journal"
      className="scroll-mt-20 bg-[#F4EFE5] px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-6 flex items-center justify-center gap-5">
            <span className="h-px w-16 bg-[#A77B35]" />

            <FlaskConical
              size={28}
              strokeWidth={1.3}
              className="text-[#A77B35]"
            />

            <span className="h-px w-16 bg-[#A77B35]" />
          </div>

          <p className="mb-5 text-xs uppercase tracking-[0.25em] text-[#A77B35]">
            Knowledge Through Curiosity
          </p>

          <h2
            className={`${serif.className} text-5xl font-medium text-[#2B2622] md:text-7xl`}
          >
            The Lab{" "}
            <span className={`${script.className} text-[#A77B35]`}>
              Journal.
            </span>
          </h2>

          <p className="mt-5 text-base text-[#625C54]">
            Experiments, discoveries and lessons from the kitchen.
          </p>
        </div>

        {/* Category filters */}
        <div className="mb-14 flex flex-wrap justify-center gap-3">
          {labCategories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => {
                setActiveCategory(category);

                window.history.replaceState(
                  null,
                  "",
                  `#lab-journal-${category.toLowerCase()}`,
                );
              }}
              className={`border px-5 py-3 text-xs uppercase tracking-[0.1em] transition-all duration-300 ${
                activeCategory === category
                  ? "border-[#A77B35] bg-[#A77B35] text-white"
                  : "border-[#A77B35]/25 text-[#625C54] hover:border-[#A77B35] hover:text-[#A77B35]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Article grid */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => (
            <Link
              key={article.slug}
              href={`/flavor-lab/${article.slug}`}
              className="group flex h-full flex-col"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center bg-[#F4EFE5] text-[#2B2622] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <ArrowUpRight size={18} />
                </div>
              </div>

              {/* Category */}
              <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-[#A77B35]">
                {article.categoryLabel}
              </p>

              {/* Article title */}
              <h3
                className={`${serif.className} mt-3 text-3xl font-medium text-[#2B2622] transition-colors group-hover:text-[#A77B35]`}
              >
                {article.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-sm leading-relaxed text-[#625C54] flex-1">
                {article.description}
              </p>

              {/* Footer */}
              <div className="mt-5 flex items-center justify-between border-t border-[#A77B35]/20 pt-4">
                <div className="flex items-center gap-2 text-xs text-[#625C54]">
                  <Clock size={14} className="text-[#A77B35]" />

                  {article.readTime}
                </div>

                <div className="flex items-center gap-2 text-xs text-[#A77B35]">
                  Read the science
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Empty category */}
        {filteredArticles.length === 0 && (
          <div className="py-16 text-center">
            <FlaskConical
              size={40}
              strokeWidth={1.2}
              className="mx-auto mb-5 text-[#A77B35]"
            />

            <h3 className={`${serif.className} text-3xl text-[#2B2622]`}>
              More discoveries are coming.
            </h3>

            <p className="mt-4 text-sm text-[#625C54]">
              New articles in this category will appear here.
            </p>

            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                window.history.replaceState(null, "", "#lab-journal-all");
              }}
              className="mt-6 text-sm text-[#A77B35] underline underline-offset-4"
            >
              View all articles
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
