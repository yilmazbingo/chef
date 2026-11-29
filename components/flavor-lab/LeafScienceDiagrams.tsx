import type { ReactNode } from "react";
import { serif } from "@/lib/fonts";

function ScienceFigure({
  title,
  subtitle,
  caption,
  children,
}: {
  title: string;
  subtitle: string;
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

        <p className="mt-3 text-sm text-[#625C54]">{subtitle}</p>
      </div>

      <div className="p-5 md:p-10">{children}</div>

      <figcaption className="border-t border-[#A77B35]/20 px-6 py-5 text-center text-xs leading-relaxed text-[#625C54]">
        {caption}
      </figcaption>
    </figure>
  );
}

export function LeafAnatomyDiagram() {
  return (
    <ScienceFigure
      title="The Hidden Architecture of a Leaf"
      subtitle="Understanding where soil and debris may accumulate"
      caption="Figure 1. Simplified illustration of leaf anatomy. Soil and debris may collect around folds, veins, overlapping surfaces and irregular structures. Not drawn to scale."
    >
      <svg
        viewBox="0 0 600 400"
        className="h-auto w-full"
        role="img"
        aria-label="Leaf showing central rib, veins, folds and trapped debris."
      >
        {/* Leaf body */}

        <path
          d="M300 350
             C280 310 150 325 115 200
             C75 90 180 15 300 45
             C420 15 525 90 485 200
             C450 325 320 310 300 350Z"
          fill="#79976A"
          stroke="#527C58"
          strokeWidth="3"
        />

        {/* Central rib */}

        <path
          d="M300 350 Q285 190 300 45"
          stroke="#DCE5B8"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
        />

        {/* Secondary veins */}

        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <path
              d={`M298 ${90 + i * 45}
                  Q210 ${80 + i * 45}
                  ${125 + i * 18} ${65 + i * 50}`}
              stroke="#DCE5B8"
              strokeWidth="3"
              fill="none"
            />

            <path
              d={`M298 ${90 + i * 45}
                  Q395 ${80 + i * 45}
                  ${475 - i * 18} ${65 + i * 50}`}
              stroke="#DCE5B8"
              strokeWidth="3"
              fill="none"
            />
          </g>
        ))}

        {/* Surface folds */}

        {[
          "M150 130 Q205 105 240 145",
          "M165 225 Q210 195 260 230",
          "M355 130 Q410 95 460 135",
          "M350 245 Q405 210 445 245",
        ].map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke="#527C58"
            strokeWidth="4"
            strokeOpacity="0.6"
          />
        ))}

        {/* Soil and debris */}

        {[
          [170, 125],
          [215, 160],
          [245, 230],
          [365, 120],
          [402, 185],
          [405, 245],
          [285, 300],
          [195, 270],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={4 + (i % 3)} fill="#80613C" />
        ))}

        {/* Scientific annotations */}

        <path d="M170 125 L70 90" stroke="#2B2622" fill="none" />

        <text x="10" y="78" fontSize="14" fill="#2B2622">
          Surface debris
        </text>

        <path d="M402 185 L530 155" stroke="#2B2622" fill="none" />

        <text x="590" y="145" textAnchor="end" fontSize="14" fill="#2B2622">
          Leaf folds
        </text>

        <path d="M300 310 L425 360" stroke="#2B2622" fill="none" />

        <text x="430" y="375" fontSize="14" fill="#2B2622">
          Central rib
        </text>

        <path d="M220 185 L70 250" stroke="#2B2622" fill="none" />

        <text x="15" y="270" fontSize="14" fill="#2B2622">
          Secondary veins
        </text>
      </svg>

      <div className="mt-5 flex flex-wrap justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#79976A]" />
          Leaf tissue
        </div>

        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#80613C]" />
          Soil and debris
        </div>

        <div className="flex items-center gap-2">
          <span className="h-[3px] w-6 bg-[#DCE5B8]" />
          Veins
        </div>
      </div>
    </ScienceFigure>
  );
}

export function WashingScienceDiagram() {
  return (
    <ScienceFigure
      title="The Physics of Washing"
      subtitle="Agitation, gravity and physical separation"
      caption="Figure 2. Conceptual illustration of sediment separation. A preliminary wash may loosen soil, but greens should receive a final rinse under clean running water. Sediment removal does not demonstrate microbial safety."
    >
      <svg
        viewBox="0 0 600 340"
        className="h-auto w-full"
        role="img"
        aria-label="Three stages showing dirty leaves, loosened sediment and leaves lifted out of washing water."
      >
        {[15, 215, 415].map((x) => (
          <g key={x}>
            <path
              d={`M${x} 95
                  L${x + 20} 245
                  Q${x + 85} 275 ${x + 150} 245
                  L${x + 170} 95`}
              fill="#DCE9E9"
              stroke="#625C54"
              strokeWidth="2"
            />

            <path
              d={`M${x + 5} 140
                  Q${x + 85} 130 ${x + 165} 140`}
              stroke="#79AFC1"
              strokeWidth="3"
              fill="none"
            />
          </g>
        ))}

        {/* Stage one: soil attached */}

        {[
          [50, 170],
          [100, 150],
          [80, 210],
        ].map(([x, y], i) => (
          <g key={i}>
            <ellipse
              cx={x}
              cy={y}
              rx="32"
              ry="13"
              transform={`rotate(-20 ${x} ${y})`}
              fill="#79976A"
              stroke="#527C58"
            />

            <circle cx={x + 8} cy={y} r="5" fill="#80613C" />
          </g>
        ))}

        {/* Stage two: agitation */}

        {[
          [260, 155],
          [315, 185],
          [290, 210],
        ].map(([x, y], i) => (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx="32"
            ry="13"
            transform={`rotate(25 ${x} ${y})`}
            fill="#79976A"
            stroke="#527C58"
          />
        ))}

        {[
          [245, 220],
          [275, 235],
          [300, 240],
          [345, 225],
          [320, 255],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="4" fill="#80613C" />
        ))}

        <path
          d="M250 110 Q300 75 350 110"
          stroke="#A77B35"
          strokeWidth="2.5"
          fill="none"
        />

        <path
          d="M340 100 L350 110 L337 114"
          stroke="#A77B35"
          strokeWidth="2.5"
          fill="none"
        />

        {/* Stage three: leaves removed */}

        {[
          [460, 65],
          [510, 45],
          [540, 80],
        ].map(([x, y], i) => (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx="32"
            ry="13"
            transform={`rotate(-15 ${x} ${y})`}
            fill="#79976A"
            stroke="#527C58"
          />
        ))}

        {[450, 470, 490, 510, 530, 550].map((x, i) => (
          <circle key={x} cx={x} cy={245 + (i % 2) * 7} r="4" fill="#80613C" />
        ))}

        <path
          d="M500 130 V95 M490 105 L500 95 L510 105"
          stroke="#A77B35"
          strokeWidth="2.5"
          fill="none"
        />

        {[
          { x: 100, title: "01. Release", sub: "Loosen attached soil" },
          { x: 300, title: "02. Separate", sub: "Sediment moves away" },
          { x: 500, title: "03. Lift & Rinse", sub: "Avoid dirty wash water" },
        ].map((item) => (
          <g key={item.title}>
            <text
              x={item.x}
              y="300"
              textAnchor="middle"
              fontSize="17"
              fill="#2B2622"
            >
              {item.title}
            </text>

            <text
              x={item.x}
              y="322"
              textAnchor="middle"
              fontSize="12"
              fill="#625C54"
            >
              {item.sub}
            </text>
          </g>
        ))}
      </svg>
    </ScienceFigure>
  );
}

export function DressingMoistureDiagram() {
  return (
    <ScienceFigure
      title="Surface Moisture and Dressing"
      subtitle="Why drying matters before seasoning a salad"
      caption="Figure 3. Conceptual comparison. Excess surface water can dilute dressing and encourage runoff. The actual behavior depends on dressing viscosity, emulsion stability and the properties of the leaf surface."
    >
      <svg
        viewBox="0 0 600 300"
        className="h-auto w-full"
        role="img"
        aria-label="Comparison of dressing applied to wet leaves and properly drained leaves."
      >
        {[15, 315].map((x) => (
          <rect
            key={x}
            x={x}
            y="10"
            width="270"
            height="210"
            rx="5"
            fill="#EAE2D4"
            stroke="#A77B35"
            strokeOpacity="0.25"
          />
        ))}

        {/* Wet leaf */}

        <path
          d="M35 125 Q150 65 265 125 L250 155
             Q150 105 50 155Z"
          fill="#79976A"
          stroke="#527C58"
          strokeWidth="2"
        />

        {/* Excess surface water */}

        <path
          d="M40 120 Q150 55 260 120"
          stroke="#79AFC1"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
        />

        {/* Diluted dressing */}

        <path
          d="M70 95 Q150 60 235 95"
          stroke="#C5A36B"
          strokeWidth="5"
          strokeDasharray="15 12"
          opacity="0.65"
          fill="none"
        />

        <path
          d="M250 135 Q270 155 260 180"
          stroke="#79AFC1"
          strokeWidth="5"
          fill="none"
        />

        <ellipse
          cx="235"
          cy="195"
          rx="35"
          ry="8"
          fill="#79AFC1"
          opacity="0.7"
        />

        {/* Properly drained leaf */}

        <path
          d="M335 125 Q450 65 565 125 L550 155
             Q450 105 350 155Z"
          fill="#79976A"
          stroke="#527C58"
          strokeWidth="2"
        />

        {/* Consistent dressing coating */}

        <path
          d="M340 120 Q450 55 560 120"
          stroke="#C5A36B"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
        />

        <text x="150" y="250" textAnchor="middle" fontSize="18" fill="#2B2622">
          Excess Surface Water
        </text>

        <text x="150" y="275" textAnchor="middle" fontSize="12" fill="#625C54">
          Dilution and possible runoff
        </text>

        <text x="450" y="250" textAnchor="middle" fontSize="18" fill="#2B2622">
          Properly Drained Leaves
        </text>

        <text x="450" y="275" textAnchor="middle" fontSize="12" fill="#527C58">
          More controlled dressing coating
        </text>
      </svg>

      <div className="mt-5 flex flex-wrap justify-center gap-6 text-sm">
        {[
          ["#79976A", "Leaf surface"],
          ["#79AFC1", "Water"],
          ["#C5A36B", "Dressing"],
        ].map(([color, label]) => (
          <div key={label} className="flex items-center gap-2">
            <span
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: color }}
            />

            {label}
          </div>
        ))}
      </div>
    </ScienceFigure>
  );
}
