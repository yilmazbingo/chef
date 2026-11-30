import { serif } from "@/lib/fonts";
import { labArticles, labCategories } from "@/lib/flavorLab";

export default function LabStatistics() {
  const statistics = [
    {
      value: labArticles.length.toString().padStart(2, "0"),
      label: "Scientific Articles",
    },
    {
      value: labCategories
        .filter((category) => category !== "All")
        .length.toString()
        .padStart(2, "0"),
      label: "Fields of Study",
    },
    {
      value: "15+",
      label: "Years of Experience",
    },
  ];

  return (
    <div className="mx-auto mb-10 max-w-3xl">
      <div
        className="grid grid-cols-3 divide-x
          divide-[#C5A36B]/20 border-y
          border-[#C5A36B]/20 py-4 md:py-5"
      >
        {statistics.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center
              justify-center gap-2 px-2
              text-center md:px-6"
          >
            <span
              className={`${serif.className}
              text-3xl font-light leading-none
              lining-nums tabular-nums
              text-[#C5A36B] md:text-5xl`}
            >
              {stat.value}
            </span>

            <span
              className="text-[9px] uppercase
                leading-relaxed tracking-[0.12em]
                text-[#BEBAB1] md:text-[11px]
                md:tracking-[0.15em]"
            >
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
