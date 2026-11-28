
import { serif } from "@/lib/fonts";

export function ProteinDenaturationDiagram() {
  return (
    <figure className="my-12 overflow-hidden border border-[#A77B35]/30">
      <div className="bg-[#EAE2D4] px-6 py-6 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-[#A77B35]">
          Flavor Lab / Scientific Illustration
        </p>

        <h3
          className={`${serif.className} mt-3 text-3xl text-[#2B2622] md:text-4xl`}
        >
          The Transformation of Muscle Proteins
        </h3>
      </div>

      <div className="p-4 md:p-10">
        <svg
          viewBox="0 0 600 270"
          className="h-auto w-full"
          role="img"
          aria-label="Conceptual comparison of raw, cooked and overcooked shrimp muscle structures and moisture retention."
        >
          {/* Background panels */}

          {[10, 210, 410].map((x) => (
            <rect
              key={x}
              x={x}
              y="10"
              width="180"
              height="180"
              rx="4"
              fill="#EAE2D4"
              stroke="#A77B35"
              strokeOpacity="0.25"
            />
          ))}

          {/* Raw muscle proteins */}

          {[40, 75, 110, 145].map((y) => (
            <path
              key={y}
              d={`M30 ${y}
                  q16 -20 32 0
                  t32 0
                  t32 0
                  t32 0`}
              fill="none"
              stroke="#A77B35"
              strokeWidth="3"
              strokeLinecap="round"
            />
          ))}

          {/* Properly cooked muscle */}

          {[55, 80, 105, 130].map((y) => (
            <path
              key={y}
              d={`M230 ${y}
                  q30 -8 60 0
                  t60 0`}
              fill="none"
              stroke="#A77B35"
              strokeWidth="3"
              strokeLinecap="round"
            />
          ))}

          {/* Overcooked muscle */}

          {[75, 86, 97, 108, 119, 130].map((y) => (
            <path
              key={y}
              d={`M445 ${y} Q500 ${y - 3} 555 ${y}`}
              fill="none"
              stroke="#A77B35"
              strokeWidth="4"
              strokeLinecap="round"
            />
          ))}

          {/* Water retained in raw muscle */}

          {[
            [35, 60],
            [80, 45],
            [140, 65],
            [60, 100],
            [115, 95],
            [155, 120],
            [40, 155],
            [100, 165],
            [150, 155],
          ].map(([x, y], index) => (
            <circle
              key={`raw-${index}`}
              cx={x}
              cy={y}
              r="5"
              fill="#79AFC1"
            />
          ))}

          {/* Water retained after cooking */}

          {[
            [245, 40],
            [290, 65],
            [350, 95],
            [250, 120],
            [315, 145],
            [360, 160],
          ].map(([x, y], index) => (
            <circle
              key={`cooked-${index}`}
              cx={x}
              cy={y}
              r="5"
              fill="#79AFC1"
            />
          ))}

          {/* Water expelled from contracted muscle */}

          {[
            [435, 40],
            [480, 30],
            [550, 40],
            [425, 155],
            [470, 165],
            [550, 170],
            [575, 145],
          ].map(([x, y], index) => (
            <circle
              key={`overcooked-${index}`}
              cx={x}
              cy={y}
              r="5"
              fill="#79AFC1"
            />
          ))}

          {/* Labels */}

          <text
            x="100"
            y="218"
            textAnchor="middle"
            fontSize="17"
            fill="#2B2622"
          >
            Raw
          </text>

          <text
            x="300"
            y="218"
            textAnchor="middle"
            fontSize="17"
            fill="#2B2622"
          >
            Cooked
          </text>

          <text
            x="500"
            y="218"
            textAnchor="middle"
            fontSize="17"
            fill="#2B2622"
          >
            Overcooked
          </text>

          <text
            x="100"
            y="240"
            textAnchor="middle"
            fontSize="12"
            fill="#625C54"
          >
            Hydrated muscle
          </text>

          <text
            x="300"
            y="240"
            textAnchor="middle"
            fontSize="12"
            fill="#625C54"
          >
            Protein transformation
          </text>

          <text
            x="500"
            y="240"
            textAnchor="middle"
            fontSize="12"
            fill="#625C54"
          >
            Contraction and water loss
          </text>
        </svg>

        <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <span className="h-[3px] w-7 bg-[#A77B35]" />
            Muscle protein structure
          </div>

          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#79AFC1]" />
            Water
          </div>
        </div>
      </div>

      <figcaption className="border-t border-[#A77B35]/20 px-6 py-5 text-center text-xs leading-relaxed">
        Figure 1. Simplified conceptual illustration of
        heat-induced changes in shrimp muscle structure.
        Protein arrangements and water distribution are
        illustrative and are not drawn to scale.
      </figcaption>
    </figure>
  );
}

export function ShrimpCookingGraph() {
  return (
    <figure className="my-12 overflow-hidden border border-[#A77B35]/30">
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
          Moisture retention versus muscle firmness
        </p>
      </div>

      <div className="px-4 py-8 md:px-10 md:py-12">
        <svg
          viewBox="0 0 600 370"
          className="h-auto w-full"
          role="img"
          aria-label="Conceptual graph showing decreasing moisture retention and increasing firmness as shrimp cooking progresses."
        >
          {/* Illustrative tender cooking window */}

          <rect
            x="240"
            y="35"
            width="105"
            height="245"
            fill="#527C58"
            fillOpacity="0.09"
          />

          <text
            x="292"
            y="23"
            textAnchor="middle"
            fontSize="12"
            fill="#527C58"
          >
            Tender cooking window
          </text>

          {/* Grid lines */}

          {[40, 100, 160, 220, 280].map((y) => (
            <line
              key={y}
              x1="65"
              y1={y}
              x2="570"
              y2={y}
              stroke="#A77B35"
              strokeOpacity="0.18"
              strokeDasharray="5 5"
            />
          ))}

          {/* Axes */}

          <path
            d="M65 30 V280 H570"
            fill="none"
            stroke="#625C54"
            strokeWidth="1.5"
          />

          {/* Moisture retention */}

          <path
            d="M65 50
               C150 52 220 65 290 110
               S470 220 570 255"
            fill="none"
            stroke="#527C58"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Muscle firmness */}

          <path
            d="M65 255
               C150 250 220 205 290 145
               S470 60 570 45"
            fill="none"
            stroke="#A77B35"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          <text
            x="560"
            y="30"
            textAnchor="end"
            fontSize="14"
            fill="#A77B35"
          >
            Muscle firmness
          </text>

          <text
            x="560"
            y="238"
            textAnchor="end"
            fontSize="14"
            fill="#527C58"
          >
            Moisture retention
          </text>

          <text
            x="22"
            y="155"
            transform="rotate(-90 22 155)"
            textAnchor="middle"
            fontSize="14"
            fill="#625C54"
          >
            Relative level
          </text>

          <text x="65" y="305" fontSize="13" fill="#625C54">
            Raw
          </text>

          <text
            x="292"
            y="305"
            textAnchor="middle"
            fontSize="13"
            fill="#625C54"
          >
            Cooked
          </text>

          <text
            x="570"
            y="305"
            textAnchor="end"
            fontSize="13"
            fill="#625C54"
          >
            Overcooked
          </text>

          <text
            x="317"
            y="345"
            textAnchor="middle"
            fontSize="15"
            fill="#2B2622"
          >
            Cooking progression
          </text>
        </svg>

        <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm">
          <div className="flex items-center gap-3">
            <span className="h-[3px] w-8 bg-[#527C58]" />
            Moisture retention
          </div>

          <div className="flex items-center gap-3">
            <span className="h-[3px] w-8 bg-[#A77B35]" />
            Muscle firmness
          </div>
        </div>
      </div>

      <figcaption className="border-t border-[#A77B35]/20 px-6 py-5 text-center text-xs leading-relaxed">
        Figure 2. Conceptual illustration of moisture
        retention and muscle firmness during cooking.
        The curves and tender cooking window are not
        experimentally measured data or food-safety
        indicators. Actual behavior varies with shrimp
        size, species, preparation and cooking conditions.
      </figcaption>
    </figure>
  );
}
