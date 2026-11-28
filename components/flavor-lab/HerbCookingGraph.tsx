import { serif } from "@/lib/fonts";

export default function HerbCookingGraph() {
  return (
    <figure className="my-12 overflow-hidden border border-[#A77B35]/30">
      {/* Graph heading */}
      <div className="bg-[#EAE2D4] px-6 py-6 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-[#A77B35]">
          Flavor Lab / Scientific Illustration
        </p>

        <h3
          className={`${serif.className} mt-3 text-3xl text-[#2B2622] md:text-4xl`}
        >
          The Effect of Prolonged Cooking
        </h3>

        <p className="mt-3 text-sm text-[#625C54]">
          Flavor extraction vs. fresh aroma retention
        </p>
      </div>

      {/* Graph */}
      <div className="px-4 py-8 md:px-10 md:py-12">
        <svg
          viewBox="0 0 600 360"
          className="h-auto w-full"
          role="img"
          aria-labelledby="herb-graph-title herb-graph-desc"
        >
          <title id="herb-graph-title">
            The effect of prolonged cooking on herbs
          </title>

          <desc id="herb-graph-desc">
            A conceptual graph showing flavor extraction increasing and
            approaching a plateau while fresh aroma retention decreases over
            cooking time.
          </desc>

          {/* Horizontal grid lines */}
          {[40, 100, 160, 220, 280].map((y) => (
            <line
              key={y}
              x1="65"
              y1={y}
              x2="570"
              y2={y}
              stroke="#A77B35"
              strokeOpacity="0.15"
              strokeDasharray="5 5"
            />
          ))}

          {/* Y-axis */}
          <line
            x1="65"
            y1="25"
            x2="65"
            y2="280"
            stroke="#625C54"
            strokeWidth="1.5"
          />

          {/* X-axis */}
          <line
            x1="65"
            y1="280"
            x2="570"
            y2="280"
            stroke="#625C54"
            strokeWidth="1.5"
          />

          {/* Flavor extraction curve */}
          <path
            d="M65 270
               C130 175, 180 105, 280 80
               S460 60, 570 60"
            fill="none"
            stroke="#A77B35"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Fresh aroma retention curve */}
          <path
            d="M65 45
               C155 48, 220 100, 310 165
               S460 250, 570 265"
            fill="none"
            stroke="#527C58"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Flavor extraction label */}
          <text
            x="560"
            y="43"
            textAnchor="end"
            fill="#A77B35"
            fontSize="15"
            fontWeight="500"
          >
            Flavor extraction
          </text>

          {/* Aroma retention label */}
          <text
            x="560"
            y="222"
            textAnchor="end"
            fill="#527C58"
            fontSize="15"
            fontWeight="500"
          >
            Fresh aroma retention
          </text>

          {/* Y-axis label */}
          <text
            x="22"
            y="155"
            transform="rotate(-90 22 155)"
            textAnchor="middle"
            fill="#625C54"
            fontSize="14"
          >
            Relative level
          </text>

          {/* Cooking stages */}
          <text x="65" y="305" fill="#625C54" fontSize="13">
            Beginning
          </text>

          <text
            x="317"
            y="305"
            textAnchor="middle"
            fill="#625C54"
            fontSize="13"
          >
            During cooking
          </text>

          <text x="570" y="305" textAnchor="end" fill="#625C54" fontSize="13">
            Prolonged
          </text>

          {/* X-axis label */}
          <text
            x="317"
            y="340"
            textAnchor="middle"
            fill="#2B2622"
            fontSize="15"
            fontWeight="500"
          >
            Cooking time
          </text>
        </svg>

        {/* Legend */}
        <div className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-4">
          <div className="flex items-center gap-3">
            <span className="h-[3px] w-8 bg-[#A77B35]" />

            <span className="text-xs text-[#625C54] md:text-sm">
              Flavor extraction
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="h-[3px] w-8 bg-[#527C58]" />

            <span className="text-xs text-[#625C54] md:text-sm">
              Fresh aroma retention
            </span>
          </div>
        </div>
      </div>

      {/* Scientific disclaimer */}
      <figcaption className="border-t border-[#A77B35]/20 px-6 py-5 text-center text-xs leading-relaxed text-[#625C54]">
        Figure 2. Conceptual illustration of flavor extraction and fresh aroma
        retention during cooking. The curves are illustrative, not
        experimentally measured data. Actual behavior varies depending on the
        herb, temperature, cooking medium and aromatic compound.
      </figcaption>
    </figure>
  );
}
