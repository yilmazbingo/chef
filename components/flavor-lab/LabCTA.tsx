import Link from "next/link";
import { UtensilsCrossed, ArrowUpRight } from "lucide-react";
import { serif, script } from "@/lib/fonts";

export default function LabCTA() {
  return (
    <section className="bg-[#181916] px-6 py-24 md:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <div className="mb-7 flex items-center justify-center gap-5">
          <span className="h-px w-16 bg-[#C5A36B]" />

          <UtensilsCrossed
            size={32}
            strokeWidth={1.3}
            className="text-[#C5A36B]"
          />

          <span className="h-px w-16 bg-[#C5A36B]" />
        </div>

        <p className="mb-6 text-xs uppercase tracking-[0.3em] text-[#C5A36B]">
          From Theory to Table
        </p>

        <h2
          className={`${serif.className} text-6xl font-medium leading-tight text-[#F4EFE5] md:text-8xl`}
        >
          Science you can
          <span className={`${script.className} block text-[#C5A36B]`}>
            taste.
          </span>
        </h2>

        <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-[#BEBAB1]">
          Every principle explored in the Flavor Lab finds its way into our
          culinary experiences. Discover what happens when knowledge, creativity
          and hospitality come together at your table.
        </p>

        <Link
          href="/#inquiry"
          className="group mt-10 inline-flex items-center gap-4 bg-[#C5A36B] px-8 py-5 text-xs font-medium uppercase tracking-[0.15em] text-[#181916] transition-colors hover:bg-[#D5BC89]"
        >
          Design Your Experience
          <ArrowUpRight
            size={17}
            className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </section>
  );
}
