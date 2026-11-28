import Image from "next/image";
import Link from "next/link";
import { FlaskConical, ArrowDown, ArrowLeft } from "lucide-react";
import { serif, script } from "@/lib/fonts";

export default function LabHero() {
  return (
    <section className="relative flex min-h-[85svh] items-center justify-center overflow-hidden bg-[#181916] px-6 py-28">
      {/* Background */}
      <Image
        src="/images/flavor-lab/hero.jpg"
        alt="Ingredients and tools in a culinary kitchen"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/65" />

      <div className="absolute inset-0 bg-gradient-to-t from-[#181916] via-transparent to-black/20" />

      {/* Back to homepage */}
      <Link
        href="/"
        className="absolute left-6 top-8 z-10 inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-white/70 transition-colors hover:text-[#C5A36B] md:left-12"
      >
        <ArrowLeft size={15} />
        Back to home
      </Link>

      {/* Hero content */}
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <div className="mb-8 flex items-center justify-center gap-5">
          <span className="h-px w-16 bg-[#C5A36B]" />

          <FlaskConical
            size={36}
            strokeWidth={1.2}
            className="text-[#C5A36B]"
          />

          <span className="h-px w-16 bg-[#C5A36B]" />
        </div>

        <p className="mb-6 text-xs uppercase tracking-[0.3em] text-[#C5A36B]">
          Curiosity · Precision · Creativity
        </p>

        <h1
          className={`${serif.className} text-6xl font-medium leading-[1.1] text-[#F4EFE5] md:text-8xl`}
        >
          Beyond the Recipe.
          <span className={`${script.className} mt-3 block text-[#C5A36B]`}>
            Discover the why.
          </span>
        </h1>

        <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
          An exploration of the chemistry, physics and artistry behind food.
          Because understanding why we cook is just as important as knowing how.
        </p>

        <a
          href="#lab-foundations"
          className="group mt-10 inline-flex items-center gap-4 border border-[#C5A36B] px-8 py-4 text-xs uppercase tracking-[0.15em] text-[#F4EFE5] transition-colors hover:bg-[#A77B35]"
        >
          Begin Exploring
          <ArrowDown
            size={17}
            className="transition-transform group-hover:translate-y-1"
          />
        </a>
      </div>
    </section>
  );
}
