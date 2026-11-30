import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { serif } from "@/lib/fonts";
import type { LabArticle } from "@/lib/flavorLab";

interface ArticleCardProps {
  article: LabArticle;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Link
      href={`/flavor-lab/${article.slug}`}
      className="group flex h-full flex-col"
    >
      {/* Article image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={article.image}
          alt={article.title}
          fill
          sizes="(max-width: 767px) 85vw,
                 (max-width: 1023px) 50vw,
                 33vw"
          className="object-cover transition-transform
            duration-700 group-hover:scale-105"
        />

        <div
          className="absolute inset-0 bg-black/10
            transition-colors duration-500
            group-hover:bg-black/0"
        />

        <div
          className="absolute right-4 top-4
            flex h-10 w-10 items-center justify-center
            border border-white/30 bg-black/30
            text-white opacity-0 backdrop-blur-sm
            transition-all duration-300
            group-hover:opacity-100
            group-focus-visible:opacity-100"
        >
          <ArrowUpRight size={18} />
        </div>
      </div>

      {/* Article content */}
      <div className="flex flex-1 flex-col pt-6">
        <p
          className="mb-3 text-[11px] uppercase
            tracking-[0.2em] text-[#C5A36B]"
        >
          {article.categoryLabel}
        </p>

        <h3
          className={`${serif.className}
            mb-3 text-3xl leading-tight
            text-[#F4EFE5]`}
        >
          {article.title}
        </h3>

        <p
          className="mb-5 text-sm leading-relaxed
            text-[#BEBAB1]"
        >
          {article.description}
        </p>

        <span
          className="mt-auto inline-flex items-center
            gap-2 text-sm text-[#C5A36B]"
        >
          Read the science
          <ArrowUpRight
            size={14}
            className="transition-transform duration-300
              group-hover:-translate-y-1
              group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}
