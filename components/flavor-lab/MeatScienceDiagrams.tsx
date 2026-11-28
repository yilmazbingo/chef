import { serif } from "@/lib/fonts";
import type { ReactNode } from "react";

function ScienceFigure({
  title,
  subtitle,
  caption,
  children,
}: {
  title: string;
  subtitle?: string;
  caption: string;
  children: ReactNode;
}) {
  return (
    <figure className="my-12 overflow-hidden border border-[#A77B35]/30">
      <div className="bg-[#EAE2D4] px-6 py-7 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-[#A77B35]">
          Flavor Lab / Scientific Illustration
        </p>

        <h3
          className={`${serif.className} mt-3 text-3xl text-[#2B2622] md:text-4xl`}
        >
          {title}
        </h3>

        {subtitle && <p className="mt-3 text-sm text-[#625C54]">{subtitle}</p>}
      </div>

      <div className="p-5 md:p-10">{children}</div>

      <figcaption className="border-t border-[#A77B35]/20 px-6 py-5 text-center text-xs leading-relaxed text-[#625C54]">
        {caption}
      </figcaption>
    </figure>
  );
}

export function CollagenTransformationDiagram() {
  return (
    <ScienceFigure
      title="From Collagen to Gelatin"
      subtitle="The transformation of connective tissue"
      caption="Figure 1. Simplified illustration of collagen denaturation and solubilization during prolonged cooking. Molecular structures are conceptual and not drawn to scale."
    >
      <svg
        viewBox="0 0 600 280"
        className="h-auto w-full"
        role="img"
        aria-label="Three stages of collagen transformation: native collagen, denaturation and gelatin formation."
      >
        {[10, 210, 410].map((x) => (
          <rect
            key={x}
            x={x}
            y="10"
            width="180"
            height="185"
            rx="4"
            fill="#EAE2D4"
            stroke="#A77B35"
            strokeOpacity="0.25"
          />
        ))}

        {/* Native collagen triple helix */}

        {[0, 1, 2].map((i) => (
          <path
            key={i}
            d={`M30 ${65 + i * 12}
                C50 ${20 + i * 12}
                65 ${110 + i * 12}
                85 ${65 + i * 12}
                S120 ${20 + i * 12}
                140 ${65 + i * 12}
                S165 ${110 + i * 12}
                175 ${65 + i * 12}`}
            fill="none"
            stroke={["#A77B35", "#B9895E", "#80613C"][i]}
            strokeWidth="4"
            strokeLinecap="round"
          />
        ))}

        {/* Denatured collagen */}

        {[
          "M230 35 Q265 90 300 45 T375 80",
          "M230 85 Q270 130 310 85 T375 130",
          "M230 145 Q265 100 300 145 T375 160",
        ].map((d, i) => (
          <path
            key={i}
            d={d}
            stroke="#A77B35"
            strokeWidth="3.5"
            fill="none"
            strokeLinecap="round"
          />
        ))}

        {/* Solubilized gelatin chains */}

        {[
          "M430 30 Q470 110 510 45 T575 90",
          "M430 100 Q470 35 510 115 T575 65",
          "M440 165 Q470 95 510 150 T575 135",
        ].map((d, i) => (
          <path
            key={i}
            d={d}
            stroke="#A77B35"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
        ))}

        {/* Water molecules */}

        {[
          [440, 60],
          [480, 30],
          [550, 40],
          [460, 140],
          [530, 165],
          [575, 110],
          [520, 80],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="5" fill="#79AFC1" />
        ))}

        {[
          [100, "Native Collagen", "Organized triple helix"],
          [300, "Denaturation", "Structural disruption"],
          [500, "Gelatin", "Solubilized protein chains"],
        ].map(([x, title, subtitle]) => (
          <g key={title}>
            <text
              x={x}
              y="225"
              textAnchor="middle"
              fontSize="17"
              fill="#2B2622"
            >
              {title}
            </text>

            <text
              x={x}
              y="248"
              textAnchor="middle"
              fontSize="12"
              fill="#625C54"
            >
              {subtitle}
            </text>
          </g>
        ))}
      </svg>

      <div className="mt-5 flex flex-wrap justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <span className="h-[3px] w-7 bg-[#A77B35]" />
          Protein chains
        </div>

        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#79AFC1]" />
          Water
        </div>
      </div>
    </ScienceFigure>
  );
}

export function MeatCookingGraph() {
  return (
    <ScienceFigure
      title="Two Competing Transformations"
      subtitle="Muscle contraction, moisture loss and collagen solubilization"
      caption="Figure 2. Conceptual trends during prolonged cooking of collagen-rich meat. These curves are illustrative, not measured data. Actual behavior depends on the cut, temperature, cooking medium and duration."
    >
      <svg
        viewBox="0 0 600 360"
        className="h-auto w-full"
        role="img"
        aria-label="Graph illustrating increasing muscle fiber firmness, increasing collagen solubilization and decreasing muscle moisture retention during prolonged cooking."
      >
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

        {/* Muscle fiber firming */}

        <path
          d="M65 260
             C140 130 200 65 300 50
             S470 40 570 40"
          fill="none"
          stroke="#AD6651"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Collagen solubilization */}

        <path
          d="M65 270
             C160 270 220 250 300 180
             S470 65 570 55"
          fill="none"
          stroke="#A77B35"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Moisture retention */}

        <path
          d="M65 45
             C140 60 220 115 300 165
             S470 220 570 235"
          fill="none"
          stroke="#527C58"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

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
          Beginning
        </text>

        <text x="315" y="305" textAnchor="middle" fontSize="13" fill="#625C54">
          During cooking
        </text>

        <text x="570" y="305" textAnchor="end" fontSize="13" fill="#625C54">
          Prolonged
        </text>

        <text x="315" y="340" textAnchor="middle" fontSize="15" fill="#2B2622">
          Cooking duration
        </text>
      </svg>

      <div className="mt-5 flex flex-wrap justify-center gap-5 text-sm">
        {[
          ["#AD6651", "Muscle fiber firming"],
          ["#A77B35", "Collagen solubilization"],
          ["#527C58", "Muscle moisture retention"],
        ].map(([color, label]) => (
          <div key={label} className="flex items-center gap-2">
            <span className="h-[3px] w-7" style={{ backgroundColor: color }} />
            {label}
          </div>
        ))}
      </div>
    </ScienceFigure>
  );
}

export function MeatGrainDiagram() {
  return (
    <ScienceFigure
      title="Understanding the Grain"
      subtitle="How cutting direction influences perceived tenderness"
      caption="Figure 3. Cutting across the grain shortens muscle fibers within each bite, reducing the amount of chewing required. This changes perceived tenderness rather than chemically transforming the proteins."
    >
      <svg
        viewBox="0 0 600 280"
        className="h-auto w-full"
        role="img"
        aria-label="Comparison of meat sliced parallel and perpendicular to its muscle fibers."
      >
        {[20, 320].map((x) => (
          <rect
            key={x}
            x={x}
            y="15"
            width="260"
            height="185"
            rx="6"
            fill="#D8A18E"
            stroke="#AD6651"
          />
        ))}

        {/* Muscle fibers */}

        {[20, 320].map((x) =>
          Array.from({ length: 9 }, (_, i) => (
            <line
              key={`${x}-${i}`}
              x1={x + 12}
              y1={32 + i * 19}
              x2={x + 248}
              y2={32 + i * 19}
              stroke="#AD6651"
              strokeWidth="4"
              strokeLinecap="round"
            />
          )),
        )}

        {/* Cuts with the grain */}

        {[65, 110, 155].map((y) => (
          <line
            key={y}
            x1="20"
            y1={y}
            x2="280"
            y2={y}
            stroke="#F4EFE5"
            strokeWidth="4"
            strokeDasharray="8 5"
          />
        ))}

        {/* Cuts against the grain */}

        {[370, 420, 470, 520].map((x) => (
          <line
            key={x}
            x1={x}
            y1="15"
            x2={x}
            y2="200"
            stroke="#F4EFE5"
            strokeWidth="4"
            strokeDasharray="8 5"
          />
        ))}

        <text x="150" y="230" textAnchor="middle" fontSize="17" fill="#2B2622">
          With the Grain
        </text>

        <text x="450" y="230" textAnchor="middle" fontSize="17" fill="#2B2622">
          Against the Grain
        </text>

        <text x="150" y="252" textAnchor="middle" fontSize="12" fill="#625C54">
          Longer muscle fibers
        </text>

        <text x="450" y="252" textAnchor="middle" fontSize="12" fill="#527C58">
          Shorter muscle fibers
        </text>
      </svg>
    </ScienceFigure>
  );
}
