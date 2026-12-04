import Image from "next/image";
import Link from "next/link";
import { Clock, ArrowUpRight } from "lucide-react";

import { serif } from "@/lib/fonts";
import { labArticles } from "@/lib/flavorLab";

export default function FeaturedExperiment() {
  const article = labArticles.find((item) => item.featured);

  if (!article) return null;

  const featured = article.featuredContent;

  return (
    <section className="bg-[#181916]">
      <div className="grid items-stretch lg:grid-cols-2">
        {/* Featured image */}
        <div className="relative min-h-[350px] overflow-hidden lg:min-h-[620px]">
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Featured content */}
        <div className="flex items-center px-8 py-20 md:px-16 lg:px-24">
          <div className="max-w-xl">
            <p className="mb-6 text-xs uppercase tracking-[0.25em] text-[#C5A36B]">
              Featured Experiment
              {featured?.number && ` / ${featured.number}`}
            </p>

            <h2
              className={`${serif.className} text-5xl font-medium leading-tight text-[#F4EFE5] md:text-6xl`}
            >
              {featured?.headline ?? article.title}

              {featured?.subtitle && (
                <span className="block italic">{featured.subtitle}</span>
              )}
            </h2>

            <p className="mt-7 text-base leading-relaxed text-[#BEBAB1]">
              {featured?.description ?? article.description}
            </p>

            <div className="my-8 h-px bg-[#C5A36B]/20" />

            <div className="flex items-center gap-3 text-sm text-[#BEBAB1]">
              <Clock size={17} strokeWidth={1.5} className="text-[#C5A36B]" />

              {article.readTime}
            </div>

            <Link
              href={`/flavor-lab/${article.slug}`}
              className="group mt-8 inline-flex items-center gap-4 border border-[#C5A36B]/70 px-7 py-4 text-xs uppercase tracking-[0.15em] text-[#F4EFE5] transition-colors hover:bg-[#A77B35]"
            >
              Explore the Experiment
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
