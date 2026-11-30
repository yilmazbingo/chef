"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import type { LabArticle } from "@/lib/flavorLab";
import ArticleCard from "./ArticleCard";

interface ArticleCarouselProps {
  articles: LabArticle[];
}

export default function ArticleCarousel({ articles }: ArticleCarouselProps) {
  const carouselRef = useRef<HTMLDivElement>(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollButtons = useCallback(() => {
    const carousel = carouselRef.current;

    if (!carousel) return;

    const { scrollLeft, scrollWidth, clientWidth } = carousel;

    setCanScrollLeft(scrollLeft > 5);

    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 5);
  }, []);

  useEffect(() => {
    const carousel = carouselRef.current;

    if (!carousel) return;

    updateScrollButtons();

    carousel.addEventListener("scroll", updateScrollButtons, { passive: true });

    const observer = new ResizeObserver(updateScrollButtons);

    observer.observe(carousel);

    return () => {
      carousel.removeEventListener("scroll", updateScrollButtons);

      observer.disconnect();
    };
  }, [updateScrollButtons, articles.length]);

  const scroll = (direction: "left" | "right") => {
    const carousel = carouselRef.current;

    if (!carousel) return;

    const firstCard = carousel.children[0] as HTMLElement;

    if (!firstCard) return;

    const gap = parseFloat(getComputedStyle(carousel).columnGap) || 0;

    const scrollAmount = firstCard.offsetWidth + gap;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    carousel.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  };

  const buttonClass = `
    flex h-11 w-11 items-center justify-center
    rounded-full border border-[#C5A36B]/40
    text-[#C5A36B]
    transition-colors duration-300
    hover:border-[#C5A36B]
    hover:bg-[#C5A36B]
    hover:text-[#181916]
    disabled:cursor-not-allowed
    disabled:opacity-25
    disabled:hover:bg-transparent
    disabled:hover:text-[#C5A36B]
    focus-visible:outline
    focus-visible:outline-2
    focus-visible:outline-offset-4
    focus-visible:outline-[#C5A36B]
  `;

  return (
    <section aria-label="Selected Flavor Lab articles">
      {/* Carousel navigation */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p
            className="text-[10px] uppercase
              tracking-[0.2em] text-[#C5A36B]
              md:text-xs"
          >
            Selected Discoveries
          </p>

          <p className="mt-2 text-xs text-[#BEBAB1] md:hidden">
            Swipe to explore
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            aria-label="Previous article"
            aria-controls="flavor-lab-carousel"
            className={buttonClass}
          >
            <ArrowLeft size={18} />
          </button>

          <button
            type="button"
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            aria-label="Next article"
            aria-controls="flavor-lab-carousel"
            className={buttonClass}
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {/* Scrollable article container */}
      <div
        id="flavor-lab-carousel"
        ref={carouselRef}
        tabIndex={0}
        aria-label="Browse articles horizontally"
        className="
          flex items-stretch
          gap-5 md:gap-8
          overflow-x-auto
          snap-x snap-mandatory
          overscroll-x-contain
          pb-4
          [scrollbar-width:none]
          [&::-webkit-scrollbar]:hidden
          focus-visible:outline
          focus-visible:outline-1
          focus-visible:outline-[#C5A36B]
        "
      >
        {articles.map((article) => (
          <div
            key={article.slug}
            className="
              flex shrink-0 snap-start
              basis-[85%]
              md:basis-[calc((100%_-_2rem)/2)]
              lg:basis-[calc((100%_-_4rem)/3)]
            "
          >
            <ArticleCard article={article} />
          </div>
        ))}
      </div>
    </section>
  );
}
