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

// =========================================
// FIGURE 1 — LATENT HEAT OF VAPORIZATION
// =========================================

export function VaporizationDiagram() {
  return (
    <ScienceFigure
      title="The Energy of Evaporation"
      subtitle="Temperature and phase transformation"
      caption="Figure 1. Idealized heating curve for pure water at normal atmospheric pressure. The plateau represents liquid-to-vapor phase transformation, not a universal temperature limit for a cooking pan."
    >
      <svg
        viewBox="0 0 600 370"
        className="h-auto w-full"
        role="img"
        aria-label="Water temperature increases to its boiling point, remains constant during vaporization, and increases again when only steam remains."
      >
        {/* Evaporation region */}

        <rect
          x="200"
          y="25"
          width="260"
          height="270"
          fill="#C5A36B"
          opacity="0.12"
        />

        {/* Grid */}

        {[50, 110, 170, 230, 290].map((y) => (
          <line
            key={y}
            x1="65"
            x2="570"
            y1={y}
            y2={y}
            stroke="#A77B35"
            strokeOpacity="0.15"
            strokeDasharray="5 5"
          />
        ))}

        {/* Axes */}

        <path
          d="M65 20 V295 H575"
          stroke="#625C54"
          strokeWidth="1.7"
          fill="none"
        />

        {/* Boiling point reference */}

        <line
          x1="65"
          x2="570"
          y1="170"
          y2="170"
          stroke="#79AFC1"
          strokeDasharray="6 5"
        />

        <text x="55" y="175" textAnchor="end" fontSize="14" fill="#625C54">
          212°F
        </text>

        {/* Heating curve */}

        <path
          d="M65 275
             L200 170
             L460 170
             L560 40"
          stroke="#A77B35"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        <circle cx="200" cy="170" r="5" fill="#A77B35" />

        <circle cx="460" cy="170" r="5" fill="#A77B35" />

        <text
          x="115"
          y="210"
          fontSize="14"
          fill="#625C54"
          transform="rotate(-39 115 210)"
        >
          Heating water
        </text>

        <text
          x="330"
          y="140"
          textAnchor="middle"
          fontSize="17"
          fontWeight="600"
          fill="#A77B35"
        >
          Phase Transformation
        </text>

        <text x="330" y="205" textAnchor="middle" fontSize="13" fill="#625C54">
          Energy converts liquid water
        </text>

        <text x="330" y="225" textAnchor="middle" fontSize="13" fill="#625C54">
          into water vapor
        </text>

        <text x="510" y="65" textAnchor="middle" fontSize="13" fill="#625C54">
          Heating steam
        </text>

        <text x="320" y="340" textAnchor="middle" fontSize="15" fill="#625C54">
          Energy Supplied →
        </text>

        <text
          x="18"
          y="145"
          textAnchor="middle"
          fontSize="14"
          fill="#625C54"
          transform="rotate(-90 18 145)"
        >
          Temperature
        </text>
      </svg>

      <div className="mt-8 border border-[#A77B35]/20 bg-[#EAE2D4]/50 p-6 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-[#A77B35]">
          Latent Heat of Vaporization
        </p>

        <p
          className={`${serif.className} mt-3 text-4xl text-[#2B2622] md:text-5xl`}
        >
          2,257 J/g
        </p>

        <p className="mt-3 text-sm leading-relaxed text-[#625C54]">
          Approximate energy required to convert one gram of liquid water into
          vapor at its normal boiling point.
        </p>
      </div>
    </ScienceFigure>
  );
}

// =========================================
// FIGURE 2 — TEMPERATURE ZONES
// =========================================

export function PanTemperatureDiagram() {
  return (
    <ScienceFigure
      title="One Pan. Multiple Temperatures."
      subtitle="Localized evaporation and heat transfer"
      caption="Figure 2. Illustrative cross-section of a cooking pan. Temperatures are possible examples, not measured values or universal cooking targets."
    >
      <svg
        viewBox="0 0 600 410"
        className="h-auto w-full"
        role="img"
        aria-label="A steak cooking in hot oil while moisture evaporates from the food and different regions maintain different temperatures."
      >
        {/* Steam */}

        {[170, 240, 310, 380, 440].map((x) => (
          <path
            key={x}
            d={`M${x} 130
                Q${x - 18} 110 ${x} 88
                Q${x + 18} 66 ${x} 43`}
            stroke="#79AFC1"
            strokeWidth="3"
            strokeDasharray="5 5"
            fill="none"
          />
        ))}

        <text x="300" y="25" textAnchor="middle" fontSize="16" fill="#625C54">
          Water Vapor
        </text>

        {/* Pan body */}

        <path
          d="M30 165
             L55 285
             Q60 310 95 310
             H505
             Q540 310 545 285
             L570 165"
          fill="#666660"
          stroke="#2B2622"
          strokeWidth="5"
        />

        {/* Oil layer */}

        <path
          d="M60 260
             Q120 250 180 260
             H420
             Q480 250 540 260
             L532 287
             H68Z"
          fill="#C5A36B"
          stroke="#A77B35"
          strokeWidth="2"
        />

        {/* Food */}

        <path
          d="M145 170
             Q225 130 300 150
             Q380 125 460 170
             L470 250
             Q300 275 135 250Z"
          fill="#B87E66"
          stroke="#77432A"
          strokeWidth="3"
        />

        {/* Browned exterior */}

        <path
          d="M137 250 Q300 275 468 250"
          stroke="#77432A"
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
        />

        {/* Water inside food */}

        {[
          [190, 190],
          [240, 180],
          [290, 210],
          [340, 180],
          [390, 210],
          [420, 175],
        ].map(([x, y], i) => (
          <path
            key={i}
            d={`M${x} ${y - 9}
                Q${x - 10} ${y + 4}
                ${x} ${y + 7}
                Q${x + 10} ${y + 4}
                ${x} ${y - 9}`}
            fill="#A9D2D9"
          />
        ))}

        <text
          x="300"
          y="240"
          textAnchor="middle"
          fontSize="16"
          fontWeight="600"
          fill="#F4EFE5"
        >
          Moist Food Interior
        </text>

        {/* Annotations */}

        <path
          d="M105 270 L45 125"
          stroke="#A77B35"
          strokeWidth="1.7"
          fill="none"
        />

        <text x="10" y="90" fontSize="15" fill="#2B2622">
          Hot oil
        </text>

        <text x="10" y="110" fontSize="13" fill="#625C54">
          e.g. 350°F
        </text>

        <path
          d="M460 250 L545 135"
          stroke="#625C54"
          strokeWidth="1.5"
          fill="none"
        />

        <text x="590" y="100" textAnchor="end" fontSize="15" fill="#2B2622">
          Browning surface
        </text>

        <text x="590" y="120" textAnchor="end" fontSize="13" fill="#625C54">
          Above 212°F
        </text>

        {/* Heat arrows */}

        {[140, 220, 300, 380, 460].map((x) => (
          <path
            key={x}
            d={`M${x} 375 V325
                M${x - 8} 337 L${x} 325
                L${x + 8} 337`}
            stroke="#A77B35"
            strokeWidth="3"
            fill="none"
          />
        ))}

        <text x="300" y="400" textAnchor="middle" fontSize="15" fill="#A77B35">
          Heat Supplied by the Cooking Surface
        </text>
      </svg>

      <div className="mt-7 grid gap-3 sm:grid-cols-3">
        {[
          {
            color: "#79AFC1",
            title: "Water",
            description: "Localized evaporative cooling",
          },
          {
            color: "#C5A36B",
            title: "Oil",
            description: "High-temperature heat transfer",
          },
          {
            color: "#77432A",
            title: "Food Surface",
            description: "Drying and browning reactions",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="border border-[#A77B35]/20 p-4 text-center"
          >
            <span
              className="mx-auto mb-3 block h-3 w-3 rounded-full"
              style={{ backgroundColor: item.color }}
            />

            <p className="font-medium text-[#2B2622]">{item.title}</p>

            <p className="mt-2 text-xs text-[#625C54]">{item.description}</p>
          </div>
        ))}
      </div>
    </ScienceFigure>
  );
}

// =========================================
// FIGURE 3 — MOISTURE AND TEMPERATURE
// =========================================

export function MoistureTemperatureDiagram() {
  return (
    <ScienceFigure
      title="The Changing Thermal Environment"
      subtitle="Surface moisture and temperature during continued heating"
      caption="Figure 3. Conceptual illustration, not experimentally measured data. Both curves represent relative levels on independent scales. The timing and shape of these changes depend on the food, equipment and heat input."
    >
      <svg
        viewBox="0 0 600 380"
        className="h-auto w-full"
        role="img"
        aria-label="Available surface moisture decreases while surface temperature can increase as cooking progresses."
      >
        {/* Cooking stages */}

        <rect
          x="65"
          y="30"
          width="165"
          height="270"
          fill="#79AFC1"
          opacity="0.09"
        />

        <rect
          x="230"
          y="30"
          width="175"
          height="270"
          fill="#C5A36B"
          opacity="0.12"
        />

        <rect
          x="405"
          y="30"
          width="165"
          height="270"
          fill="#B86B50"
          opacity="0.08"
        />

        {[50, 110, 170, 230, 290].map((y) => (
          <line
            key={y}
            x1="65"
            x2="570"
            y1={y}
            y2={y}
            stroke="#625C54"
            strokeOpacity="0.15"
            strokeDasharray="5 5"
          />
        ))}

        <path
          d="M65 25 V300 H570"
          stroke="#625C54"
          strokeWidth="1.5"
          fill="none"
        />

        {/* Moisture curve */}

        <path
          d="M65 65
             C150 70 210 110 275 180
             S400 275 570 285"
          stroke="#79AFC1"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />

        {/* Surface temperature curve */}

        <path
          d="M65 280
             C120 240 165 235 230 230
             S340 155 405 105
             S505 55 570 40"
          stroke="#A77B35"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />

        <text x="95" y="52" fontSize="14" fill="#527F91">
          Surface moisture
        </text>

        <text x="555" y="25" textAnchor="end" fontSize="14" fill="#A77B35">
          Surface temperature
        </text>

        {[
          { x: 147, label: "Moist Cooking" },
          { x: 317, label: "Browning" },
          { x: 487, label: "Overheating Risk" },
        ].map((item) => (
          <text
            key={item.label}
            x={item.x}
            y="325"
            textAnchor="middle"
            fontSize="13"
            fill="#625C54"
          >
            {item.label}
          </text>
        ))}

        <text x="320" y="360" textAnchor="middle" fontSize="15" fill="#625C54">
          Continued Heating →
        </text>

        <text
          x="20"
          y="165"
          textAnchor="middle"
          fontSize="14"
          fill="#625C54"
          transform="rotate(-90 20 165)"
        >
          Relative Level
        </text>
      </svg>

      <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <span className="h-[3px] w-7 bg-[#A77B35]" />
          Surface temperature
        </div>

        <div className="flex items-center gap-2">
          <span className="h-[3px] w-7 bg-[#79AFC1]" />
          Available surface moisture
        </div>
      </div>
    </ScienceFigure>
  );
}

// =========================================
// FIGURE 4 — FATTY ACID COMPOSITION
// =========================================

const oilComposition = [
  {
    name: "Olive Oil",
    saturated: 14,
    monounsaturated: 73,
    polyunsaturated: 13,
  },
  {
    name: "Canola Oil",
    saturated: 7,
    monounsaturated: 63,
    polyunsaturated: 30,
  },
  {
    name: "Grapeseed Oil",
    saturated: 11,
    monounsaturated: 17,
    polyunsaturated: 72,
  },
];

export function FattyAcidCompositionDiagram() {
  return (
    <ScienceFigure
      title="Understanding the Molecular Composition"
      subtitle="Representative fatty acid profiles of cooking oils"
      caption="Figure 4. Rounded, representative fatty acid compositions for educational comparison. Actual values vary by cultivar, processing and product. These profiles alone do not establish the overall heating performance of an oil."
    >
      <div className="space-y-8">
        {oilComposition.map((oil) => (
          <div key={oil.name}>
            <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
              <h4 className={`${serif.className} text-2xl text-[#2B2622]`}>
                {oil.name}
              </h4>

              <span className="text-xs text-[#625C54]">
                {oil.monounsaturated}% monounsaturated
              </span>
            </div>

            <div
              className="flex h-10 overflow-hidden rounded-sm"
              role="img"
              aria-label={`${oil.name}: ${oil.saturated}% saturated, ${oil.monounsaturated}% monounsaturated, ${oil.polyunsaturated}% polyunsaturated fatty acids`}
            >
              {[
                {
                  value: oil.saturated,
                  color: "#9A8872",
                  text: "#FFFFFF",
                },
                {
                  value: oil.monounsaturated,
                  color: "#C5A36B",
                  text: "#2B2622",
                },
                {
                  value: oil.polyunsaturated,
                  color: "#79976A",
                  text: "#181916",
                },
              ].map((segment, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center text-xs font-medium"
                  style={{
                    width: `${segment.value}%`,
                    backgroundColor: segment.color,
                    color: segment.text,
                  }}
                >
                  {segment.value}%
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-5 text-xs">
        {[
          ["#9A8872", "Saturated"],
          ["#C5A36B", "Monounsaturated"],
          ["#79976A", "Polyunsaturated"],
        ].map(([color, label]) => (
          <div key={label} className="flex items-center gap-2">
            <span
              className="h-3 w-3 rounded-sm"
              style={{ backgroundColor: color }}
            />

            {label}
          </div>
        ))}
      </div>
    </ScienceFigure>
  );
}
